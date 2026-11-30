import * as THREE from 'three';

/**
 * Paints a lush, botanical 512x512 5-petal blossom texture with overlapping petal shadows,
 * delicate veins, and rich stamens — distinct silhouettes for Hoa Đào and Hoa Mai.
 */
function createBotanicalFlowerTexture(theme) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const isMai = theme === 'mai';

  ctx.clearRect(0, 0, size, size);

  const petals = 5;

  // Helper to trace a single organic petal path
  const tracePetal = () => {
    ctx.beginPath();
    if (isMai) {
      // Hoa Mai: narrower neck, broad rounded golden petal with gentle natural wave
      ctx.moveTo(0, -14);
      ctx.bezierCurveTo(-48, -38, -110, -118, -58, -198);
      ctx.bezierCurveTo(-24, -226, 24, -226, 58, -198);
      ctx.bezierCurveTo(110, -118, 48, -38, 0, -14);
    } else {
      // Hoa Đào: plump rounded petals with classic soft sakura/peach-blossom notch
      ctx.moveTo(0, -12);
      ctx.bezierCurveTo(-56, -34, -106, -118, -48, -196);
      ctx.bezierCurveTo(-22, -220, -8, -214, 0, -198);
      ctx.bezierCurveTo(8, -214, 22, -220, 48, -196);
      ctx.bezierCurveTo(106, -118, 56, -34, 0, -12);
    }
    ctx.closePath();
  };

  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i * Math.PI * 2) / petals - Math.PI / 2);

    // Subtle soft overlap shadow between adjacent petals for natural depth
    ctx.save();
    tracePetal();
    ctx.shadowColor = isMai ? 'rgba(130, 52, 0, 0.42)' : 'rgba(110, 8, 38, 0.36)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = isMai ? '#ffd000' : '#ff9ebb';
    ctx.fill();
    ctx.restore();

    // Rich silky gradient fill
    tracePetal();
    const grad = ctx.createRadialGradient(0, -24, 6, 0, -125, 195);
    if (isMai) {
      grad.addColorStop(0.0, '#d9480f');
      grad.addColorStop(0.16, '#f59f00');
      grad.addColorStop(0.45, '#ffd43b');
      grad.addColorStop(0.82, '#ffec70');
      grad.addColorStop(1.0, '#fff7bd');
    } else {
      grad.addColorStop(0.0, '#9e0b36');
      grad.addColorStop(0.18, '#e6396b');
      grad.addColorStop(0.48, '#ff7aa2');
      grad.addColorStop(0.82, '#ffb8ce');
      grad.addColorStop(1.0, '#ffeef4');
    }
    ctx.fillStyle = grad;
    ctx.fill();

    // Crisp soft outer edge highlight
    ctx.strokeStyle = isMai ? 'rgba(255, 250, 205, 0.65)' : 'rgba(255, 245, 248, 0.7)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Delicate botanical veins radiating smoothly inside petal
    ctx.save();
    tracePetal();
    ctx.clip();
    const veinCount = 7;
    for (let v = -3; v <= 3; v++) {
      ctx.strokeStyle = isMai ? 'rgba(210, 90, 0, 0.16)' : 'rgba(185, 20, 68, 0.14)';
      ctx.lineWidth = v === 0 ? 2.2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(v * 3, -18);
      ctx.quadraticCurveTo(v * 18, -108, v * 28, -195);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  }

  // Deep central throat glow
  const throatGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 46);
  if (isMai) {
    throatGrad.addColorStop(0, 'rgba(180, 58, 0, 0.92)');
    throatGrad.addColorStop(0.55, 'rgba(235, 110, 0, 0.45)');
    throatGrad.addColorStop(1, 'rgba(255, 180, 0, 0)');
  } else {
    throatGrad.addColorStop(0, 'rgba(145, 10, 48, 0.92)');
    throatGrad.addColorStop(0.55, 'rgba(215, 40, 88, 0.42)');
    throatGrad.addColorStop(1, 'rgba(255, 130, 165, 0)');
  }
  ctx.fillStyle = throatGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 46, 0, Math.PI * 2);
  ctx.fill();

  // Lush ring of 22 delicate stamens + golden pollen anthers
  const stamenCount = 22;
  for (let s = 0; s < stamenCount; s++) {
    const a = (s / stamenCount) * Math.PI * 2 + (s % 2) * 0.08;
    const len = 34 + (s % 3) * 14;
    const tx = cx + Math.cos(a) * len;
    const ty = cy + Math.sin(a) * len;

    ctx.strokeStyle = isMai ? 'rgba(255, 145, 0, 0.85)' : 'rgba(255, 215, 205, 0.88)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
    ctx.quadraticCurveTo(
      cx + Math.cos(a + 0.12) * len * 0.55,
      cy + Math.sin(a + 0.12) * len * 0.55,
      tx,
      ty
    );
    ctx.stroke();

    // Pollen anther bead
    ctx.fillStyle = isMai ? '#ff7b00' : '#ffd166';
    ctx.beginPath();
    ctx.arc(tx, ty, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9d6';
    ctx.beginPath();
    ctx.arc(tx - 1, ty - 1, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Central pistil dot
  ctx.fillStyle = isMai ? '#a3c940' : '#ffe599';
  ctx.beginPath();
  ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Smoothly cupped radial saucer geometry so botanical flowers have real 3D curvature
 * without angular polygon creases.
 */
function createSmoothCuppedFlowerGeometry(radius = 0.175) {
  const radialSegs = 14;
  const ringSegs = 2;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let r = 0; r <= ringSegs; r++) {
    const t = r / ringSegs;
    const rad = radius * t;
    // Gentle natural blossom cup curve
    const z = Math.pow(t, 1.8) * 0.042;
    for (let s = 0; s <= radialSegs; s++) {
      const a = (s / radialSegs) * Math.PI * 2;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      positions.push(x, y, z);
      uvs.push(0.5 + (x / (radius * 2)), 0.5 + (y / (radius * 2)));
    }
  }

  const stride = radialSegs + 1;
  for (let r = 0; r < ringSegs; r++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = r * stride + s;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const cupped = new THREE.BufferGeometry();
  cupped.setIndex(indices);
  cupped.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  cupped.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  cupped.computeVertexNormals();
  return cupped;
}

/**
 * Plump teardrop flower bud ("Nụ hoa").
 */
function create3DBudGeometry() {
  const geo = new THREE.SphereGeometry(0.032, 10, 10);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const scale = y > 0 ? 1 - y * 6.5 : 1.0;
    pos.setX(i, pos.getX(i) * Math.max(0.25, scale));
    pos.setZ(i, pos.getZ(i) * Math.max(0.25, scale));
    pos.setY(i, y * 1.45 + 0.024);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved young spring leaf pair ("Lộc non").
 */
function create3DLeafPairGeometry() {
  const positions = [];
  const colors = [];
  const indices = [];

  const leafSpecs = [
    { angle: 0.34, tilt: 0.4, scale: 1.0 },
    { angle: -0.4, tilt: 0.52, scale: 0.85 }
  ];

  leafSpecs.forEach((spec) => {
    const vOffset = positions.length / 3;
    const pts = [
      [0.0, 0.0, 0.0, 0.3, 0.58, 0.18],
      [-0.022, 0.052, 0.011, 0.42, 0.72, 0.24],
      [0.022, 0.052, 0.011, 0.42, 0.72, 0.24],
      [0.0, 0.062, 0.004, 0.36, 0.65, 0.2],
      [0.0, 0.125, -0.016, 0.56, 0.84, 0.28]
    ];

    const cosA = Math.cos(spec.angle);
    const sinA = Math.sin(spec.angle);
    for (const [lx, ly, lz, r, g, b] of pts) {
      const sx = lx * spec.scale;
      const sy = ly * spec.scale;
      const sz = lz * spec.scale + sy * spec.tilt * 0.25;
      const rx = sx * cosA - sy * sinA;
      const ry = sx * sinA + sy * cosA;
      positions.push(rx, ry, sz);
      colors.push(r, g, b);
    }

    indices.push(
      vOffset + 0, vOffset + 1, vOffset + 3,
      vOffset + 0, vOffset + 3, vOffset + 2,
      vOffset + 1, vOffset + 4, vOffset + 3,
      vOffset + 3, vOffset + 4, vOffset + 2
    );
  });

  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function createPetalTexture(theme) {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const isMai = theme === 'mai';

  const grad = ctx.createRadialGradient(cx, cy + 16, 4, cx, cy - 8, 36);
  if (isMai) {
    grad.addColorStop(0, '#ff9f1c');
    grad.addColorStop(0.45, '#ffd60a');
    grad.addColorStop(1, '#fff3b0');
  } else {
    grad.addColorStop(0, '#e6396b');
    grad.addColorStop(0.45, '#ff8fab');
    grad.addColorStop(1, '#ffe5ec');
  }

  ctx.beginPath();
  ctx.moveTo(cx, cy + 28);
  ctx.bezierCurveTo(cx - 26, cy + 10, cx - 28, cy - 22, cx, cy - 32);
  ctx.bezierCurveTo(cx + 28, cy - 22, cx + 26, cy + 10, cx, cy + 28);
  ctx.fillStyle = grad;
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 248, 214, 1)');
  grad.addColorStop(0.35, 'rgba(255, 209, 102, 0.5)');
  grad.addColorStop(1, 'rgba(255, 180, 90, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class BlossomSystem {
  constructor(anchors, leafAnchors = []) {
    this.group = new THREE.Group();
    this.anchors = anchors;
    this.leafAnchors = leafAnchors;

    this.openAnchors = anchors.filter((a) => !a.isBud);
    this.budAnchors = anchors.filter((a) => a.isBud);

    this.theme = 'dao';
    this.textures = {
      daoFlower: createBotanicalFlowerTexture('dao'),
      maiFlower: createBotanicalFlowerTexture('mai'),
      daoLoosePetal: createPetalTexture('dao'),
      maiLoosePetal: createPetalTexture('mai'),
      glow: createGlowTexture()
    };

    this.dummy = new THREE.Object3D();
    this.tempPos = new THREE.Vector3();
    this.tempQuat = new THREE.Quaternion();
    this.targetQuat = new THREE.Quaternion();

    // Hidden effects state
    this.windStrength = 0;
    this.windDir = 1;
    this.nightMode = false;
    this.nextFireworkAt = 0;

    this.initOpenBlossoms();
    this.initBuds();
    this.initYoungLeaves();
    this.initLoosePetals();
    this.initSparkles();
    this.initHiddenEffectsParticles();
  }

  initOpenBlossoms() {
    const count = this.openAnchors.length;
    const flowerGeo = createSmoothCuppedFlowerGeometry(0.175);

    this.flowerMaterial = new THREE.MeshStandardMaterial({
      map: this.textures.daoFlower,
      color: 0xffffff,
      alphaTest: 0.42,
      roughness: 0.65,
      metalness: 0.0,
      emissive: 0x6b1e38,
      emissiveIntensity: 0.42,
      side: THREE.DoubleSide
    });

    this.flowerMesh = new THREE.InstancedMesh(flowerGeo, this.flowerMaterial, count);
    this.flowerMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.flowerMesh.frustumCulled = false;
    this.group.add(this.flowerMesh);

    const tmpColor = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const shade = 0.86 + Math.random() * 0.24;
      tmpColor.setRGB(shade, shade * (0.96 + Math.random() * 0.04), shade);
      this.flowerMesh.setColorAt(i, tmpColor);
    }
    if (this.flowerMesh.instanceColor) this.flowerMesh.instanceColor.needsUpdate = true;

    this.flowerData = this.openAnchors.map((anchor) => {
      const theta = Math.random() * Math.PI * 2;
      // Wide full-screen enveloping distribution across all yaw angles without clipping camera near-plane
      const rXZ = 1.8 + Math.pow(Math.random(), 0.58) * 7.2;
      const scatterY = (Math.random() - 0.5) * 8.4 - 0.1;
      const scatterPos = new THREE.Vector3(
        Math.cos(theta) * rXZ,
        scatterY,
        Math.sin(theta) * rXZ
      );

      // Face outward & gently toward viewer so 5 petals read gracefully
      const q = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        anchor.outward.clone().add(new THREE.Vector3(
          (Math.random() - 0.5) * 0.35,
          0.15 + (Math.random() - 0.5) * 0.3,
          0.25 + (Math.random() - 0.5) * 0.35
        )).normalize()
      );
      const spin = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 0, 1),
        Math.random() * Math.PI * 2
      );
      q.multiply(spin);

      return {
        treePos: anchor.position.clone(),
        treeQuat: q,
        scatterPos,
        baseScale: anchor.scale * 1.05,
        phase: Math.random() * Math.PI * 2,
        driftSpeed: 0.4 + Math.random() * 0.55,
        tumbleAxis: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize()
      };
    });
  }

  initBuds() {
    const count = this.budAnchors.length;
    if (count === 0) return;

    const budGeo = create3DBudGeometry();
    this.budMaterial = new THREE.MeshStandardMaterial({
      color: 0xb81d48,
      roughness: 0.45,
      metalness: 0.04
    });
    this.budMesh = new THREE.InstancedMesh(budGeo, this.budMaterial, count);
    this.budMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.budMesh);

    this.budData = this.budAnchors.map((anchor) => {
      const q = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        anchor.outward.clone().add(new THREE.Vector3(0, 0.35, 0)).normalize()
      );
      return {
        pos: anchor.position.clone(),
        quat: q,
        scale: anchor.scale,
        phase: Math.random() * Math.PI * 2
      };
    });
  }

  initYoungLeaves() {
    this.leafCount = this.leafAnchors.length;
    if (this.leafCount === 0) return;

    const leafGeo = create3DLeafPairGeometry();
    this.leafMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.55,
      metalness: 0.02,
      side: THREE.DoubleSide
    });
    this.leafMesh = new THREE.InstancedMesh(leafGeo, this.leafMaterial, this.leafCount);
    this.leafMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.leafMesh);

    this.leafData = this.leafAnchors.map((la) => {
      const q = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        la.direction.clone().normalize()
      );
      const roll = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * Math.PI * 2);
      q.multiply(roll);
      return {
        pos: la.position.clone(),
        quat: q,
        scale: la.scale,
        phase: Math.random() * Math.PI * 2
      };
    });
  }

  initLoosePetals() {
    this.petalCount = 200;
    const petalGeo = new THREE.PlaneGeometry(0.095, 0.095);
    this.petalMaterial = new THREE.MeshBasicMaterial({
      map: this.textures.daoLoosePetal,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    this.petalMesh = new THREE.InstancedMesh(petalGeo, this.petalMaterial, this.petalCount);
    this.petalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.petalMesh.frustumCulled = false;
    this.group.add(this.petalMesh);

    const rawPetals = Array.from({ length: this.petalCount }, (_, idx) => {
      const a = Math.random() * Math.PI * 2;
      return {
        fallY: (Math.random() - 0.5) * 6.5,
        orbitRadius: 0.9 + Math.random() * 2.4,
        angle: a,
        speed: 0.18 + Math.random() * 0.45,
        fallSpeed: 0.28 + Math.random() * 0.42,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.52 + Math.random() * 0.58,
        keepInTreeMode: idx % 3 === 0,
        breezeLife: 0,
        rot: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 2.0,
          (Math.random() - 0.5) * 2.0,
          (Math.random() - 0.5) * 2.0
        )
      };
    });

    // Place tree-mode petals first so fist mode can cap petalMesh.count
    this.petals = [
      ...rawPetals.filter((p) => p.keepInTreeMode),
      ...rawPetals.filter((p) => !p.keepInTreeMode)
    ];
    this.treePetalCount = this.petals.filter((p) => p.keepInTreeMode).length;
  }

  initSparkles() {
    this.sparkleCount = 120;
    const positions = new Float32Array(this.sparkleCount * 3);
    this.sparkleBase = [];
    for (let i = 0; i < this.sparkleCount; i++) {
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 18;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.sparkleBase.push({ x, y, z, phase: Math.random() * Math.PI * 2 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.textures.glow,
      size: 0.1,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.sparkles = new THREE.Points(geo, mat);
    this.group.add(this.sparkles);
  }

  initHiddenEffectsParticles() {
    // 1. Distant delicate New Year's Eve spark fireworks (shown only in Night Mode)
    this.fwCount = 180;
    const fwPos = new Float32Array(this.fwCount * 3);
    const fwColors = new Float32Array(this.fwCount * 3);
    this.fwParticles = Array.from({ length: this.fwCount }, () => ({
      pos: new THREE.Vector3(0, -50, -20),
      vel: new THREE.Vector3(),
      life: 0,
      maxLife: 1
    }));
    const fwGeo = new THREE.BufferGeometry();
    fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPos, 3));
    fwGeo.setAttribute('color', new THREE.BufferAttribute(fwColors, 3));
    this.fwMat = new THREE.PointsMaterial({
      map: this.textures.glow,
      size: 0.34,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.fwPoints = new THREE.Points(fwGeo, this.fwMat);
    this.group.add(this.fwPoints);

    // 2. Golden glitter cascade when opening the hidden Golden Lì Xì
    this.goldCount = 150;
    const goldPos = new Float32Array(this.goldCount * 3);
    this.goldParticles = Array.from({ length: this.goldCount }, () => ({
      pos: new THREE.Vector3(0, -50, 0),
      vel: new THREE.Vector3(),
      life: 0,
      maxLife: 1
    }));
    const goldGeo = new THREE.BufferGeometry();
    goldGeo.setAttribute('position', new THREE.BufferAttribute(goldPos, 3));
    this.goldMat = new THREE.PointsMaterial({
      map: this.textures.glow,
      color: 0xffe066,
      size: 0.24,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.goldPoints = new THREE.Points(goldGeo, this.goldMat);
    this.group.add(this.goldPoints);

    // 3. Distant starry sky dome (visible only in Đêm Giao Thừa)
    const starCount = 140;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const elev = Math.random() * Math.PI * 0.48;
      const r = 24 + Math.random() * 10;
      starPos[i * 3] = Math.cos(a) * Math.cos(elev) * r;
      starPos[i * 3 + 1] = Math.sin(elev) * r - 1.5;
      starPos[i * 3 + 2] = Math.sin(a) * Math.cos(elev) * r;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({
      map: this.textures.glow,
      color: 0xdfe8ff,
      size: 0.16,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.starPoints = new THREE.Points(starGeo, this.starMat);
    this.starPoints.visible = false;
    this.group.add(this.starPoints);
  }

  triggerSpringBreeze(dirX = 1) {
    this.windDir = dirX >= 0 ? 1 : -1;
    this.windStrength = 1.0;
    // Kick a batch of loose petals into a flowing wind stream
    let kicked = 0;
    for (let i = 0; i < this.petals.length && kicked < 140; i++) {
      if (i % 3 === 0) {
        const p = this.petals[i];
        p.breezeLife = 1.0;
        p.breezeX = (Math.random() - 0.5) * 2.8 - this.windDir * 1.4;
        p.breezeY = 0.2 + Math.random() * 2.4;
        p.breezeZ = (Math.random() - 0.5) * 2.2;
        p.breezeVx = this.windDir * (2.8 + Math.random() * 2.6);
        p.breezeVy = -0.3 + (Math.random() - 0.35) * 0.9;
        kicked++;
      }
    }
  }

  triggerGoldenBurst() {
    for (let i = 0; i < this.goldCount; i++) {
      const p = this.goldParticles[i];
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.8 + Math.random() * 4.2;
      p.pos.set(0, 0.6, 0.4);
      p.vel.set(
        speed * Math.sin(phi) * Math.cos(theta),
        speed * Math.cos(phi) * 0.75 + 1.1,
        speed * Math.sin(phi) * Math.sin(theta)
      );
      p.life = 1.0;
      p.maxLife = 1.2 + Math.random() * 0.8;
    }
  }

  setNightMode(enabled) {
    this.nightMode = enabled;
    this.sparkles.material.opacity = enabled ? 0.42 : 0.26;
    if (this.starPoints) {
      this.starPoints.visible = enabled;
    }
    if (enabled) {
      this.launchDistantFirework();
      this.nextFireworkAt = 1.4;
    }
  }

  launchDistantFirework() {
    // Launch at most 60 particles per burst around the 360° distant sky
    const skyAngle = Math.random() * Math.PI * 2;
    const skyDist = 14 + Math.random() * 6;
    const cx = Math.cos(skyAngle) * skyDist;
    const cy = 2.0 + Math.random() * 3.0;
    const cz = Math.sin(skyAngle) * skyDist;
    const palette = [
      [1.0, 0.85, 0.35],
      [1.0, 0.55, 0.72],
      [1.0, 0.95, 0.75],
      [0.65, 0.85, 1.0]
    ];
    const col = palette[Math.floor(Math.random() * palette.length)];
    const fwColors = this.fwPoints.geometry.attributes.color.array;

    let spawned = 0;
    for (let i = 0; i < this.fwCount && spawned < 60; i++) {
      const fp = this.fwParticles[i];
      if (fp.life <= 0) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 1.7 + Math.random() * 2.4;
        fp.pos.set(cx, cy, cz);
        fp.vel.set(
          speed * Math.sin(phi) * Math.cos(theta),
          speed * Math.cos(phi),
          speed * Math.sin(phi) * Math.sin(theta)
        );
        fp.life = 1.0;
        fp.maxLife = 1.1 + Math.random() * 0.6;
        fwColors[i * 3] = col[0];
        fwColors[i * 3 + 1] = col[1];
        fwColors[i * 3 + 2] = col[2];
        spawned++;
      }
    }
    this.fwPoints.geometry.attributes.color.needsUpdate = true;
  }

  setTheme(theme) {
    this.theme = theme;
    if (theme === 'mai') {
      this.flowerMaterial.map = this.textures.maiFlower;
      this.flowerMaterial.emissive.setHex(0x7a5208);
      if (this.budMaterial) this.budMaterial.color.setHex(0x88b04b);
      this.petalMaterial.map = this.textures.maiLoosePetal;
    } else {
      this.flowerMaterial.map = this.textures.daoFlower;
      this.flowerMaterial.emissive.setHex(0x6b1e38);
      if (this.budMaterial) this.budMaterial.color.setHex(0xb81d48);
      this.petalMaterial.map = this.textures.daoLoosePetal;
    }
    this.flowerMaterial.needsUpdate = true;
    this.petalMaterial.needsUpdate = true;
  }

  update(dt, elapsed, gatherFactor) {
    const scatterFactor = 1 - gatherFactor;
    this.windStrength = Math.max(0, this.windStrength - dt * 0.75);
    const windShift = Math.sin(elapsed * 8.5) * 0.028 * this.windStrength + this.windDir * 0.065 * this.windStrength;

    for (let i = 0; i < this.flowerData.length; i++) {
      const f = this.flowerData[i];

      const floatX = Math.sin(elapsed * f.driftSpeed + f.phase) * 0.45;
      const floatY = Math.cos(elapsed * f.driftSpeed * 0.85 + f.phase) * 0.38;
      const floatZ = Math.sin(elapsed * f.driftSpeed * 0.7 + f.phase * 1.4) * 0.42;
      const treeSway = Math.sin(elapsed * 1.3 + f.treePos.x * 1.2 + f.phase) * 0.014 + windShift * Math.max(0, (f.treePos.y + 1.5) * 0.35);

      this.tempPos.set(
        THREE.MathUtils.lerp(f.scatterPos.x + floatX + this.windDir * this.windStrength * 0.65, f.treePos.x + treeSway, gatherFactor),
        THREE.MathUtils.lerp(f.scatterPos.y + floatY, f.treePos.y, gatherFactor),
        THREE.MathUtils.lerp(f.scatterPos.z + floatZ, f.treePos.z, gatherFactor)
      );

      this.targetQuat.setFromAxisAngle(f.tumbleAxis, elapsed * 0.55 + f.phase);
      this.tempQuat.copy(this.targetQuat).slerp(f.treeQuat, gatherFactor);

      this.dummy.position.copy(this.tempPos);
      this.dummy.quaternion.copy(this.tempQuat);
      this.dummy.scale.setScalar(f.baseScale * THREE.MathUtils.lerp(0.76, 1.0, gatherFactor));
      this.dummy.updateMatrix();
      this.flowerMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.flowerMesh.instanceMatrix.needsUpdate = true;

    if (this.budMesh) {
      const budVis = THREE.MathUtils.smoothstep(gatherFactor, 0.25, 0.92);
      const showBuds = budVis > 0.001;
      this.budMesh.visible = showBuds;
      if (showBuds) {
        for (let i = 0; i < this.budData.length; i++) {
          const b = this.budData[i];
          const sway = Math.sin(elapsed * 1.4 + b.phase) * 0.012 + windShift * Math.max(0, (b.pos.y + 1.5) * 0.32);
          this.dummy.position.set(b.pos.x + sway, b.pos.y, b.pos.z);
          this.dummy.quaternion.copy(b.quat);
          this.dummy.scale.setScalar(b.scale * budVis);
          this.dummy.updateMatrix();
          this.budMesh.setMatrixAt(i, this.dummy.matrix);
        }
        this.budMesh.instanceMatrix.needsUpdate = true;
      }
    }

    if (this.leafMesh) {
      const leafVis = THREE.MathUtils.smoothstep(gatherFactor, 0.3, 0.95);
      const showLeaves = leafVis > 0.001;
      this.leafMesh.visible = showLeaves;
      if (showLeaves) {
        for (let i = 0; i < this.leafCount; i++) {
          const l = this.leafData[i];
          const sway = Math.sin(elapsed * 1.7 + l.phase) * 0.016 + windShift * Math.max(0, (l.pos.y + 1.5) * 0.36);
          this.dummy.position.set(l.pos.x + sway, l.pos.y, l.pos.z);
          this.dummy.quaternion.copy(l.quat);
          this.dummy.scale.setScalar(l.scale * leafVis);
          this.dummy.updateMatrix();
          this.leafMesh.setMatrixAt(i, this.dummy.matrix);
        }
        this.leafMesh.instanceMatrix.needsUpdate = true;
      }
    }

    let hasActiveBreeze = false;
    if (scatterFactor <= 0.01) {
      for (let i = this.treePetalCount; i < this.petalCount; i++) {
        if (this.petals[i].breezeLife > 0) {
          hasActiveBreeze = true;
          break;
        }
      }
    }
    const activePetalCount = scatterFactor <= 0.01 && !hasActiveBreeze ? this.treePetalCount : this.petalCount;
    this.petalMesh.count = activePetalCount;

    for (let i = 0; i < activePetalCount; i++) {
      const p = this.petals[i];
      p.angle += dt * p.speed * (0.25 + scatterFactor * 0.75);
      p.fallY -= dt * p.fallSpeed * (0.5 + gatherFactor * 0.35);
      if (p.fallY < -3.5) {
        p.fallY = 3.8;
      }

      if (p.breezeLife > 0) {
        p.breezeLife = Math.max(0, p.breezeLife - dt * 0.42);
        p.breezeX += p.breezeVx * dt;
        p.breezeY += p.breezeVy * dt;
        p.breezeVx *= Math.exp(-0.65 * dt);
        this.dummy.position.set(p.breezeX, p.breezeY, p.breezeZ);
      } else {
        const treeR = p.orbitRadius + Math.sin(elapsed * 0.8 + p.swayPhase) * 0.35;
        const tx = Math.cos(p.angle) * treeR;
        const ty = p.fallY;
        const tz = Math.sin(p.angle) * treeR;

        const openR = p.orbitRadius * 2.5 + 1.5;
        const ox = Math.cos(p.angle * 0.65 + p.swayPhase) * openR;
        const oy = p.fallY * 1.32 + Math.sin(elapsed + p.swayPhase) * 0.42;
        const oz = Math.sin(p.angle * 0.65 + p.swayPhase) * openR;

        this.dummy.position.set(
          THREE.MathUtils.lerp(ox, tx, gatherFactor),
          THREE.MathUtils.lerp(oy, ty, gatherFactor),
          THREE.MathUtils.lerp(oz, tz, gatherFactor)
        );
      }

      p.rot.x += p.rotVel.x * dt * (1 + this.windStrength * 2);
      p.rot.y += p.rotVel.y * dt * (1 + this.windStrength * 2);
      p.rot.z += p.rotVel.z * dt;
      this.dummy.rotation.copy(p.rot);

      const breezeActive = p.breezeLife > 0 ? Math.sin(p.breezeLife * Math.PI) : 0;
      const visScale = Math.max(p.keepInTreeMode ? 1.0 : scatterFactor, breezeActive);
      this.dummy.scale.setScalar(p.scale * visScale * (0.8 + 0.25 * scatterFactor));
      this.dummy.updateMatrix();
      this.petalMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.petalMesh.instanceMatrix.needsUpdate = true;

    const spPos = this.sparkles.geometry.attributes.position.array;
    for (let i = 0; i < this.sparkleCount; i++) {
      const b = this.sparkleBase[i];
      spPos[i * 3] = b.x + Math.sin(elapsed * 0.4 + b.phase) * 0.25;
      spPos[i * 3 + 1] = b.y + Math.cos(elapsed * 0.55 + b.phase) * 0.3;
      spPos[i * 3 + 2] = b.z + Math.sin(elapsed * 0.35 + b.phase * 1.5) * 0.25;
    }
    this.sparkles.geometry.attributes.position.needsUpdate = true;

    // Distant Night Mode fireworks update
    if (this.nightMode) {
      this.nextFireworkAt -= dt;
      if (this.nextFireworkAt <= 0) {
        this.launchDistantFirework();
        this.nextFireworkAt = 1.9 + Math.random() * 1.4;
      }
    }
    const fwArr = this.fwPoints.geometry.attributes.position.array;
    let maxFwLife = 0;
    for (let i = 0; i < this.fwCount; i++) {
      const fp = this.fwParticles[i];
      if (fp.life > 0) {
        fp.life = Math.max(0, fp.life - dt / fp.maxLife);
        fp.pos.addScaledVector(fp.vel, dt);
        fp.vel.multiplyScalar(Math.exp(-1.5 * dt));
        fp.vel.y -= 0.75 * dt;
        maxFwLife = Math.max(maxFwLife, fp.life);
        fwArr[i * 3] = fp.pos.x;
        fwArr[i * 3 + 1] = fp.pos.y;
        fwArr[i * 3 + 2] = fp.pos.z;
      } else {
        fwArr[i * 3 + 1] = -50;
      }
    }
    this.fwPoints.visible = maxFwLife > 0;
    if (maxFwLife > 0) {
      this.fwPoints.geometry.attributes.position.needsUpdate = true;
      this.fwMat.opacity = maxFwLife * 0.85;
    }

    // Golden Lì Xì glitter cascade
    const goldArr = this.goldPoints.geometry.attributes.position.array;
    let maxGoldLife = 0;
    for (let i = 0; i < this.goldCount; i++) {
      const gp = this.goldParticles[i];
      if (gp.life > 0) {
        gp.life = Math.max(0, gp.life - dt / gp.maxLife);
        gp.pos.addScaledVector(gp.vel, dt);
        gp.vel.multiplyScalar(Math.exp(-1.2 * dt));
        gp.vel.y -= 1.4 * dt;
        maxGoldLife = Math.max(maxGoldLife, gp.life);
        goldArr[i * 3] = gp.pos.x;
        goldArr[i * 3 + 1] = gp.pos.y;
        goldArr[i * 3 + 2] = gp.pos.z;
      } else {
        goldArr[i * 3 + 1] = -50;
      }
    }
    this.goldPoints.visible = maxGoldLife > 0;
    if (maxGoldLife > 0) {
      this.goldPoints.geometry.attributes.position.needsUpdate = true;
      this.goldMat.opacity = maxGoldLife * 0.95;
    }
  }
}
