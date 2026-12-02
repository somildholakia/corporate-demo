const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const root = path.join(__dirname,'..','public');
const mime = {'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml'};
(async () => {
 const server = http.createServer(async (req,res) => {
  try {
   const pathname = new URL(req.url, 'http://localhost').pathname;
   const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
   const data = await fs.readFile(file);
   res.writeHead(200, {'Content-Type':mime[path.extname(file)] || 'application/octet-stream'}); res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
 });
 await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
 const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
 try {
  const url = process.env.TEST_URL || `http://127.0.0.1:${server.address().port}/`;
  const page = await browser.newPage({viewport:{width:1440,height:960},acceptDownloads:true});
  const errors = []; page.on('pageerror', error=>errors.push(String(error)));
  await page.goto(url,{waitUntil:'networkidle'});
  assert.match(await page.title(),/Northline/);
  assert.equal(await page.locator('.art-frame img').evaluate(el=>el.complete && el.naturalWidth > 0),true);
  if(process.env.SCREENSHOT_PATH) await page.screenshot({path:process.env.SCREENSHOT_PATH,type:'jpeg',quality:84});
  await page.getByRole('tab',{name:/Strategy/}).focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.getByRole('tab',{selected:true}).getAttribute('id'),'tab-operations');
  assert.equal(await page.getByRole('heading',{name:'Build a better operating rhythm.'}).count(),1);
  await page.getByRole('link',{name:/Build a project brief/}).click();
  assert.equal(await page.getByLabel('Focus area').inputValue(),'Operating models');
  await page.getByRole('button',{name:'Read case study'}).first().click();
  assert.equal(await page.getByRole('dialog').isVisible(),true);
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').isVisible(),false);
  await page.getByRole('button',{name:'Use sample'}).click();
  const [download] = await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:/Download brief/}).click()]);
  assert.equal(download.suggestedFilename(),'northline-project-brief.txt');
  assert.match(await fs.readFile(await download.path(),'utf8'),/Project: Regional launch/);
  assert.deepEqual(errors,[]);
  const mobile = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await mobile.goto(url,{waitUntil:'networkidle'});
  assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  await mobile.getByRole('button',{name:'Menu'}).click();
  assert.equal(await mobile.getByRole('navigation',{name:'Main'}).isVisible(),true);
  await mobile.getByRole('link',{name:'Approach'}).click();
  assert.equal(await mobile.getByRole('navigation',{name:'Main'}).isVisible(),false);
  console.log('PASS desktop + mobile: assets, keyboard tab navigation, case modal, brief download, mobile navigation and reflow');
 } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exit(1); });
