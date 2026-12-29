import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

// 1. Rename dist/dev.html -> dist/index.html so Netlify & static hosts serve index.html
const distDevHtml = path.join(distDir, 'dev.html');
const distIndexHtml = path.join(distDir, 'index.html');
if (fs.existsSync(distDevHtml)) {
  fs.copyFileSync(distDevHtml, distIndexHtml);
  fs.unlinkSync(distDevHtml);
}

// 2. Sync compiled index.html to project root so VS Code Live Server & GitHub Pages
//    work directly with ZERO main.jsx 404 errors.
fs.copyFileSync(distIndexHtml, path.join(root, 'index.html'));

// 3. Sync dist/assets/* -> ./assets/* cleanly (removes stale hashed bundles)
const srcAssets = path.join(distDir, 'assets');
const dstAssets = path.join(root, 'assets');
fs.rmSync(dstAssets, { recursive: true, force: true });
fs.cpSync(srcAssets, dstAssets, { recursive: true });

// 4. Sync favicons to project root
for (const icon of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png']) {
  const from = path.join(distDir, icon);
  if (fs.existsSync(from)) {
    fs.copyFileSync(from, path.join(root, icon));
  }
}

console.log('Synced dist/ -> root index.html, assets/, and favicons (Live Server ready).');
