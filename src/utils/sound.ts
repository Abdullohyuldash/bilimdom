// Procedural Web Audio API sound effects (zero external audio files)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.11,
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 520, 0, 0.08, 'triangle', 0.08);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  // Bright major arpeggio (C5 - E5 - G5 - C6)
  playTone(ctx, 523.25, 0.0, 0.18, 'triangle', 0.12);
  playTone(ctx, 659.25, 0.09, 0.18, 'triangle', 0.12);
  playTone(ctx, 783.99, 0.18, 0.22, 'triangle', 0.12);
  playTone(ctx, 1046.5, 0.28, 0.36, 'sine', 0.14);
}

export function playEncouragingSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  // Gentle, warm supportive marimba-like two-note interval (G4 -> A4)
  playTone(ctx, 392.0, 0.0, 0.22, 'sine', 0.09);
  playTone(ctx, 440.0, 0.14, 0.28, 'sine', 0.09);
}
