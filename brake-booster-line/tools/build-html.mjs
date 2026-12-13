// Bundle everything into one self-contained file: dist/brake-booster-line.html (opens by double-click).
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = resolve(ROOT, '../smart-factory/vendor');
const p = (f) => resolve(ROOT, f);
const read = (f) => readFileSync(f, 'utf8');

const bundle = (define = {}) => build({
  entryPoints: [p('js/main.js')], bundle: true, format: 'esm', minify: true, write: false, target: 'es2022', legalComments: 'none', define,
  plugins: [{ name: 'vendor-three', setup(b) {
    b.onResolve({ filter: /^three$/ }, () => ({ path: resolve(VENDOR, 'three.module.min.js') }));
    b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: resolve(VENDOR, 'addons/' + a.path.slice('three/addons/'.length)) }));
  } }],
});
const out = await bundle();
const esc = (s) => s.replace(/<\/script/gi, '<\\/script');
let html = read(p('index.html'));
const swap = (from, to) => { if (!html.includes(from)) throw new Error('index.html changed: ' + from); html = html.replace(from, () => to); };
swap('<link rel="stylesheet" href="tokens.css">', `<style>\n${read(p('tokens.css'))}\n</style>`);
swap('<link rel="stylesheet" href="styles.css">', `<style>\n${read(p('styles.css'))}\n</style>`);
html = html.replace(/<script type="importmap">[\s\S]*?<\/script>\s*/, '');
swap('<script src="../smart-factory/vendor/gsap.min.js"></script>', `<script>${esc(read(resolve(VENDOR, 'gsap.min.js')))}</script>`);
const env = 'window.__BB_ENV="data:application/octet-stream;base64,' + readFileSync(resolve(ROOT, '../smart-factory/assets/env/warehouse_env.hdr')).toString('base64') + '";';
swap('<script type="module" src="js/main.js"></script>', `<script>${env}</script>\n  <script type="module">${esc(out.outputFiles[0].text)}</script>`);
mkdirSync(p('dist'), { recursive: true });
writeFileSync(p('dist/brake-booster-line.html'), html);
console.log(`dist/brake-booster-line.html  ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB`);
// AMR-only edition: same bundle, hall + lines + the AMR / karakuri material loop only
const amr = html.replace('<title>Brake Booster Line 3D</title>', '<title>AMR + Karakuri Material Loop 3D</title>')
  .replace(`<script>${env}</script>`, () => `<script>window.__BB_MODE="amr";${env}</script>`);
if (amr === html) throw new Error('AMR edition: nothing replaced');
writeFileSync(p('dist/amr-loop.html'), amr);
console.log(`dist/amr-loop.html  ${(Buffer.byteLength(amr) / 1048576).toFixed(2)} MB`);
// Customer edition of the AMR file: generic names, no plant-specific product or line numbers
// own bundle with globalThis.__BB_CUSTOMER__ = true, so the full-plant text is not in the file at all
const custJs = (await bundle({ 'globalThis.__BB_CUSTOMER__': 'true' })).outputFiles[0].text;
const cust = html.replace('<title>Brake Booster Line 3D</title>', '<title>AMR + Karakuri Material Loop</title>')
  .replace(`<script>${env}</script>`, () => `<script>window.__BB_MODE="amr-customer";${env}</script>`)
  .replace(`<script type="module">${esc(out.outputFiles[0].text)}</script>`, () => `<script type="module">${esc(custJs)}</script>`);
if (!cust.includes(custJs.slice(0, 200)) || !cust.includes('amr-customer')) throw new Error('Customer edition: replace failed');
writeFileSync(p('dist/amr-loop-customer.html'), cust);
console.log(`dist/amr-loop-customer.html  ${(Buffer.byteLength(cust) / 1048576).toFixed(2)} MB`);
