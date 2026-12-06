import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Generate a 3.8 second 44.1kHz 16-bit mono WAV file for IGNITEROUGE boot sound
const sampleRate = 44100;
const duration = 3.8;
const numSamples = Math.floor(sampleRate * duration);
const dataBuffer = Buffer.alloc(numSamples * 2);

for (let i = 0; i < numSamples; i++) {
  const t = i / sampleRate;
  
  // 1. Initial Mechanical Spark / Transient Click (0.0s - 0.15s)
  let clickVal = 0;
  if (t < 0.15) {
    const clickEnv = Math.exp(-t * 35);
    const clickFreq = 1200 + Math.sin(t * 100) * 800;
    clickVal = (Math.sin(2 * Math.PI * clickFreq * t) + (Math.random() * 2 - 1) * 0.5) * clickEnv * 0.5;
  }

  // 2. Heavy Sub-Bass Ignition Swoop & Power Pulse (0.0s - 2.2s)
  // Sweeps up from 35Hz to 160Hz then settles into a deep 50Hz sub rumble
  const subFreq = t < 0.4 ? 35 + (t / 0.4) * 125 : 160 * Math.exp(-(t - 0.4) * 1.5) + 50;
  const subEnv = Math.exp(-t * 0.75) * 0.7;
  // Saturation/warmth via tanh-like shaping
  const subRaw = Math.sin(2 * Math.PI * subFreq * t) + 0.3 * Math.sin(4 * Math.PI * subFreq * t);
  const subVal = Math.tanh(subRaw * 1.5) * subEnv;

  // 3. Futuristic Power-Up Transformer Synth Chord (0.2s - 2.8s)
  // Chord: A2 (110Hz), E3 (164.81Hz), A3 (220Hz), C#4 (277.18Hz), E4 (329.63Hz), A4 (440Hz)
  const freqs = [110, 164.81, 220, 277.18, 329.63, 440, 659.25];
  let synthSum = 0;
  const synthEnv = t < 0.3 ? (t / 0.3) * 0.45 : Math.exp(-(t - 0.3) * 1.1) * 0.45;
  // Low-frequency oscillation (tremolo/vibrato) for dynamic power feel
  const lfo = 1 + 0.15 * Math.sin(2 * Math.PI * 6 * t);

  freqs.forEach((f, idx) => {
    // Detuned dual oscillators for rich stereo/chorus depth
    const osc1 = Math.sin(2 * Math.PI * f * lfo * t);
    const osc2 = Math.sin(2 * Math.PI * (f * 1.006) * t);
    synthSum += (osc1 + osc2 * 0.7) * (1 / (idx + 1));
  });
  const synthVal = synthSum * synthEnv;

  // 4. Cybernetic High-Frequency Energy Resonance / Sparkle (0.4s - 3.5s)
  const chimeEnv = t < 0.5 ? 0 : Math.exp(-(t - 0.5) * 1.8) * 0.25;
  const chimeFreq1 = 1760; // A6
  const chimeFreq2 = 2637; // E7
  const chimeVal = (
    Math.sin(2 * Math.PI * chimeFreq1 * t + Math.sin(12 * Math.PI * t) * 2) +
    Math.sin(2 * Math.PI * chimeFreq2 * t) * 0.6
  ) * chimeEnv;

  // 5. Filtered White Noise Blast (0.0s - 0.5s)
  const noiseEnv = t < 0.5 ? Math.exp(-t * 6) * 0.2 : 0;
  const noiseVal = (Math.random() * 2 - 1) * noiseEnv;

  // Final Master Mix
  let mix = clickVal + subVal + synthVal + chimeVal + noiseVal;
  
  // Master Soft Clipper
  mix = Math.max(-0.95, Math.min(0.95, mix));

  const int16 = Math.floor(mix * 32767);
  dataBuffer.writeInt16LE(int16, i * 2);
}

// RIFF WAV Header Construction
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + dataBuffer.length, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);  // PCM
header.writeUInt16LE(1, 22);  // Mono
header.writeUInt32LE(sampleRate, 24);
header.writeUInt32LE(sampleRate * 2, 28);
header.writeUInt16LE(2, 32);  // Block align
header.writeUInt16LE(16, 34); // 16-bit
header.write('data', 36);
header.writeUInt32LE(dataBuffer.length, 40);

const fullWav = Buffer.concat([header, dataBuffer]);

const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'igniterouge-boot.wav'), fullWav);
console.log('Successfully generated updated /public/igniterouge-boot.wav (' + fullWav.length + ' bytes)');
