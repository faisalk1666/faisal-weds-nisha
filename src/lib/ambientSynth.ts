/**
 * A gentle, generative ambient pad in Maqam Hijaz — used as a graceful
 * fallback when no audio file is provided. Pure Web Audio, no assets.
 */
const HIJAZ = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33];

export class AmbientSynth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private started = false;

  /** Must be called inside a user gesture so the context is allowed to run. */
  prepare() {
    if (this.ctx) return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;

    // Soft echo "space" for an airy, reverberant feel.
    const delay = this.ctx.createDelay(2);
    delay.delayTime.value = 0.42;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.38;
    const tone = this.ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 1800;
    delay.connect(feedback).connect(tone).connect(delay);
    this.master.connect(this.ctx.destination);
    this.master.connect(delay);
    delay.connect(this.ctx.destination);
  }

  get isSupported() {
    return this.ctx !== null;
  }

  start(volume = 0.16) {
    if (!this.ctx || !this.master) return;
    void this.ctx.resume();
    if (!this.started) {
      this.started = true;
      this.drone(146.83);
      this.drone(220.0, 0.5);
      this.timer = window.setInterval(() => this.note(), 1700);
    }
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(volume, t + 3);
  }

  pause() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0, t + 0.6);
  }

  dispose() {
    if (this.timer) window.clearInterval(this.timer);
    void this.ctx?.close();
    this.ctx = null;
  }

  private drone(freq: number, level = 0.7) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 0.12 * level;
    gain.gain.value = 0.22 * level;
    lfo.connect(lfoGain).connect(gain.gain);
    osc.connect(gain).connect(this.master);
    osc.start();
    lfo.start();
  }

  private note() {
    if (!this.ctx || !this.master || this.ctx.state !== 'running') return;
    // Gentle melodic random walk across the scale.
    this.step = Math.max(0, Math.min(HIJAZ.length - 1, this.step + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
    if (Math.random() < 0.25) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = HIJAZ[this.step];
    filter.type = 'lowpass';
    filter.frequency.value = 1200;
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.16, t + 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    osc.connect(filter).connect(env).connect(this.master);
    osc.start(t);
    osc.stop(t + 3.3);
  }
}
