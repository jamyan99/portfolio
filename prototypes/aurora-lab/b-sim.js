// The dashboard's "Try the logic" simulator, copied from projects/vibe-coding.html so it runs
// right in the lake's dashboard room: the page's markup (its .sim block and caption) and its logic
// (the script between the "the simulator" and "iteration comparison" comments), unchanged except
// for the image paths, which start from SIM_IMG here (the site's assets/img, found from this file,
// so they work on the home page at the root too). States, guard rules, overlays and messages must
// stay exactly the page's; only presentation may differ (b-work.css styles it for the room). Keep
// the two in step: change the page, then copy both parts again.

const SIM_IMG = new URL('../../assets/img/', import.meta.url).href;

export const SIM_HTML = `<div class="sim">
  <div>
    <div class="cluster" id="cluster">
      <div class="cluster__screen" id="cluster-screen">
        <img id="cluster-img" src="${SIM_IMG}framer/FA93dZWX2qzBLxaxiBtOEZEhS4-1024.webp" alt="" width="817" height="831">
      </div>
    </div>

    <div class="controls">
      <div class="controls__row" role="group" aria-labelledby="ctl-handlebar">
        <span class="controls__label" id="ctl-handlebar">Handlebar buttons</span>
        <button class="btn" type="button" id="btn-page">Page</button>
        <button class="btn" type="button" id="btn-home">Home</button>
        <p class="controls__note">Trip and the D-pad are not simulated, because their behavior is not documented on this page.</p>
      </div>
      <div class="controls__row" role="group" aria-labelledby="ctl-bike">
        <span class="controls__label" id="ctl-bike">Bike status</span>
        <button class="btn" type="button" id="btn-riding" aria-pressed="true">Riding</button>
        <button class="btn" type="button" id="btn-parked" aria-pressed="false">Parked</button>
      </div>
      <div class="controls__row" role="group" aria-labelledby="ctl-alerts">
        <span class="controls__label" id="ctl-alerts">Alerts</span>
        <button class="btn btn--alert" type="button" id="btn-fuel" aria-pressed="false">Low Fuel</button>
        <button class="btn btn--alert" type="button" id="btn-call" aria-pressed="false">Incoming Call</button>
        <button class="btn" type="button" id="btn-dismiss">Dismiss</button>
      </div>
      <div class="controls__foot">
        <button class="btn" type="button" id="btn-reset" aria-describedby="ctl-reset-note"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.58 3.33v3.5h3.5M3.05 9.75a5.25 5.25 0 1 0 1.24-5.46L1.58 6.83"/></svg>Reset</button>
        <p class="controls__note" id="ctl-reset-note">Back to Home, riding, no alerts.</p>
      </div>
    </div>
  </div>

  <div>
    <div class="readout">
      <p class="readout__msg" id="out-msg" data-kind="" aria-live="polite">Riding. Press Page to move through the sections.</p>
      <dl>
        <dt>State</dt><dd><span class="val" id="out-state">Home</span></dd>
        <dt>Bike</dt><dd><span class="val" id="out-bike">Riding</span></dd>
        <dt>Guard rule</dt><dd><span class="val val--none" id="out-guard">none active</span></dd>
        <dt>Overlay</dt><dd><span class="val val--none" id="out-overlay">none</span></dd>
        <dt>Last trigger</dt><dd><span class="val val--none" id="out-trigger">&mdash;</span></dd>
      </dl>
    </div>

    <div class="machine">
      <h4>The state machine underneath</h4>
      <p class="machine__hint">Page steps through the sections. The diagram follows whatever you press.</p>
      <div class="machine__flow">
    <span class="node" data-node="home">Home</span>
    <span class="edge" data-edge="navigation" aria-hidden="true">&darr; Page</span>
    <span class="node" data-node="navigation">Navigation</span>
    <span class="edge" data-edge="media" aria-hidden="true">&darr; Page</span>
    <span class="node" data-node="media">Media</span>
    <span class="edge" data-edge="vehicle" aria-hidden="true">&darr; Page</span>
    <span class="node" data-node="vehicle">Vehicle</span>
    <span class="edge" data-edge="settings" aria-hidden="true">&darr; Page</span>
    <span class="node" data-node="settings">Settings</span>
        <span class="edge" data-edge="locked" aria-hidden="true">&darr; guard</span>
        <span class="node node--locked" data-node="locked">Settings Locked</span>
      </div>
      <p class="machine__return">Home returns to the Home state from anywhere.</p>
      <div class="machine__overlays">
        <span class="chip" data-chip="lowfuel">Low Fuel overlay</span>
        <span class="chip" data-chip="call">Incoming Call overlay</span>
      </div>
    </div>
  </div>
</div>
<p class="sim__caption">This replays the prototype's documented logic using screenshots from the Stage 29 build; it is not the running prototype. The overlay stills were captured over the Home screen, so they show Home underneath whichever section you raise them from.</p>`;

// The page runs this once its markup is in; the room runs it once its own copy is in.
export function initSim() {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hasIO = "IntersectionObserver" in window;

  /* ----------------------------------------------------------- the simulator
     States, transitions, guards and overlays all come from the case study's
     own text; nothing here is invented. */
  var CDN = SIM_IMG + "framer/";
  function framer(id) { return CDN + id + "-1024.webp"; }
  var SHOT = {
    home: framer("FA93dZWX2qzBLxaxiBtOEZEhS4"),
    navigation: framer("v7w46X3zvLmSbXIkf7olDMDJ9ZI"),
    media: framer("0xyovrNo0JXYCMg7gqkwvpLJkxw"),
    vehicle: framer("YsxhpexWaHX4O6D4DRppW5bKik"),
    settings: SIM_IMG + "vibe-coding/screens/settings.png",
    locked: framer("Ax1azBDK0017Gsw5LHANDDfM7w"),
    lowfuel: framer("bmkRzhiyMa233e0QFomXPp6yCkw"),
    call: framer("Ch4MS7jPQoCOVy160kMcF7n6LHQ")
  };
  var LABEL = { home: "Home", navigation: "Navigation", media: "Media",
                vehicle: "Vehicle", settings: "Settings",
                lowfuel: "Low Fuel", call: "Incoming Call" };
  var ORDER = ["home", "navigation", "media", "vehicle", "settings"];

  var img = document.getElementById("cluster-img");
  if (img) {
    var state = "home", riding = true, overlay = null, lastEdge = null;

    function shotFor() {
      if (overlay) return SHOT[overlay];
      if (state === "settings") return riding ? SHOT.locked : SHOT.settings;
      return SHOT[state];
    }
    function altFor() {
      if (overlay) return LABEL[overlay] + " overlay over the Home screen";
      if (state === "settings" && riding) return "Settings locked while riding";
      return LABEL[state] + " screen";
    }
    function say(msg, kind) {
      var el = document.getElementById("out-msg");
      if (el.textContent !== msg) { el.textContent = msg; flash(el, "is-updated"); }
      el.setAttribute("data-kind", kind || "");
    }
    function setVal(id, text, none) {
      var el = document.getElementById(id);
      var changed = el.textContent !== text;
      el.textContent = text;
      el.className = "val" + (none ? " val--none" : "");
      if (changed) flash(el, "is-updated");
    }
    function render() {
      img.src = shotFor();
      img.alt = altFor();
      setVal("out-state", state === "settings" && riding ? "Settings (locked)" : LABEL[state], false);
      setVal("out-bike", riding ? "Riding" : "Parked", false);
      setVal("out-guard", state === "settings" && riding ? "Settings locked while riding" : "none active",
             !(state === "settings" && riding));
      setVal("out-overlay", overlay ? LABEL[overlay] : "none", !overlay);

      Array.prototype.forEach.call(document.querySelectorAll("[data-node]"), function (n) {
        var id = n.getAttribute("data-node");
        var on = id === state || (id === "locked" && state === "settings" && riding);
        if (id === "settings" && state === "settings" && riding) on = false;
        n.setAttribute("data-active", on ? "true" : "false");
      });
      Array.prototype.forEach.call(document.querySelectorAll("[data-edge]"), function (e) {
        e.setAttribute("data-active", e.getAttribute("data-edge") === lastEdge ? "true" : "false");
      });
      Array.prototype.forEach.call(document.querySelectorAll("[data-chip]"), function (c) {
        c.setAttribute("data-active", c.getAttribute("data-chip") === overlay ? "true" : "false");
      });
      document.getElementById("btn-fuel").setAttribute("aria-pressed", overlay === "lowfuel" ? "true" : "false");
      document.getElementById("btn-call").setAttribute("aria-pressed", overlay === "call" ? "true" : "false");
      document.getElementById("btn-riding").setAttribute("aria-pressed", riding ? "true" : "false");
      document.getElementById("btn-parked").setAttribute("aria-pressed", riding ? "false" : "true");
    }
    function trigger(name) { setVal("out-trigger", name, false); }

    /* ---- motion helpers (all no-ops when reduced motion is requested,
       by the OS setting) ---- */
    function motionOK() { return !reduce.matches && !document.documentElement.classList.contains("motion-off"); }
    function flash(el, cls) {
      if (!el || !motionOK()) return;
      el.classList.remove(cls);
      void el.offsetWidth;                 /* restart the animation */
      el.classList.add(cls);
      el.addEventListener("animationend", function h() {
        el.classList.remove(cls);
        el.removeEventListener("animationend", h);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll(".sim .btn"), function (btn) {
      btn.addEventListener("click", function () { if (!btn.disabled) flash(btn, "is-hit"); });
    });
    var clusterEl = document.getElementById("cluster");
    var vtBusy = false;
    function swap(fn) {
      /* correctness first: the DOM must always end up matching the state,
         even if someone mashes the buttons mid-transition. */
      if (!motionOK() || !document.startViewTransition || vtBusy) { fn(); return; }
      vtBusy = true;
      var t = document.startViewTransition(fn);
      t.finished.then(done, done);
      function done() {
        vtBusy = false;
        fn();                              /* re-sync in case an update was skipped */
      }
    }

    /* Fetch every screenshot as the simulator comes near, so a switch never
       waits on the network and the screen cannot change late. */
    var warmed = [];
    function warm() {
      if (warmed.length) return;
      Object.keys(SHOT).forEach(function (k) { var im = new Image(); im.src = SHOT[k]; warmed.push(im); });
    }
    if (hasIO) {
      var wio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { wio.disconnect(); warm(); }
      }, { rootMargin: "600px 0px" });
      wio.observe(clusterEl);
    } else {
      warm();
    }

    document.getElementById("btn-page").addEventListener("click", function () {
      var i = ORDER.indexOf(state);
      state = ORDER[(i + 1) % ORDER.length];
      lastEdge = state;
      trigger("Page");
      var guarded = (state === "settings" && riding);
      if (guarded) {
        say("Guard rule: Settings is locked while the motorcycle is moving, so the transition lands on Settings Locked.", "guard");
      } else if (state === "settings") {
        say("Parked, so Settings is allowed.", "");
      } else {
        say("Transition: Page moved the system to " + LABEL[state] + ".", "");
      }
      swap(render);
      flash(document.querySelector('[data-edge="' + state + '"]'), "is-travel");
      if (guarded) flash(clusterEl, "is-guard");
    });
    document.getElementById("btn-home").addEventListener("click", function () {
      state = "home"; lastEdge = null; trigger("Home");
      say("Transition: Home returns to the Home state from anywhere.", "");
      swap(render);
    });
    function setRiding(v) {
      riding = v; trigger(v ? "Riding" : "Parked");
      if (state === "settings") {
        say(v ? "Guard rule: the bike started moving, so Settings locks."
              : "Guard rule cleared: parked, so Settings is allowed again.", "guard");
      } else {
        say(v ? "Riding. Settings will lock if you reach it." : "Parked. Settings is unlocked.", "");
      }
      var guarding = (state === "settings");
      swap(render);
      if (guarding) flash(clusterEl, "is-guard");
    }
    document.getElementById("btn-riding").addEventListener("click", function () { setRiding(true); });
    document.getElementById("btn-parked").addEventListener("click", function () { setRiding(false); });

    function raise(name) {
      var was = overlay;
      overlay = name; trigger(LABEL[name]);
      if (was && was !== name) {
        say("Edge case: " + LABEL[name] + " arrived while the " + LABEL[was] +
            " overlay was already up. Which one wins is not settled on this page.", "edge");
      } else {
        say("Overlay: " + LABEL[name] + " interrupts " + LABEL[state] + ".", "");
      }
      swap(render);
      flash(clusterEl, "is-overlay");
    }
    document.getElementById("btn-fuel").addEventListener("click", function () { raise("lowfuel"); });
    document.getElementById("btn-call").addEventListener("click", function () { raise("call"); });
    document.getElementById("btn-dismiss").addEventListener("click", function () {
      if (!overlay) { say("No overlay is active.", ""); return; }
      var was = overlay; overlay = null; trigger("Dismiss");
      say(LABEL[was] + " dismissed. Back to " + LABEL[state] + ".", "");
      swap(render);
    });

    /* Reset belongs to this page, not to the bike, so it is not reported as
       a trigger: it puts back exactly what loaded. */
    var startMsg = document.getElementById("out-msg").textContent;
    document.getElementById("btn-reset").addEventListener("click", function () {
      state = "home"; riding = true; overlay = null; lastEdge = null;
      setVal("out-trigger", "\u2014", true);
      say(startMsg, "");
      swap(render);
    });
    render();
  }
}
