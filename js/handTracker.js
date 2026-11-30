const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]
];

function dist2D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export class HandTracker {
  constructor({ videoEl, canvasEl, onGesture, onHandMove, onPeace, onStatus }) {
    this.videoEl = videoEl;
    this.canvasEl = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.onGesture = onGesture;
    this.onHandMove = onHandMove;
    this.onPeace = onPeace;
    this.onStatus = onStatus;

    this.running = false;
    this.stream = null;
    this.hands = null;
    this.timerId = null;
    this.processing = false;

    this.lastGesture = null;
    this.pendingGesture = null;
    this.gestureFrames = 0;
    this.lastStatusText = '';
    this.smoothNormX = 0;
    this.smoothNormY = 0;
    this.hasSmoothPos = false;
    this.missFrames = 0;
    this.validDetectFrames = 0;

    // Hidden wave & peace gesture tracking
    this.prevNormX = null;
    this.prevTime = 0;
    this.lastWaveAt = 0;
    this.peaceFrames = 0;
    this.lastPeaceAt = 0;
  }

  emitStatus(text) {
    if (text === this.lastStatusText) return;
    this.lastStatusText = text;
    this.onStatus?.(text);
  }

  async start() {
    if (this.running) return true;
    if (typeof window.Hands !== 'function') {
      throw new Error('MediaPipe Hands chưa tải xong hoặc không khả dụng.');
    }

    this.stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
      audio: false
    });
    this.videoEl.srcObject = this.stream;
    await this.videoEl.play();

    const vw = this.videoEl.videoWidth || 640;
    const vh = this.videoEl.videoHeight || 480;
    // Keep skeleton overlay canvas lightweight (half-res) for faster compositing
    this.canvasEl.width = Math.round(vw * 0.5);
    this.canvasEl.height = Math.round(vh * 0.5);

    if (!this.hands) {
      this.hands = new window.Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      });
      this.hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.78,
        minTrackingConfidence: 0.68
      });
      this.hands.onResults((results) => this.handleResults(results));
    }

    this.running = true;
    this.missFrames = 0;
    this.validDetectFrames = 0;
    this.loop();
    return true;
  }

  isPlausibleHand(landmarks, handedScore) {
    if (!landmarks || handedScore < 0.74) return false;
    const wrist = landmarks[0];
    const indexMcp = landmarks[5];
    const midMcp = landmarks[9];
    const pinkyMcp = landmarks[17];

    const palmSize = dist2D(wrist, midMcp);
    if (palmSize < 0.055 || palmSize > 0.62) return false;

    const palmWidth = dist2D(indexMcp, pinkyMcp);
    const ratio = palmWidth / palmSize;
    if (ratio < 0.38 || ratio > 1.22) return false;

    // Ensure finger joints aren't collapsed into a blob
    const idxBone = dist2D(indexMcp, landmarks[6]);
    const midBone = dist2D(midMcp, landmarks[10]);
    if (idxBone < palmSize * 0.12 && midBone < palmSize * 0.12) return false;

    return true;
  }

  stop() {
    this.running = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.videoEl.srcObject = null;
    this.ctx.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);
    this.prevNormX = null;
    this.hasSmoothPos = false;
    this.missFrames = 0;
    this.validDetectFrames = 0;
    this.lastStatusText = '';
  }

  loop() {
    if (!this.running) return;
    const startedAt = performance.now();
    const scheduleNext = () => {
      if (!this.running) return;
      const elapsed = performance.now() - startedAt;
      const delay = Math.max(14, 44 - elapsed);
      this.timerId = setTimeout(() => this.loop(), delay);
    };

    if (this.videoEl.readyState >= 2 && !this.processing) {
      this.processing = true;
      this.hands
        .send({ image: this.videoEl })
        .catch(() => {})
        .finally(() => {
          this.processing = false;
          scheduleNext();
        });
    } else {
      scheduleNext();
    }
  }

  handleResults(results) {
    const w = this.canvasEl.width;
    const h = this.canvasEl.height;
    this.ctx.clearRect(0, 0, w, h);

    const landmarks = results.multiHandLandmarks?.[0];
    const handedScore = results.multiHandedness?.[0]?.score ?? 1;
    if (!this.isPlausibleHand(landmarks, handedScore)) {
      this.prevNormX = null;
      this.peaceFrames = 0;
      this.validDetectFrames = 0;
      this.missFrames++;
      // Keep smoothed position alive across brief tracking flickers to avoid snap hitches
      if (this.missFrames > 10) {
        this.hasSmoothPos = false;
      }
      this.emitStatus('Chưa thấy tay...');
      return;
    }

    this.validDetectFrames++;
    if (!this.hasSmoothPos && this.validDetectFrames < 2) {
      // Require 2 consecutive valid frames before locking onto a new hand
      return;
    }
    this.missFrames = 0;

    // Draw glowing hand skeleton in batched paths
    this.ctx.lineWidth = 1.6;
    this.ctx.strokeStyle = 'rgba(255, 214, 102, 0.85)';
    this.ctx.beginPath();
    for (const [i, j] of HAND_CONNECTIONS) {
      const a = landmarks[i];
      const b = landmarks[j];
      this.ctx.moveTo(a.x * w, a.y * h);
      this.ctx.lineTo(b.x * w, b.y * h);
    }
    this.ctx.stroke();

    this.ctx.fillStyle = '#fff3b0';
    this.ctx.beginPath();
    for (let i = 0; i < landmarks.length; i++) {
      if (i === 4 || i === 8 || i === 12 || i === 16 || i === 20) continue;
      const lm = landmarks[i];
      const lx = lm.x * w;
      const ly = lm.y * h;
      this.ctx.moveTo(lx + 2, ly);
      this.ctx.arc(lx, ly, 2, 0, Math.PI * 2);
    }
    this.ctx.fill();

    this.ctx.fillStyle = '#ff758f';
    this.ctx.beginPath();
    for (const tipIdx of [4, 8, 12, 16, 20]) {
      const lm = landmarks[tipIdx];
      const lx = lm.x * w;
      const ly = lm.y * h;
      this.ctx.moveTo(lx + 3, ly);
      this.ctx.arc(lx, ly, 3, 0, Math.PI * 2);
    }
    this.ctx.fill();

    const wrist = landmarks[0];
    const midMcp = landmarks[9];
    const palmSize = Math.max(0.05, dist2D(wrist, midMcp));

    const rawNormX = Math.max(-1.25, Math.min(1.25, (0.5 - midMcp.x) * 2.5));
    const rawNormY = Math.max(-1.15, Math.min(1.15, (0.5 - midMcp.y) * 2.3));
    if (!this.hasSmoothPos) {
      this.smoothNormX = rawNormX;
      this.smoothNormY = rawNormY;
      this.hasSmoothPos = true;
    } else {
      const dx = rawNormX - this.smoothNormX;
      const dy = rawNormY - this.smoothNormY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.008) {
        // Clamp per-step jump so fast hand swaps/glitches never cause a sudden hitch
        const stepScale = Math.min(1, 0.28 / dist);
        this.smoothNormX += dx * 0.52 * stepScale + dx * 0.14 * (1 - stepScale);
        this.smoothNormY += dy * 0.52 * stepScale + dy * 0.14 * (1 - stepScale);
      }
    }
    this.onHandMove?.(this.smoothNormX, this.smoothNormY);

    const now = performance.now();

    // Check individual finger extensions
    const isExtended = (tipIdx, pipIdx) => {
      const tipDist = dist2D(landmarks[tipIdx], wrist);
      const pipDist = dist2D(landmarks[pipIdx], wrist);
      return tipDist > pipDist * 1.08 && tipDist > palmSize * 0.98;
    };

    const idxExt = isExtended(8, 6);
    const midExt = isExtended(12, 10);
    const ringExt = isExtended(16, 14);
    const pinkyExt = isExtended(20, 18);
    const thumbExt = dist2D(landmarks[4], landmarks[17]) / palmSize > 0.96;

    const extendedCount = [idxExt, midExt, ringExt, pinkyExt, thumbExt].filter(Boolean).length;

    // Hidden Easter Egg 2: Peace sign (Index + Middle extended, Ring + Pinky curled) -> Toggle Giao Thừa Night Mode!
    const isPeace = idxExt && midExt && !ringExt && !pinkyExt;
    if (isPeace) {
      this.peaceFrames++;
      if (this.peaceFrames === 5 && now - this.lastPeaceAt > 1800) {
        this.lastPeaceAt = now;
        this.onPeace?.();
        this.emitStatus('✌️ Đêm Giao Thừa');
        return;
      }
    } else {
      this.peaceFrames = 0;
    }

    let detected = null;
    if (!isPeace && extendedCount >= 3) {
      detected = 'open';
    } else if (extendedCount <= 1) {
      detected = 'fist';
    }

    if (detected) {
      if (detected === this.pendingGesture) {
        this.gestureFrames++;
      } else {
        this.pendingGesture = detected;
        this.gestureFrames = 1;
      }

      if (this.gestureFrames >= 2) {
        if (this.lastGesture !== detected) {
          this.lastGesture = detected;
          this.onGesture?.(detected);
        }
        this.emitStatus(detected === 'open' ? '🖐️ Xòe tay' : '✊ Nắm tay');
      }
    } else {
      this.emitStatus('✋ Giơ bàn tay');
    }
  }
}
