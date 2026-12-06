// Procedural Web Audio API Sound and G-Funk Synth System
class SoundSystem {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.bgmPlaying = false;
        this.bgmTimer = null;
        this.step = 0;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playPunch() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // White noise snap
        const bufferSize = this.ctx.sampleRate * 0.08;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        // Low thud
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);

        const oscGain = this.ctx.createGain();
        oscGain.gain.setValueAtTime(0.6, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.connect(oscGain);
        oscGain.connect(this.ctx.destination);

        noise.start(now);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    playHeavyHit() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(90, now);
        osc.frequency.exponentialRampToValueAtTime(25, now + 0.25);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
    }

    playShuriken() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(250, now + 0.12);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playParry() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.setValueAtTime(1800, now + 0.04);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
    }

    playCoin() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(987.77, now); // B5
        osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
    }

    playSuper850() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const chords = [523.25, 659.25, 783.99, 1046.50]; // C Major
        chords.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, now + idx * 0.05);

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(800, now);
            filter.frequency.exponentialRampToValueAtTime(4000, now + 0.6);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now + idx * 0.05);
            osc.stop(now + 0.85);
        });
    }

    playLaser() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1800, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.4);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
    }

    // Procedural West Coast G-Funk Beat & Bassline
    startBGM() {
        if (this.bgmPlaying || !this.ctx) return;
        this.bgmPlaying = true;
        this.step = 0;

        // Bassline notes (D minor / G minor West Coast funk progression)
        const bassNotes = [73.42, 0, 73.42, 87.31, 98.00, 0, 87.31, 73.42, 65.41, 0, 73.42, 0, 98.00, 110.00, 98.00, 87.31];
        // High sine lead melody
        const leadNotes = [587.33, 0, 0, 659.25, 698.46, 0, 587.33, 0, 783.99, 0, 698.46, 0, 587.33, 0, 0, 0];

        const bpm = 94;
        const interval = (60 / bpm) / 4 * 1000;

        this.bgmTimer = setInterval(() => {
            if (!this.bgmPlaying || !this.ctx || this.muted) return;
            const now = this.ctx.currentTime;
            const idx = this.step % 16;

            // Kick on 0, 4, 8, 10
            if (idx === 0 || idx === 8 || idx === 10) {
                const kick = this.ctx.createOscillator();
                kick.type = 'sine';
                kick.frequency.setValueAtTime(110, now);
                kick.frequency.exponentialRampToValueAtTime(35, now + 0.08);
                const kgain = this.ctx.createGain();
                kgain.gain.setValueAtTime(0.5, now);
                kgain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
                kick.connect(kgain);
                kgain.connect(this.ctx.destination);
                kick.start(now);
                kick.stop(now + 0.09);
            }

            // Snare / Clap on 4, 12
            if (idx === 4 || idx === 12) {
                const bSize = this.ctx.sampleRate * 0.07;
                const buf = this.ctx.createBuffer(1, bSize, this.ctx.sampleRate);
                const d = buf.getChannelData(0);
                for (let i = 0; i < bSize; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bSize * 0.25));
                const sNoise = this.ctx.createBufferSource();
                sNoise.buffer = buf;
                const sGain = this.ctx.createGain();
                sGain.gain.setValueAtTime(0.3, now);
                sGain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
                sNoise.connect(sGain);
                sGain.connect(this.ctx.destination);
                sNoise.start(now);
            }

            // Bass note
            const bFreq = bassNotes[idx];
            if (bFreq > 0) {
                const bass = this.ctx.createOscillator();
                bass.type = 'sawtooth';
                bass.frequency.setValueAtTime(bFreq, now);
                const bFilter = this.ctx.createBiquadFilter();
                bFilter.type = 'lowpass';
                bFilter.frequency.setValueAtTime(260, now);
                const bGain = this.ctx.createGain();
                bGain.gain.setValueAtTime(0.25, now);
                bGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
                bass.connect(bFilter);
                bFilter.connect(bGain);
                bGain.connect(this.ctx.destination);
                bass.start(now);
                bass.stop(now + 0.16);
            }

            // G-Funk Synth Lead (Whistle sine)
            const lFreq = leadNotes[idx];
            if (lFreq > 0) {
                const lead = this.ctx.createOscillator();
                lead.type = 'sine';
                lead.frequency.setValueAtTime(lFreq, now);
                lead.frequency.linearRampToValueAtTime(lFreq * 1.02, now + 0.2);
                const lGain = this.ctx.createGain();
                lGain.gain.setValueAtTime(0.12, now);
                lGain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
                lead.connect(lGain);
                lGain.connect(this.ctx.destination);
                lead.start(now);
                lead.stop(now + 0.25);
            }

            this.step++;
        }, interval);
    }

    stopBGM() {
        this.bgmPlaying = false;
        if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
        }
    }
}

window.soundSystem = new SoundSystem();
