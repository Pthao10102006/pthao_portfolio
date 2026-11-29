import { cp, mkdir, readFile, stat, writeFile } from 'node:fs/promises';

const metadata = new Map();
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sizeLabel = bytes => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export async function prepareDocumentAssets(root, dist, projects) {
  for (const project of projects) for (const document of project.documents) {
    const pdf = await stat(new URL(document.pdfPath, root));
    const original = document.originalPath ? await stat(new URL(document.originalPath, root)) : null;
    metadata.set(`${project.slug}/${document.id}`, { pdfSize: sizeLabel(pdf.size), originalSize: original ? sizeLabel(original.size) : null });
  }
  const vendor = new URL('assets/vendor/pdfjs/', dist);
  const source = new URL('node_modules/pdfjs-dist/', root);
  await mkdir(vendor, { recursive: true });
  const packageInfo = JSON.parse(await readFile(new URL('package.json', source), 'utf8'));
  if (packageInfo.version !== '6.5.438') throw new Error('Install the pinned PDF.js version with npm ci before building.');
  for (const filename of ['pdf.mjs', 'pdf.worker.mjs']) await cp(new URL(`build/${filename}`, source), new URL(filename, vendor));
  for (const folder of ['cmaps', 'standard_fonts', 'wasm', 'iccs']) await cp(new URL(`${folder}/`, source), new URL(`${folder}/`, vendor), { recursive: true });
  await cp(new URL('LICENSE', source), new URL('LICENSE', vendor));
  const viewerStyles = await readFile(new URL('web/pdf_viewer.css', source), 'utf8');
  const start = viewerStyles.indexOf('.textLayer {');
  const end = viewerStyles.indexOf('.textLayerImages {', start);
  if (start < 0 || end < 0) throw new Error('PDF.js text layer CSS changed; review the extraction.');
  await writeFile(new URL('text-layer.css', vendor), '/* Text layer styles from Mozilla PDF.js 6.5.438; Apache-2.0, see LICENSE. */\n' + viewerStyles.slice(start, end));
}

export function renderEvidence(project, prefix) {
  const cards = project.documents.map(document => {
    const sizes = metadata.get(`${project.slug}/${document.id}`);
    const pdf = `${prefix}${document.pdfPath}`;
    const originalFormat = document.originalPath?.split('.').pop().toUpperCase();
    return `<article class="document-card" aria-labelledby="document-${escapeHTML(document.id)}"><div class="document-card-icon" aria-hidden="true"><svg viewBox="0 0 32 36" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 2h13l7 7v25H6zM19 2v8h7M11 17h10M11 22h10M11 27h6"/></svg><span>PDF</span></div><div class="document-card-content"><div class="document-meta"><span>${escapeHTML(document.kind)}</span><span>PDF · ${sizes.pdfSize}</span></div><h3 id="document-${escapeHTML(document.id)}">${escapeHTML(document.title)}</h3><p>${escapeHTML(document.description)}</p><div class="document-actions"><a class="button primary document-open" href="${escapeHTML(pdf)}" target="_blank" rel="noopener noreferrer" data-document-title="${escapeHTML(document.title)}" data-document-id="${escapeHTML(document.id)}" aria-haspopup="dialog" aria-controls="document-viewer">View document</a><a class="button secondary document-download-pdf" href="${escapeHTML(pdf)}" download="${escapeHTML(document.pdfPath.split('/').pop())}">Download PDF</a>${document.originalPath ? `<a class="document-download-original text-link" href="${prefix}${escapeHTML(document.originalPath)}" download="${escapeHTML(document.originalPath.split('/').pop())}">Download ${originalFormat} <span class="document-original-size">(${sizes.originalSize})</span></a>` : ''}</div></div></article>`;
  }).join('');
  return `<section class="case-section evidence-section" id="evidence"><h2>Evidence & context</h2>${cards ? `<p class="document-library-intro">Explore the documents behind this project. Read them here or download a copy.</p><div class="document-library">${cards}</div>` : `<ul>${project.evidence.map(e => `<li>${escapeHTML(e)}</li>`).join('')}</ul>`}<p class="scope-note">${escapeHTML(project.scope)}</p>${project.links.length ? `<div class="evidence-links">${project.links.map(link => `<a class="button secondary" href="${escapeHTML(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}</a>`).join('')}</div>` : ''}</section>`;
}

export function renderDocumentDialog(project) {
  if (!project.documents.length) return '';
  return `<dialog class="document-dialog" id="document-viewer" aria-labelledby="document-viewer-title" data-state="idle"><header class="document-dialog-header"><div><p class="eyebrow">Project evidence</p><h2 id="document-viewer-title">Document reader</h2></div><button type="button" class="document-close" aria-label="Close document reader">Close <span aria-hidden="true">×</span></button></header><div class="document-toolbar" role="group" aria-label="Document controls"><div class="document-pagination"><label for="document-page">Page</label><input id="document-page" class="document-page-input" type="number" min="1" value="1" inputmode="numeric" disabled><span class="document-page-total">of —</span><span class="document-scroll-hint">Scroll to read</span></div><div class="document-zoom-controls"><button type="button" data-document-action="zoom-out" disabled aria-label="Zoom out">−</button><output class="document-zoom-value" aria-label="Zoom level">—</output><button type="button" data-document-action="zoom-in" disabled aria-label="Zoom in">+</button><button type="button" data-document-action="fit" disabled>Fit width</button></div></div><div class="document-status" role="status" aria-live="polite">Loading document…</div><div class="document-error" hidden><p>The document could not be displayed here. You can try again, open the PDF in a new tab, or download it.</p><button type="button" class="button secondary document-retry">Try again</button></div><div class="document-reader" tabindex="0" aria-label="PDF document" aria-busy="false"><div class="pdf-pages" hidden></div></div><footer class="document-dialog-footer"><span class="document-reader-note">PDF document</span><div><a class="button secondary document-open-tab" target="_blank" rel="noopener noreferrer">Open in new tab</a><a class="button primary document-reader-download" download>Download PDF</a></div></footer></dialog>`;
}
