import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const sourceFontPath = path.join(
  rootDir,
  'node_modules/@fontsource/noto-sans-egyptian-hieroglyphs/files/noto-sans-egyptian-hieroglyphs-egyptian-hieroglyphs-400-normal.woff2'
);
const outDir = path.join(rootDir, 'src/assets');
const outFontPath = path.join(outDir, 'noto-hieroglyphs-subset.woff2');

function collectFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, acc);
    } else if (/\.(ts|tsx|css|html)$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

const files = [...collectFiles(path.join(rootDir, 'src')), path.join(rootDir, 'index.html')];
const glyphSet = new Set(['𓋹', '𓍹', '𓍺', '𓍷', '𓍶']);

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const ch of content) {
    const cp = ch.codePointAt(0);
    if (cp !== undefined && cp >= 0x13000 && cp <= 0x143fa) {
      glyphSet.add(ch);
    }
  }
}

const subsetText = Array.from(glyphSet).sort().join('');
const sourceBuffer = fs.readFileSync(sourceFontPath);
const subsetBuffer = await subsetFont(sourceBuffer, subsetText, {
  targetFormat: 'woff2',
  noLayoutClosure: true,
  layoutFeatures: [],
});

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFontPath, subsetBuffer);

const beforeKb = (sourceBuffer.length / 1024).toFixed(1);
const afterKb = (subsetBuffer.length / 1024).toFixed(1);
console.log(
  `Subsetted ${glyphSet.size} hieroglyphs: ${beforeKb} kB -> ${afterKb} kB (${outFontPath})`
);
