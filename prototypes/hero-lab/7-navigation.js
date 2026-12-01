// Camera-relative input and bounded court movement. This controller only moves
// the character root; the scene owns animation, hand contacts and ball physics.
import { PLAY_BOUNDS, constrainCourtStep, planPlayRoute } from './7-court.js?v=studio-place';
const MOVE_CODES = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']);
const STOP_SPEED = .005;
// Nearing the court's edge, the outward speed is limited to what this deceleration (m/s2) can
// still stop in the room left, so he slows to the line instead of stopping dead on it.
const EDGE_DECELERATION = 8;

function point(value, label = 'point') {
  if (!value || !Number.isFinite(value.x) || !Number.isFinite(value.z)) throw new TypeError(`${label} must have finite x/z coordinates.`);
  return { x: value.x, z: value.z };
}

export function clampCourt(value) {
  const p = point(value);
  return {
    x: Math.max(PLAY_BOUNDS.minX, Math.min(PLAY_BOUNDS.maxX, p.x)),
    z: Math.max(PLAY_BOUNDS.minZ, Math.min(PLAY_BOUNDS.maxZ, p.z)),
  };
}

/** Horizontal/right and vertical/down input, rotated by the camera's ground yaw. */
export function screenDirection(horizontal, vertical, yaw = 0) {
  if (![horizontal, vertical, yaw].every(Number.isFinite)) throw new TypeError('Direction inputs must be finite.');
  const length = Math.hypot(horizontal, vertical);
  if (!length) return { x: 0, z: 0 };
  const h = horizontal / Math.max(1, length), v = vertical / Math.max(1, length);
  return { x: h * Math.cos(yaw) + v * Math.sin(yaw), z: -h * Math.sin(yaw) + v * Math.cos(yaw) };
}

export function createNavigation({ speed = 2.6, acceleration = 12, deceleration = 15 } = {}) {
  if (![speed, acceleration, deceleration].every(value => Number.isFinite(value) && value > 0)) throw new RangeError('Movement speed and response rates must be positive.');
  const keys = new Set(), velocity = { x: 0, z: 0 };
  let target = null, waypoints = [], moving = false, actualSpeed = 0, heading = 0;

  function clear() {
    keys.clear(); target = null; waypoints = []; velocity.x = velocity.z = 0;
    moving = false; actualSpeed = 0;
  }

  function setTarget(value, start) {
    waypoints = planPlayRoute(point(start), clampCourt(value)) ?? [];
    target = waypoints.at(-1) ?? null;
    return target && { ...target };
  }

  // Travel along the safe polyline at running speed. A render step can span
  // several short tangents around the rim base. Consume real travel distance
  // on each segment so corners neither cut through the base nor halt the gait.
  function followRoute(start, dt) {
    let position = start, remaining = 0, previous = start;
    for (const p of waypoints) {
      remaining += Math.hypot(p.x - previous.x, p.z - previous.z);
      previous = p;
    }
    const desiredSpeed = Math.min(speed, Math.sqrt(2 * deceleration * remaining));
    const initial = Math.hypot(velocity.x, velocity.z);
    const rate = desiredSpeed >= initial ? acceleration : deceleration;
    const decay = Math.exp(-rate * dt);
    const finalSpeed = desiredSpeed + (initial - desiredSpeed) * decay;
    let distance = desiredSpeed * dt + (initial - desiredSpeed) * (1 - decay) / rate;
    while (waypoints.length) {
      const waypoint = waypoints[0], dx = waypoint.x - position.x, dz = waypoint.z - position.z;
      const length = Math.hypot(dx, dz);
      if (length > distance + 1e-7) {
        position = { x: position.x + dx * distance / length, z: position.z + dz * distance / length };
        velocity.x = finalSpeed * dx / length; velocity.z = finalSpeed * dz / length;
        return position;
      }
      position = waypoint;
      waypoints.shift();
      distance = Math.max(0, distance - length);
    }
    target = null;
    velocity.x = velocity.z = 0;
    return position;
  }

  function movementResult(original, position, dt, arrived, blocked) {
    const dx = position.x - original.x, dz = position.z - original.z;
    actualSpeed = Math.hypot(dx, dz) / dt;
    moving = actualSpeed > STOP_SPEED;
    if (moving) heading = Math.atan2(dx, dz);
    else if (blocked) velocity.x = velocity.z = 0;
    return { position, moving, speed: actualSpeed, heading, arrived, blocked };
  }

  function step(value, cameraYaw, delta, enabled = true) {
    const original = point(value), dt = Number.isFinite(delta) ? Math.max(0, Math.min(delta, .05)) : 0;
    const yaw = Number.isFinite(cameraYaw) ? cameraYaw : 0;
    if (!enabled || !dt) {
      // Scripted desk travel, basketball clips and retrieval own their own root.
      // Retain held keys/target through an action lock, but do not coast in it.
      if (!enabled) { velocity.x = velocity.z = 0; moving = false; actualSpeed = 0; }
      return { position: original, moving: enabled && moving, speed: enabled ? actualSpeed : 0, heading, arrived: false, blocked: false };
    }
    const start = clampCourt(original);
    const keyboard = [...keys].some(code => MOVE_CODES.has(code));
    if (target && !keyboard) {
      const position = followRoute(start, dt);
      return movementResult(original, position, dt, !target, false);
    }
    let direction = { x: 0, z: 0 };
    if (keyboard) {
      if (target) { target = null; waypoints = []; }
      const h = Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft'));
      const v = Number(keys.has('KeyS') || keys.has('ArrowDown')) - Number(keys.has('KeyW') || keys.has('ArrowUp'));
      direction = screenDirection(h, v, yaw);
    }
    const commanded = Math.hypot(direction.x, direction.z) > 0;
    const rate = commanded ? acceleration : deceleration;
    const decay = Math.exp(-rate * dt), integral = (1 - decay) / rate;
    const desired = { x: direction.x * speed, z: direction.z * speed };
    for (const [axis, min, max] of [['x', PLAY_BOUNDS.minX, PLAY_BOUNDS.maxX], ['z', PLAY_BOUNDS.minZ, PLAY_BOUNDS.maxZ]]) {
      const low = -Math.sqrt(2 * EDGE_DECELERATION * Math.max(0, start[axis] - min));
      const high = Math.sqrt(2 * EDGE_DECELERATION * Math.max(0, max - start[axis]));
      desired[axis] = Math.max(low, Math.min(high, desired[axis]));
      velocity[axis] = Math.max(low, Math.min(high, velocity[axis]));
    }
    // Integrate exponential response analytically rather than multiplying the
    // end velocity by dt. Straight motion stays consistent at 20/60/120 Hz.
    const displacement = {
      x: desired.x * dt + (velocity.x - desired.x) * integral,
      z: desired.z * dt + (velocity.z - desired.z) * integral,
    };
    velocity.x = desired.x + (velocity.x - desired.x) * decay;
    velocity.z = desired.z + (velocity.z - desired.z) * decay;
    const candidate = { x: start.x + displacement.x, z: start.z + displacement.z };
    const bounded = clampCourt(candidate);
    const constraint = constrainCourtStep(start, bounded);
    const position = clampCourt(constraint.position);
    const blocked = constraint.blocked || bounded.x !== candidate.x || bounded.z !== candidate.z;
    if (constraint.normal) {
      const into = velocity.x * constraint.normal.x + velocity.z * constraint.normal.z;
      if (into < 0) { velocity.x -= into * constraint.normal.x; velocity.z -= into * constraint.normal.z; }
    }
    if (bounded.x !== candidate.x) velocity.x = 0;
    if (bounded.z !== candidate.z) velocity.z = 0;
    if (!commanded && Math.hypot(velocity.x, velocity.z) < STOP_SPEED) velocity.x = velocity.z = 0;
    return movementResult(original, position, dt, false, blocked);
  }

  return {
    keys, velocity, setTarget, clear, step,
    reset() { clear(); heading = 0; },
    get target() { return target ? { ...target } : null; },
    get moving() { return moving; },
    snapshot() { return { keys: [...keys], target: target ? { ...target } : null, velocity: { ...velocity }, moving, speed: actualSpeed, heading, bounds: { ...PLAY_BOUNDS } }; },
  };
}
