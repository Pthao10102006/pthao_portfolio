import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from '../content/projects.mjs';
import { conferenceName } from '../content/profile.mjs';

const browser = await chromium.launch({executablePath:process.env.PORTFOLIO_BROWSER || 'C:/Users/PHUONG THAO/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe',headless:true});
const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const base = 'http://127.0.0.1:4173/portfolio-preview/';
const qa = new URL('../qa/',import.meta.url);
await mkdir(qa,{recursive:true});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
try {
  await page.goto(base);
  await page.evaluate(()=>document.fonts.ready);
  const credentials=page.locator('.credential-inner>div');
  for (const i of [2,3]) assert.equal(await credentials.nth(i).locator('small').count(),0);
  assert.equal(await page.locator('.expertise-card').count(),6);
  assert.equal(await page.locator('.soft-skill-card').count(),6);
  await page.locator('[data-filter="testing"]').click();
  assert.deepEqual(await page.locator('.project-card:visible').evaluateAll(cards=>cards.map(c=>c.dataset.slug)),['folmare','bach-hoa-xanh']);
  await page.locator('[data-filter="research"]').click();
  assert.equal(await page.locator('.project-card[data-slug="pensilia"]:visible').count(),0);
  await page.locator('[data-filter="all"]').click();
  await page.locator('.credentials').screenshot({path:fileURLToPath(new URL('v4-credentials.png',qa))});
  await page.locator('#expertise').screenshot({path:fileURLToPath(new URL('v4-expertise.png',qa))});
  for(let i=0;i<projects.length;i++) {
    await page.goto(`${base}projects/${projects[i].slug}.html`);
    assert.equal(await page.locator('.previous-case').count(),0);
    assert.equal(await page.locator('.next-project>a').first().getAttribute('href'),`./${projects[(i+1)%projects.length].slug}.html`);
    assert(!/\bSEBL\b/.test(await page.locator('body').innerText()),'Expand conference name in visible portfolio copy');
  }
  await page.goto(`${base}projects/apollo.html`);
  assert.equal(await page.locator('#solution .apollo-module').count(),5);
  assert.equal(await page.locator('#solution .module-details article').count(),5);
  assert.equal(await page.locator('#requirements .process-node').count(),4);
  assert.equal(await page.locator('.document-card').count(),0,'Keep private Apollo report unpublished');
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:1000});
    await page.evaluate(()=>document.fonts.ready);
    const clipped=await page.locator('.apollo-map').evaluateAll(maps=>maps.flatMap(map=>[map,...map.querySelectorAll('.apollo-module')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className)));
    assert.deepEqual(clipped,[],`Apollo content clipping at ${width}`);
    await page.locator('.case-cover').screenshot({path:fileURLToPath(new URL(`v4-apollo-${width}.png`,qa))});
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.locator('#solution').screenshot({path:fileURLToPath(new URL('v4-apollo-scope.png',qa))});
  await page.locator('.next-project').screenshot({path:fileURLToPath(new URL('v4-case-navigation.png',qa))});
  await page.locator('.theme-toggle').click();
  await page.locator('#solution').screenshot({path:fileURLToPath(new URL('v4-apollo-scope-dark.png',qa))});
  await page.goto(`${base}projects/finassist.html`);
  assert.match(await page.locator('.case-facts').innerText(),/Jul 2025 — Sep 2026/);
  assert.match(await page.locator('.case-status').innerText(),/Accepted · awaiting publication/);
  assert((await page.locator('body').innerText()).includes(conferenceName));
  await page.locator('[data-document-id="sebl-manuscript"]').click();
  await page.waitForFunction(()=>document.querySelector('#document-viewer').dataset.state==='ready',{},{timeout:30000});
  assert.equal(await page.locator('#document-viewer-title').innerText(),'Accepted conference manuscript');
  await page.keyboard.press('Escape');
  await page.goto(`${base}projects/training-center.html`);
  assert.match(await page.locator('.case-facts').innerText(),/5 members/);
  await page.goto(`${base}projects/folmare.html`);
  assert.match(await page.locator('.contribution-section').innerText(),/MySQL Workbench/);
  assert.equal(await page.locator('.evidence-links a').first().innerText(),'Visit team website');
  await page.goto(`${base}projects/course-information.html`);
  assert.equal(await page.locator('.evidence-links a').count(),2);
  assert.match(await page.locator('.evidence-links a').first().getAttribute('href'),/SqbauxVhCmVgMRloV990lF/);
  assert.equal(await page.locator('.evidence-links a').last().getAttribute('href'),'https://uel-tech-space.vercel.app');
  assert.deepEqual(errors,[]);
  await writeFile(new URL('content-feedback-report.json',qa),JSON.stringify({passed:true,projects:projects.length,checks:'Balanced credentials, hard/soft skills, Testing and Research filters, original next-case links, Apollo five-function scope and layout, FINASSIST status and document, metadata and links',errors},null,2));
  console.log('Passed content feedback checks for all 13 cases, Apollo 4 widths, role filters, navigation and document smoke test.');
} finally {await browser.close();}
