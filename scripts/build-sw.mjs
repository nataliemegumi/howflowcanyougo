// Writes dist/sw.js with the list of files to save for offline use.
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const skip = /(^sw\.js|^404\.html|^share\.jpg|\.woff)$/;

const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile())
  .map((entry) => `${entry.parentPath}/${entry.name}`.replace(/\/+/g, '/').slice(dist.pathname.length))
  .filter((file) => !skip.test(file))
  .sort();

const hash = createHash('sha256');
for (const file of files) hash.update(file).update(await readFile(new URL(file, dist)));

const urls = files.map((file) => (file === 'index.html' ? './' : `./${file}`));
const template = await readFile(new URL('sw-template.js', import.meta.url), 'utf8');

await writeFile(
  new URL('sw.js', dist),
  template
    .replace('__VERSION__', hash.digest('hex').slice(0, 12))
    .replace('__FILES__', () => JSON.stringify(urls, null, 2)),
);
console.log(`Wrote dist/sw.js with ${urls.length} files`);
