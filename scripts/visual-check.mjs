import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
const executablePath=process.env.PORTFOLIO_BROWSER||'C:/Users/PHUONG THAO/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe';
const browser=await chromium.launch({executablePath,headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000},colorScheme:'light',reducedMotion:'reduce'});
const result=[];
try{
  await page.goto('http://127.0.0.1:4173/');await page.evaluate(()=>document.fonts.ready);
  for(const theme of ['light','dark']){
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    const pairs=await page.evaluate(()=>{
      const style=getComputedStyle(document.documentElement);
      const value=n=>style.getPropertyValue(n).trim();
      return [
        ['body',value('--text'),value('--bg'),4.5],
        ['body secondary',value('--muted'),value('--bg'),4.5],
        ['card text',value('--muted'),value('--surface'),4.5],
        ['tags',value('--muted'),value('--surface-alt'),4.5],
        ['primary links',value('--primary'),value('--bg'),4.5],
        ['primary button',value('--button-text'),value('--primary'),4.5],
        ['large accent heading',value('--rose'),value('--bg'),3],
      ];
    });
    const luminance=hex=>{const rgb=hex.match(/[a-f\d]{2}/gi).slice(0,3).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
    for(const[name,foreground,background,minimum]of pairs){const a=luminance(foreground),b=luminance(background),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);assert(ratio>=minimum,`${theme} ${name}: ${ratio}`);result.push({theme,name,ratio:Number(ratio.toFixed(2)),minimum});}
    await page.screenshot({path:fileURLToPath(new URL(`../qa/preview-${theme}.png`,import.meta.url))});
  }
  await writeFile(new URL('../qa/contrast-report.json',import.meta.url),JSON.stringify(result,null,2));
  console.log('Passed 14 theme text-color pair checks. Updated viewport previews in qa/.');
}finally{await browser.close();}
