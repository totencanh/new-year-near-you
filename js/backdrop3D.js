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
    g.addColorStop(0, `rgba(255, 245, 235, ${0.04 + rng() * 0.055})`);
    g.addColorStop(0.55, 'rgba(255, 235, 220, 0.025)');
    g.addColorStop(1, 'rgba(255, 235, 220, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Soft edge mask so plane edges are completely invisible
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

  // Horizontal bell-curve across beam width
  const horiz = ctx.createLinearGradient(0, 0, w, 0);
  horiz.addColorStop(0.0, 'rgba(255,255,255,0)');
  horiz.addColorStop(0.28, 'rgba(255,255,255,0.35)');
  horiz.addColorStop(0.5, 'rgba(255,255,255,0.9)');
  horiz.addColorStop(0.72, 'rgba(255,255,255,0.35)');
  horiz.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = horiz;
  ctx.fillRect(0, 0, w, h);

  // Vertical soft fade from top source down into scene
  ctx.globalCompositeOperation = 'destination-in';
  const vert = ctx.createLinearGradient(0, 0, 0, h);
  vert.addColorStop(0.0, 'rgba(255,255,255,0)');
  vert.addColorStop(0.18, 'rgba(255,255,255,0.85)');
  vert.addColorStop(0.65, 'rgba(255,255,255,0.32)');
  vert.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = vert;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOutOfFocusLanternTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;

  // Outer crimson-amber shallow-DOF bloom
  const outer = ctx.createRadialGradient(cx, cx, 4, cx, cx, cx - 2);
  outer.addColorStop(0.0, 'rgba(255, 224, 150, 0.92)');
  outer.addColorStop(0.24, 'rgba(255, 145, 72, 0.62)');
  outer.addColorStop(0.52, 'rgba(218, 46, 54, 0.28)');
  outer.addColorStop(0.8, 'rgba(180, 22, 42, 0.08)');
  outer.addColorStop(1.0, 'rgba(180, 22, 42, 0)');
  ctx.fillStyle = outer;
  ctx.beginPath();
  ctx.arc(cx, cx, cx - 2, 0, Math.PI * 2);
  ctx.fill();

  // Slightly elongated warm candle core inside the blur
  ctx.save();
  ctx.translate(cx, cx);
  ctx.scale(0.82, 1.12);
  const core = ctx.createRadialGradient(0, 0, 1, 0, 0, 22);
  core.addColorStop(0.0, 'rgba(255, 246, 208, 0.85)');
  core.addColorStop(0.6, 'rgba(255, 185, 82, 0.35)');
  core.addColorStop(1.0, 'rgba(255, 150, 60, 0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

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

  // Outer atmospheric lunar corona
  const corona = ctx.createRadialGradient(cx, cx, 36, cx, cx, cx - 4);
  corona.addColorStop(0.0, 'rgba(255, 248, 225, 0.95)');
  corona.addColorStop(0.32, 'rgba(225, 236, 255, 0.42)');
  corona.addColorStop(0.65, 'rgba(170, 198, 255, 0.12)');
  corona.addColorStop(1.0, 'rgba(150, 185, 255, 0)');
  ctx.fillStyle = corona;
  ctx.beginPath();
  ctx.arc(cx, cx, cx - 4, 0, Math.PI * 2);
  ctx.fill();

  // Crisp glowing moon disc
  const moonR = 46;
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

  // Subtle natural lunar maria shading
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

function createStudioFloorTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const rng = createRng(6241);

  // Subtle traditional courtyard stone/ceramic tile grid
  ctx.fillStyle = '#180c0a';
  ctx.fillRect(0, 0, size, size);

  const tile = 64;
  for (let y = 0; y < size; y += tile) {
    for (let x = 0; x < size; x += tile) {
      const v = 18 + Math.floor(rng() * 14);
      ctx.fillStyle = `rgb(${v + 8}, ${v}, ${v - 2})`;
      ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
      ctx.strokeStyle = 'rgba(255, 200, 145, 0.08)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 2, y + 2, tile - 4, tile - 4);
    }
  }

  // Warm central key-light pool on tiles
  const grad = ctx.createRadialGradient(cx, cx, 16, cx, cx, cx - 10);
  grad.addColorStop(0.0, 'rgba(255, 224, 180, 0.22)');
  grad.addColorStop(0.35, 'rgba(180, 102, 76, 0.1)');
  grad.addColorStop(0.7, 'rgba(40, 14, 18, 0.04)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fade outer floor circle seamlessly to transparent
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(cx, cx, 30, cx, cx, cx - 8);
  mask.addColorStop(0.0, 'rgba(255,255,255,0.95)');
  mask.addColorStop(0.55, 'rgba(255,255,255,0.45)');
  mask.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSilkLanternTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Warm candle-lit crimson silk gradient (brighter in middle, deeper at top/bottom caps)
  const vGrad = ctx.createLinearGradient(0, 0, 0, h);
  vGrad.addColorStop(0.0, '#6e0712');
  vGrad.addColorStop(0.22, '#c81d2c');
  vGrad.addColorStop(0.5, '#ff8d3b');
  vGrad.addColorStop(0.78, '#c81d2c');
  vGrad.addColorStop(1.0, '#62050f');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle glowing candle core band
  const cGrad = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w * 0.45);
  cGrad.addColorStop(0.0, 'rgba(255, 240, 175, 0.72)');
  cGrad.addColorStop(0.5, 'rgba(255, 162, 65, 0.25)');
  cGrad.addColorStop(1.0, 'rgba(200, 30, 40, 0)');
  ctx.fillStyle = cGrad;
  ctx.fillRect(0, 0, w, h);

  // Delicate bamboo ribs
  ctx.strokeStyle = 'rgba(72, 6, 12, 0.45)';
  ctx.lineWidth = 2.5;
  for (let i = 1; i < 12; i++) {
    const x = (i / 12) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Horizontal silk weave rings
  ctx.strokeStyle = 'rgba(255, 214, 120, 0.22)';
  ctx.lineWidth = 1.5;
  for (let y = 32; y < h; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCoupletScrollTexture(words) {
  const w = 256;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep crimson brocade silk
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#780917');
  bg.addColorStop(0.5, '#9e1022');
  bg.addColorStop(1, '#5e0510');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle coin brocade watermark
  ctx.strokeStyle = 'rgba(255, 214, 102, 0.09)';
  ctx.lineWidth = 2;
  for (let y = 32; y < h; y += 64) {
    for (let x = 32; x < w; x += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Gold borders + corner brackets
  ctx.strokeStyle = '#e8be5a';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 18, w - 32, h - 36);
  ctx.strokeStyle = 'rgba(255, 224, 140, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 28, w - 52, h - 56);

  // Vertical festive calligraphy
  ctx.fillStyle = '#ffe594';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 8;
  ctx.font = 'bold 54px "Playfair Display", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const startY = 165;
  const stepY = (h - 290) / Math.max(1, words.length - 1);
  words.forEach((word, idx) => {
    ctx.fillText(word, w / 2, startY + idx * stepY);
  });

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
    this.lanternTex = createOutOfFocusLanternTexture();
    this.moonTex = createMoonTexture();
    this.floorTex = createStudioFloorTexture();

    this.targetMistColor = new THREE.Color(0x9e3b52);
    this.targetRayColor = new THREE.Color(0xffc99e);
    this.targetFloorColor = new THREE.Color(0xffcfa8);

    this.initFloor();
    this.initTetCourtyard();
    this.initMistLayers();
    this.initGodRays();
    this.initOutOfFocusLanterns();
    this.initMoon();
  }

  initFloor() {
    const geo = new THREE.PlaneGeometry(24, 24);
    this.floorMat = new THREE.MeshBasicMaterial({
      map: this.floorTex,
      color: 0xffcfa8,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    const floor = new THREE.Mesh(geo, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.19;
    this.group.add(floor);
  }

  initTetCourtyard() {
    this.courtyardGroup = new THREE.Group();
    this.group.add(this.courtyardGroup);

    this.woodArchMat = new THREE.MeshStandardMaterial({
      color: 0x2c120d,
      roughness: 0.72,
      metalness: 0.08,
      transparent: true,
      opacity: 1
    });

    this.bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xb58a48,
      roughness: 0.44,
      metalness: 0.52,
      transparent: true,
      opacity: 1
    });

    // 1. Center-back Traditional Circular Moon Gate & Wooden Lattice ("Cửa sổ tròn chữ Thọ")
    const moonGateGroup = new THREE.Group();
    moonGateGroup.position.set(0, 0.35, -13.8);
    this.courtyardGroup.add(moonGateGroup);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.14, 12, 64), this.woodArchMat);
    moonGateGroup.add(outerRing);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(3.98, 0.05, 8, 60), this.woodArchMat);
    moonGateGroup.add(innerRing);

    // Subtle traditional lattice spokes around the outer ring band
    const spokeGeo = new THREE.BoxGeometry(0.055, 0.42, 0.055);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, this.woodArchMat);
      spoke.position.set(Math.cos(a) * 4.16, Math.sin(a) * 4.16, 0);
      spoke.rotation.z = a + Math.PI / 2;
      moonGateGroup.add(spoke);
    }

    // 2. Traditional Rosewood Veranda Pillars, Top Beams & Courtyard Railings
    const pillarGeo = new THREE.CylinderGeometry(0.19, 0.23, 8.8, 14);
    const baseStoneGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.28, 16);
    const pillarSpecs = [
      { x: -5.4, z: -10.4 },
      { x: 5.4, z: -10.4 },
      { x: -8.6, z: -6.8 },
      { x: 8.6, z: -6.8 }
    ];

    pillarSpecs.forEach((p) => {
      const col = new THREE.Mesh(pillarGeo, this.woodArchMat);
      col.position.set(p.x, 1.1, p.z);
      this.courtyardGroup.add(col);

      const plinth = new THREE.Mesh(baseStoneGeo, this.woodArchMat);
      plinth.position.set(p.x, -3.08, p.z);
      this.courtyardGroup.add(plinth);
    });

    // Horizontal top beams connecting the veranda
    const backBeam = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.28, 0.3), this.woodArchMat);
    backBeam.position.set(0, 4.35, -10.4);
    this.courtyardGroup.add(backBeam);

    const leftBeam = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 5.4), this.woodArchMat);
    leftBeam.position.set(-7.0, 4.35, -8.6);
    leftBeam.rotation.y = 0.72;
    this.courtyardGroup.add(leftBeam);

    const rightBeam = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 5.4), this.woodArchMat);
    rightBeam.position.set(7.0, 4.35, -8.6);
    rightBeam.rotation.y = -0.72;
    this.courtyardGroup.add(rightBeam);

    // Low traditional wooden courtyard railing on left & right wings
    [-1, 1].forEach((side) => {
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 0.1), this.woodArchMat);
      railTop.position.set(side * 7.0, -2.18, -8.6);
      railTop.rotation.y = side * -0.72;
      this.courtyardGroup.add(railTop);

      const railBottom = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 0.1), this.woodArchMat);
      railBottom.position.set(side * 7.0, -2.92, -8.6);
      railBottom.rotation.y = side * -0.72;
      this.courtyardGroup.add(railBottom);

      for (let k = -2; k <= 2; k++) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), this.woodArchMat);
        const angle = side * -0.72;
        post.position.set(
          side * 7.0 + Math.cos(angle) * k * 0.68,
          -2.55,
          -8.6 - Math.sin(angle) * k * 0.68
        );
        this.courtyardGroup.add(post);
      }
    });

    // 3. Traditional Red Brocade Câu Đối Scrolls hanging on the inner pillars
    const leftScrollTex = createCoupletScrollTexture(['TÂN', 'XUÂN', 'ĐẮC', 'LỘC']);
    const rightScrollTex = createCoupletScrollTexture(['VẠN', 'SỰ', 'NHƯ', 'Ý']);
    this.scrollMats = [];
    const scrollGeo = new THREE.PlaneGeometry(0.76, 2.35);
    const rollerGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.9, 10);

    [
      { x: -5.25, z: -10.1, rotY: 0.24, tex: leftScrollTex },
      { x: 5.25, z: -10.1, rotY: -0.24, tex: rightScrollTex }
    ].forEach((s) => {
      const scrollGroup = new THREE.Group();
      scrollGroup.position.set(s.x, 0.65, s.z);
      scrollGroup.rotation.y = s.rotY;

      const mat = new THREE.MeshStandardMaterial({
        map: s.tex,
        roughness: 0.58,
        metalness: 0.12,
        emissive: 0x3b060c,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 1
      });
      this.scrollMats.push(mat);

      const banner = new THREE.Mesh(scrollGeo, mat);
      scrollGroup.add(banner);

      const topRoller = new THREE.Mesh(rollerGeo, this.bronzeMat);
      topRoller.rotation.z = Math.PI / 2;
      topRoller.position.y = 1.2;
      scrollGroup.add(topRoller);

      const botRoller = new THREE.Mesh(rollerGeo, this.bronzeMat);
      botRoller.rotation.z = Math.PI / 2;
      botRoller.position.y = -1.2;
      scrollGroup.add(botRoller);

      this.courtyardGroup.add(scrollGroup);
    });

    // 4. Hanging 3D Glowing Hội An Silk Lanterns along the veranda eaves
    const silkTex = createSilkLanternTexture();
    this.silkLanternMat = new THREE.MeshStandardMaterial({
      map: silkTex,
      emissiveMap: silkTex,
      emissive: 0xff7838,
      emissiveIntensity: 1.05,
      roughness: 0.45,
      transparent: true,
      opacity: 0.96
    });
    const tasselMat = new THREE.MeshBasicMaterial({
      color: 0xd62839,
      transparent: true,
      opacity: 0.9
    });
    this.tasselMat = tasselMat;

    const lanternBodyGeo = new THREE.SphereGeometry(0.36, 18, 14);
    const capGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.07, 14);
    const cordGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.72, 6);
    const tasselGeo = new THREE.ConeGeometry(0.055, 0.34, 8);

    const lanternPositions = [
      { x: -3.6, y: 3.45, z: -10.2, scale: 1.0 },
      { x: 3.6, y: 3.45, z: -10.2, scale: 1.0 },
      { x: -6.8, y: 3.15, z: -8.3, scale: 0.92 },
      { x: 6.8, y: 3.15, z: -8.3, scale: 0.92 },
      { x: -1.8, y: 3.85, z: -13.0, scale: 0.78 },
      { x: 1.8, y: 3.85, z: -13.0, scale: 0.78 }
    ];

    this.hangingLanterns = [];
    lanternPositions.forEach((lp, idx) => {
      const lGroup = new THREE.Group();
      lGroup.position.set(lp.x, lp.y + 0.8, lp.z);
      lGroup.scale.setScalar(lp.scale);

      const cord = new THREE.Mesh(cordGeo, this.bronzeMat);
      cord.position.y = -0.36;
      lGroup.add(cord);

      const topCap = new THREE.Mesh(capGeo, this.bronzeMat);
      topCap.position.y = -0.74;
      lGroup.add(topCap);

      const body = new THREE.Mesh(lanternBodyGeo, this.silkLanternMat);
      body.scale.set(1.0, 1.18, 1.0);
      body.position.y = -1.16;
      lGroup.add(body);

      const botCap = new THREE.Mesh(capGeo, this.bronzeMat);
      botCap.position.y = -1.58;
      lGroup.add(botCap);

      const tassel = new THREE.Mesh(tasselGeo, tasselMat);
      tassel.position.y = -1.78;
      lGroup.add(tassel);

      const haloMat = new THREE.SpriteMaterial({
        map: this.lanternTex,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.y = -1.16;
      halo.scale.set(2.3, 2.3, 1);
      lGroup.add(halo);

      this.courtyardGroup.add(lGroup);
      this.hangingLanterns.push({ group: lGroup, haloMat, phase: idx * 1.15 });
    });
  }

  initMistLayers() {
    this.mistMat = new THREE.MeshBasicMaterial({
      map: this.mistTex,
      color: 0x9e3b52,
      transparent: true,
      opacity: 0.42,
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
      const radius = 14 + (i % 2) * 3.5;
      const mesh = new THREE.Mesh(geo, this.mistMat);
      mesh.position.set(Math.cos(angle) * radius, -1.6 + (i % 2) * 1.1, Math.sin(angle) * radius);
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
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });

    this.rayPlanes = [];
    const specs = [
      { x: -3.2, y: 2.2, z: -7.5, w: 6.2, h: 15, rz: -0.34, rx: 0.12 },
      { x: 1.4, y: 2.8, z: -9.5, w: 7.5, h: 16, rz: -0.3, rx: 0.1 },
      { x: 5.5, y: 2.0, z: -6.5, w: 5.2, h: 14, rz: -0.38, rx: 0.14 },
      { x: -1.5, y: 2.6, z: 8.5, w: 6.4, h: 15, rz: 0.32, rx: -0.1 }
    ];

    specs.forEach((s, idx) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h), this.rayMat);
      mesh.position.set(s.x, s.y, s.z);
      mesh.rotation.set(s.rx, idx === 3 ? Math.PI : 0, s.rz);
      this.group.add(mesh);
      this.rayPlanes.push({ mesh, baseX: s.x, phase: idx * 1.7 });
    });
  }

  initOutOfFocusLanterns() {
    const rng = createRng(2027);
    this.lanternCount = 24;
    const positions = new Float32Array(this.lanternCount * 3);
    this.lanternBase = [];

    for (let i = 0; i < this.lanternCount; i++) {
      const a = (i / this.lanternCount) * Math.PI * 2 + (rng() - 0.5) * 0.2;
      const r = 13.5 + rng() * 8.5;
      const x = Math.cos(a) * r;
      const y = -0.8 + rng() * 5.8;
      const z = Math.sin(a) * r;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.lanternBase.push({ x, y, z, phase: rng() * Math.PI * 2 });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.lanternMat = new THREE.PointsMaterial({
      map: this.lanternTex,
      size: 1.95,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.lanternPoints = new THREE.Points(geo, this.lanternMat);
    this.group.add(this.lanternPoints);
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
    this.moonSprite.position.set(-7.5, 4.6, -21);
    this.moonSprite.scale.set(5.4, 5.4, 1);
    this.moonSprite.visible = false;
    this.group.add(this.moonSprite);
  }

  setMood(theme, nightMode) {
    this.theme = theme;
    this.nightMode = nightMode;

    if (nightMode) {
      this.targetMistColor.setHex(0x28427a);
      this.targetRayColor.setHex(0x94b8ff);
      this.targetFloorColor.setHex(0x96b5ff);
      this.mistMat.opacity = 0.34;
      this.rayMat.opacity = 0.11;
      this.lanternMat.opacity = 0.68;
      this.lanternMat.size = 2.2;
      if (this.silkLanternMat) this.silkLanternMat.emissiveIntensity = 1.65;
    } else if (theme === 'mai') {
      this.targetMistColor.setHex(0x9e6318);
      this.targetRayColor.setHex(0xffda85);
      this.targetFloorColor.setHex(0xffcf78);
      this.mistMat.opacity = 0.4;
      this.rayMat.opacity = 0.14;
      this.lanternMat.opacity = 0.38;
      this.lanternMat.size = 1.9;
      if (this.silkLanternMat) this.silkLanternMat.emissiveIntensity = 1.05;
    } else {
      this.targetMistColor.setHex(0x9e324d);
      this.targetRayColor.setHex(0xffc9a3);
      this.targetFloorColor.setHex(0xffc7a6);
      this.mistMat.opacity = 0.4;
      this.rayMat.opacity = 0.13;
      this.lanternMat.opacity = 0.38;
      this.lanternMat.size = 1.9;
      if (this.silkLanternMat) this.silkLanternMat.emissiveIntensity = 1.05;
    }
  }

  update(dt, elapsed, gatherFactor) {
    const colorRate = 1 - Math.exp(-3.2 * dt);
    this.mistMat.color.lerp(this.targetMistColor, colorRate);
    this.rayMat.color.lerp(this.targetRayColor, colorRate);
    this.floorMat.color.lerp(this.targetFloorColor, colorRate);

    // Fade studio floor & courtyard architecture gently when opening hand
    const courtyardVis = THREE.MathUtils.smoothstep(gatherFactor, 0.18, 0.88);
    this.floorMat.opacity = THREE.MathUtils.lerp(0.16, 0.9, gatherFactor);

    if (this.courtyardGroup) {
      this.courtyardGroup.visible = courtyardVis > 0.02;
      if (this.courtyardGroup.visible) {
        this.woodArchMat.opacity = courtyardVis;
        this.bronzeMat.opacity = courtyardVis;
        this.silkLanternMat.opacity = courtyardVis * 0.96;
        this.tasselMat.opacity = courtyardVis * 0.9;
        for (const sm of this.scrollMats) {
          sm.opacity = courtyardVis;
        }
        const lanternGlowTarget = (this.nightMode ? 0.78 : 0.48) * courtyardVis;
        for (const hl of this.hangingLanterns) {
          hl.group.rotation.z = Math.sin(elapsed * 1.15 + hl.phase) * 0.045;
          hl.group.rotation.x = Math.cos(elapsed * 0.85 + hl.phase) * 0.02;
          hl.haloMat.opacity = lanternGlowTarget;
        }
      }
    }

    for (const m of this.mistPlanes) {
      const a = m.baseAngle + elapsed * m.speed;
      m.mesh.position.x = Math.cos(a) * m.radius;
      m.mesh.position.z = Math.sin(a) * m.radius;
      m.mesh.position.y = m.yBase + Math.sin(elapsed * 0.25 + m.phase) * 0.25;
      m.mesh.lookAt(0, m.yBase, 0);
    }

    for (const r of this.rayPlanes) {
      r.mesh.position.x = r.baseX + Math.sin(elapsed * 0.22 + r.phase) * 0.55;
    }

    // Gentle breeze sway on distant out-of-focus lantern bokeh
    const lPos = this.lanternPoints.geometry.attributes.position.array;
    for (let i = 0; i < this.lanternCount; i++) {
      const b = this.lanternBase[i];
      lPos[i * 3] = b.x + Math.sin(elapsed * 0.45 + b.phase) * 0.18;
      lPos[i * 3 + 1] = b.y + Math.cos(elapsed * 0.38 + b.phase) * 0.14;
    }
    this.lanternPoints.geometry.attributes.position.needsUpdate = true;

    const targetMoonOpacity = this.nightMode ? 0.92 : 0;
    this.moonMat.opacity = THREE.MathUtils.lerp(this.moonMat.opacity, targetMoonOpacity, 1 - Math.exp(-3.5 * dt));
    this.moonSprite.visible = this.moonMat.opacity > 0.02;
  }
}
