import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const allowed = [
  /^README(\.tr)?\.md$/,
  /^LICENSE$/,
  /^\.git(ignore|attributes)$/,
  /^\.github\/workflows\/[\w-]+\.yml$/,
  /^\.github\/scripts\/[\w-]+\.mjs$/,
  /^releases\/v\d+\.\d+\.\d+\.md$/,
  /^site\/CNAME$/,
  /^site\/(en\/)?index\.html$/,
  /^site\/style\.css$/,
  /^site\/img\/[\w-]+\.(png|webp|svg)$/
];
const phpTag = '<' + '?php';

const list = (dir) => readdirSync(dir || '.', { withFileTypes: true }).flatMap((e) => {
  const path = dir ? dir + '/' + e.name : e.name;
  if (path === '.git') return [];
  return e.isDirectory() ? list(path) : [path];
});

const files = list('');
const problems = files.filter((f) => !allowed.some((r) => r.test(f))).map((f) => f + ': bu depoda yeri yok / does not belong in this repository');
for (const f of files) {
  if (/\.(md|html|css|yml|mjs|svg)$/.test(f) && readFileSync(join('.', f), 'utf8').includes(phpTag)) problems.push(f + ': PHP kodu içeriyor / contains PHP code');
}

if (problems.length) {
  for (const p of problems) console.log('::error::' + p);
  process.exit(1);
}
console.log(files.length + ' dosya temiz / files clean');
