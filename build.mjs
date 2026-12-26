// Writes the page in every language: index.html in English, <code>/index.html for each file of src/locales/.
//   node build.mjs         writes the pages
//   node build.mjs check   changes nothing, fails when a page is out of step or a sentence is not translated
// The page is src/page.html, with its sentences in English: {{Install}}. A language file has the same sentence on the left.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('./', import.meta.url), SITE = 'https://guildop.github.io/';
const read = (f) => readFileSync(new URL(f, root), 'utf8').replaceAll('\r\n', '\n');
const page = read('src/page.html');
const languages = { en: { name: 'English', text: {} } };
for (const f of readdirSync(new URL('src/locales/', root))) languages[f.slice(0, -5)] = JSON.parse(read(`src/locales/${f}`));
const codes = Object.keys(languages).sort();
const at = (code) => (code === 'en' ? '/' : `/${code}/`);
const wrong = [];

for (const code of codes) {
  const { text } = languages[code];
  const say = (s) => { if (code !== 'en' && !text[s]) wrong.push(`${code}: "${s}" is not translated`); return text[s] || s; };
  const html = page
    .replaceAll('[[lang]]', code)
    .replace('[[url]]', SITE.slice(0, -1) + at(code))
    .replace('[[name]]', languages[code].name)
    .replace('[[alternates]]', [...codes.map((c) => [c, c]), ['x-default', 'en']].map(([l, c]) => `<link rel="alternate" hreflang="${l}" href="${SITE.slice(0, -1)}${at(c)}">`).join('\n'))
    .replace('[[menu]]', codes.map((c) => `<a href="${at(c)}" lang="${c}" data-lang="${c}"${c === code ? ' aria-current="true"' : ''}>${languages[c].name}</a>`).join(''))
    // In an attribute ("{{…}}") a quote would end the text.
    .replace(/"\{\{([^]*?)\}\}"/g, (m, s) => `"${say(s).replaceAll('"', '&quot;')}"`)
    .replace(/\{\{([^]*?)\}\}/g, (m, s) => say(s));
  const file = `${at(code).slice(1)}index.html`;
  if (process.argv[2] !== 'check') { mkdirSync(new URL(`.${at(code)}`, root), { recursive: true }); writeFileSync(new URL(file, root), html); } else if (!existsSync(new URL(file, root)) || read(file) !== html) wrong.push(`${file} is out of step`);
}
if (wrong.length) { console.error(`${wrong.join('\n')}\nRun "node build.mjs".`); process.exitCode = 1; } else console.log(`${codes.length} pages`);
