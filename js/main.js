import * as THREE from 'three';
import { BonsaiTree } from './treeBuilder.js';
import { BlossomSystem } from './blossomSystem.js';
import { MemoriesAndLixiSystem } from './memoriesAndLixi.js';
import { HandTracker } from './handTracker.js';
import { AudioSystem } from './audioSystem.js';
import { Backdrop3D } from './backdrop3D.js';

const container = document.getElementById('canvas-container');
const brandSeal = document.getElementById('brand-seal');
const toastEl = document.getElementById('toast');

const btnThemeDao = document.getElementById('btn-theme-dao');
const btnThemeMai = document.getElementById('btn-theme-mai');
const btnCamera = document.getElementById('btn-camera');
const camBtnText = document.getElementById('cam-btn-text');
const btnSound = document.getElementById('btn-sound');
const photoUpload = document.getElementById('photo-upload');

const cameraPanel = document.getElementById('camera-panel');
const btnCloseCam = document.getElementById('btn-close-cam');
const handStateBadge = document.getElementById('hand-state-badge');
const webcamVideo = document.getElementById('webcam-video');
const handOverlay = document.getElementById('hand-overlay');

const inspectModal = document.getElementById('inspect-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');

// --- Scene Setup ---
const scene = new THREE.Scene();
const targetFogColor = new THREE.Color(0x3a0b14);
scene.fog = new THREE.FogExp2(0x3a0b14, 0.015);
const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.26;
container.appendChild(renderer.domElement);

// --- Lighting ---
const hemiLight = new THREE.HemisphereLight(0xfff5e6, 0x6b2f24, 2.0);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff5dc, 2.45);
keyLight.position.set(5, 8, 6);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xff8ca8, 1.45);
rimLight.position.set(-5, 3.5, -4.5);
scene.add(rimLight);

const fillLight = new THREE.PointLight(0xffcf99, 1.05, 16);
fillLight.position.set(-2.2, -1.6, 5.2);
scene.add(fillLight);

const canopyGlow = new THREE.PointLight(0xffb703, 1.25, 16);
canopyGlow.position.set(0, 0.5, 1.6);
scene.add(canopyGlow);

// --- Core 3D Systems ---
const backdrop = new Backdrop3D();
scene.add(backdrop.group);

const tree = new BonsaiTree();
scene.add(tree.group);

const blossoms = new BlossomSystem(tree.flowerAnchors, tree.leafAnchors);
scene.add(blossoms.group);

const memories = new MemoriesAndLixiSystem(tree.lixiAnchors);
scene.add(memories.group);

tree.setTheme('dao');
blossoms.setTheme('dao');

// --- App State ---
const state = {
  theme: 'dao',
  mode: 'fist',
  nightMode: false,
  gatherFactor: 0.15,
  targetGather: 1.0,
  yaw: 0.15,
  targetYaw: 0.15,
  pitch: 0.08,
  targetPitch: 0.08,
  distance: 10.7,
  targetDistance: 10.7,
  handOffsetX: 0,
  handOffsetY: 0,
  targetHandOffsetX: 0,
  targetHandOffsetY: 0
};

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2400);
}

function setMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;
  document.body.classList.toggle('bloom-active', mode === 'open');
  state.targetGather = mode === 'fist' ? 1.0 : 0.0;
  state.targetDistance = mode === 'fist' ? 10.7 : 11.0;
}

function updateSceneMood() {
  if (state.nightMode) {
    targetFogColor.setHex(0x131333);
    hemiLight.color.setHex(0xc8d8ff);
    hemiLight.groundColor.setHex(0x3a2433);
    hemiLight.intensity = 1.45;
    keyLight.color.setHex(0xffe8c8);
    keyLight.intensity = 2.0;
    rimLight.color.setHex(state.theme === 'mai' ? 0xffc857 : 0xff85a4);
    rimLight.intensity = 1.6;
    fillLight.intensity = 0.72;
    canopyGlow.color.setHex(0xffc247);
    canopyGlow.intensity = 2.05;
  } else {
    targetFogColor.setHex(state.theme === 'mai' ? 0x361b06 : 0x3a0b14);
    hemiLight.color.setHex(0xfff5e6);
    hemiLight.groundColor.setHex(0x6b2f24);
    hemiLight.intensity = 2.0;
    keyLight.color.setHex(0xfff5dc);
    keyLight.intensity = 2.45;
    rimLight.color.setHex(state.theme === 'mai' ? 0xffd166 : 0xff8ca8);
    rimLight.intensity = 1.45;
    fillLight.intensity = 1.05;
    canopyGlow.color.setHex(state.theme === 'mai' ? 0xffb703 : 0xff85a8);
    canopyGlow.intensity = 1.25;
  }
  backdrop.setMood(state.theme, state.nightMode);
}

function setTheme(theme) {
  state.theme = theme;
  document.body.classList.toggle('theme-mai', theme === 'mai');
  document.body.classList.toggle('theme-dao', theme === 'dao');
  btnThemeDao.classList.toggle('active', theme === 'dao');
  btnThemeMai.classList.toggle('active', theme === 'mai');

  tree.setTheme(theme);
  blossoms.setTheme(theme);
  updateSceneMood();
}

const audioSystem = new AudioSystem();

function toggleNightMode() {
  state.nightMode = !state.nightMode;
  document.body.classList.toggle('night-eve', state.nightMode);
  blossoms.setNightMode(state.nightMode);
  updateSceneMood();
  showToast(
    state.nightMode
      ? '✨ Đêm Giao Thừa — Pháo hoa khẽ nở bên cành xuân'
      : '☀️ Trở lại sắc xuân ấm áp'
  );
}

const handTracker = new HandTracker({
  videoEl: webcamVideo,
  canvasEl: handOverlay,
  onGesture: (gesture) => {
    setMode(gesture);
  },
  onPeace: () => {
    toggleNightMode();
  },
  onHandMove: (nx, ny) => {
    state.targetHandOffsetX = nx * 2.2;
    state.targetHandOffsetY = ny * 0.58;
  },
  onStatus: (label) => {
    handStateBadge.textContent = label;
  }
});

// --- UI Event Bindings ---
brandSeal.addEventListener('click', toggleNightMode);
btnThemeDao.addEventListener('click', () => setTheme('dao'));
btnThemeMai.addEventListener('click', () => setTheme('mai'));

btnSound.addEventListener('click', () => {
  const next = !audioSystem.soundEnabled;
  audioSystem.setSoundEnabled(next);
  btnSound.classList.toggle('active', next);
  btnSound.textContent = next ? '🔔' : '🔕';
});

btnCamera.addEventListener('click', async () => {
  if (handTracker.running) {
    handTracker.stop();
    cameraPanel.classList.add('hidden');
    btnCamera.classList.remove('active', 'hidden');
    camBtnText.textContent = 'Bật Camera';
    state.handOffsetX = 0;
    state.handOffsetY = 0;
    state.targetHandOffsetX = 0;
    state.targetHandOffsetY = 0;
    return;
  }
  try {
    camBtnText.textContent = 'Đang mở...';
    if (audioSystem.soundEnabled) audioSystem.ensureContext();
    await handTracker.start();
    cameraPanel.classList.remove('hidden');
    btnCamera.classList.add('active', 'hidden');
    camBtnText.textContent = 'Bật Camera';
    showToast('Camera đã bật! Thử nắm tay hoặc xòe tay trước ống kính.');
  } catch (err) {
    camBtnText.textContent = 'Bật Camera';
    showToast(`Không mở được camera: ${err.message || 'Vui lòng cấp quyền camera'}`);
  }
});

btnCloseCam.addEventListener('click', () => {
  if (handTracker.running) {
    btnCamera.click();
  } else {
    cameraPanel.classList.add('hidden');
  }
});

photoUpload.addEventListener('change', async (e) => {
  const files = e.target.files;
  if (!files || files.length === 0) return;
  try {
    const { addedCount, skippedCount } = await memories.addUserPhotos(files);
    if (addedCount > 0) {
      setMode('open');
      showToast(
        skippedCount > 0
          ? `Đã thêm ${addedCount} ảnh (tối đa ${memories.maxPhotos} ảnh).`
          : `Đã thêm ${addedCount} ảnh kỷ niệm! Xòe tay để ngắm ảnh bay lơ lửng.`
      );
    } else {
      showToast('Không thể đọc định dạng ảnh vừa chọn.');
    }
  } catch {
    showToast('Không thể đọc một số ảnh vừa chọn.');
  }
  photoUpload.value = '';
});

window.addEventListener('keydown', (e) => {
  if (e.key === '1') {
    setMode('fist');
  } else if (e.key === '2') {
    setMode('open');
  } else if (e.key.toLowerCase() === 'd') {
    setTheme('dao');
  } else if (e.key.toLowerCase() === 'm') {
    setTheme('mai');
  } else if (e.key === 'Escape') {
    closeModal();
  }
});

// --- Pointer Orbit, Zoom & Raycast Click ---
let isDragging = false;
let dragMoved = 0;
let prevPointer = { x: 0, y: 0 };
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

function openPhotoModal(data) {
  modalBody.innerHTML = `
    <img class="modal-photo-img" src="${data.previewUrl}" alt="${data.title}" />
    <h2 class="modal-title">${data.title}</h2>
    <p class="modal-desc">${data.desc}</p>
  `;
  inspectModal.classList.remove('hidden');
}

function openLixiModal(blessing) {
  if (blessing.isGolden) {
    audioSystem.playGoldenLixiChime();
    blossoms.triggerGoldenBurst();
  } else {
    audioSystem.playLixiChime();
  }
  modalBody.innerHTML = `
    <div class="lixi-seal-big ${blessing.isGolden ? 'golden' : ''}">${blessing.char}</div>
    <h2 class="modal-title">${blessing.isGolden ? blessing.title : `Lộc Xuân: ${blessing.title}`}</h2>
    <p class="modal-desc">${blessing.wish}</p>
  `;
  inspectModal.classList.remove('hidden');
}

function closeModal() {
  inspectModal.classList.add('hidden');
}

modalBackdrop.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);

renderer.domElement.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragMoved = 0;
  prevPointer = { x: e.clientX, y: e.clientY };
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - prevPointer.x;
  const dy = e.clientY - prevPointer.y;
  dragMoved += Math.hypot(dx, dy);
  state.targetYaw -= dx * 0.006;
  state.targetPitch = THREE.MathUtils.clamp(state.targetPitch + dy * 0.004, -0.45, 0.75);
  prevPointer = { x: e.clientX, y: e.clientY };
});

window.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;

  if (dragMoved < 6) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(memories.interactiveObjects, false);
    const visibleHit = hits.find((h) => {
      let cur = h.object;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    });
    if (visibleHit) {
      const data = visibleHit.object.userData;
      if (data.kind === 'photo') {
        openPhotoModal(data);
      } else if (data.kind === 'lixi') {
        openLixiModal(data.blessing);
      }
    }
  }
});

renderer.domElement.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    state.targetDistance = THREE.MathUtils.clamp(state.targetDistance + e.deltaY * 0.005, 4.2, 13.5);
  },
  { passive: false }
);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- Animation Loop ---
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  state.gatherFactor = THREE.MathUtils.lerp(state.gatherFactor, state.targetGather, 1 - Math.exp(-4.8 * dt));

  const handSmooth = 1 - Math.exp(-12.0 * dt);
  state.handOffsetX = THREE.MathUtils.lerp(state.handOffsetX, state.targetHandOffsetX, handSmooth);
  state.handOffsetY = THREE.MathUtils.lerp(state.handOffsetY, state.targetHandOffsetY, handSmooth);

  if (!isDragging) {
    state.targetYaw += dt * (state.mode === 'open' ? 0.1 : 0.045);
  }

  const finalTargetYaw = state.targetYaw + state.handOffsetX;
  const finalTargetPitch = THREE.MathUtils.clamp(state.targetPitch + state.handOffsetY, -0.45, 0.78);

  const orbitRate = handTracker.running ? 8.5 : 5.5;
  state.yaw = THREE.MathUtils.lerp(state.yaw, finalTargetYaw, 1 - Math.exp(-orbitRate * dt));
  state.pitch = THREE.MathUtils.lerp(state.pitch, finalTargetPitch, 1 - Math.exp(-orbitRate * dt));
  state.distance = THREE.MathUtils.lerp(state.distance, state.targetDistance, 1 - Math.exp(-4.5 * dt));

  const targetY = -0.36;
  camera.position.x = Math.sin(state.yaw) * Math.cos(state.pitch) * state.distance;
  camera.position.y = targetY + Math.sin(state.pitch) * state.distance;
  camera.position.z = Math.cos(state.yaw) * Math.cos(state.pitch) * state.distance;
  camera.lookAt(0, targetY, 0);

  const baseGlow = state.nightMode ? 1.95 : 1.15;
  canopyGlow.intensity = baseGlow + Math.sin(elapsed * 2.0) * 0.14;
  scene.fog.color.lerp(targetFogColor, 1 - Math.exp(-3.5 * dt));

  backdrop.update(dt, elapsed, state.gatherFactor);
  tree.updateVisibility(state.gatherFactor);
  blossoms.update(dt, elapsed, state.gatherFactor);
  memories.update(dt, elapsed, state.gatherFactor, camera);

  renderer.render(scene, camera);
}

animate();
