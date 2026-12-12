// Renders the PNG icons from the SVG sources. Needs rsvg-convert and a Bengali font (e.g. Noto Sans Bengali).
// The PNGs are committed, so this only needs re-running if the icon changes.
import { execFileSync } from 'node:child_process';
const dir = new URL('../public/icons/', import.meta.url).pathname;
const render = (src, out, size) =>
  execFileSync('rsvg-convert', ['-w', String(size), '-h', String(size), '-o', dir + out, dir + src]);
render('icon.svg', 'icon-192.png', 192);
render('icon.svg', 'icon-512.png', 512);
render('icon.svg', 'apple-touch-icon.png', 180);
render('icon-maskable.svg', 'icon-maskable-512.png', 512);
console.log('icons written');
