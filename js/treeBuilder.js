import * as THREE from 'three';

function createRng(seed = 2026) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates high-detail 1024x1024 bark diffuse + height-derived normalMap + roughnessMap
 * with realistic peach/apricot fissures, flaky bark plates, horizontal lenticels, and moss flecks.
 */
function createDetailedBarkTextures() {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hCtx = heightCanvas.getContext('2d');

  // Rich aged wood base
  cCtx.fillStyle = '#472c22';
  cCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = '#808080';
  hCtx.fillRect(0, 0, size, size);

  const rng = createRng(5150);

  // Broad vertical bark plates & ridges
  for (let i = 0; i < 650; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = 55 + rng() * 210;
    const thickness = 1.6 + rng() * 6.5;
    const isCrevice = rng() > 0.45;

    cCtx.strokeStyle = isCrevice
      ? `rgba(22, 11, 8, ${0.28 + rng() * 0.45})`
      : `rgba(128, 86, 66, ${0.18 + rng() * 0.32})`;
    cCtx.lineWidth = thickness;
    cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.bezierCurveTo(
      x + (rng() - 0.5) * 22,
      y + len * 0.33,
      x + (rng() - 0.5) * 22,
      y + len * 0.66,
      x + (rng() - 0.5) * 16,
      y + len
    );
    cCtx.stroke();

    hCtx.strokeStyle = isCrevice
      ? `rgba(20, 20, 20, ${0.35 + rng() * 0.45})`
      : `rgba(235, 235, 235, ${0.28 + rng() * 0.4})`;
    hCtx.lineWidth = thickness;
    hCtx.lineCap = 'round';
    hCtx.beginPath();
    hCtx.moveTo(x, y);
    hCtx.bezierCurveTo(
      x + (rng() - 0.5) * 22,
      y + len * 0.33,
      x + (rng() - 0.5) * 22,
      y + len * 0.66,
      x + (rng() - 0.5) * 16,
      y + len
    );
    hCtx.stroke();
  }

  // Fine peeling bark grain
  for (let i = 0; i < 1100; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = 14 + rng() * 55;
    cCtx.strokeStyle = rng() > 0.5 ? 'rgba(155, 112, 88, 0.16)' : 'rgba(18, 9, 6, 0.24)';
    cCtx.lineWidth = 1.0 + rng() * 1.4;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + (rng() - 0.5) * 6, y + len);
    cCtx.stroke();
  }

  // Horizontal lenticels (characteristic of Prunus / peach & apricot trunks)
  for (let i = 0; i < 220; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const lw = 12 + rng() * 34;
    cCtx.strokeStyle = 'rgba(165, 118, 92, 0.34)';
    cCtx.lineWidth = 2.0;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.quadraticCurveTo(x + lw * 0.5, y - 2 + rng() * 4, x + lw, y);
    cCtx.stroke();

    hCtx.strokeStyle = 'rgba(220, 220, 220, 0.45)';
    hCtx.lineWidth = 2.2;
    hCtx.beginPath();
    hCtx.moveTo(x, y);
    hCtx.quadraticCurveTo(x + lw * 0.5, y - 2 + rng() * 4, x + lw, y);
    hCtx.stroke();
  }

  // Organic wood knots / eyes ("Mắt cây")
  for (let i = 0; i < 16; i++) {
    const kx = rng() * size;
    const ky = rng() * size;
    const kr = 10 + rng() * 18;
    const g = cCtx.createRadialGradient(kx, ky, 1, kx, ky, kr);
    g.addColorStop(0, 'rgba(20, 10, 7, 0.8)');
    g.addColorStop(0.55, 'rgba(110, 72, 54, 0.45)');
    g.addColorStop(1, 'rgba(71, 44, 34, 0)');
    cCtx.fillStyle = g;
    cCtx.beginPath();
    cCtx.ellipse(kx, ky, kr * 0.75, kr * 1.3, 0, 0, Math.PI * 2);
    cCtx.fill();

    const hg = hCtx.createRadialGradient(kx, ky, 1, kx, ky, kr);
    hg.addColorStop(0, 'rgba(20, 20, 20, 0.75)');
    hg.addColorStop(0.5, 'rgba(230, 230, 230, 0.5)');
    hg.addColorStop(1, 'rgba(128, 128, 128, 0)');
    hCtx.fillStyle = hg;
    hCtx.beginPath();
    hCtx.ellipse(kx, ky, kr * 0.75, kr * 1.3, 0, 0, Math.PI * 2);
    hCtx.fill();
  }

  // Lichen & moss flecks
  for (let i = 0; i < 65; i++) {
    const mx = rng() * size;
    const my = rng() * size;
    const mr = 5 + rng() * 18;
    const moss = cCtx.createRadialGradient(mx, my, 1, mx, my, mr);
    moss.addColorStop(0, 'rgba(92, 120, 66, 0.38)');
    moss.addColorStop(1, 'rgba(92, 120, 66, 0)');
    cCtx.fillStyle = moss;
    cCtx.beginPath();
    cCtx.arc(mx, my, mr, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Convert height canvas -> tangent-space normal map via Sobel filter
  const hData = hCtx.getImageData(0, 0, size, size).data;
  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nCtx = normalCanvas.getContext('2d');
  const nImg = nCtx.createImageData(size, size);
  const nData = nImg.data;
  const strength = 2.6;

  const sampleH = (x, y) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return hData[(wy * size + wx) * 4] / 255;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = sampleH(x - 1, y - 1);
      const t = sampleH(x, y - 1);
      const tr = sampleH(x + 1, y - 1);
      const l = sampleH(x - 1, y);
      const r = sampleH(x + 1, y);
      const bl = sampleH(x - 1, y + 1);
      const b = sampleH(x, y + 1);
      const br = sampleH(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);

      const idx = (y * size + x) * 4;
      nData[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      nData[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      nData[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      nData[idx + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 4);
  map.colorSpace = THREE.SRGBColorSpace;

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(2, 4);

  return { map, normalMap };
}

function createMossTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  // Rich dark organic potting soil base
  ctx.fillStyle = '#241811';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(9911);
  // Subtle mossy patches & soil crumbs
  for (let i = 0; i < 2200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.8 + rng() * 3.0;
    const tones = ['#2e2017', '#1a110c', '#3c2a1d', '#3a4a23', '#495c2b', '#2c381a'];
    ctx.fillStyle = tones[Math.floor(rng() * tones.length)];
    ctx.globalAlpha = 0.35 + rng() * 0.45;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCeramicGlazeTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  // Neutral ivory-stoneware base tinted by potMaterial.color
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, '#c8c4c0');
  grad.addColorStop(0.18, '#ebe6e1');
  grad.addColorStop(0.55, '#d8d2cc');
  grad.addColorStop(0.88, '#a89f98');
  grad.addColorStop(1.0, '#786e67');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(3319);
  for (let i = 0; i < 900; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.6 + rng() * 1.8;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(30,15,10,0.12)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStageHaloTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const grad = ctx.createRadialGradient(cx, cx, 12, cx, cx, cx);
  grad.addColorStop(0.0, 'rgba(5, 2, 3, 0.78)');
  grad.addColorStop(0.45, 'rgba(8, 3, 4, 0.42)');
  grad.addColorStop(0.78, 'rgba(8, 3, 4, 0.1)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a high-segment, organically gnarled, smoothly collared branch tube.
 */
function createOrganicBranchGeometry(curve, tubularSegments, radiusStart, radiusEnd, radialSegments = 14, seed = 1) {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const rng = createRng(seed);

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  const knotPhase1 = rng() * Math.PI * 2;
  const knotPhase2 = rng() * Math.PI * 2;

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, P);

    // Smooth flared branch collar where limb meets parent trunk/branch
    const collar = u < 0.16 ? 1 + 0.28 * Math.pow(1 - u / 0.16, 2) : 1;
    const knot = 1 + 0.065 * Math.sin(u * Math.PI * 4.5 + knotPhase1) + 0.04 * Math.cos(u * Math.PI * 9 + knotPhase2);
    const baseRadius = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(u, 0.76)) * collar * knot;

    const normal = frames.normals[i];
    const binormal = frames.binormals[i];

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      // Subtle twisted wood fluting along trunk/limbs
      const flute = 1 + 0.055 * Math.sin(v * 3 + u * 7 + knotPhase1) + 0.03 * Math.cos(v * 5 - u * 4);
      const radius = baseRadius * flute;

      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      N.x = cos * normal.x + sin * binormal.x;
      N.y = cos * normal.y + sin * binormal.y;
      N.z = cos * normal.z + sin * binormal.z;
      N.normalize();

      vertex.x = P.x + radius * N.x;
      vertex.y = P.y + radius * N.y;
      vertex.z = P.z + radius * N.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(N.x, N.y, N.z);
      uvs.push(j / radialSegments, u * 3);
    }
  }

  for (let j = 1; j <= tubularSegments; j++) {
    for (let i = 1; i <= radialSegments; i++) {
      const a = (radialSegments + 1) * (j - 1) + (i - 1);
      const b = (radialSegments + 1) * j + (i - 1);
      const c = (radialSegments + 1) * j + i;
      const d = (radialSegments + 1) * (j - 1) + i;

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Merges an array of indexed BufferGeometries sharing position/normal/uv attributes
 * into a single BufferGeometry so static branches render in one draw call.
 */
function mergeWoodGeometries(geometries) {
  let totalVerts = 0;
  let totalIndices = 0;
  for (const g of geometries) {
    totalVerts += g.attributes.position.count;
    totalIndices += g.index.count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;
  for (const g of geometries) {
    const pos = g.attributes.position.array;
    const norm = g.attributes.normal.array;
    const uv = g.attributes.uv.array;
    const idx = g.index.array;
    const vertCount = g.attributes.position.count;

    positions.set(pos, vOffset * 3);
    normals.set(norm, vOffset * 3);
    uvs.set(uv, vOffset * 2);

    for (let k = 0; k < idx.length; k++) {
      indices[iOffset + k] = idx[k] + vOffset;
    }

    vOffset += vertCount;
    iOffset += idx.length;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

export class BonsaiTree {
  constructor() {
    this.group = new THREE.Group();
    this.woodGroup = new THREE.Group();
    this.potGroup = new THREE.Group();
    this.group.add(this.potGroup);
    this.group.add(this.woodGroup);

    this.flowerAnchors = [];
    this.leafAnchors = [];
    this.lixiAnchors = [];

    const bark = createDetailedBarkTextures();
    this.woodMaterial = new THREE.MeshStandardMaterial({
      map: bark.map,
      normalMap: bark.normalMap,
      normalScale: new THREE.Vector2(1.25, 1.25),
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.02,
      transparent: true,
      opacity: 1
    });

    this.potMaterial = new THREE.MeshStandardMaterial({
      map: createCeramicGlazeTexture(),
      color: 0x733223,
      roughness: 0.34,
      metalness: 0.08,
      transparent: true,
      opacity: 1
    });

    this.mossMaterial = new THREE.MeshStandardMaterial({
      map: createMossTexture(),
      roughness: 0.98,
      metalness: 0.0,
      transparent: true,
      opacity: 1
    });

    this.stageHaloMaterial = new THREE.MeshBasicMaterial({
      map: createStageHaloTexture(),
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });

    this.buildPotAndStand();
    this.buildBranches();
  }

  buildPotAndStand() {
    // Classic wide-lipped Vietnamese Tết stoneware pot with subtle ribbed shoulder
    const profile = [
      new THREE.Vector2(0.0, -3.16),
      new THREE.Vector2(0.92, -3.16),
      new THREE.Vector2(0.98, -3.09),
      new THREE.Vector2(1.16, -2.86),
      new THREE.Vector2(1.36, -2.56),
      new THREE.Vector2(1.42, -2.44),
      new THREE.Vector2(1.40, -2.40),
      new THREE.Vector2(1.46, -2.35),
      new THREE.Vector2(1.44, -2.31),
      new THREE.Vector2(1.56, -2.24),
      new THREE.Vector2(1.55, -2.18),
      new THREE.Vector2(1.38, -2.18),
      new THREE.Vector2(1.32, -2.26),
      new THREE.Vector2(0.0, -2.26)
    ];
    const potGeo = new THREE.LatheGeometry(profile, 48);
    this.potGroup.add(new THREE.Mesh(potGeo, this.potMaterial));

    const soilGeo = new THREE.SphereGeometry(1.34, 32, 12, 0, Math.PI * 2, 0, Math.PI * 0.35);
    const soilMesh = new THREE.Mesh(soilGeo, this.mossMaterial);
    soilMesh.scale.set(1, 0.11, 1);
    soilMesh.position.y = -2.36;
    this.potGroup.add(soilMesh);

    const haloGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const haloMesh = new THREE.Mesh(haloGeo, this.stageHaloMaterial);
    haloMesh.rotation.x = -Math.PI / 2;
    haloMesh.position.y = -3.175;
    this.potGroup.add(haloMesh);
  }

  buildBranches() {
    const rng = createRng(7741);
    const woodGeos = [];

    // Sturdy gnarled trunk rising gently through the center like a traditional Tết tree
    const trunkPoints = [
      new THREE.Vector3(-0.04, -2.28, 0.02),
      new THREE.Vector3(-0.14, -1.78, 0.06),
      new THREE.Vector3(0.04, -1.16, 0.02),
      new THREE.Vector3(-0.08, -0.45, -0.04),
      new THREE.Vector3(0.07, 0.32, 0.04),
      new THREE.Vector3(-0.04, 1.05, 0.02),
      new THREE.Vector3(0.02, 1.68, -0.02),
      new THREE.Vector3(0.0, 2.12, 0.0)
    ];

    const trunkCurve = new THREE.CatmullRomCurve3(trunkPoints, false, 'catmullrom', 0.45);
    const trunkGeo = createOrganicBranchGeometry(trunkCurve, 64, 0.25, 0.036, 18, 101);
    woodGeos.push(trunkGeo);

    // Thick gnarled root base ("gốc bệ") gripping visibly onto the soil
    const rootAngles = [0.15, 0.95, 1.8, 2.65, 3.45, 4.3, 5.1, 5.75];
    rootAngles.forEach((ang, idx) => {
      const start = new THREE.Vector3(-0.04 + Math.cos(ang) * 0.14, -2.04, 0.02 + Math.sin(ang) * 0.14);
      const mid = new THREE.Vector3(
        Math.cos(ang) * 0.42,
        -2.12 + (rng() - 0.5) * 0.05,
        Math.sin(ang) * 0.42
      );
      const end = new THREE.Vector3(Math.cos(ang + 0.14) * 0.78, -2.26, Math.sin(ang + 0.14) * 0.78);
      const rootCurve = new THREE.CatmullRomCurve3([start, mid, end]);
      const rootGeo = createOrganicBranchGeometry(rootCurve, 14, 0.105, 0.015, 10, 200 + idx);
      woodGeos.push(rootGeo);
    });

    // 4-tier 360° radiating Tết centerpiece canopy: wide lush base tapering to rounded apex
    const tiers = [
      // Tier 1: Wide sweeping lower skirt
      { tMin: 0.27, tMax: 0.38, count: 5, reachMin: 2.05, reachMax: 2.55, liftMin: 0.38, liftMax: 0.72, r0: 0.072, r1: 0.014, angleOffset: 0.2 },
      // Tier 2: Full mid-lower layer
      { tMin: 0.44, tMax: 0.57, count: 4, reachMin: 1.55, reachMax: 1.98, liftMin: 0.52, liftMax: 0.85, r0: 0.06, r1: 0.013, angleOffset: 0.75 },
      // Tier 3: Mid-upper layer
      { tMin: 0.63, tMax: 0.76, count: 4, reachMin: 1.05, reachMax: 1.4, liftMin: 0.52, liftMax: 0.82, r0: 0.048, r1: 0.011, angleOffset: 1.3 },
      // Tier 4: Crown apex dome
      { tMin: 0.83, tMax: 0.96, count: 3, reachMin: 0.48, reachMax: 0.76, liftMin: 0.46, liftMax: 0.68, r0: 0.036, r1: 0.008, angleOffset: 0.45 }
    ];

    const blossomCurves = [];
    let branchIdx = 0;

    tiers.forEach((tier) => {
      for (let b = 0; b < tier.count; b++) {
        const idx = branchIdx++;
        const t = THREE.MathUtils.lerp(tier.tMin, tier.tMax, b / Math.max(1, tier.count - 1)) + (rng() - 0.5) * 0.03;
        const origin = trunkCurve.getPointAt(THREE.MathUtils.clamp(t, 0.24, 0.98));

        const az = tier.angleOffset + (b / tier.count) * Math.PI * 2 + (rng() - 0.5) * 0.35;
        const dirX = Math.cos(az);
        const dirZ = Math.sin(az);
        const reach = THREE.MathUtils.lerp(tier.reachMin, tier.reachMax, rng());
        const lift = THREE.MathUtils.lerp(tier.liftMin, tier.liftMax, rng());

        const p1 = origin.clone().add(new THREE.Vector3(dirX * reach * 0.34, lift * 0.32, dirZ * reach * 0.34));
        const p2 = origin.clone().add(new THREE.Vector3(dirX * reach * 0.7, lift * 0.64 + (rng() - 0.5) * 0.12, dirZ * reach * 0.7));
        const p3 = origin.clone().add(new THREE.Vector3(dirX * reach, lift, dirZ * reach));

        const curve = new THREE.CatmullRomCurve3([origin, p1, p2, p3], false, 'catmullrom', 0.45);
        const geo = createOrganicBranchGeometry(curve, 24, tier.r0, tier.r1, 10, 300 + idx);
        woodGeos.push(geo);

        blossomCurves.push({ curve, minU: 0.24, maxU: 1.0, radius: tier.r1 * 1.25 });

        if (idx % 2 === 0 && this.lixiAnchors.length < 15) {
          this.lixiAnchors.push(curve.getPointAt(0.58 + rng() * 0.28).clone());
        }

        const secCount = tier.reachMax > 1.8 ? 4 : 3;
        for (let s = 0; s < secCount; s++) {
          const st = THREE.MathUtils.clamp(0.24 + (s / Math.max(1, secCount - 0.5)) * 0.62 + (rng() - 0.5) * 0.06, 0.2, 0.9);
          const sOrigin = curve.getPointAt(st);
          const tangent = curve.getTangentAt(st).normalize();
          const sideSign = (s + idx) % 2 === 0 ? 1 : -1;
          const sDir = tangent
            .clone()
            .applyAxisAngle(new THREE.Vector3(0, 1, 0), sideSign * (0.38 + rng() * 0.48))
            .add(new THREE.Vector3((rng() - 0.5) * 0.22, 0.24 + rng() * 0.34, (rng() - 0.5) * 0.22))
            .normalize();

          const sLen = (0.42 + rng() * 0.36) * (0.65 + reach * 0.18);
          const sMid = sOrigin
            .clone()
            .addScaledVector(sDir, sLen * 0.48)
            .add(new THREE.Vector3((rng() - 0.5) * 0.1, 0.08 + rng() * 0.08, (rng() - 0.5) * 0.1));
          const sEnd = sOrigin.clone().addScaledVector(sDir, sLen);

          const sCurve = new THREE.CatmullRomCurve3([sOrigin, sMid, sEnd]);
          const localR = THREE.MathUtils.lerp(tier.r0, tier.r1, st);
          const sGeo = createOrganicBranchGeometry(sCurve, 12, localR * 0.58, 0.008, 7, 500 + idx * 10 + s);
          woodGeos.push(sGeo);
          blossomCurves.push({ curve: sCurve, minU: 0.12, maxU: 1.0, radius: 0.018 });

          if (s === 1 && idx % 3 === 1 && this.lixiAnchors.length < 18) {
            this.lixiAnchors.push(sCurve.getPointAt(0.68).clone());
          }

          for (let tw = 0; tw < 3; tw++) {
            const tt = THREE.MathUtils.clamp(0.24 + tw * 0.33 + (rng() - 0.5) * 0.06, 0.18, 0.92);
            const tOrigin = sCurve.getPointAt(tt);
            const tDir = sDir
              .clone()
              .add(new THREE.Vector3((rng() - 0.5) * 0.85, 0.24 + rng() * 0.42, (rng() - 0.5) * 0.85))
              .normalize();
            const tLen = 0.28 + rng() * 0.32;
            const tMid = tOrigin.clone().addScaledVector(tDir, tLen * 0.52).add(new THREE.Vector3(0, 0.05, 0));
            const tEnd = tOrigin.clone().addScaledVector(tDir, tLen);

            const tCurve = new THREE.CatmullRomCurve3([tOrigin, tMid, tEnd]);
            const tGeo = createOrganicBranchGeometry(tCurve, 7, 0.012, 0.004, 5, 900 + idx * 30 + s * 5 + tw);
            woodGeos.push(tGeo);
            blossomCurves.push({ curve: tCurve, minU: 0.08, maxU: 1.0, radius: 0.01 });

            const leafPos = tCurve.getPointAt(0.84 + rng() * 0.16);
            this.leafAnchors.push({
              position: leafPos,
              direction: tDir.clone(),
              scale: 0.68 + rng() * 0.48
            });
          }
        }
      }
    });

    this.woodGroup.add(new THREE.Mesh(mergeWoodGeometries(woodGeos), this.woodMaterial));

    // ~640 balanced flower anchors so canopy breathes without visual clutter
    const totalAnchors = 640;
    let created = 0;
    while (created < totalAnchors) {
      const picked = blossomCurves[Math.floor(rng() * blossomCurves.length)];
      const u = THREE.MathUtils.lerp(picked.minU, picked.maxU, Math.pow(rng(), 0.72));
      const nodePos = picked.curve.getPointAt(u);
      const tangent = picked.curve.getTangentAt(u).normalize();

      const clusterSize = Math.min(2 + Math.floor(rng() * 2), totalAnchors - created);
      for (let c = 0; c < clusterSize; c++) {
        const radialAngle = rng() * Math.PI * 2;
        const ortho1 = new THREE.Vector3(-tangent.z, tangent.y, tangent.x).normalize();
        const ortho2 = new THREE.Vector3().crossVectors(tangent, ortho1).normalize();
        const radialDir = ortho1
          .clone()
          .multiplyScalar(Math.cos(radialAngle))
          .addScaledVector(ortho2, Math.sin(radialAngle))
          .add(new THREE.Vector3(0, 0.25, 0))
          .normalize();

        const offsetDist = picked.radius + 0.02 + rng() * 0.075;
        const pos = nodePos.clone().addScaledVector(radialDir, offsetDist);
        pos.addScaledVector(tangent, (rng() - 0.5) * 0.09);

        this.flowerAnchors.push({
          position: pos,
          outward: radialDir.clone(),
          scale: 0.56 + rng() * 0.56,
          // ~83% open blossoms + ~17% natural unopened buds
          isBud: rng() > 0.83
        });
        created++;
      }
    }

    while (this.leafAnchors.length < 200) {
      const picked = blossomCurves[Math.floor(rng() * blossomCurves.length)];
      const u = THREE.MathUtils.lerp(0.5, 1.0, rng());
      const pos = picked.curve.getPointAt(u);
      const dir = picked.curve.getTangentAt(u).normalize();
      this.leafAnchors.push({
        position: pos,
        direction: dir,
        scale: 0.6 + rng() * 0.5
      });
    }
  }

  setTheme(theme) {
    if (theme === 'mai') {
      this.woodMaterial.color.setHex(0xe5d0be);
      this.potMaterial.color.setHex(0x753322);
    } else {
      this.woodMaterial.color.setHex(0xd8bfb8);
      this.potMaterial.color.setHex(0x632524);
    }
  }

  updateVisibility(gatherFactor) {
    const smooth = THREE.MathUtils.smoothstep(gatherFactor, 0.15, 0.92);
    this.woodMaterial.opacity = smooth;
    this.potMaterial.opacity = smooth;
    this.mossMaterial.opacity = smooth;
    this.stageHaloMaterial.opacity = smooth * 0.92;

    const s = 0.75 + 0.25 * smooth;
    this.group.scale.setScalar(s);
    this.group.visible = smooth > 0.02;
  }
}
