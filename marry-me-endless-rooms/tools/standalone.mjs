// Build the offline browser entry using only Node's standard library.
// Keep each ES module once in the import map, including the local Three.js build.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';

const root = new URL('../', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');
const modules = ['vendor/three.core.js', 'vendor/three.module.js'];
for (const name of (await readdir(new URL('src/', root))).sort()) {
  if (name.endsWith('.mjs')) modules.push('src/' + name);
}

const imports = {};
for (const file of modules) {
  const source = await read(file);
  // A data: module needs a named import for each relative dependency.
  const named = source.replace(/^(\s*(?:import|export)\s+[^\n]*?\bfrom\s*)(['"])([^'"\n]+)\2/gm,
    (_, prefix, quote, specifier) => {
      const target = specifier === 'three' ? 'vendor/three.module.js' : posix.join(posix.dirname(file), specifier);
      if (!modules.includes(target)) throw new Error('Missing module ' + target + ' in ' + file);
      return prefix + quote + 'santa/' + target + quote;
    });
  imports['santa/' + file] = 'data:text/javascript;base64,' + Buffer.from(named).toString('base64');
}

const css = await read('src/style.css');
const license = await read('vendor/LICENSE');
const index = await read('index.html');
const single = index
  .replace(/<link rel="stylesheet" href="src\/style\.css[^"]*">/, () => '<style>\n' + css + '\n</style>')
  .replace(/<script type="importmap">[\s\S]*?<\/script>/, () => '<!--\n' + license.trim() + '\n-->\n<script type="importmap">' + JSON.stringify({ imports }) + '</script>')
  .replace(/<script type="module" src="src\/main\.mjs[^"]*"><\/script>/, '<script type="module">import "santa/src/main.mjs";</script>');
await writeFile(new URL('Play.html', root), single, 'utf8');

