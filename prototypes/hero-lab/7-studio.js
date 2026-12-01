import { PLAY_BOUNDS } from './7-court.js?v=studio-place';

// Paint on the same plane and in the same metre grid as the navigation limits.
function paintPracticeCourt(THREE, studio, scene) {
  const original = studio.getObjectByName('StudioBatch_Court_marking_chalk');
  if (original) original.visible = false;
  const { minX, maxX, minZ, maxZ } = PLAY_BOUNDS;
  const positions = [], indices = [];
  function stripe(ax, az, bx, bz, width) {
    const scale = width / (2 * Math.hypot(bx - ax, bz - az));
    const dx = (bz - az) * scale, dz = (ax - bx) * scale;
    const i = positions.length / 3;
    positions.push(ax+dx,0,az+dz, ax-dx,0,az-dz, bx-dx,0,bz-dz, bx+dx,0,bz+dz);
    indices.push(i,i+1,i+2, i,i+2,i+3);
  }
  stripe(minX,minZ,maxX,minZ,.035); stripe(minX,maxZ,maxX,maxZ,.035);
  stripe(minX,minZ,minX,maxZ,.035); stripe(maxX,minZ,maxX,maxZ,.035);
  const rimX = 2.7, rimZ = -2.4, freeThrowZ = -.30, lane = 1.12;
  for (const x of [rimX-lane, rimX+lane]) stripe(x,minZ,x,freeThrowZ,.026);
  stripe(rimX-lane,freeThrowZ,rimX+lane,freeThrowZ,.026);
  function arc(x, z, radius, start, end) {
    let ax = x + radius * Math.sin(start), az = z + radius * Math.cos(start);
    for (let i=1; i<=64; i++) {
      const angle = start + (end-start)*i/64;
      const bx = x + radius*Math.sin(angle), bz = z + radius*Math.cos(angle);
      stripe(ax,az,bx,bz,.024); ax=bx; az=bz;
    }
  }
  arc(rimX,freeThrowZ,lane,-Math.PI/2,Math.PI/2);
  const outerRadius = 3.85;
  arc(rimX,rimZ,outerRadius,Math.asin((minX-rimX)/outerRadius),Math.asin((maxX-rimX)/outerRadius));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  const paint = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({color:0xe7dfcb, roughness:.88, side:THREE.DoubleSide}));
  paint.name = 'PracticeCourtPaint'; paint.position.y = -.002; paint.receiveShadow = true;
  scene.add(paint);
}

// Small furnishings are batched by finish and by the wall they belong to.
// All coordinates use the existing studio's metre grid, with +Y up.
export async function createStudioDetails(THREE, scene, studio, ktx) {
  paintPracticeCourt(THREE, studio, scene);
  const asset = name => new URL('./7-assets/studio-' + name + '.ktx2', import.meta.url).href;
  const textures = await Promise.all(['board', 'brick'].map(async name => {
    if (!ktx) return null;
    return ktx.loadAsync(asset(name)).catch(() => null);
  }));
  for (const texture of textures) if (texture) {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
  }
  const [proofTexture, masonryTexture] = textures;
  // This original proof is encoded with KTX row order 'rd'. PlaneGeometry
  // has its origin at the lower left, so display the printed sheet upright.
  if (proofTexture) {
    proofTexture.repeat.y = -1;
    proofTexture.offset.y = 1;
  }
  if (masonryTexture) {
    masonryTexture.wrapS = masonryTexture.wrapT = THREE.RepeatWrapping;
    masonryTexture.repeat.set(11, 6);
  }

  const root = new THREE.Group();
  root.name = 'StudioJoineryAndCourtyard';
  scene.add(root);
  const zones = {};
  for (const name of ['room', 'front', 'east', 'divider', 'court', 'exterior']) {
    const group = new THREE.Group();
    group.name = 'StudioDetails_' + name;
    zones[name] = group;
    root.add(group);
  }

  const solid = new THREE.MeshStandardMaterial({ roughness: .81 });
  const metal = new THREE.MeshStandardMaterial({ roughness: .48, metalness: .45 });
  const oak = new THREE.MeshStandardMaterial({ roughness: .64 });
  const originalOak = studio.getObjectByName('RoomDoorFrame')?.material.map;
  if (originalOak) oak.map = originalOak;
  const opal = new THREE.MeshStandardMaterial({ color: 0xffeed5, emissive: 0xffcf91, roughness: .28 });
  const outsideGlass = new THREE.MeshStandardMaterial({ color: 0x7f918b, roughness: .36, metalness: .16 });
  const litWindow = new THREE.MeshStandardMaterial({ color: 0xc5c7b5, emissive: 0xffc68f, roughness: .48 });
  const forms = {
    box: new THREE.BoxGeometry(1, 1, 1),
    tube: new THREE.CylinderGeometry(.5, .5, 1, 16),
    globe: new THREE.SphereGeometry(.5, 20, 14),
  };
  const finishes = { solid, metal, oak, opal, outsideGlass, litWindow };
  const batches = new Map();
  const tinted = new THREE.Color();
  const transform = new THREE.Object3D();

  function add(zone, form, finish, rgb, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const key = [zone, form, finish].join('/');
    if (!batches.has(key)) batches.set(key, { zone, form, finish, parts: [] });
    transform.position.set(x, y, z);
    transform.rotation.set(rx, ry, rz);
    transform.scale.set(w, h, d);
    transform.updateMatrix();
    batches.get(key).parts.push({ matrix: transform.matrix.clone(), color: rgb });
  }
  const box = (zone, finish, color, ...dims) => add(zone, 'box', finish, color, ...dims);
  const tube = (zone, finish, color, ...dims) => add(zone, 'tube', finish, color, ...dims);
  const globe = (zone, finish, color, ...dims) => add(zone, 'globe', finish, color, ...dims);
  const white = 0xffffff, iron = 0x464842, gunmetal = 0x505856;
  const wood = 0xe2d0aa, caramel = 0xbda17d, trim = 0xc8c2ad;
  function mesh(zone, name, geom, material, x, y, z, yaw = 0) {
    const object = new THREE.Mesh(geom, material);
    object.name = name;
    object.position.set(x, y, z);
    object.rotation.y = yaw;
    object.receiveShadow = zone !== 'exterior';
    zones[zone].add(object);
    return object;
  }

  // Close the open side of the set when looking out from the desk. The
  // outside camera looks into its cutaway. The high glass admits diffuse light.
  const plaster = studio.getObjectByName('ArchWindow_WallLeft')?.material ||
    new THREE.MeshStandardMaterial({ color: 0xe1dbcf, roughness: .94 });
  mesh('front', 'WorkroomFrontPlaster', new THREE.PlaneGeometry(9.72, 4.8),
    plaster, .18, 2.4, 3.52, Math.PI);
  mesh('east', 'CourtEastPlaster', new THREE.PlaneGeometry(7.59, 4.8),
    plaster, 5.03, 2.4, -.23, -Math.PI / 2);
  box('front','solid',trim, .18,.074,3.501, 9.72,.146,.035);
  box('east','solid',trim, 5.011,.074,-.23, .035,.146,7.59);

  // A bank of high workshop windows across the opposite wall. Glazing, deep
  // steel profiles, a working transom and a limestone sill have separate depth.
  box('east','metal',iron, 4.997,2.66,.54, .054,1.56,4.45);
  for (let panel=0; panel<5; panel++) {
    const z = -1.20 + panel*.87;
    box('east','outsideGlass',white, 4.956,2.65,z, .027,1.42,.804);
    box('east','metal',gunmetal, 4.924,2.91,z, .045,.037,.812);
    box('east','metal',gunmetal, 4.925,2.64,z+.418, .055,1.42,.031);
  }
  box('east','solid',0xc7c1ae, 4.922,1.85,.54, .205,.074,4.56);

  // The workroom's flat-file cabinet sits against the far wall, clear of the
  // doorway. Each wide drawing drawer has recessed reveals and two steel pulls.
  box('front','solid',0x585b50, -2.68,.087,3.285, 1.79,.17,.37);
  box('front','solid',0x7c8072, -2.68,.47,3.27, 1.95,.70,.45);
  box('front','oak',wood, -2.68,.845,3.26, 2.00,.054,.50);
  for (let i=0;i<4;i++) {
    const y=.23+i*.16;
    box('front','solid',0x98a08e, -2.68,y,3.030, 1.89,.149,.032);
    for (const x of [-3.21,-2.15]) {
      box('front','metal',gunmetal, x,y+.026,2.997, .148,.013,.037);
      for (const off of [-.064,.064]) box('front','metal',gunmetal, x+off,y+.016,3.008, .016,.027,.03);
    }
  }
  for (const [x,y,z,w,d,col,angle] of [
    [-2.42,.889,3.22,.52,.30,0xa39883,.028],
    [-2.42,.907,3.21,.50,.30,0xbba582,-.019],
    [-2.42,.928,3.21,.48,.29,0xd9d0b7,.035],
  ]) box('front','solid',col,x,y,z,w,.019,d,0,angle);

  // The pinboard, shelf and sketchbooks are fastened to the inside of the
  // front divider wing, and fade with their host wall as the camera departs.
  box('divider','oak',caramel, -.730,1.60,1.89, .043,.685,1.32);
  const paper = new THREE.MeshStandardMaterial({ color: proofTexture ? white : 0xae9e80,
    map: proofTexture, roughness: .99 });
  mesh('divider', 'WorkingDesignPinboard',new THREE.PlaneGeometry(1.276,.643),
    paper,-.755,1.60,1.89,-Math.PI/2);
  box('divider','oak',wood, -.832,1.132,1.92, .244,.034,1.45);
  for (const z of [1.38,2.46]) {
    box('divider','metal',iron,-.742,1.05,z,.023,.15,.023);
    box('divider','metal',iron,-.817,1.106,z,.172,.018,.026);
  }
  let cursor=1.49;
  for (const [thick,h,col] of [[.041,.242,0x666d67],[.033,.208,0xcdb691],[.037,.229,0x956c4d],[.042,.250,0xb6ac98],[.029,.201,0x69736d]]) {
    cursor+=thick*.5;
    box('divider','solid',col,-.835,1.151+h/2,cursor,.134,h,thick);
    box('divider','solid',0xe3dbcb,-.835,1.15+h,cursor,.123,.004,thick*.78);
    box('divider','solid',0xd7c9b3,-.905,1.184,cursor,.004,.013,thick*.62);
    cursor+=thick*.5+.004;
  }
  box('divider','solid',0x778376,-.833,1.165,2.18,.165,.028,.223,0,.08);
  box('divider','solid',0xc5b999,-.831,1.190,2.18,.161,.019,.219,0,.035);

  // The court's impact panels and bench occupy the back cove, past the usable
  // playing surface. A shadow joint separates the painted upper plaster.
  for (let i=0;i<3;i++) {
    const x=.012+i*.924;
    box('court','solid',0x6e7e70,x,.68,-3.887,.907,.965,.132);
    box('court','solid',0x798777,x,1.157,-3.815,.898,.016,.02);
  }
  box('court','oak',caramel,.934,1.195,-3.874,2.83,.060,.17);
  // Wall bars use round ash dowels in deeper side rails with metal wall shoes.
  for(const x of [-.354,.394]) {
    box('court','oak',caramel,x,1.44,-3.695,.064,2.37,.118);
    for(const y of [.43,1.43,2.46]) {
      box('court','metal',gunmetal,x,y,-3.85,.095,.062,.244);
      tube('court','metal',0x777a70,x,y,-3.627,.023,.009,.023,Math.PI/2);
    }
  }
  for (let i=0;i<9;i++) tube('court','oak',wood,.020,.485+i*.234,-3.662,.037,.741,.037,0,0,Math.PI/2);
  // Cantilevered slatted bench and its folded steel gussets.
  for (const x of [.897,1.975]) {
    box('court','metal',gunmetal,x,.349,-3.827,.049,.31,.05);
    box('court','metal',gunmetal,x,.442,-3.687,.050,.047,.323);
    box('court','metal',gunmetal,x,.352,-3.708,.038,.032,.274,-.65);
  }
  for(let i=0;i<3;i++) {
    box('court','oak',i===0?caramel:wood,1.45,.488,-3.802+i*.113,1.61,.049,.101);
  }
  tube('court','metal',0x7a8478,1.9,.61,-3.651,.076,.196,.076);
  tube('court','metal',0xa1a99e,1.9,.709,-3.651,.069,.020,.069);
  tube('court','metal',0x7a8478,1.9,.732,-3.651,.046,.044,.046);
  tube('court','solid',iron,1.9,.762,-3.651,.054,.028,.054);

  // One continuous piece of cotton lies across the seat and curls over its
  // front edge. Fine ridges catch grazing light; two woven bands end the hem.
  const path = [[-.19,.006],[-.10,.007],[-.008,.006],[.042,.004],[.059,-.004],
    [.065,-.016],[.071,-.059],[.066,-.112],[.072,-.148],[.074,-.157],[.074,-.168],
    [.075,-.178],[.075,-.188],[.075,-.202],[.074,-.217]];
  const positions=[], colors=[], indices=[], uv=[];
  const columns=24;
  for(let j=0;j<path.length;j++) for(let i=0;i<=columns;i++) {
    const u=i/columns, drape=j/(path.length-1);
    const fold=Math.sin(u*Math.PI*7+.8)*.008 + Math.sin(u*Math.PI*4)*.006;
    positions.push((u-.5)*.376, path[j][1]+fold*(1-drape*.62)+drape*.023*Math.sin(u*3.9+1),
      path[j][0]+fold*drape);
    uv.push(u,drape);
    tinted.set(j===9||j===11?0x6c7d73:0xd1cbb6).multiplyScalar(.96+.04*Math.sin(u*12));
    colors.push(tinted.r,tinted.g,tinted.b);
    if(i<columns && j<path.length-1){
      const k=j*(columns+1)+i; indices.push(k,k+columns+1,k+1,k+1,k+columns+1,k+columns+2);
    }
  }
  const towelGeo=new THREE.BufferGeometry();
  towelGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  towelGeo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  towelGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  towelGeo.setIndex(indices);towelGeo.computeVertexNormals();
  const towel=mesh('court','CottonTrainingTowel',towelGeo,new THREE.MeshStandardMaterial({
    roughness:1,vertexColors:true,side:THREE.DoubleSide}),1.13,.515,-3.595,-.075);
  towel.castShadow=true;

  // Ceramic opal sconce on a bronze neck. The scene's night light originates
  // just ahead of this shade. A high plaster cornice gives the court a ceiling line.
  box('court','metal',0x70614b,1.53,2.75,-3.954,.116,.23,.08);
  tube('court','metal',0x877459,1.53,2.75,-3.817,.044,.24,.044,Math.PI/2);
  tube('court','metal',0x877459,1.53,2.79,-3.713,.118,.052,.118);
  globe('court','opal',white,1.53,2.91,-3.713,.227,.242,.227);
  box('court','solid',0xc2b7a2, .02,4.40,-3.961,13,.19,.085);
  box('court','oak',caramel, .02,4.31,-3.913,13,.033,.128);
  box('court','solid',0xd7cbb6, .02,4.49,-3.80,13,.08,.39);
  // Skirting, returns and a high grille on the workroom's permanent back wall.
  box('room','solid',trim,-2.65,.082,-3.263,3.89,.162,.047);
  box('room','solid',trim,-4.554,.082,.07,.069,.162,6.74);
  box('room','solid',0x999886,-2.17,2.49,-3.265,.68,.21,.046);
  for(let i=0;i<6;i++) box('room','metal',0xb3b19b,-2.17,2.423+i*.026,-3.236,.625,.012,.037,.20);

  // The arch looks into an actual rear courtyard with offsets between window
  // glass, reveals, brickwork and cast sills. They do not block the sunbeam.
  const brick=new THREE.MeshStandardMaterial({color:masonryTexture?white:0xb28a70,map:masonryTexture,roughness:.98});
  mesh('exterior','CourtyardBrickFacade',new THREE.PlaneGeometry(21,9),brick,2.8,3.72,-8.9);
  for(let row=0;row<3;row++) for(let col=0;col<7;col++){
    const x=-5.73+col*2.62, y=.38+row*2.56;
    box('exterior','solid',0x83796a,x,y,-8.86,1.43,1.70,.10);
    box('exterior','metal',0x4d5550,x,y,-8.794,1.28,1.57,.07);
    box('exterior',(row+col*3)%5===2?'litWindow':'outsideGlass',white,x,y,-8.745,1.15,1.44,.024);
    box('exterior','metal',0x535c54,x,y,-8.711,.047,1.46,.037);
    box('exterior','metal',0x535c54,x,y+.28,-8.707,1.15,.047,.040);
    box('exterior','solid',0xc1b399,x,y-.86,-8.79,1.53,.098,.29);
    box('exterior','solid',0xb09b82,x,y+.87,-8.80,1.52,.100,.175);
  }

  for(const {zone,form,finish,parts} of batches.values()){
    const material=zone==='divider'?finishes[finish].clone():finishes[finish];
    const draw=new THREE.InstancedMesh(forms[form],material,parts.length);
    draw.name='Studio_'+zone+'_'+form+'_'+finish;
    parts.forEach((part,index)=>{
      draw.setMatrixAt(index,part.matrix);
      draw.setColorAt(index,tinted.set(part.color));
    });
    draw.instanceMatrix.needsUpdate=true; draw.instanceColor.needsUpdate=true;
    draw.computeBoundingSphere();
    draw.castShadow=zone==='court' && form!=='globe';
    draw.receiveShadow=zone!=='exterior';
    zones[zone].add(draw);
  }
  const dividerMaterials=zones.divider.children.map(child=>child.material);
  for(const material of dividerMaterials) material.transparent=true;

  return {
    setView(camera, dividerOpacity) {
      zones.front.visible=camera.position.z<3.5;
      zones.east.visible=camera.position.x<5.02;
      zones.divider.visible=dividerOpacity>.001;
      for(const material of dividerMaterials){
        material.opacity=dividerOpacity; material.depthWrite=dividerOpacity>.99;
      }
    },
    setTheme(dark) {
      opal.emissiveIntensity=dark?2.8:.07;
      litWindow.emissiveIntensity=dark?.68:.045;
      outsideGlass.color.set(dark?0x58625d:0x9aaea8);
      brick.color.set(dark?0x9e9284:(masonryTexture?white:0xb28a70));
    }
  };
}

