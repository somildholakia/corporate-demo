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
   res.writeHead(200, {'Content-Type':mime[path.extname(file)] || 'application/octet-stream', 'Content-Security-Policy': "default-src 'self'; form-action 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'"}); res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
 });
 await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
 const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
 try {
  const url = process.env.TEST_URL || `http://127.0.0.1:${server.address().port}/`;
  const page = await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true});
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
  assert.equal(await page.getByRole('button',{name:'Read case study'}).first().evaluate(el=>document.activeElement===el),true);
  await page.getByRole('button',{name:'Read case study'}).last().click();
  assert.equal(await page.getByRole('heading',{name:'A sharper go-to-market plan for a new region.',exact:true}).count(),2);
  await page.getByRole('button',{name:'Close case study'}).click();
  await page.getByRole('button',{name:'Use sample'}).click();
  assert.match(await page.locator('#brief-text').textContent(),/Planning horizon: 90 days/);
  await page.getByLabel('What outcome are you looking for?').fill('<b>Literal text</b>');
  assert.match(await page.locator('#brief-text').textContent(),/<b>Literal text<\/b>/);
  assert.equal(await page.locator('#brief-text b').count(),0);
  await page.getByLabel('Project name').fill('   ');
  await page.getByRole('button',{name:/Download brief/}).click();
  assert.match(await page.getByRole('status').textContent(),/Enter a project name/);
  await page.getByRole('button',{name:'Use sample'}).click();
  const [download] = await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:/Download brief/}).click()]);
  assert.equal(download.suggestedFilename(),'northline-project-brief.txt');
  assert.equal(await fs.readFile(await download.path(),'utf8'),await page.locator('#brief-text').textContent());
  assert.deepEqual(errors,[]);
  const mobile = await browser.newPage({viewport:{width:320,height:844},isMobile:true,hasTouch:true});
  await mobile.goto(url,{waitUntil:'networkidle'});
  assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  await mobile.getByRole('button',{name:'Menu'}).click();
  assert.equal(await mobile.getByRole('navigation',{name:'Main'}).isVisible(),true);
  await mobile.getByRole('link',{name:'Approach'}).click();
  assert.equal(await mobile.getByRole('navigation',{name:'Main'}).isVisible(),false);
  const fallback = await browser.newPage({viewport:{width:320,height:844},javaScriptEnabled:false});
  await fallback.goto(url);
  assert.equal(await fallback.getByRole('navigation',{name:'Main'}).isVisible(),true);
  assert.equal(await fallback.getByRole('button',{name:'Menu'}).isVisible(),false);
  console.log('PASS desktop + mobile: assets, keyboard tab navigation, case modal, brief download, mobile navigation and reflow');
 } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exit(1); });
