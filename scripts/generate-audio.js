const fs = require('fs');
const path = require('path');
const outDir = path.join(__dirname, '..', 'public', 'audio');
function writeWav(filePath, samples, sampleRate = 44100) {
  const dataSize = samples.length * 2;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < samples.length; i++) {
    buffer.writeInt16LE(Math.floor(Math.max(-1, Math.min(1, samples[i])) * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}
function env(i, total, attack = 0.02, release = 0.08) {
  return Math.min(1, i / (total * attack)) * Math.min(1, (total - i) / (total * release));
}
function tone(freq, duration, sampleRate = 44100, volume = 0.3) {
  const total = Math.floor(duration * sampleRate);
  const out = new Float32Array(total);
  for (let i = 0; i < total; i++) out[i] = Math.sin(2 * Math.PI * freq * (i / sampleRate)) * env(i, total) * volume;
  return out;
}
function whoosh(duration = 0.35, sampleRate = 44100) {
  const total = Math.floor(duration * sampleRate);
  const out = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const p = i / total;
    const noise = (Math.random() * 2 - 1) * (1 - p * 0.3);
    const sweep = Math.sin(2 * Math.PI * (200 + p * 1400) * (i / sampleRate));
    out[i] = (noise * 0.35 + sweep * 0.2) * env(i, total, 0.05, 0.2);
  }
  return out;
}
function mix(...arrays) {
  const len = Math.max(...arrays.map((a) => a.length));
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) out[i] = arrays.reduce((s, a) => s + (a[i] || 0), 0);
  return out;
}
fs.mkdirSync(outDir, {recursive: true});
writeWav(path.join(outDir, 'transition-whoosh.wav'), whoosh());
writeWav(path.join(outDir, 'transition-pop.wav'), tone(880, 0.12, 44100, 0.45));
writeWav(path.join(outDir, 'bg-music.wav'), mix(tone(220, 50, 44100, 0.08), tone(330, 50, 44100, 0.05), tone(440, 50, 44100, 0.03)));
console.log('ok');