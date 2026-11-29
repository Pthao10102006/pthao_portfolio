import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { allDocuments } from '../content/documents.mjs';
const root = new URL('../', import.meta.url);
const records = [];
await mkdir(new URL('qa/', root), { recursive: true });
for (const document of allDocuments) {
  const data = new Uint8Array(await readFile(new URL(document.pdfPath, root)));
  const bytes = data.byteLength;
  const task = getDocument({ data, useSystemFonts: true, verbosity: 0 });
  try {
    const pdf = await task.promise;
    const first = await pdf.getPage(1);
    const last = await pdf.getPage(pdf.numPages);
    const firstText = (await first.getTextContent()).items.map(item => item.str).join(' ').trim();
    const lastText = (await last.getTextContent()).items.map(item => item.str).join(' ').trim();
    const record = { project: document.project, id: document.id, pages: pdf.numPages, bytes, firstText: firstText.slice(0,160), lastText: lastText.slice(0,100), width: first.view[2], height: first.view[3] };
    records.push(record);
    console.log(JSON.stringify({ project: document.project, id: document.id, pages: pdf.numPages, firstPageCharacters: firstText.length, lastPageCharacters: lastText.length }));
  } finally { await task.destroy(); }
}
await writeFile(new URL('qa/document-audit.json', root),JSON.stringify(records,null,2));
