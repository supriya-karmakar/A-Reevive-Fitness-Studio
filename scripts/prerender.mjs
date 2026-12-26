import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(distDir, 'server');
const serverEntry = path.join(serverDir, 'entry-server.js');
const htmlPath = path.join(distDir, 'index.html');

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
const template = fs.readFileSync(htmlPath, 'utf8');
const rendered = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

fs.writeFileSync(htmlPath, rendered, 'utf8');
fs.rmSync(serverDir, { recursive: true, force: true });
console.log(`Prerendered dist/index.html (${(Buffer.byteLength(rendered) / 1024).toFixed(1)} KB)`);
