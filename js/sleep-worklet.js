// The app's sleep sounds, made live, one sample at a time (no recordings). A port of
// Nightline/Scribble/Live/ScribbleSleepSounds.swift (ScribbleSoundMaker): rain, crickets, the sea.
// Runs on the audio thread as an AudioWorklet. The same seed gives the same sound.

const MODULO = 2000001;
const TWO_32_MOD = 4294967296 % MODULO;

class SoundMaker {
  constructor(kind, rate, seedLo, seedHi) {
    this.kind = kind;
    this.rate = rate;
    // the app's 64-bit xorshift, kept as two 32-bit halves so it never allocates
    this.lo = (seedLo | 1) >>> 0;
    this.hi = seedHi >>> 0;
    this.sample = 0;
    this.soft = 0; this.softer = 0; this.brown = 0; this.drop = 0;
    this.crickets = [
      { pitch: 4300, every: Math.floor(rate * 1.25), wait: Math.floor(rate * 0.3), phase: 0 },
      { pitch: 4750, every: Math.floor(rate * 1.6), wait: Math.floor(rate * 0.9), phase: 0 },
    ];
    this.pulse = 0.04 + 0.025;
    this.chirpLength = Math.floor(rate * this.pulse * 3);
  }

  /** A random number between -1 and 1 (xorshift 13, 7, 17). */
  noise() {
    let { lo, hi } = this;
    hi = (hi ^ ((hi << 13) | (lo >>> 19))) >>> 0; lo = (lo ^ (lo << 13)) >>> 0;
    lo = (lo ^ ((lo >>> 7) | (hi << 25))) >>> 0; hi = (hi ^ (hi >>> 7)) >>> 0;
    hi = (hi ^ ((hi << 17) | (lo >>> 15))) >>> 0; lo = (lo ^ (lo << 17)) >>> 0;
    this.lo = lo; this.hi = hi;
    const mod = (((hi % MODULO) * TWO_32_MOD) + (lo % MODULO)) % MODULO;
    return mod / 1000000 - 1;
  }

  next() {
    this.sample += 1;
    let value;
    if (this.kind === "rain") value = this.rain();
    else if (this.kind === "sea") value = this.sea();
    else value = this.cricketNight();
    return Math.max(-1, Math.min(1, value));
  }

  /** Soft hiss, with drops pattering on it. */
  rain() {
    const white = this.noise();
    this.soft += 0.45 * (white - this.soft);
    // about 26 drops a second
    if (Math.abs(this.noise()) < 26 / this.rate) this.drop = 0.25 + 0.3 * Math.abs(this.noise());
    this.drop *= 0.994;
    return this.soft * 0.32 + this.drop * this.noise() * 0.5;
  }

  /** Deep rumble that swells and draws back like waves, about every nine seconds. */
  sea() {
    this.brown = (this.brown + this.noise() * 0.02) * 0.998;
    this.softer += 0.08 * (this.noise() - this.softer);
    const wave = 0.5 - 0.5 * Math.cos((2 * Math.PI * this.sample) / (this.rate * 9));
    const swell = 0.3 + 0.7 * Math.pow(wave, 1.6);
    return (this.brown * 3.2 + this.softer * 0.25 * swell) * swell * 0.6;
  }

  /** A quiet night with two crickets chirping in threes. */
  cricketNight() {
    this.softer += 0.05 * (this.noise() - this.softer);
    let value = this.softer * 0.05;
    for (const c of this.crickets) {
      c.wait -= 1;
      if (c.wait < -this.chirpLength) c.wait = c.every + Math.floor(Math.abs(this.noise()) * this.rate * 0.3);
      if (c.wait >= 0) continue;
      const into = -c.wait / this.rate;
      const inPulse = into % this.pulse;
      c.phase += (2 * Math.PI * c.pitch) / this.rate;
      if (inPulse < 0.04) value += Math.sin(c.phase) * Math.sin((Math.PI * inPulse) / 0.04) * 0.11;
    }
    return value;
  }
}

class SleepSoundProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const { kind, seedLo, seedHi } = options.processorOptions;
    this.maker = new SoundMaker(kind, sampleRate, seedLo, seedHi);
  }

  process(_inputs, outputs) {
    const channels = outputs[0];
    const first = channels[0];
    for (let i = 0; i < first.length; i += 1) first[i] = this.maker.next();
    for (let c = 1; c < channels.length; c += 1) channels[c].set(first);
    return true;
  }
}

registerProcessor("sleep-sound", SleepSoundProcessor);
