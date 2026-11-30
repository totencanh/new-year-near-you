import * as THREE from 'three';

function createRng(seed = 8088) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createMistTexture() {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = createRng(4102);

  for (let i = 0; i < 42; i++) {
    const x = 60 + rng() * (w - 120);
    const y = 45 + rng() * (h - 90);
    const rx = 50 + rng() * 95;
    const ry = 28 + rng() * 52;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
    g.addColorStop(0, `rgba(255, 245, 235, ${0.035 + rng() * 0.045})`);
    g.addColorStop(0.55, 'rgba(255, 235, 220, 0.02)');
    g.addColorStop(1, 'rgba(255, 235, 220, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.48);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.65, 'rgba(255,255,255,0.55)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGodRayTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const horiz = ctx.createLinearGradient(0, 0, w, 0);
  horiz.addColorStop(0.0, 'rgba(255,255,255,0)');
  horiz.addColorStop(0.28, 'rgba(255,255,255,0.3)');
  horiz.addColorStop(0.5, 'rgba(255,255,255,0.85)');
  horiz.addColorStop(0.72, 'rgba(255,255,255,0.3)');
  horiz.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = horiz;
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'destination-in';
  const vert = ctx.createLinearGradient(0, 0, 0, h);
  vert.addColorStop(0.0, 'rgba(255,255,255,0)');
  vert.addColorStop(0.2, 'rgba(255,255,255,0.82)');
  vert.addColorStop(0.68, 'rgba(255,255,255,0.28)');
  vert.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = vert;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftEmberTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;

  const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx - 2);
  grad.addColorStop(0.0, 'rgba(255, 246, 214, 0.95)');
  grad.addColorStop(0.2, 'rgba(255, 206, 128, 0.52)');
  grad.addColorStop(0.52, 'rgba(255, 148, 96, 0.14)');
  grad.addColorStop(1.0, 'rgba(255, 120, 80, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cx, cx - 2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMoonTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const rng = createRng(1988);

  const corona = ctx.createRadialGradient(cx, cx, 36, cx, cx, cx - 4);
  corona.addColorStop(0.0, 'rgba(255, 248, 225, 0.95)');
  corona.addColorStop(0.32, 'rgba(225, 236, 255, 0.42)');
  corona.addColorStop(0.65, 'rgba(170, 198, 255, 0.12)');
  corona.addColorStop(1.0, 'rgba(150, 185, 255, 0)');
  ctx.fillStyle = corona;
  ctx.beginPath();
  ctx.arc(cx, cx, cx - 4, 0, Math.PI * 2);
  ctx.fill();

  const moonR = 44;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cx, moonR, 0, Math.PI * 2);
  ctx.clip();

  const disc = ctx.createRadialGradient(cx - 12, cx - 12, 4, cx, cx, moonR);
  disc.addColorStop(0.0, '#fffdf4');
  disc.addColorStop(0.7, '#f2eee0');
  disc.addColorStop(1.0, '#ced6e6');
  ctx.fillStyle = disc;
  ctx.fillRect(cx - moonR, cx - moonR, moonR * 2, moonR * 2);

  for (let i = 0; i < 16; i++) {
    const mx = cx + (rng() - 0.5) * moonR * 1.4;
    const my = cx + (rng() - 0.5) * moonR * 1.4;
    const mr = 8 + rng() * 18;
    const patch = ctx.createRadialGradient(mx, my, 1, mx, my, mr);
    patch.addColorStop(0, 'rgba(155, 166, 186, 0.22)');
    patch.addColorStop(1, 'rgba(155, 166, 186, 0)');
    ctx.fillStyle = patch;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPoeticFloorTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;

  const grad = ctx.createRadialGradient(cx, cx, 8, cx, cx, cx - 10);
  grad.addColorStop(0.0, 'rgba(255, 224, 185, 0.18)');
  grad.addColorStop(0.28, 'rgba(210, 128, 102, 0.085)');
  grad.addColorStop(0.62, 'rgba(65, 22, 28, 0.03)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Backdrop3D {
  constructor() {
    this.group = new THREE.Group();
    this.theme = 'dao';
    this.nightMode = false;

    this.mistTex = createMistTexture();
    this.rayTex = createGodRayTexture();
    this.emberTex = createSoftEmberTexture();
    this.moonTex = createMoonTexture();
    this.floorTex = createPoeticFloorTexture();

    this.targetMistColor = new THREE.Color(0x9e3b52);
    this.targetRayColor = new THREE.Color(0xffc99e);
    this.targetFloorColor = new THREE.Color(0xffcfa8);

    this.initFloor();
    this.initMistLayers();
    this.initGodRays();
    this.initPoeticEmbers();
    this.initFestivalGlows();
    this.initMoon();
  }

  initFloor() {
    const geo = new THREE.PlaneGeometry(22, 22);
    this.floorMat = new THREE.MeshBasicMaterial({
      map: this.floorTex,
      color: 0xffcfa8,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const floor = new THREE.Mesh(geo, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.19;
    this.group.add(floor);
  }

  initMistLayers() {
    this.mistMat = new THREE.MeshBasicMaterial({
      map: this.mistTex,
      color: 0x9e3b52,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });

    this.mistPlanes = [];
    const geo = new THREE.PlaneGeometry(18, 7.5);
    const count = 6;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.35;
      const radius = 14 + (i % 2) * 3.2;
      const mesh = new THREE.Mesh(geo, this.mistMat);
      mesh.position.set(Math.cos(angle) * radius, -1.4 + (i % 2) * 0.9, Math.sin(angle) * radius);
      mesh.lookAt(0, -1.2, 0);
      this.group.add(mesh);
      this.mistPlanes.push({
        mesh,
        baseAngle: angle,
        radius,
        yBase: mesh.position.y,
        speed: (i % 2 === 0 ? 1 : -1) * (0.012 + (i % 3) * 0.005),
        phase: i * 1.3
      });
    }
  }

  initGodRays() {
    this.rayMat = new THREE.MeshBasicMaterial({
      map: this.rayTex,
      color: 0xffc99e,
      transparent: true,
      opacity: 0.11,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });

    this.rayPlanes = [];
    const count = 6;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.4;
      const radius = 10.8 + (i % 2) * 2.0;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 15.0), this.rayMat);
      mesh.position.set(Math.cos(angle) * radius, 2.5, Math.sin(angle) * radius);
      mesh.lookAt(0, 1.5, 0);
      mesh.rotateZ(i % 2 === 0 ? -0.32 : 0.28);
      this.group.add(mesh);
      this.rayPlanes.push({ mesh, baseAngle: angle, radius, phase: i * 1.5 });
    }
  }

  initPoeticEmbers() {
    const rng = createRng(2027);
    this.emberCount = 64;
    const positions = new Float32Array(this.emberCount * 3);
    const colors = new Float32Array(this.emberCount * 3);
    this.emberBase = [];

    const palette = [
      new THREE.Color(0xffd66b), // warm Tết gold
      new THREE.Color(0xffa94d), // warm tangerine lantern glow
      new THREE.Color(0xff8fa3)  // soft peach blossom warmth
    ];

    for (let i = 0; i < this.emberCount; i++) {
      const a = (i / this.emberCount) * Math.PI * 2 + (rng() - 0.5) * 0.25;
      const r = 7.5 + rng() * 11.5;
      const x = Math.cos(a) * r;
      const y = -2.4 + rng() * 7.0;
      const z = Math.sin(a) * r;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      this.emberBase.push({
        x,
        y,
        z,
        speed: 0.25 + rng() * 0.35,
        phase: rng() * Math.PI * 2
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.emberMat = new THREE.PointsMaterial({
      map: this.emberTex,
      size: 0.85,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.emberPoints = new THREE.Points(geo, this.emberMat);
    this.group.add(this.emberPoints);
  }

  initFestivalGlows() {
    const rng = createRng(7044);
    this.glowCount = 16;
    const positions = new Float32Array(this.glowCount * 3);
    const colors = new Float32Array(this.glowCount * 3);
    this.glowBase = [];

    const palette = [
      new THREE.Color(0xffb84d), // warm golden lantern glow
      new THREE.Color(0xff6b6b), // warm crimson Tết lantern glow
      new THREE.Color(0xffda79)  // candle gold
    ];

    for (let i = 0; i < this.glowCount; i++) {
      const a = (i / this.glowCount) * Math.PI * 2 + (rng() - 0.5) * 0.22;
      const r = 14.5 + rng() * 6.5;
      const x = Math.cos(a) * r;
      const y = -0.6 + rng() * 4.8;
      const z = Math.sin(a) * r;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      this.glowBase.push({ x, y, z, phase: rng() * Math.PI * 2 });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.festGlowMat = new THREE.PointsMaterial({
      map: this.emberTex,
      size: 2.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.festGlowPoints = new THREE.Points(geo, this.festGlowMat);
    this.group.add(this.festGlowPoints);
  }

  initMoon() {
    this.moonMat = new THREE.SpriteMaterial({
      map: this.moonTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false
    });
    this.moonSprite = new THREE.Sprite(this.moonMat);
    this.moonSprite.position.set(-7.2, 4.8, -21);
    this.moonSprite.scale.set(5.0, 5.0, 1);
    this.moonSprite.visible = false;
    this.group.add(this.moonSprite);
  }

  setMood(theme, nightMode) {
    this.theme = theme;
    this.nightMode = nightMode;

    if (nightMode) {
      this.targetMistColor.setHex(0x4a3d8f);
      this.targetRayColor.setHex(0xffd494);
      this.targetFloorColor.setHex(0xffc988);
      this.mistMat.opacity = 0.34;
      this.rayMat.opacity = 0.1;
      this.emberMat.opacity = 0.68;
      this.emberMat.size = 0.92;
      if (this.festGlowMat) this.festGlowMat.opacity = 0.48;
    } else if (theme === 'mai') {
      this.targetMistColor.setHex(0xc97b1e);
      this.targetRayColor.setHex(0xffe194);
      this.targetFloorColor.setHex(0xffd27d);
      this.mistMat.opacity = 0.38;
      this.rayMat.opacity = 0.13;
      this.emberMat.opacity = 0.54;
      this.emberMat.size = 0.85;
      if (this.festGlowMat) this.festGlowMat.opacity = 0.36;
    } else {
      this.targetMistColor.setHex(0xc43b58);
      this.targetRayColor.setHex(0xffd1a8);
      this.targetFloorColor.setHex(0xffcfa6);
      this.mistMat.opacity = 0.38;
      this.rayMat.opacity = 0.12;
      this.emberMat.opacity = 0.52;
      this.emberMat.size = 0.85;
      if (this.festGlowMat) this.festGlowMat.opacity = 0.34;
    }
  }

  update(dt, elapsed, gatherFactor) {
    const colorRate = 1 - Math.exp(-3.2 * dt);
    this.mistMat.color.lerp(this.targetMistColor, colorRate);
    this.rayMat.color.lerp(this.targetRayColor, colorRate);
    this.floorMat.color.lerp(this.targetFloorColor, colorRate);

    this.floorMat.opacity = THREE.MathUtils.lerp(0.16, 0.85, gatherFactor);

    for (const m of this.mistPlanes) {
      const a = m.baseAngle + elapsed * m.speed;
      m.mesh.position.x = Math.cos(a) * m.radius;
      m.mesh.position.z = Math.sin(a) * m.radius;
      m.mesh.position.y = m.yBase + Math.sin(elapsed * 0.25 + m.phase) * 0.25;
      m.mesh.lookAt(0, m.yBase, 0);
    }

    for (const r of this.rayPlanes) {
      const a = r.baseAngle + Math.sin(elapsed * 0.12 + r.phase) * 0.06;
      r.mesh.position.x = Math.cos(a) * r.radius;
      r.mesh.position.z = Math.sin(a) * r.radius;
    }

    const ePos = this.emberPoints.geometry.attributes.position.array;
    for (let i = 0; i < this.emberCount; i++) {
      const b = this.emberBase[i];
      ePos[i * 3] = b.x + Math.sin(elapsed * b.speed + b.phase) * 0.35;
      ePos[i * 3 + 1] = b.y + Math.cos(elapsed * b.speed * 0.8 + b.phase) * 0.28;
    }
    this.emberPoints.geometry.attributes.position.needsUpdate = true;

    if (this.festGlowPoints) {
      const gPos = this.festGlowPoints.geometry.attributes.position.array;
      for (let i = 0; i < this.glowCount; i++) {
        const b = this.glowBase[i];
        gPos[i * 3 + 1] = b.y + Math.sin(elapsed * 0.32 + b.phase) * 0.22;
      }
      this.festGlowPoints.geometry.attributes.position.needsUpdate = true;
    }

    const targetMoonOpacity = this.nightMode ? 0.92 : 0;
    this.moonMat.opacity = THREE.MathUtils.lerp(this.moonMat.opacity, targetMoonOpacity, 1 - Math.exp(-3.5 * dt));
    this.moonSprite.visible = this.moonMat.opacity > 0.02;
  }
}
