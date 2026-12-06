/**
 * Generates one QR code per Talking Tree.
 *
 * Each code opens that tree's page (<site address>/talking-trees/<tree-id>).
 * Tree IDs are read from src/data/talkingTreesData.js, so a new tree gets a
 * code automatically the next time this script runs.
 *
 * Usage:
 *   npm run qr                                   (uses the ugdev address below)
 *   npm run qr -- http://some-other-address:4000 (if the site moves)
 *
 * Output: qr-codes/<tree-id>.png (for printing) and qr-codes/<tree-id>.svg
 * (scales to any size without going blurry).
 *
 * Author: Sean Kostlac
 */
import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const DEFAULT_SITE = 'http://ugdev.cs-smu.ca:4000';
const site = (process.argv[2] || DEFAULT_SITE).replace(/\/+$/, '');

const dataFile = fs.readFileSync(path.resolve('src/data/talkingTreesData.js'), 'utf8');
const treeIds = [...dataFile.matchAll(/^\s*id:\s*['"]([a-z0-9-]+)['"]/gm)].map((m) => m[1]);

if (treeIds.length === 0) {
  console.error('No tree IDs found in src/data/talkingTreesData.js');
  process.exit(1);
}

const outDir = path.resolve('qr-codes');
fs.mkdirSync(outDir, { recursive: true });

// High error correction ('H') keeps the code scannable if a printed sign gets dirty or scratched outdoors.
const options = { errorCorrectionLevel: 'H', margin: 4 };

for (const id of treeIds) {
  const url = `${site}/talking-trees/${id}`;
  await QRCode.toFile(path.join(outDir, `${id}.png`), url, { ...options, width: 1200 });
  fs.writeFileSync(path.join(outDir, `${id}.svg`), await QRCode.toString(url, { ...options, type: 'svg' }));
  console.log(`${id}: ${url}`);
}

console.log(`\nSaved ${treeIds.length} QR codes to ${path.relative(process.cwd(), outDir)}/`);
