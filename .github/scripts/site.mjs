import { readFileSync, writeFileSync } from 'node:fs';

const { BASE_URL = '', GITHUB_REPOSITORY, GITHUB_SERVER_URL = 'https://github.com' } = process.env;
const values = { '%BASE%': BASE_URL.replace(/\/$/, ''), '%REPO%': GITHUB_SERVER_URL + '/' + GITHUB_REPOSITORY };

for (const file of ['site/index.html', 'site/en/index.html']) {
  let html = readFileSync(file, 'utf8');
  for (const key in values) html = html.replaceAll(key, values[key]);
  writeFileSync(file, html);
  console.log(file + ' hazır / ready');
}
