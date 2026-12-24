// Puts the finished page into dist/index.html, so it shows up before
// JavaScript loads and search engines can read it.
import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const marker = '<!--app-html-->';
const html = await readFile(file, 'utf8');

if (!html.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`);

const page = html.replace(marker, () => render());

// An address starting with "/" breaks when the site is in a folder, as on GitHub Pages.
const broken = page.match(/(?:src|href)="\/[^"]*"/g);
if (broken) throw new Error(`These addresses must be relative: ${broken.join(', ')}`);

await writeFile(file, page);
console.log('Prerendered dist/index.html');
