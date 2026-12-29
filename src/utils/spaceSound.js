let sharedCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/* Cinematic Space, Thunder & Satellite Web Audio API Engine (zero external MP3s):
   1. Electric Crack / Satellite Ping (0.00s): crisp snap + high harmonic ping synced to lightning flash
   2. Distant Thunder Rumble (0.04s -> 1.82s): low-pass filtered noise burst (40Hz - 140Hz)
   3. Warp Hum (0.28s -> 1.65s): soft rising synth sweep (60Hz -> 180Hz) as camera warps into portfolio */
export function playSpaceLaunchSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.95, now + 0.04);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.95);
  master.connect(ctx.destination);

  // 1a. Electric crack transient (short high-pass noise snap)
  const crackLen = Math.floor(ctx.sampleRate * 0.14);
  const crackBuf = ctx.createBuffer(1, crackLen, ctx.sampleRate);
  const crackData = crackBuf.getChannelData(0);
  for (let i = 0; i < crackLen; i++) {
    const env = Math.exp(-i / (crackLen * 0.22));
    crackData[i] = (Math.random() * 2 - 1) * env;
  }
  const crackSrc = ctx.createBufferSource();
  crackSrc.buffer = crackBuf;
  const crackHP = ctx.createBiquadFilter();
  crackHP.type = 'bandpass';
  crackHP.frequency.setValueAtTime(2800, now);
  crackHP.frequency.exponentialRampToValueAtTime(950, now + 0.12);
  crackHP.Q.value = 1.4;
  const crackGain = ctx.createGain();
  crackGain.gain.setValueAtTime(0.28, now);
  crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  crackSrc.connect(crackHP);
  crackHP.connect(crackGain);
  crackGain.connect(master);
  crackSrc.start(now);

  // 1b. Satellite telemetry ping (crisp cyan harmonic chime)
  [
    { freq: 1318.5, peak: 0.065, start: 0.01, dur: 0.72 },
    { freq: 1975.5, peak: 0.038, start: 0.07, dur: 0.68 },
  ].forEach(({ freq, peak, start, dur }) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + start);
    g.gain.setValueAtTime(0.0001, now + start);
    g.gain.linearRampToValueAtTime(peak, now + start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.05);
  });

  // 2. Distant Thunder Rumble (low-pass filtered noise burst, 40Hz - 140Hz over 1.8s)
  const thunderLen = Math.floor(ctx.sampleRate * 1.9);
  const thunderBuf = ctx.createBuffer(1, thunderLen, ctx.sampleRate);
  const thunderData = thunderBuf.getChannelData(0);
  // Subtle Brownian-leaning noise for deeper rolling thunder body
  let last = 0;
  for (let i = 0; i < thunderLen; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.08 * white) / 1.08;
    thunderData[i] = last * 3.2;
  }
  const thunderSrc = ctx.createBufferSource();
  thunderSrc.buffer = thunderBuf;
  const thunderLP = ctx.createBiquadFilter();
  thunderLP.type = 'lowpass';
  thunderLP.frequency.setValueAtTime(140, now + 0.04);
  thunderLP.frequency.exponentialRampToValueAtTime(92, now + 0.65);
  thunderLP.frequency.exponentialRampToValueAtTime(42, now + 1.82);
  thunderLP.Q.value = 1.8;

  const thunderGain = ctx.createGain();
  thunderGain.gain.setValueAtTime(0.0001, now + 0.04);
  thunderGain.gain.linearRampToValueAtTime(0.55, now + 0.26);
  thunderGain.gain.linearRampToValueAtTime(0.32, now + 0.72);
  thunderGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.84);

  thunderSrc.connect(thunderLP);
  thunderLP.connect(thunderGain);
  thunderGain.connect(master);
  thunderSrc.start(now + 0.04);
  thunderSrc.stop(now + 1.9);

  // 3. Rising Warp Hum (60Hz -> 180Hz synth sweep with gentle harmonic sheen)
  const warpOsc1 = ctx.createOscillator();
  const warpOsc2 = ctx.createOscillator();
  const warpFilter = ctx.createBiquadFilter();
  const warpGain = ctx.createGain();

  warpOsc1.type = 'sine';
  warpOsc1.frequency.setValueAtTime(60, now + 0.26);
  warpOsc1.frequency.exponentialRampToValueAtTime(180, now + 1.48);

  warpOsc2.type = 'triangle';
  warpOsc2.frequency.setValueAtTime(120, now + 0.26);
  warpOsc2.frequency.exponentialRampToValueAtTime(360, now + 1.48);

  warpFilter.type = 'lowpass';
  warpFilter.frequency.setValueAtTime(220, now + 0.26);
  warpFilter.frequency.exponentialRampToValueAtTime(980, now + 1.2);
  warpFilter.frequency.exponentialRampToValueAtTime(360, now + 1.72);

  warpGain.gain.setValueAtTime(0.0001, now + 0.26);
  warpGain.gain.linearRampToValueAtTime(0.24, now + 0.86);
  warpGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.75);

  warpOsc1.connect(warpFilter);
  warpOsc2.connect(warpFilter);
  warpFilter.connect(warpGain);
  warpGain.connect(master);
  warpOsc1.start(now + 0.26);
  warpOsc2.start(now + 0.26);
  warpOsc1.stop(now + 1.8);
  warpOsc2.stop(now + 1.8);
}

/* Soft glass chime when toggling sound back on */
export function playToggleChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(660, now);
  osc.frequency.exponentialRampToValueAtTime(990, now + 0.085);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.05, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

/* Subtle telemetry ping when hovering the Launch button (if audio already unlocked) */
export function playHoverPing() {
  if (!sharedCtx || sharedCtx.state !== 'running') return;
  const now = sharedCtx.currentTime;
  const osc = sharedCtx.createOscillator();
  const gain = sharedCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(1180, now + 0.04);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.022, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
  osc.connect(gain);
  gain.connect(sharedCtx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}
