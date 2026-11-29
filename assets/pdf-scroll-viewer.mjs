// Continuous document layout with a small, moving window of rendered pages.
// Page placeholders preserve the full scrollbar without keeping every canvas.
const states = new WeakMap();
const vendor = new URL('./vendor/pdfjs/', import.meta.url);
const PAGE_GAP = 20;
const READER_PADDING = 16;
let libraryPromise;

async function library() {
  if (!libraryPromise) libraryPromise = (async () => {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('text-layer.css', vendor).href;
    const styled = new Promise((resolve, reject) => { stylesheet.onload = resolve; stylesheet.onerror = reject; });
    document.head.append(stylesheet);
    const [pdfjs] = await Promise.all([import(new URL('pdf.mjs', vendor).href), styled]);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.mjs', vendor).href;
    return pdfjs;
  })().catch(error => { libraryPromise = null; throw error; });
  return libraryPromise;
}

const current = state => states.get(state.dialog) === state && state.dialog.open;
const silent = promise => promise?.catch?.(() => {});
const placeholder = record => {
  const label = document.createElement('span');
  label.className = 'pdf-page-placeholder';
  label.textContent = `Page ${record.number}`;
  return label;
};

function releasePage(record) {
  record.token++;
  record.renderTask?.cancel();
  record.textLayer?.cancel();
  record.renderTask = null;
  record.textLayer = null;
  record.renderedScale = null;
  record.element.dataset.pageState = 'waiting';
  record.element.replaceChildren(placeholder(record));
}

export function closeDocument(dialog) {
  const state = states.get(dialog);
  if (!state) return;
  states.delete(dialog);
  clearTimeout(state.timeout);
  clearTimeout(state.resizeTimer);
  cancelAnimationFrame(state.scrollFrame);
  state.resizeObserver?.disconnect();
  state.reader.removeEventListener('scroll', state.onScroll);
  for (const record of state.pages) releasePage(record);
  silent(state.loadingTask?.destroy());
  state.host.replaceChildren();
  state.host.hidden = true;
  state.reader.setAttribute('aria-busy', 'false');
}

function showError(state, message = 'The PDF could not be loaded. Please try again or use the links below.') {
  if (!current(state)) return;
  clearTimeout(state.timeout);
  state.dialog.dataset.state = 'error';
  state.status.textContent = message;
  state.error.hidden = false;
  state.reader.setAttribute('aria-busy', 'false');
}

function updateControls(state, forcePageInput = false) {
  state.pageInput.disabled = false;
  state.pageInput.max = state.pdf.numPages;
  if (forcePageInput || document.activeElement !== state.pageInput) state.pageInput.value = state.pageNumber;
  state.total.textContent = `of ${state.pdf.numPages}`;
  for (const action of ['zoom-in', 'zoom-out', 'fit']) state.dialog.querySelector(`[data-document-action="${action}"]`).disabled = false;
  state.dialog.querySelector('[data-document-action="zoom-in"]').disabled = !state.fit && state.scale >= 2;
  state.dialog.querySelector('[data-document-action="zoom-out"]').disabled = !state.fit && state.scale <= 0.5;
  state.zoomValue.textContent = `${Math.round(state.scale * 100)}%`;
}

function pageAtOffset(state, offset) {
  let low = 0;
  let high = state.pages.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (state.pages[middle].top <= offset) low = middle;
    else high = middle - 1;
  }
  return low;
}

function readingPosition(state) {
  const offset = Math.max(0, state.reader.scrollTop - READER_PADDING);
  const record = state.pages[pageAtOffset(state, offset)];
  return { index: record.number - 1, fraction: (offset - record.top) / record.height };
}

function updateStatus(state) {
  if (!current(state) || !state.pages.length) return;
  const record = state.pages[state.pageNumber - 1];
  const ready = record.renderedScale === state.layoutKey;
  if (record.failed) {
    showError(state, `Page ${record.number} could not be displayed. You can keep scrolling, try again, or open the PDF separately.`);
    return;
  }
  state.error.hidden = true;
  state.dialog.dataset.state = ready ? 'ready' : 'rendering';
  state.status.textContent = `Page ${state.pageNumber} of ${state.pdf.numPages} · Scroll to read`;
  state.reader.setAttribute('aria-busy', String(!ready));
}

function drainQueue(state) {
  if (!current(state)) return;
  while (state.activeRenders < 2) {
    const next = state.pages
      .filter(record => record.wanted && !record.promise && !record.failed && record.renderedScale !== state.layoutKey)
      .sort((a, b) => Math.abs(a.number - state.pageNumber) - Math.abs(b.number - state.pageNumber))[0];
    if (!next) break;
    state.activeRenders++;
    next.promise = renderPage(state, next).finally(() => {
      next.promise = null;
      state.activeRenders--;
      if (current(state)) { drainQueue(state); updateStatus(state); }
    });
  }
}

function updateVisiblePages(state) {
  if (!current(state) || !state.pages.length) return;
  const top = Math.max(0, state.reader.scrollTop - READER_PADDING);
  const bottom = top + state.reader.clientHeight;
  let active = pageAtOffset(state, top + Math.min(60, state.reader.clientHeight * 0.15));
  if (state.reader.scrollTop + state.reader.clientHeight >= state.reader.scrollHeight - 2) active = state.pages.length - 1;
  state.pageNumber = active + 1;
  const first = Math.max(0, pageAtOffset(state, top) - 1);
  const last = Math.min(state.pages.length - 1, pageAtOffset(state, bottom) + 1);
  for (let index = 0; index < state.pages.length; index++) {
    const record = state.pages[index];
    record.wanted = index >= first && index <= last;
    if (!record.wanted && (record.renderedScale !== null || record.renderTask || record.textLayer)) releasePage(record);
  }
  updateControls(state);
  updateStatus(state);
  drainQueue(state);
}

function layoutPages(state, anchor = null) {
  if (!current(state)) return;
  const first = state.pages[0];
  state.scale = state.fit ? Math.max(0.1, (state.reader.clientWidth - READER_PADDING * 2) / first.baseWidth) : state.scale;
  state.layoutKey++;
  let top = 0;
  let maximumWidth = 0;
  for (const record of state.pages) {
    releasePage(record);
    record.failed = false;
    record.top = top;
    record.width = record.baseWidth * state.scale;
    record.height = record.baseHeight * state.scale;
    record.element.style.width = `${record.width}px`;
    record.element.style.height = `${record.height}px`;
    record.element.style.setProperty('--total-scale-factor', state.scale);
    top += record.height + PAGE_GAP;
    maximumWidth = Math.max(maximumWidth, record.width);
  }
  state.host.style.width = `${maximumWidth}px`;
  state.host.hidden = false;
  const target = anchor ? state.pages[anchor.index].top + anchor.fraction * state.pages[anchor.index].height + READER_PADDING : 0;
  state.reader.scrollTo({ top: target, left: state.fit ? 0 : state.reader.scrollLeft, behavior: 'instant' });
  updateVisiblePages(state);
}

async function renderPage(state, record) {
  const token = ++record.token;
  const layoutKey = state.layoutKey;
  const valid = () => current(state) && record.token === token && state.layoutKey === layoutKey && record.wanted;
  try {
    if (!valid()) return;
    const viewport = record.proxy.getViewport({ scale: state.scale });
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(8_000_000 / (viewport.width * viewport.height)));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width * ratio));
    canvas.height = Math.max(1, Math.floor(viewport.height * ratio));
    canvas.style.width = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;
    canvas.setAttribute('aria-label', `${state.title}, page ${record.number} of ${state.pdf.numPages}`);
    canvas.setAttribute('role', 'img');
    const text = document.createElement('div');
    text.className = 'textLayer';
    text.style.setProperty('--total-scale-factor', viewport.scale);
    text.style.setProperty('--scale-factor', viewport.scale);
    record.element.replaceChildren(canvas, text);
    record.element.dataset.pageState = 'rendering';
    record.renderTask = record.proxy.render({ canvasContext: canvas.getContext('2d'), viewport, transform: [ratio, 0, 0, ratio, 0, 0] });
    await record.renderTask.promise;
    if (!valid()) return;
    record.textLayer = new state.pdfjs.TextLayer({ textContentSource: record.proxy.streamTextContent(), container: text, viewport });
    await record.textLayer.render();
    if (!valid()) return;
    record.renderTask = null;
    record.renderedScale = layoutKey;
    record.element.dataset.pageState = 'ready';
  } catch (error) {
    if (!valid() || error?.name === 'RenderingCancelledException' || error?.name === 'AbortException') return;
    record.failed = true;
    record.element.dataset.pageState = 'error';
    const message = placeholder(record);
    message.textContent = `Page ${record.number} could not be displayed.`;
    record.element.replaceChildren(message);
  }
}

async function createPageLayout(state) {
  const records = new Array(state.pdf.numPages);
  let index = 0;
  const readMetrics = async () => {
    while (index < records.length && current(state)) {
      const number = ++index;
      const proxy = await state.pdf.getPage(number);
      if (!current(state)) return;
      const viewport = proxy.getViewport({ scale: 1 });
      const element = document.createElement('section');
      element.className = 'pdf-paper';
      element.dataset.pageNumber = number;
      element.setAttribute('role', 'group');
      element.setAttribute('aria-label', `Page ${number} of ${state.pdf.numPages}`);
      records[number - 1] = { number, proxy, element, baseWidth: viewport.width, baseHeight: viewport.height, token: 0, renderedScale: null, wanted: false, promise: null };
    }
  };
  await Promise.all(Array.from({ length: Math.min(6, records.length) }, readMetrics));
  if (!current(state)) return;
  state.pages = records;
  state.host.replaceChildren(...records.map(record => record.element));
  layoutPages(state);
}

export async function openDocument(dialog, url) {
  closeDocument(dialog);
  const state = {
    dialog, url, title: dialog.querySelector('#document-viewer-title').textContent,
    reader: dialog.querySelector('.document-reader'), host: dialog.querySelector('.pdf-pages'),
    status: dialog.querySelector('.document-status'), error: dialog.querySelector('.document-error'),
    pageInput: dialog.querySelector('.document-page-input'), total: dialog.querySelector('.document-page-total'),
    zoomValue: dialog.querySelector('.document-zoom-value'), pageNumber: 1, fit: true, scale: 1,
    pages: [], layoutKey: 0, activeRenders: 0,
  };
  states.set(dialog, state);
  state.reader.setAttribute('aria-busy', 'true');
  state.onScroll = () => {
    if (state.scrollFrame) return;
    state.scrollFrame = requestAnimationFrame(() => { state.scrollFrame = 0; updateVisiblePages(state); });
  };
  state.reader.addEventListener('scroll', state.onScroll, { passive: true });
  try {
    state.pdfjs = await library();
    if (!current(state)) return;
    state.loadingTask = state.pdfjs.getDocument({
      url, cMapUrl: new URL('cmaps/', vendor).href, cMapPacked: true,
      standardFontDataUrl: new URL('standard_fonts/', vendor).href,
      wasmUrl: new URL('wasm/', vendor).href, iccUrl: new URL('iccs/', vendor).href,
      isEvalSupported: false,
    });
    state.timeout = setTimeout(() => { showError(state, 'The document is taking too long to load. Please try again or open the PDF separately.'); silent(state.loadingTask.destroy()); }, 45000);
    state.pdf = await state.loadingTask.promise;
    if (!current(state)) { silent(state.loadingTask.destroy()); return; }
    await createPageLayout(state);
    clearTimeout(state.timeout);
    if (!current(state)) return;
    const jumpToPage = number => {
      const pageNumber = Math.max(1, Math.min(state.pdf.numPages, Number.isFinite(number) ? Math.trunc(number) : state.pageNumber));
      state.reader.scrollTo({ top: state.pages[pageNumber - 1].top + READER_PADDING, left: state.reader.scrollLeft, behavior: 'instant' });
      updateVisiblePages(state);
      updateControls(state, true);
    };
    state.pageInput.onchange = () => jumpToPage(Number(state.pageInput.value));
    state.pageInput.onkeydown = event => { if (event.key === 'Enter') { event.preventDefault(); jumpToPage(Number(state.pageInput.value)); state.reader.focus({ preventScroll: true }); } };
    state.pageInput.onblur = () => updateControls(state, true);
    for (const [action, factor] of [['zoom-in', 1.2], ['zoom-out', 1 / 1.2]]) dialog.querySelector(`[data-document-action="${action}"]`).onclick = () => {
      const anchor = readingPosition(state);
      state.fit = false;
      state.scale = Math.max(0.5, Math.min(2, state.scale * factor));
      layoutPages(state, anchor);
    };
    dialog.querySelector('[data-document-action="fit"]').onclick = () => { const anchor = readingPosition(state); state.fit = true; layoutPages(state, anchor); };
    if ('ResizeObserver' in window) {
      let lastWidth = state.reader.clientWidth;
      state.resizeObserver = new ResizeObserver(() => {
        if (!current(state) || !state.fit || Math.abs(state.reader.clientWidth - lastWidth) < 2) return;
        lastWidth = state.reader.clientWidth;
        clearTimeout(state.resizeTimer);
        state.resizeTimer = setTimeout(() => { if (current(state)) layoutPages(state, readingPosition(state)); }, 120);
      });
      state.resizeObserver.observe(state.reader);
    }
  } catch {
    showError(state);
  }
}
