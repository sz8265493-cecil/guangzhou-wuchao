'use strict';
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const cwd = path.resolve(__dirname, '..');
const root = path.resolve(cwd, '..');
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const images = new Set(page.match(/试玩源码\/assets\/[\w/-]+\.(?:png|webp)/g));
assert(images.size > 0);
for (const image of images) assert(fs.statSync(path.join(root, image)).size > 0, image);
console.log('已核对目录版图片', images.size);
for (const name of ['echoes', 'stamps', 'wake-script', 'red-tide-actions', 'red-tide-crossings', 'water-terrain', 'modes']) {
  execFileSync(process.execPath, [path.join(__dirname, name + '.cjs')], {cwd, stdio:'inherit'});
}
