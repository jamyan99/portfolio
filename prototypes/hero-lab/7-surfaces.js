// Give the floor and plaster a physical texture scale across the quantized GLB meshes.
export async function finishStudioSurfaces(THREE, studio, ktx, assets) {
  const [concrete, plaster, oak] = await Promise.all(['court-mineral', 'plaster-relief', 'studio-oak-floor'].map(
    name => ktx.loadAsync(new URL(name + '.ktx2', assets).href)));
  concrete.colorSpace = oak.colorSpace = THREE.SRGBColorSpace;
  for (const texture of [concrete, plaster, oak]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 4;
  }
  studio.updateMatrixWorld(true);
  const pos = new THREE.Vector3(), normal = new THREE.Vector3(), normalMatrix = new THREE.Matrix3();
  function meterUVs(mesh, tile) {
    const geometry = mesh.geometry;
    const positions = geometry.getAttribute('position'), normals = geometry.getAttribute('normal');
    normalMatrix.getNormalMatrix(mesh.matrixWorld);
    const uv = new Float32Array(positions.count * 2);
    for (let i = 0; i < positions.count; i++) {
      pos.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
      normal.fromBufferAttribute(normals, i).applyNormalMatrix(normalMatrix);
      const horizontal = Math.abs(normal.y) > .72;
      uv[2*i] = (horizontal || Math.abs(normal.z) > Math.abs(normal.x) ? pos.x : pos.z) / tile;
      uv[2*i+1] = (horizontal ? pos.z : pos.y) / tile;
    }
    geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }
  studio.traverse(mesh => {
    if (!mesh.isMesh) return;
    const mat = mesh.material;
    if (mesh.name === 'CourtFloor') {
      meterUVs(mesh, 2.8);
      mat.color.set(0xffffff);
      mat.map = concrete;
      mat.roughness = .67;
      mat.metalness = 0;
    } else if (/^(RoomWalls|RoomCameraCutaway|ArchWindow_Wall|ArchWindow_PlasterFace|ArchWindow_DeepReveal)/.test(mesh.name)) {
      meterUVs(mesh, .95);
      mat.bumpMap = plaster;
      mat.bumpScale = .0019;
      mat.roughness = .93;
    } else if (mesh.name === 'RoomFloor') {
      meterUVs(mesh, 2);
      mat.color.set(0xffffff);
      mat.map = oak;
      mat.roughness = .64;
    }
  });
}

