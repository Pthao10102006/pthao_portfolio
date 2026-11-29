import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { projects } from '../content/projects.mjs';
import { profile } from '../content/profile.mjs';
const qa=new URL('../qa/',import.meta.url);await mkdir(qa,{recursive:true});
const candidates=[process.env.PORTFOLIO_BROWSER,'C:/Users/PHUONG THAO/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'];
const executablePath=candidates.find(p=>p&&existsSync(p));
if(!executablePath)throw new Error('Set PORTFOLIO_BROWSER to an installed Chrome/Chromium executable.');
const browser=await chromium.launch({executablePath,headless:true});
const errors=[];
const context=await browser.newContext({viewport:{width:1440,height:1000},colorScheme:'light',reducedMotion:'reduce'});
const page=await context.newPage();
page.on('pageerror',e=>errors.push(e.message));
page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
const base='http://127.0.0.1:4173/portfolio-preview/';
try{
  await page.goto(base);await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('.project-card:visible').count(),projects.length);
  for(const role of profile.roles){
    await page.locator(`[data-filter="${role.id}"]`).click();
    const actual=await page.locator('.project-card:visible').evaluateAll(cards=>cards.map(c=>c.dataset.slug));
    assert.deepEqual(actual,projects.filter(p=>p.roles.includes(role.id)).map(p=>p.slug),`Filter ${role.label}`);
    assert.equal(await page.locator('[aria-pressed="true"][data-filter]').count(),1);
  }
  await page.locator('[data-filter="ba"]').click();
  const countBefore=await page.locator('.project-card:visible').count();
  await page.locator('.theme-toggle').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  assert.equal(await page.locator('.project-card:visible').count(),countBefore);
  await page.reload();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  assert.equal(await page.locator('.project-card:visible').count(),countBefore);
  await page.locator('[data-filter="all"]').click();
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:fileURLToPath(new URL('home-dark-desktop.png',qa)),fullPage:true});
  await page.locator('.theme-toggle').click();
  await page.screenshot({path:fileURLToPath(new URL('home-light-desktop.png',qa)),fullPage:true});
  const widths=[320,390,768,1440];
  for(const width of widths){
    await page.setViewportSize({width,height:1000});
    await page.goto(base);await page.evaluate(()=>document.fonts.ready);
    const overflow=await page.evaluate(()=>({body:document.documentElement.scrollWidth,view:innerWidth}));
    assert(overflow.body<=overflow.view,`Homepage overflow ${width}: ${JSON.stringify(overflow)}`);
    for(const project of projects){
      await page.goto(`${base}projects/${project.slug}.html`);
      assert.equal(await page.locator('h1').innerText(),project.title);
      const sizes=await page.evaluate(()=>({body:document.documentElement.scrollWidth,view:innerWidth}));
      assert(sizes.body<=sizes.view,`Case overflow ${project.slug} at ${width}: ${JSON.stringify(sizes)}`);
    }
  }
  await page.setViewportSize({width:390,height:844});await page.goto(base);await page.evaluate(()=>document.fonts.ready);
  await page.locator('.menu-toggle').click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'true');
  await page.locator('#navigation a').first().click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:fileURLToPath(new URL('home-light-mobile.png',qa)),fullPage:true});
  await page.locator('.theme-toggle').click();await page.screenshot({path:fileURLToPath(new URL('home-dark-mobile.png',qa)),fullPage:true});
  await page.goto(`${base}projects/finassist.html`);
  const imageButton=page.locator('.image-zoom').first();await imageButton.click();assert(await page.locator('.image-dialog').evaluate(el=>el.open));
  await page.keyboard.press('Escape');assert.equal(await page.locator('.image-dialog').evaluate(el=>el.open),false);
  assert.equal(await page.evaluate(()=>document.activeElement.classList.contains('image-zoom')),true);
  await page.setViewportSize({width:1440,height:1000});await page.goto(`${base}projects/apollo.html`);await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:fileURLToPath(new URL('apollo-dark-desktop.png',qa)),fullPage:true});
  await page.locator('.theme-toggle').click();await page.screenshot({path:fileURLToPath(new URL('apollo-light-desktop.png',qa)),fullPage:true});
  assert.deepEqual(errors,[],'Browser errors or failed local resources');
  const report={projects:projects.length,viewports:widths,checks:['all role filters','default complete collection','theme persistence','filter preservation across theme change','query deep links','all case pages at each width','mobile menu','image dialog and focus return','no browser errors or failed resources'],screenshots:6};
  await writeFile(new URL('browser-report.json',qa),JSON.stringify(report,null,2));
  console.log(`Passed browser checks: ${projects.length} cases × ${widths.length} widths, filters, themes, menu, artifact viewer. Screenshots in qa/.`);
}finally{await browser.close();}
