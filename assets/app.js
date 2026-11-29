(() => {
  const documentModuleURL = new URL('document-viewer.mjs', document.currentScript.src).href;
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const updateTheme = () => {
    const dark = root.dataset.theme === 'dark';
    themeButton?.setAttribute('aria-pressed', String(dark));
    themeButton?.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1B1019' : '#FAF7F4');
  };
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('pt-theme', root.dataset.theme); } catch {}
    updateTheme();
  });
  updateTheme();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    let preference;
    try { preference = localStorage.getItem('pt-theme'); } catch {}
    if (!preference) { root.dataset.theme = event.matches ? 'dark' : 'light'; updateTheme(); }
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  function closeMenu() { menu?.setAttribute('aria-expanded', 'false'); menu?.setAttribute('aria-label','Open navigation'); nav?.classList.remove('is-open'); }
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation'); nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key==='Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.nav')) closeMenu(); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card[data-roles]')];
  function applyFilter(role, updateURL = true) {
    if (!filters.length) return;
    if (!filters.some(b => b.dataset.filter === role)) role = 'all';
    filters.forEach(button => { const active=button.dataset.filter===role; button.classList.toggle('active',active); button.setAttribute('aria-pressed',String(active)); });
    let count=0;
    cards.forEach(card => { const show=role==='all'||card.dataset.roles.split(' ').includes(role); card.hidden=!show; if(show)count++; });
    const label = filters.find(b=>b.dataset.filter===role)?.childNodes[0].textContent.trim();
    document.querySelector('#project-count').textContent = role==='all'?`Showing all ${count} projects`:`${count} projects relevant to ${label}`;
    if (updateURL) {
      const url=new URL(location.href);
      if(role==='all') url.searchParams.delete('role'); else url.searchParams.set('role',role);
      try { history.replaceState(null,'',url); } catch {}
    }
  }
  filters.forEach(button=>button.addEventListener('click',()=>applyFilter(button.dataset.filter)));
  applyFilter(new URLSearchParams(location.search).get('role')||'all',false);
  window.addEventListener('popstate',()=>applyFilter(new URLSearchParams(location.search).get('role')||'all',false));

  let toastTimer;
  const notify = message => { const toast=document.querySelector('.toast'); if(!toast)return; toast.textContent=message; toast.classList.add('visible'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('visible'),3500); };
  document.querySelector('.copy-email')?.addEventListener('click', async event => {
    const email=event.currentTarget.dataset.email;
    try { if(!navigator.clipboard)throw new Error('Clipboard not available'); await navigator.clipboard.writeText(email); notify('Email address copied.'); }
    catch { notify(`Email: ${email}`); const link=document.querySelector('.email-link'); const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(link);selection.removeAllRanges();selection.addRange(range); }
  });

  const dialog=document.querySelector('.image-dialog');
  const dialogImage=document.querySelector('#artifact-image');
  let imageTrigger;
  document.querySelectorAll('.image-zoom').forEach(button=>button.addEventListener('click',()=>{
    if (!dialog?.showModal) { window.open(button.dataset.image,'_blank','noopener'); return; }
    imageTrigger=button; dialogImage.src=button.dataset.image;dialogImage.alt=button.querySelector('img').alt;
    document.querySelector('#artifact-caption').textContent=button.dataset.caption;
    dialog.showModal();document.body.classList.add('dialog-open');
  }));
  dialog?.querySelector('.dialog-close')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog?.addEventListener('close',()=>{document.body.classList.remove('dialog-open');imageTrigger?.focus();});

  const documentDialog = document.querySelector('.document-dialog');
  let documentModulePromise;
  let documentModule;
  let documentTrigger;
  let documentScrollPosition;
  let documentRequest = 0;
  async function openDocumentReader(trigger) {
    if (!documentDialog.open) documentScrollPosition = { left: scrollX, top: scrollY };
    const request = ++documentRequest;
    documentTrigger = trigger;
    const pdfURL = trigger.href;
    documentDialog.querySelector('#document-viewer-title').textContent = trigger.dataset.documentTitle;
    const openTab = documentDialog.querySelector('.document-open-tab');
    const download = documentDialog.querySelector('.document-reader-download');
    openTab.href = pdfURL;
    download.href = pdfURL;
    download.download = new URL(pdfURL).pathname.split('/').pop();
    documentDialog.dataset.state = 'loading';
    documentDialog.querySelector('.document-status').textContent = 'Loading document…';
    documentDialog.querySelector('.document-error').hidden = true;
    documentDialog.querySelector('.pdf-pages').hidden = true;
    documentDialog.querySelector('.document-page-total').textContent = 'of —';
    documentDialog.querySelector('.document-page-input').value = 1;
    documentDialog.querySelector('.document-zoom-value').textContent = '—';
    documentDialog.querySelectorAll('.document-toolbar button,.document-toolbar input').forEach(el => el.disabled = true);
    if (!documentDialog.open) documentDialog.showModal();
    document.body.classList.add('dialog-open');
    try {
      documentModulePromise ||= import(documentModuleURL);
      documentModule = await documentModulePromise;
      if (request === documentRequest && documentDialog.open) await documentModule.openDocument(documentDialog, pdfURL);
    } catch {
      documentModulePromise = null;
      if (request !== documentRequest || !documentDialog.open) return;
      documentDialog.dataset.state = 'error';
      documentDialog.querySelector('.document-status').textContent = 'The document reader is unavailable.';
      documentDialog.querySelector('.document-error').hidden = false;
    }
  }
  document.querySelectorAll('.document-open').forEach(trigger => trigger.addEventListener('click', event => {
    if (location.protocol === 'file:' || !documentDialog?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openDocumentReader(trigger);
  }));
  documentDialog?.querySelector('.document-close').addEventListener('click', () => documentDialog.close());
  documentDialog?.querySelector('.document-retry').addEventListener('click', () => openDocumentReader(documentTrigger));
  documentDialog?.addEventListener('click', event => {
    const bounds = documentDialog.getBoundingClientRect();
    if (event.target === documentDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) documentDialog.close();
  });
  documentDialog?.addEventListener('close', () => {
    documentRequest++;
    documentModule?.closeDocument(documentDialog);
    document.body.classList.remove('dialog-open');
    documentTrigger?.focus({ preventScroll: true });
    if (documentScrollPosition) window.scrollTo({ ...documentScrollPosition, behavior: 'instant' });
  });

  if ('IntersectionObserver' in window) {
    const links=[...document.querySelectorAll('.case-sidebar nav a')];
    const sections=[...document.querySelectorAll('.case-body .case-section')];
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
      if(entry)links.forEach(a=>{const active=a.hash===`#${entry.target.id}`;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    },{rootMargin:'-100px 0px -60% 0px'});
    sections.forEach(s=>observer.observe(s));
  }
})();
