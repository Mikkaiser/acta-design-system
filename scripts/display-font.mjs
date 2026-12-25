// Changes the display font everywhere. Edit display-font.json, then:
//   npm run font
// It downloads the font files, writes tokens/display.css, updates the font
// request in styles.css and foundations.dc.html, and raises the version. Pushing
// a new version releases the package (.github/workflows/release.yml).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (f) => path.join(root, f);
const read = (f) => fs.readFileSync(at(f), 'utf8');
const font = JSON.parse(read('display-font.json'));

const get = async (url, ua) => {
  const r = await fetch(url, ua ? { headers: { 'user-agent': ua } } : undefined);
  if (!r.ok) throw new Error(`${r.status} for ${url}`);
  return r;
};
// Google sends woff2 to a browser and ttf to anything it doesn't know.
const BROWSER = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const file = async (query, ua) => {
  const css = await (await get(`https://fonts.googleapis.com/css2?family=${query}&display=swap`, ua)).text();
  // The latin subset is the last block.
  const url = [...css.matchAll(/https:\/\/fonts\.gstatic\.com[^)]+/g)].at(-1)?.[0];
  if (!url) throw new Error(`no font file for ${query}`);
  return Buffer.from(await (await get(url)).arrayBuffer());
};

const woff2 = await file(font.google, BROWSER);
const ttf = await file(font.googleStatic);
if (woff2.toString('latin1', 0, 4) !== 'wOF2') throw new Error('expected a woff2 file');
if (ttf.readUInt32BE(0) !== 0x00010000) throw new Error('expected a ttf file');
const license = await (await get(font.license)).text();

const css = `/* Generated from display-font.json by "npm run font". Don't edit it here. */
:root {
  /* An app that loads fonts/display.woff2 itself names it in --font-acta. */
  --font-display: var(--font-acta, '${font.family}'), system-ui, sans-serif;
  /* Extra axes of the font. A "font:" shorthand resets them. */
  --display-axes: ${font.axes};
  --weight-display: ${font.weightDisplay};
  --weight-heading: ${font.weightHeading};
  --ls-display: ${font.trackingDisplay};
  --ls-heading: ${font.trackingHeading};
  /* How big this font must be set to look as big as Familjen Grotesk. */
  --display-scale: ${font.scale};
}
`;

const swap = (f, pattern, to) => {
  const before = read(f);
  if (!pattern.test(before)) throw new Error(`${f}: nothing matches ${pattern}`);
  return [f, before.replace(pattern, () => to)];
};
const request = `css2?family=${font.google}&family=Poppins`;
const requestPattern = /css2\?family=[^&"]+&family=Poppins/;
const [, foundations] = swap('foundations.dc.html', requestPattern, request);
const line = `--font-display:'${font.family}',system-ui,sans-serif; --display-axes:${font.axes}; --weight-display:${font.weightDisplay}; --weight-heading:${font.weightHeading}; --ls-display:${font.trackingDisplay}; --ls-heading:${font.trackingHeading}; --display-scale:${font.scale};`;
const linePattern = /--font-display:'[^\n]*/;
if (!linePattern.test(foundations)) throw new Error('foundations.dc.html: no --font-display line');

const changes = [
  ['fonts/display.woff2', woff2],
  ['fonts/display.ttf', ttf],
  ['fonts/OFL.txt', license],
  ['tokens/display.css', css],
  swap('styles.css', requestPattern, request),
  ['foundations.dc.html', foundations.replace(linePattern, () => line)],
].filter(([f, to]) => !fs.existsSync(at(f)) || !fs.readFileSync(at(f)).equals(Buffer.from(to)));

if (!changes.length) {
  console.log('Nothing to change.');
} else {
  fs.mkdirSync(at('fonts'), { recursive: true });
  for (const [f, to] of changes) { fs.writeFileSync(at(f), to); console.log('wrote ' + f); }
  execFileSync('npm', ['version', 'minor', '--no-git-tag-version'], { cwd: root, stdio: 'inherit' });
  console.log(`\nThe display font is ${font.family}. Still by hand: the text and numbers in readme.md, SKILL.md, .github/README.md,\n.design-sync/conventions.md, guidelines/ and .github/readme-images/.`);
}
