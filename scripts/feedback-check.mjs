import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const browser=await chromium.launch({headless:true,executablePath:process.env.PORTFOLIO_BROWSER||'C:/Users/PHUONG THAO/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe'});
const page=await browser.newPage({viewport:{width:1440,height:1000},colorScheme:'light',reducedMotion:'reduce'});
const base='http://127.0.0.1:4173/portfolio-preview/';
try{
  await page.goto(`${base}projects/folmare.html`);
  assert.equal(await page.locator('a[href="https://ml-web-phi.vercel.app/"]').innerText(),'Visit team website');
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:1000});
    await page.goto(`${base}projects/circle-k.html`);await page.evaluate(()=>document.fonts.ready);
    const diagrams=await page.locator('.steps-3').evaluateAll(diagrams=>diagrams.map(diagram=>{
      const nodes=diagram.querySelector('.process-nodes');const computed=getComputedStyle(nodes);const items=[...nodes.children];
      const bounds=nodes.getBoundingClientRect();const last=items.at(-1).getBoundingClientRect();const line=getComputedStyle(nodes,'::before');
      return{compact:diagram.classList.contains('compact'),columns:computed.gridTemplateColumns.split(' ').length,count:items.length,line:line.display,lastCenter:last.left+last.width/2,lineEnd:bounds.right-parseFloat(line.right)};
    }));
    for(const d of diagrams){
      assert.equal(d.count,3);
      assert.equal(d.columns,width===1440||d.compact?3:1,'Circle K uses three equal columns, or stacks on mobile');
      if(d.line!=='none')assert(Math.abs(d.lineEnd-d.lastCenter)<8,'Connector ends at the final module');
    }
    await page.locator('.case-cover').screenshot({path:fileURLToPath(new URL(`../qa/circle-k-fixed-${width}.png`,import.meta.url))});
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(`${base}projects/bi9.html`);
  await page.locator('.document-open').click();await page.waitForFunction(()=>document.querySelector('.document-dialog').dataset.state==='ready');
  await page.locator('.document-page-input').fill('13');await page.locator('.document-page-input').press('Enter');
  await page.waitForFunction(()=>document.querySelector('.document-page-input').value==='13'&&document.querySelector('.document-dialog').dataset.state==='ready');
  await page.locator('.document-reader').evaluate(reader=>{const current=reader.querySelector('[data-page-number="13"]');reader.scrollTop=current.offsetTop+current.offsetHeight-180;});
  await page.waitForFunction(()=>document.querySelector('.pdf-paper[data-page-number="14"]').dataset.pageState==='ready');
  const adjacent=await page.locator('.document-reader').evaluate(reader=>{const bounds=reader.getBoundingClientRect();return[13,14].every(n=>{const rect=reader.querySelector(`[data-page-number="${n}"]`).getBoundingClientRect();return rect.top<bounds.bottom&&rect.bottom>bounds.top;});});
  assert(adjacent,'Adjacent pages are visible together while scrolling');
  await page.screenshot({path:fileURLToPath(new URL('../qa/pdf-continuous-scroll.png',import.meta.url))});
  await page.locator('.document-reader').evaluate(reader=>reader.scrollTop=reader.scrollHeight);
  await page.waitForFunction(()=>document.querySelector('.document-page-input').value==='55'&&document.querySelector('.document-dialog').dataset.state==='ready');
  assert(await page.locator('.pdf-paper canvas').count()<7,'Scrolling to the end releases distant canvases');
  console.log('Passed: website label, three-module layout and connectors, mobile layout, adjacent PDF pages and scrolling to the last page.');
}finally{await browser.close();}
