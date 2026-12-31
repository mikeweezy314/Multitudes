import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const webDir = resolve(root, 'www');
const assets = [
  'index.html',
  'manifest.json',
  'service-worker.js',
  'icon-192.png',
  'icon-512.png'
];

await mkdir(webDir, { recursive: true });

for (const asset of assets) {
  await copyFile(resolve(root, asset), resolve(webDir, asset));
}
