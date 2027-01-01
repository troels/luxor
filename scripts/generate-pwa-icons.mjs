/**
 * Generates crisp anti-aliased RGBA PNG app icons for Android WebAPK & iOS Home Screen
 * using only Node built-in modules (`node:zlib`, `node:fs`).
 * Design: Lapis-Lazuli rounded/full square with a golden Royal Cartouche & gleaming Ankh.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/icons');

// Precompute CRC32 table for valid PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodeRgbaPng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  // Prepend filter byte 0 (None) to each scanline
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// Signed distance to rounded box centered at (0,0) with half-extents (bx, by) and corner radius r
function sdRoundBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  const outDist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inDist = Math.min(Math.max(qx, qy), 0);
  return outDist + inDist - r;
}

// Signed distance to segment (ax,ay)-(bx,by)
function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp01((pax * bax + pay * bay) / (bax * bax + bay * bay));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

/**
 * Evaluates normalized coordinates (nx, ny) in [-1, 1] and returns [r, g, b, a] in 0..255.
 */
function sampleIconPixel(nx, ny, maskable, pixelSize) {
  const aa = pixelSize * 1.35;

  // 1. Background plate (rounded square for 'any', full bleed for 'maskable' & iOS apple-touch-icon)
  let bgAlpha = 1;
  if (!maskable) {
    const dBg = sdRoundBox(nx, ny, 0.94, 0.94, 0.22);
    bgAlpha = 1 - smoothstep(-aa, aa, dBg);
    if (bgAlpha <= 0) return [0, 0, 0, 0];
  }

  // Scale inner artwork slightly inward on maskable icons so it sits comfortably inside Android's 80% safe circle
  const scale = maskable ? 1.24 : 1.0;
  const x = nx * scale;
  const y = ny * scale;

  // Deep Lapis-Lazuli radial night-sky tomb-ceiling gradient
  const distCenter = Math.hypot(x, y * 0.95);
  const glow = clamp01(1 - distCenter * 0.72);
  let r = Math.round(10 + glow * 16);
  let g = Math.round(38 + glow * 48);
  let b = Math.round(68 + glow * 62);

  // Subtle warm golden center aura behind the Ankh
  const ankhAura = Math.exp(-(x * x + (y + 0.04) * (y + 0.04)) * 3.8);
  r = Math.min(255, Math.round(r + ankhAura * 42));
  g = Math.min(255, Math.round(g + ankhAura * 30));
  b = Math.min(255, Math.round(b + ankhAura * 8));

  // Gold metallic color gradient (top-left bright #fef08a -> mid #fbbf24 -> bottom-right #d97706)
  const goldShade = clamp01(0.5 - x * 0.28 - y * 0.38);
  const goldR = Math.round(217 + goldShade * 37);
  const goldG = Math.round(135 + goldShade * 98);
  const goldB = Math.round(18 + goldShade * 110);

  // 2. Golden Royal Cartouche Ring (shenu oval + horizontal base knot bar)
  const dCartoucheBox = sdRoundBox(x, y + 0.03, 0.52, 0.67, 0.51);
  const dCartoucheRing = Math.abs(dCartoucheBox) - 0.042;
  const dBaseBar = sdSegment(x, y, -0.38, 0.72, 0.38, 0.72) - 0.042;
  const dTie = sdSegment(x, y, -0.11, 0.68, 0.11, 0.68) - 0.052;
  const dCartouche = Math.min(dCartoucheRing, dBaseBar, dTie);

  // 3. Central Egyptian Ankh (𓋹)
  // Teardrop loop centered at (0, -0.23)
  const lx = x / 0.84;
  const ly = (y + 0.24) / 1.05;
  // Taper bottom of loop toward crossbar knot at (0, -0.02)
  const taper = clamp01((y + 0.26) * 2.2);
  const loopRadius = 0.215 - taper * 0.045;
  const dLoop = Math.abs(Math.hypot(lx, ly) - loopRadius) - 0.058;

  // Crossbar with slight flared ends
  const flareX = Math.pow(Math.abs(x) / 0.31, 2) * 0.012;
  const dCross = sdSegment(x, y, -0.29, -0.01, 0.29, -0.01) - (0.052 + flareX);

  // Vertical pillar with flared foot
  const flareY = clamp01((y - 0.1) * 1.8) * 0.016;
  const dStem = sdSegment(x, y, 0, -0.02, 0, 0.48) - (0.054 + flareY);

  // Decorative royal knot band at the Ankh's neck
  const dNeckKnot = sdRoundBox(x, y + 0.01, 0.082, 0.064, 0.025);

  const dAnkh = Math.min(dLoop, dCross, dStem, dNeckKnot);
  const dGold = Math.min(dCartouche, dAnkh);

  // Soft drop shadow beneath gold reliefs
  const dShadow = Math.min(
    Math.abs(sdRoundBox(x - 0.015, y + 0.03 - 0.02, 0.52, 0.67, 0.51)) - 0.042,
    sdSegment(x - 0.015, y - 0.02, 0, -0.02, 0, 0.48) - 0.06
  );
  const shadowMask = (1 - smoothstep(-0.04, 0.06, dShadow)) * 0.38;
  r = Math.round(r * (1 - shadowMask));
  g = Math.round(g * (1 - shadowMask));
  b = Math.round(b * (1 - shadowMask));

  // Blend gold relief + subtle inner bevel highlight
  const goldMask = 1 - smoothstep(-aa * scale, aa * scale, dGold);
  if (goldMask > 0) {
    const ridge = clamp01(1 - Math.abs(dGold + 0.022) / 0.028) * 0.32;
    const gr = Math.min(255, Math.round(goldR + ridge * 55));
    const gg = Math.min(255, Math.round(goldG + ridge * 55));
    const gb = Math.min(255, Math.round(goldB + ridge * 75));
    r = Math.round(r * (1 - goldMask) + gr * goldMask);
    g = Math.round(g * (1 - goldMask) + gg * goldMask);
    b = Math.round(b * (1 - goldMask) + gb * goldMask);
  }

  return [r, g, b, Math.round(bgAlpha * 255)];
}

function renderIconPng(size, maskable) {
  const rgba = Buffer.alloc(size * size * 4);
  const pixelSize = 2 / size;

  for (let py = 0; py < size; py++) {
    const ny = ((py + 0.5) / size) * 2 - 1;
    for (let px = 0; px < size; px++) {
      const nx = ((px + 0.5) / size) * 2 - 1;
      const [r, g, b, a] = sampleIconPixel(nx, ny, maskable, pixelSize);
      const offset = (py * size + px) * 4;
      rgba[offset] = r;
      rgba[offset + 1] = g;
      rgba[offset + 2] = b;
      rgba[offset + 3] = a;
    }
  }

  return encodeRgbaPng(size, size, rgba);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const targets = [
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'icon-maskable-512.png', size: 512, maskable: true },
];

for (const t of targets) {
  const outPath = path.join(OUT_DIR, t.file);
  const png = renderIconPng(t.size, t.maskable);
  fs.writeFileSync(outPath, png);
}

console.log(
  `Generated ${targets.length} PWA app icons in ${OUT_DIR}`
);
