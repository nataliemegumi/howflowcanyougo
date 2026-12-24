// Puts the finished page into dist/index.html, so it shows up before
// JavaScript loads and search engines can read it.
import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const marker = '<!--app-html-->';
const html = await readFile(file, 'utf8');

if (!html.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`);

await writeFile(file, html.replace(marker, () => render()));
console.log('Prerendered dist/index.html');
