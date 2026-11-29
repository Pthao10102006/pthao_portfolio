import { mkdir, writeFile } from 'node:fs/promises';
const folder = new URL('../assets/fonts/', import.meta.url);
await mkdir(folder, { recursive: true });
const url = 'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap';
const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' } });
if (!response.ok) throw new Error(`Font stylesheet: ${response.status}`);
const css = await response.text();
let result = '/* Inter and Playfair Display. SIL Open Font License; see license files. */\n';
let count = 0;
const subsetBlocks=[...css.matchAll(/\/\* (latin|vietnamese) \*\/\s*(@font-face\s*\{[^}]+\})/g)].map(m=>m[2]);
const blocks=subsetBlocks.length?subsetBlocks:[...css.matchAll(/@font-face\s*\{[^}]+\}/g)].map(m=>m[0]);
for (const block of blocks) {
  const match=[block];
  const fontURL = match[0].match(/url\(['"]?([^)'"\s]+)['"]?\)/)?.[1];
  if (!fontURL) continue;
  const filename = `font-${++count}.woff2`;
  const download = await fetch(fontURL);
  if (!download.ok) throw new Error(`Font download: ${download.status}`);
  await writeFile(new URL(filename, folder), Buffer.from(await download.arrayBuffer()));
  result += `${match[0].replace(fontURL, filename)}\n`;
}
if (!count) throw new Error(`No webfonts returned: ${css.slice(0,400)}`);
await writeFile(new URL('fonts.css', folder), result);
for (const [family, slug] of [['inter', 'Inter'], ['playfairdisplay', 'Playfair-Display']]) {
  const license = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`);
  if (!license.ok) throw new Error(`License ${family}: ${license.status}`);
  await writeFile(new URL(`${slug}-OFL.txt`, folder), await license.text());
}
console.log(`Saved ${count} local webfonts and both licenses.`);
