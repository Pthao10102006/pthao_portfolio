import { mkdir, copyFile, stat, writeFile, unlink, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import { allDocuments } from '../content/documents.mjs';

const projectRoot = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const workspaceRoot = process.argv[2] ? path.resolve(process.argv[2]) : path.dirname(projectRoot);
const officeJobs = [];
for (const document of allDocuments) {
  const source = path.resolve(workspaceRoot, document.source);
  if (!source.startsWith(workspaceRoot + path.sep)) throw new Error('Source path outside supplied workspace');
  await stat(source);
  const output = path.resolve(projectRoot, document.pdfPath);
  if (!output.startsWith(path.join(projectRoot, 'assets', 'documents') + path.sep)) throw new Error('Output outside selected document assets');
  await mkdir(path.dirname(output), { recursive: true });
  if (document.originalPath) {
    await copyFile(source, path.resolve(projectRoot, document.originalPath));
    officeJobs.push({ source, output, format: path.extname(source).slice(1), title: document.title });
  } else {
    await copyFile(source, output);
    console.log(`Prepared PDF: ${document.project}/${document.id}`);
  }
}
if (officeJobs.length) {
  if (process.platform !== 'win32') throw new Error('Office conversion runs once on Windows; prepared PDFs are committed for static builds.');
  const manifest = path.join(os.tmpdir(), `portfolio-office-${process.pid}.json`);
  await writeFile(manifest, JSON.stringify(officeJobs), 'utf8');
  const converter = fileURLToPath(new URL('./export-office.ps1', import.meta.url));
  try {
    const child = spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', converter, '-Manifest', manifest], { stdio: 'inherit', windowsHide: true });
    const exitCode = await new Promise((resolve, reject) => { child.once('error', reject); child.once('exit', resolve); });
    if (exitCode !== 0) throw new Error(`Office export failed with code ${exitCode}; see document-specific progress above.`);
  } finally { await unlink(manifest).catch(() => {}); }
}
for (const document of allDocuments) {
  if ((await stat(path.resolve(projectRoot, document.pdfPath))).size < 100) throw new Error(`Empty PDF: ${document.id}`);
  if (document.originalPath) {
    const hash = bytes => createHash('sha256').update(bytes).digest('hex');
    const sourceBytes = await readFile(path.resolve(workspaceRoot, document.source));
    const publicBytes = await readFile(path.resolve(projectRoot, document.originalPath));
    if (hash(sourceBytes) !== hash(publicBytes)) throw new Error(`Original copy differs from the workspace file: ${document.id}`);
  }
}
console.log(`Prepared ${allDocuments.length} readable PDFs and ${officeJobs.length} original Office documents.`);
