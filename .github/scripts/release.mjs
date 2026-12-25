import { readdirSync, readFileSync } from 'node:fs';

const { GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_SHA, GITHUB_API_URL = 'https://api.github.com' } = process.env;
const root = GITHUB_API_URL + '/repos/' + GITHUB_REPOSITORY + '/releases';
const headers = {
  Accept: 'application/vnd.github+json',
  Authorization: 'Bearer ' + GITHUB_TOKEN,
  'Content-Type': 'application/json'
};

const number = (name) => name.match(/\d+/g).map(Number);
const versions = readdirSync('releases')
  .filter((f) => /^v\d+\.\d+\.\d+\.md$/.test(f))
  .sort((a, b) => { const x = number(a), y = number(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; })
  .map((f) => f.slice(0, -3));

for (const tag of versions) {
  const found = await fetch(root + '/tags/' + tag, { headers });
  if (found.ok) {
    console.log(tag + ' zaten yayında / already published');
    continue;
  }
  if (found.status !== 404) throw new Error(tag + ': ' + found.status + ' ' + await found.text());
  const created = await fetch(root, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      tag_name: tag,
      target_commitish: GITHUB_SHA,
      name: 'AirGuard ' + tag,
      body: readFileSync('releases/' + tag + '.md', 'utf8'),
      make_latest: tag === versions.at(-1) ? 'true' : 'false'
    })
  });
  if (!created.ok) throw new Error(tag + ': ' + created.status + ' ' + await created.text());
  console.log(tag + ' yayınlandı / published: ' + (await created.json()).html_url);
}
