import * as THREE from 'three';

const DEFAULT_MEMORIES = [
  {
    title: 'Giao Thừa Pháo Hoa',
    desc: 'Khoảnh khắc giao thừa rực sáng bầu trời, cùng nhau đếm ngược đón năm mới bình an.',
    palette: ['#181038', '#421852', '#ff4d6d', '#ffd166'],
    motif: 'fireworks'
  },
  {
    title: 'Bánh Chưng & Dưa Hấu',
    desc: 'Hương vị Tết cổ truyền ấm áp bên nồi bánh chưng xanh và mâm ngũ quả sum vầy.',
    palette: ['#1b4332', '#2d6a4f', '#d90429', '#ffd166'],
    motif: 'banhchung'
  },
  {
    title: 'Chợ Hoa Ngày Tết',
    desc: 'Dạo bước giữa sắc hồng hoa đào và sắc vàng hoa mai rộn ràng nắng xuân.',
    palette: ['#590d22', '#a4133c', '#ff8fa3', '#ffe066'],
    motif: 'market'
  },
  {
    title: 'Câu Đối Đầu Xuân',
    desc: 'Nét mực tàu trên giấy đỏ thắm: Vạn Sự Như Ý — An Khang Thịnh Vượng.',
    palette: ['#660708', '#ba181b', '#ffd166', '#fff3b0'],
    motif: 'couplet'
  },
  {
    title: 'Múa Lân Khai Lộc',
    desc: 'Tiếng trống lân rộn rã mang may mắn, tài lộc và niềm vui đến mọi nhà.',
    palette: ['#3c096c', '#9d0208', '#ffba08', '#ff758f'],
    motif: 'lanterns'
  },
  {
    title: 'Tách Trà Sáng Mùng Một',
    desc: 'Chén trà sen thơm dịu bên hiên nhà ngắm cánh hoa rơi nhẹ trong nắng sớm.',
    palette: ['#283618', '#606c38', '#fefae0', '#dda15e'],
    motif: 'tea'
  },
  {
    title: 'Đoàn Viên Gia Đình',
    desc: 'Bữa cơm tất niên đủ đầy tiếng cười, nơi mọi nẻo đường đều hướng về nhà.',
    palette: ['#4a0e17', '#800f2f', '#ffb703', '#ffe5ec'],
    motif: 'family'
  },
  {
    title: 'Phong Bao Lì Xì Đỏ',
    desc: 'Trao nhau phong bao đỏ thắm gửi gắm lời chúc sức khỏe, học hành tấn tới.',
    palette: ['#780000', '#c1121f', '#fdf0d5', '#ffb703'],
    motif: 'envelope'
  }
];

const LIXI_BLESSINGS = [
  { char: 'Phúc', title: 'Phúc Tinh Cao Chiếu', wish: 'Chúc bạn một năm mới ngập tràn hạnh phúc, gia đạo êm ấm, bình an viên mãn!' },
  { char: 'Lộc', title: 'Tấn Tài Tấn Lộc', wish: 'Chúc công việc hanh thông, sự nghiệp thăng hoa, tài lộc gõ cửa quanh năm!' },
  { char: 'Thọ', title: 'Sức Khỏe Dồi Dào', wish: 'Chúc cả gia đình luôn mạnh khỏe, dẻo dai, tinh thần phơi phới như nắng xuân!' },
  { char: 'An', title: 'Vạn Sự Bình An', wish: 'Chúc mọi chuyến đi đều thuận lợi, tâm an trí sáng, gặp nhiều quý nhân phù trợ!' },
  { char: 'Xuân', title: 'Xuân Sang Rực Rỡ', wish: 'Chúc năm mới bung nở rực rỡ như hoa đào hoa mai, mỗi ngày đều là một niềm vui!' },
  { char: 'Tài', title: 'Khai Xuân Đắc Ý', wish: 'Chúc mọi dự định ấp ủ đều thành hiện thực, gặt hái thành công rực rỡ!' }
];

const GOLDEN_LIXI_BLESSING = {
  char: 'Cát',
  title: 'Lộc Hoàng Kim — Đại Cát Đại Lợi',
  wish: 'Bạn đã tìm thấy Phong Bao Hoàng Kim ẩn! Chúc năm mới vạn sự đại cát, tài lộc viên mãn, may mắn nhân đôi suốt cả năm!',
  isGolden: true
};

function drawCuratedArtwork(ctx, w, h, item) {
  const [c1, c2, c3, c4] = item.palette;
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, c1);
  bg.addColorStop(1, c2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Decorative motif art
  ctx.save();
  if (item.motif === 'fireworks') {
    for (let b = 0; b < 4; b++) {
      const bx = 65 + b * 75;
      const by = 70 + (b % 2) * 55;
      for (let r = 0; r < 18; r++) {
        const a = (r / 18) * Math.PI * 2;
        ctx.strokeStyle = r % 2 === 0 ? c3 : c4;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a) * 44, by + Math.sin(a) * 44);
        ctx.stroke();
      }
    }
  } else if (item.motif === 'banhchung') {
    ctx.fillStyle = '#2d6a4f';
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.fillRect(85, 78, 130, 130);
    ctx.strokeRect(85, 78, 130, 130);
    ctx.beginPath();
    ctx.moveTo(150, 78);
    ctx.lineTo(150, 208);
    ctx.moveTo(85, 143);
    ctx.lineTo(215, 143);
    ctx.stroke();
  } else if (item.motif === 'couplet') {
    ctx.fillStyle = '#d90429';
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.fillRect(92, 34, 116, 205);
    ctx.strokeRect(92, 34, 116, 205);
    ctx.fillStyle = '#ffd166';
    ctx.font = 'bold 46px serif';
    ctx.textAlign = 'center';
    ctx.fillText('福', 150, 112);
    ctx.fillText('祿', 150, 168);
    ctx.fillText('壽', 150, 222);
  } else if (item.motif === 'lanterns') {
    for (let i = 0; i < 3; i++) {
      const lx = 70 + i * 80;
      const ly = 115 + (i === 1 ? -18 : 10);
      ctx.strokeStyle = c4;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx, ly - 32);
      ctx.stroke();
      ctx.fillStyle = c3;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 30, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = c4;
      ctx.stroke();
    }
  } else {
    // Festive blossom & sun halo
    const sun = ctx.createRadialGradient(150, 125, 10, 150, 125, 95);
    sun.addColorStop(0, c4);
    sun.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(150, 125, 95, 0, Math.PI * 2);
    ctx.fill();

    for (let f = 0; f < 5; f++) {
      const fx = 65 + f * 42;
      const fy = 90 + Math.sin(f * 1.4) * 35;
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ctx.fillStyle = c3;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = c4;
      ctx.beginPath();
      ctx.arc(fx, fy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function buildMemoryCardTexture(item, imageEl = null) {
  const w = 360;
  const h = 430;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Cream Polaroid / festive frame
  ctx.fillStyle = '#fff6e6';
  ctx.fillRect(0, 0, w, h);

  // Subtle gold inner border
  ctx.strokeStyle = '#d4a338';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  // Photo viewport
  const px = 26;
  const py = 28;
  const pw = w - 52;
  const ph = 290;

  ctx.save();
  ctx.beginPath();
  ctx.rect(px, py, pw, ph);
  ctx.clip();

  if (imageEl) {
    // Cover fit
    const imgRatio = imageEl.width / imageEl.height;
    const boxRatio = pw / ph;
    let dw = pw;
    let dh = ph;
    let dx = px;
    let dy = py;
    if (imgRatio > boxRatio) {
      dw = ph * imgRatio;
      dx = px - (dw - pw) / 2;
    } else {
      dh = pw / imgRatio;
      dy = py - (dh - ph) / 2;
    }
    ctx.drawImage(imageEl, dx, dy, dw, dh);
  } else {
    ctx.translate(px, py);
    drawCuratedArtwork(ctx, pw, ph, item);
  }
  ctx.restore();

  // Caption area
  ctx.fillStyle = '#780000';
  ctx.font = 'bold 22px "Be Vietnam Pro", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(item.title, w / 2, 362);

  ctx.fillStyle = '#6f4e37';
  ctx.font = '14px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Kỷ niệm Xuân ✨', w / 2, 392);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, previewDataUrl: canvas.toDataURL('image/jpeg', 0.9) };
}

function buildLixiTexture(charLabel, isGolden = false) {
  const w = 512;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Luxury crimson or imperial gold silk gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (isGolden) {
    grad.addColorStop(0, '#fff0a6');
    grad.addColorStop(0.45, '#f2bd3d');
    grad.addColorStop(1, '#b57409');
  } else {
    grad.addColorStop(0, '#dc1f39');
    grad.addColorStop(0.45, '#b60e24');
    grad.addColorStop(1, '#750413');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle traditional coin/lattice watermark pattern on silk paper
  ctx.save();
  ctx.strokeStyle = isGolden ? 'rgba(139, 8, 24, 0.1)' : 'rgba(255, 214, 102, 0.08)';
  ctx.lineWidth = 2;
  const step = 64;
  for (let y = 0; y <= h + step; y += step) {
    for (let x = 0; x <= w + step; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.rect(x - 8, y - 8, 16, 16);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Outer & inner embossed borders
  ctx.strokeStyle = isGolden ? '#9e0b1c' : '#f8cf68';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.strokeStyle = isGolden ? 'rgba(158, 11, 28, 0.6)' : 'rgba(255, 224, 130, 0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, w - 76, h - 76);

  // Corner traditional fretwork brackets
  const corners = [
    [38, 38, 1, 1],
    [w - 38, 38, -1, 1],
    [38, h - 38, 1, -1],
    [w - 38, h - 38, -1, -1]
  ];
  ctx.strokeStyle = isGolden ? '#9e0b1c' : '#ffd66b';
  ctx.lineWidth = 4;
  corners.forEach(([cx, cy, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * 42);
    ctx.lineTo(cx + sx * 18, cy + sy * 42);
    ctx.lineTo(cx + sx * 18, cy + sy * 18);
    ctx.lineTo(cx + sx * 42, cy + sy * 18);
    ctx.lineTo(cx + sx * 42, cy);
    ctx.stroke();
  });

  // Top curved flap with soft shadow & trim
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(24, 24);
  ctx.lineTo(w - 24, 24);
  ctx.lineTo(w - 24, 175);
  ctx.quadraticCurveTo(w / 2, 265, 24, 175);
  ctx.closePath();
  ctx.fillStyle = isGolden ? 'rgba(180, 110, 10, 0.35)' : 'rgba(130, 6, 22, 0.55)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 8;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(28, 175);
  ctx.quadraticCurveTo(w / 2, 265, w - 28, 175);
  ctx.strokeStyle = isGolden ? '#9e0b1c' : '#ffd166';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Flap seal button
  ctx.fillStyle = isGolden ? '#b60e24' : '#ffd166';
  ctx.beginPath();
  ctx.arc(w / 2, 218, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isGolden ? '#ffd166' : '#9e0b1c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(w / 2, 218, 10, 0, Math.PI * 2);
  ctx.stroke();

  // Center auspicious lotus-ring medallion
  const medY = 445;
  const medGrad = ctx.createRadialGradient(w / 2 - 20, medY - 25, 10, w / 2, medY, 125);
  if (isGolden) {
    medGrad.addColorStop(0, '#e3243b');
    medGrad.addColorStop(0.6, '#a40c1f');
    medGrad.addColorStop(1, '#66030f');
  } else {
    medGrad.addColorStop(0, '#fff0a8');
    medGrad.addColorStop(0.55, '#f6c44e');
    medGrad.addColorStop(1, '#c98a18');
  }

  ctx.fillStyle = isGolden ? '#9e0b1c' : '#e8b339';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(w / 2 + Math.cos(a) * 108, medY + Math.sin(a) * 108, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = medGrad;
  ctx.beginPath();
  ctx.arc(w / 2, medY, 108, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isGolden ? '#ffd166' : '#9e0b1c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(w / 2, medY, 94, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = isGolden ? 'rgba(255, 209, 102, 0.5)' : 'rgba(158, 11, 28, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w / 2, medY, 82, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = isGolden ? '#ffe58f' : '#8b0818';
  ctx.font = 'bold 78px "Playfair Display", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(charLabel, w / 2, medY + 3);

  ctx.fillStyle = isGolden ? '#8b0818' : '#ffd97d';
  ctx.font = '600 26px "Be Vietnam Pro", sans-serif';
  ctx.fillText(isGolden ? 'ĐẠI CÁT ĐẠI LỢI' : 'VẠN SỰ NHƯ Ý', w / 2, 650);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export class MemoriesAndLixiSystem {
  constructor(lixiAnchors) {
    this.group = new THREE.Group();
    this.lixiAnchors = lixiAnchors;

    this.photoMeshes = [];
    this.lixiMeshes = [];
    this.interactiveObjects = [];
    this.windStrength = 0;
    this.windDir = 1;
    this.nextUserPhotoIndex = 0;
    this.maxPhotos = 24;

    this.initPhotos();
    this.initLixi();
  }

  triggerWind(dirX = 1) {
    this.windDir = dirX >= 0 ? 1 : -1;
    this.windStrength = 1.0;
  }

  layoutPhotoOrbits() {
    const total = this.photoMeshes.length;
    const rows = total <= 8 ? 2 : 3;
    const rowYValues = rows === 2 ? [-0.95, 1.15] : [-1.7, 0.15, 1.9];
    const cardScale = total <= 8 ? 1.0 : Math.max(0.68, 1.0 - (total - 8) * 0.02);

    // Count items per row so each horizontal tier spaces its photos evenly
    const rowCounts = Array(rows).fill(0);
    for (let i = 0; i < total; i++) {
      rowCounts[i % rows]++;
    }
    const rowCursors = Array(rows).fill(0);

    this.photoMeshes.forEach((mesh, idx) => {
      const row = idx % rows;
      const col = rowCursors[row]++;
      const countInRow = Math.max(1, rowCounts[row]);
      const rowOffset = (row / rows) * ((Math.PI * 2) / countInRow);
      const angle = (col / countInRow) * Math.PI * 2 + rowOffset;

      const baseR = total <= 8 ? 3.55 : 4.25;
      const radius = baseR + (row === 1 ? 0.55 : row === 2 ? 0.15 : -0.15) + (col % 2) * 0.45;
      const yBase = rowYValues[row] + ((col % 2) - 0.5) * 0.24;

      mesh.userData.baseAngle = angle;
      mesh.userData.radius = radius;
      mesh.userData.yBase = yBase;
      mesh.userData.cardScale = cardScale;
      mesh.userData.scatterPos.set(
        Math.cos(angle) * radius,
        yBase,
        Math.sin(angle) * radius
      );
    });
  }

  initPhotos() {
    this.photoGeo = new THREE.PlaneGeometry(0.95, 1.14);

    DEFAULT_MEMORIES.forEach((item) => {
      const { tex, previewDataUrl } = buildMemoryCardTexture(item);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide
      });

      const mesh = new THREE.Mesh(this.photoGeo, mat);
      mesh.userData = {
        kind: 'photo',
        title: item.title,
        desc: item.desc,
        previewUrl: previewDataUrl,
        scatterPos: new THREE.Vector3(),
        baseAngle: 0,
        radius: 3.2,
        yBase: 0.35,
        phase: Math.random() * Math.PI * 2
      };

      this.group.add(mesh);
      this.photoMeshes.push(mesh);
      this.interactiveObjects.push(mesh);
    });

    this.layoutPhotoOrbits();
  }

  initLixi() {
    const bodyGeo = new THREE.BoxGeometry(0.28, 0.42, 0.02);
    // Group the 4 thin edge faces (0..23) and 2 front/back faces (24..35) into 2 draw groups
    bodyGeo.clearGroups();
    bodyGeo.addGroup(0, 24, 0);
    bodyGeo.addGroup(24, 12, 1);

    const cordGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.16, 6);
    const knotGeo = new THREE.TorusGeometry(0.016, 0.005, 8, 16);
    const tasselCapGeo = new THREE.CylinderGeometry(0.012, 0.016, 0.025, 8);
    const tasselGeo = new THREE.ConeGeometry(0.02, 0.11, 8);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf4c44e,
      roughness: 0.28,
      metalness: 0.75
    });
    const cordMat = new THREE.MeshStandardMaterial({
      color: 0xd91c34,
      roughness: 0.5
    });

    const regularEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xe6b84c,
      roughness: 0.3,
      metalness: 0.55
    });
    const goldenEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xffe066,
      roughness: 0.3,
      metalness: 0.8
    });
    const materialPairCache = new Map();

    const count = Math.max(12, this.lixiAnchors.length);

    for (let i = 0; i < count; i++) {
      // Index 4 is the secret Imperial Golden Lì Xì hidden on a rear/side branch!
      const isGolden = i === 4;
      const blessing = isGolden ? GOLDEN_LIXI_BLESSING : LIXI_BLESSINGS[i % LIXI_BLESSINGS.length];
      const cacheKey = `${blessing.char}_${isGolden ? 'g' : 'r'}`;

      let matPair = materialPairCache.get(cacheKey);
      if (!matPair) {
        const tex = buildLixiTexture(blessing.char, isGolden);
        const edgeMat = isGolden ? goldenEdgeMat : regularEdgeMat;
        const faceMat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: isGolden ? 0.25 : 0.36,
          metalness: isGolden ? 0.45 : 0.16,
          emissive: isGolden ? 0x4d3200 : 0x000000,
          emissiveIntensity: isGolden ? 0.35 : 0
        });
        matPair = [edgeMat, faceMat];
        materialPairCache.set(cacheKey, matPair);
      }

      const envelopeGroup = new THREE.Group();

      // Main envelope body (pivot slightly below branch attachment)
      const bodyMesh = new THREE.Mesh(bodyGeo, matPair);
      bodyMesh.position.y = -0.28;
      envelopeGroup.add(bodyMesh);

      // Hanging red silk cord & gold knot connecting cleanly up to the branch
      const cord = new THREE.Mesh(cordGeo, cordMat);
      cord.position.y = -0.04;
      envelopeGroup.add(cord);

      const knot = new THREE.Mesh(knotGeo, goldMat);
      knot.position.y = -0.07;
      envelopeGroup.add(knot);

      // Golden tassel ("Tua rua") hanging from bottom center
      const cap = new THREE.Mesh(tasselCapGeo, goldMat);
      cap.position.y = -0.5;
      envelopeGroup.add(cap);

      const tassel = new THREE.Mesh(tasselGeo, cordMat);
      tassel.position.y = -0.56;
      envelopeGroup.add(tassel);

      const anchor = this.lixiAnchors[i % this.lixiAnchors.length] || new THREE.Vector3(0, 0.5, 0);
      const hangPos = anchor.clone();

      const angle = (i / count) * Math.PI * 2 + 0.3;
      const radius = 2.4 + (i % 3) * 1.15;
      const scatterPos = new THREE.Vector3(
        Math.cos(angle) * radius,
        ((i % 4) - 1.5) * 1.1 + 0.3,
        Math.sin(angle) * radius
      );

      bodyMesh.userData = {
        kind: 'lixi',
        blessing
      };

      envelopeGroup.userData = {
        kind: 'lixi',
        blessing,
        hangPos,
        scatterPos,
        angle,
        radius,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 1.1,
        cord,
        knot
      };

      this.group.add(envelopeGroup);
      this.lixiMeshes.push(envelopeGroup);
      this.interactiveObjects.push(bodyMesh);
    }
  }

  /**
   * Allows the user to upload their own photos! Supports >8 photos by expanding frames up to maxPhotos.
   */
  async addUserPhotos(fileList) {
    const allFiles = Array.from(fileList).filter(
      (f) => f.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(f.name)
    );
    const availableSlots = this.maxPhotos - this.nextUserPhotoIndex;
    const filesToAdd = availableSlots > 0 ? allFiles.slice(0, availableSlots) : allFiles.slice(0, this.maxPhotos);
    const wrapped = availableSlots <= 0;
    if (wrapped) {
      this.nextUserPhotoIndex = 0;
    }

    let addedCount = 0;
    for (let i = 0; i < filesToAdd.length; i++) {
      const file = filesToAdd[i];
      let img;
      try {
        img = await new Promise((resolve, reject) => {
          const url = URL.createObjectURL(file);
          const image = new Image();
          image.onload = () => {
            URL.revokeObjectURL(url);
            resolve(image);
          };
          image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('Image load failed'));
          };
          image.src = url;
        });
      } catch {
        continue;
      }

      const slot = this.nextUserPhotoIndex;
      const cleanName = file.name.replace(/\.[^/.]+$/, '').slice(0, 22) || `Kỷ niệm ${slot + 1}`;
      const { tex, previewDataUrl } = buildMemoryCardTexture({ title: cleanName }, img);

      let targetMesh = this.photoMeshes[slot];
      if (!targetMesh) {
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide
        });
        targetMesh = new THREE.Mesh(this.photoGeo, mat);
        targetMesh.userData = {
          kind: 'photo',
          title: cleanName,
          desc: 'Khoảnh khắc đáng nhớ của bạn trong mùa Xuân này.',
          previewUrl: previewDataUrl,
          scatterPos: new THREE.Vector3(),
          baseAngle: 0,
          radius: 3.2,
          yBase: 0.35,
          phase: Math.random() * Math.PI * 2
        };
        this.group.add(targetMesh);
        this.photoMeshes.push(targetMesh);
        this.interactiveObjects.push(targetMesh);
      } else {
        if (targetMesh.material.map) {
          targetMesh.material.map.dispose();
        }
        targetMesh.material.map = tex;
        targetMesh.material.needsUpdate = true;
        targetMesh.userData.title = cleanName;
        targetMesh.userData.desc = 'Khoảnh khắc đáng nhớ của bạn trong mùa Xuân này.';
        targetMesh.userData.previewUrl = previewDataUrl;
      }

      this.nextUserPhotoIndex++;
      addedCount++;
    }

    if (addedCount > 0) {
      this.layoutPhotoOrbits();
    }

    return {
      addedCount,
      totalCount: this.photoMeshes.length,
      skippedCount: Math.max(0, allFiles.length - filesToAdd.length)
    };
  }

  update(dt, elapsed, gatherFactor, camera) {
    const scatterFactor = 1 - gatherFactor;

    // Memory photos: expand & float brightly when hand is open; tuck gracefully away when tree is formed
    const photoOpacity = THREE.MathUtils.smoothstep(scatterFactor, 0.12, 0.78);
    const photosVisible = photoOpacity > 0.02;
    this.photoMeshes.forEach((mesh, idx) => {
      mesh.visible = photosVisible;
      if (!photosVisible) return;

      const d = mesh.userData;
      const orbitAngle = d.baseAngle + elapsed * 0.14;
      const sx = Math.cos(orbitAngle) * d.radius;
      const sz = Math.sin(orbitAngle) * d.radius;
      const sy = d.yBase + Math.sin(elapsed * 0.9 + d.phase) * 0.14;

      // Tuck softly toward center when fist closes
      mesh.position.set(
        THREE.MathUtils.lerp(sx, sx * 0.3, gatherFactor),
        THREE.MathUtils.lerp(sy, 0.2 + (idx % 3) * 0.3, gatherFactor),
        THREE.MathUtils.lerp(sz, sz * 0.3, gatherFactor)
      );

      mesh.lookAt(camera.position);
      mesh.rotateZ(Math.sin(elapsed * 0.7 + d.phase) * 0.04 * scatterFactor);

      const scale = (0.25 + 0.85 * photoOpacity) * (d.cardScale || 1.0);
      mesh.scale.setScalar(scale);
      mesh.material.opacity = photoOpacity;
    });

    this.windStrength = Math.max(0, this.windStrength - dt * 0.65);

    // Red envelopes (Lì xì): hang vertically from branch cords when fist, float/tumble when open hand
    this.lixiMeshes.forEach((envGroup) => {
      const d = envGroup.userData;
      const orbitAngle = d.angle - elapsed * 0.18;
      const sx = Math.cos(orbitAngle) * d.radius;
      const sy = d.scatterPos.y + Math.sin(elapsed * 1.1 + d.phase) * 0.35;
      const sz = Math.sin(orbitAngle) * d.radius;

      envGroup.position.set(
        THREE.MathUtils.lerp(sx, d.hangPos.x, gatherFactor),
        THREE.MathUtils.lerp(sy, d.hangPos.y, gatherFactor),
        THREE.MathUtils.lerp(sz, d.hangPos.z, gatherFactor)
      );

      const windSwing = (this.windDir * 0.42 + Math.sin(elapsed * 9.0 + d.phase) * 0.24) * this.windStrength;
      const treeRotZ = Math.sin(elapsed * 1.6 + d.phase) * 0.08 + windSwing;
      const treeRotY = Math.sin(elapsed * 0.8 + d.phase) * 0.35;
      const openRotX = Math.sin(elapsed * 0.8 + d.phase) * 0.35;
      const openRotY = elapsed * d.rotSpeed + d.phase;
      const openRotZ = Math.cos(elapsed * 0.7 + d.phase) * 0.25;

      envGroup.rotation.set(
        THREE.MathUtils.lerp(openRotX, 0, gatherFactor),
        THREE.MathUtils.lerp(openRotY, treeRotY, gatherFactor),
        THREE.MathUtils.lerp(openRotZ, treeRotZ, gatherFactor)
      );

      const s = THREE.MathUtils.lerp(1.18, 0.86, gatherFactor);
      envGroup.scale.setScalar(s);
    });
  }
}
