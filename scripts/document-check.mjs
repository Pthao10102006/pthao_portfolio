import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { projects } from '../content/projects.mjs';

const executablePath=[process.env.PORTFOLIO_BROWSER,'C:/Users/PHUONG THAO/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p=>p&&existsSync(p));
if(!executablePath)throw new Error('Set PORTFOLIO_BROWSER to an installed Chromium executable.');
const browser=await chromium.launch({executablePath,headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},colorScheme:'light',reducedMotion:'reduce',acceptDownloads:true});
const page=await context.newPage();
const base='http://127.0.0.1:4173/portfolio-preview/';
const qa=new URL('../qa/',import.meta.url);await mkdir(qa,{recursive:true});
const pageErrors=[];const requests=[];
page.on('pageerror',error=>pageErrors.push(error.message));page.on('request',request=>requests.push(request.url()));
const dialog=page.locator('.document-dialog');
const waitReady=()=>page.waitForFunction(()=>document.querySelector('.document-dialog')?.dataset.state==='ready',null,{timeout:45000});
const checksum=data=>createHash('sha256').update(data).digest('hex');
const report={documents:0,originals:0,pages:{},checks:[]};
try{
  await page.goto(base);await page.goto(`${base}projects/finassist.html`);
  assert.equal(requests.filter(url=>/\.pdf(?:$|\?)|\/vendor\/pdfjs\/|\/document-viewer\.mjs/.test(url)).length,0,'Documents and PDF.js must not preload');
  report.checks.push('PDFs and renderer load only on demand');
  for(const project of projects){
    await page.goto(`${base}projects/${project.slug}.html`);
    assert.equal(await page.locator('.document-card').count(),project.documents.length,`Cards for ${project.slug}`);
    for(const document of project.documents){
      const trigger=page.locator(`[data-document-id="${document.id}"]`);
      await trigger.scrollIntoViewIfNeeded();
      await trigger.evaluate(el=>el.addEventListener('click',()=>{window.__documentClickScroll=scrollY;},{capture:true,once:true}));
      await trigger.click();
      const scroll=await page.evaluate(()=>window.__documentClickScroll);
      await waitReady();
      assert.equal(await page.locator('#document-viewer-title').textContent(),document.title);
      const total=Number((await page.locator('.document-page-total').textContent()).match(/\d+/)?.[0]);
      assert(total>0,`Page count ${project.slug}/${document.id}`);
      assert(await page.locator('.pdf-paper[data-page-number="1"] canvas').evaluate(canvas=>canvas.width>0&&canvas.height>0),'A real PDF page must render');
      assert.equal(await page.locator('.pdf-paper').count(),total,'The scrollbar includes all pages');
      assert.equal(await page.locator('[data-document-action="next"],[data-document-action="previous"]').count(),0,'Reading should not require previous/next buttons');
      assert((await page.locator('.document-open-tab').getAttribute('href')).endsWith(document.pdfPath));
      report.pages[`${project.slug}/${document.id}`]=total;
      if(total>1){
        const requestedScroll=await page.locator('.document-reader').evaluate(reader=>{reader.scrollTop=reader.querySelector('[data-page-number="2"]').offsetTop+80;return reader.scrollTop;});
        await page.waitForFunction(()=>document.querySelector('.document-page-input').value==='2'&&document.querySelector('.document-dialog').dataset.state==='ready');
        assert(Math.abs((await page.locator('.document-reader').evaluate(el=>el.scrollTop))-requestedScroll)<2,'Rendering must not reset the scroll position');
      }
      if(project.slug==='folmare'&&document.id==='web-report'){
        await page.locator('.document-page-input').fill(String(total));await page.locator('.document-page-input').press('Enter');await waitReady();
        assert.equal(await page.locator('.document-page-input').inputValue(),String(total));
        assert((await page.locator('.pdf-paper canvas').count())<7,'Long reports keep only nearby pages rendered');
        assert.equal(await page.locator('.pdf-paper[data-page-number="1"] canvas').count(),0,'Distant pages release their canvases');
      }
      const downloadPromise=page.waitForEvent('download');await page.locator('.document-reader-download').click();const download=await downloadPromise;
      assert.equal(download.suggestedFilename(),document.pdfPath.split('/').pop());
      assert.equal(checksum(await readFile(await download.path())),checksum(await readFile(new URL(`../${document.pdfPath}`,import.meta.url))));
      await page.keyboard.press('Escape');assert.equal(await dialog.evaluate(el=>el.open),false);
      assert.equal(await trigger.evaluate(el=>document.activeElement===el),true,'Focus returns to document trigger');
      const restoredScroll=await page.evaluate(()=>scrollY);
      assert(Math.abs(restoredScroll-scroll)<3,`Return to the same case-study position: ${scroll} -> ${restoredScroll}`);
      if(document.originalPath){
        const card=trigger.locator('xpath=ancestor::article[contains(@class,"document-card")]');
        const originalPromise=page.waitForEvent('download');await card.locator('.document-download-original').click();const original=await originalPromise;
        assert.equal(original.suggestedFilename(),document.originalPath.split('/').pop());
        assert.equal(checksum(await readFile(await original.path())),checksum(await readFile(new URL(`../${document.originalPath}`,import.meta.url))));
        report.originals++;
      }
      report.documents++;
      console.log(`Verified ${project.slug}/${document.id}: ${total} pages, PDF download${document.originalPath?' and original download':''}`);
    }
  }
  report.checks.push('all PDFs render and download byte-for-byte','all six originals download byte-for-byte','continuous scroll across page boundaries without resetting position','full document scrollbar and direct jump to last page','long reports render only nearby pages','Escape, focus return and case scroll preservation');
  await page.goto(`${base}projects/finassist.html`);
  const first=page.locator('[data-document-id="ba-specification"]');await first.click();await waitReady();
  assert(await page.locator('.pdf-paper .textLayer span').count()>0,'Selectable text layer');
  await page.locator('.document-page-input').fill('13');await page.locator('.document-page-input').press('Enter');await waitReady();
  await page.locator('.document-reader').evaluate(reader=>{const p=reader.querySelector('[data-page-number="13"]');reader.scrollTop=p.offsetTop+p.offsetHeight*.3+16;});
  await page.waitForFunction(()=>document.querySelector('.document-page-input').value==='13');
  const readingFraction=()=>page.locator('.document-reader').evaluate(reader=>{const p=reader.querySelector('[data-page-number="13"]');return(reader.scrollTop-p.offsetTop-16)/p.offsetHeight;});
  const beforeZoom=await readingFraction();
  await page.locator('[data-document-action="zoom-out"]').click();await waitReady();const zoom=await page.locator('.document-zoom-value').textContent();
  await page.locator('[data-document-action="zoom-in"]').click();await waitReady();assert.notEqual(await page.locator('.document-zoom-value').textContent(),zoom);
  assert.equal(await page.locator('.document-page-input').inputValue(),'13');
  assert(Math.abs((await readingFraction())-beforeZoom)<.015,'Zoom keeps the reading position within the same page');
  await page.locator('[data-document-action="fit"]').click();await waitReady();await page.locator('.document-close').click();
  const badURL='**/finassist/ba-specification.pdf';
  await page.route(badURL,route=>route.fulfill({status:404,contentType:'text/plain',body:'Missing PDF'}));
  await first.click();await page.locator('.document-error').waitFor({state:'visible',timeout:15000});assert.equal(await page.locator('.document-open-tab').isVisible(),true);
  await page.unroute(badURL);await page.locator('.document-retry').click();await waitReady();await page.locator('.document-close').click();
  let pendingResolve;const pending=new Promise(resolve=>pendingResolve=resolve);
  await page.route(badURL,route=>pendingResolve(route));
  await first.click();const heldRoute=await pending;await page.locator('.document-close').click();await heldRoute.abort().catch(()=>{});await page.unroute(badURL);
  await page.locator('[data-document-id="sebl-manuscript"]').click();await waitReady();assert.equal(await page.locator('#document-viewer-title').textContent(),'Accepted conference manuscript');await page.keyboard.press('Escape');
  report.checks.push('selectable text, zoom and fit width preserve the current reading position','missing-file recovery and retry','close during loading and open a different document');
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:width<500?844:1000});
    await page.goto(`${base}projects/finassist.html`);
    const before=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));assert(before.scroll<=before.width,`Case overflow at ${width}`);
    for(const theme of ['light','dark']){
      await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
      await first.click();await waitReady();
      const bounds=await dialog.boundingBox();assert(bounds.x>=0&&bounds.x+bounds.width<=width+.5,`Dialog fits ${width}`);
      const footer=await page.locator('.document-dialog-footer').boundingBox();assert(footer.y+footer.height<=(await page.viewportSize()).height,`Download controls visible at ${width}`);
      if(width===390||width===1440)await page.screenshot({path:fileURLToPath(new URL(`document-${theme}-${width}.png`,qa))});
      await page.keyboard.press('Escape');
    }
  }
  report.checks.push('reader and document cards at 320/390/768/1440px in both themes');
  const localPage=await context.newPage();
  await localPage.goto(new URL('../dist/projects/finassist.html',import.meta.url).href);
  const nativePopupPromise=localPage.waitForEvent('popup');
  await localPage.locator('.document-open').first().click();
  const nativePopup=await nativePopupPromise;
  assert.equal(await localPage.locator('.document-dialog').evaluate(el=>el.open),false,'Local files use the native PDF fallback');
  await nativePopup.close();await localPage.close();
  report.checks.push('file:// document links open separately without the inline module');
  assert.deepEqual(pageErrors,[],'No uncaught browser errors');
  await writeFile(new URL('document-browser-report.json',qa),JSON.stringify(report,null,2));
  console.log(`Passed: ${report.documents} PDF readers/downloads, ${report.originals} original downloads, recovery, controls, keyboard and mobile checks.`);
}finally{await browser.close();}
