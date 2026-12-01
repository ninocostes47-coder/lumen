// Génère les icônes PNG de l'application (sans dépendance) : losange doré sur fond sombre.
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

const GOLD = [216, 180, 106];
const SOFT = [138, 111, 58];

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, pixel) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel(x + 0.5, y + 0.5);
      const o = y * (size * 4 + 1) + 1 + x * 4;
      raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
}
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t))));
const cov = (d, aa) => Math.max(0, Math.min(1, 0.5 - d / aa)); // anticrénelage

function icon(size, scale) {
  const c = size / 2, s = size * scale, aa = size / 512 * 1.2;
  return (x, y) => {
    const dx = (x - c) / s, dy = (y - c) / s;
    const r = Math.hypot(x - c, y - c) / size;
    let col = mix([24, 22, 30], [9, 9, 12], r * 1.6);
    // halo
    col = mix(col, SOFT, Math.max(0, 0.35 - r) * 0.9);
    const m = Math.abs(dx) * 0.86 + Math.abs(dy) * 0.74; // losange (plus haut que large)
    const outer = Math.abs(m - 0.36) * s;
    col = mix(col, GOLD, cov(outer - size * 0.007, aa));
    const inner = (m - 0.2) * s;
    col = mix(col, mix(GOLD, SOFT, 0.5), cov(inner, aa) * 0.28);
    const cross = Math.min(
      Math.abs(dx) * s + (Math.abs(dy) < 0.13 ? 0 : 1e9),
      Math.abs(dy) * s + (Math.abs(dx) < 0.13 ? 0 : 1e9),
    );
    col = mix(col, GOLD, cov(cross - size * 0.0055, aa));
    col = mix(col, GOLD, cov(Math.hypot(dx, dy) * s - size * 0.022, aa));
    return col;
  };
}

mkdirSync('public/icons', { recursive: true });
writeFileSync('public/icons/apple-touch-icon.png', png(180, icon(180, 0.74)));
writeFileSync('public/icons/icon-192.png', png(192, icon(192, 0.74)));
writeFileSync('public/icons/icon-512.png', png(512, icon(512, 0.74)));
writeFileSync('public/icons/icon-maskable-512.png', png(512, icon(512, 0.6)));
console.log('Icônes générées dans public/icons');
