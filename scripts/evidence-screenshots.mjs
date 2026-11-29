import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
const browser=await chromium.launch({headless:true,executablePath:process.env.PORTFOLIO_BROWSER||'C:/Users/PHUONG THAO/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe'});
const page=await browser.newPage({viewport:{width:1440,height:1100},colorScheme:'light',reducedMotion:'reduce'});
try{
  for(const[project,id,number]of [['folmare','testing-workbook',3],['bach-hoa-xanh','test-cases',2],['spot-etf','inventory-presentation',5],['finassist','sebl-manuscript',1]]){
    await page.goto(`http://127.0.0.1:4173/portfolio-preview/projects/${project}.html`);
    await page.locator(`[data-document-id="${id}"]`).click();
    await page.waitForFunction(()=>document.querySelector('.document-dialog')?.dataset.state==='ready');
    if(number>1){await page.locator('.document-page-input').fill(String(number));await page.locator('.document-page-input').press('Enter');await page.waitForFunction(()=>document.querySelector('.document-dialog')?.dataset.state==='ready');}
    await page.screenshot({path:fileURLToPath(new URL(`../qa/artifact-${id}.png`,import.meta.url))});
  }
}finally{await browser.close();}
