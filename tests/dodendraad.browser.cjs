/* Browsertests voor de vertakkende Dodendraad-geschiedeniswereld. */
const {test}=require("node:test");
const assert=require("node:assert/strict");
const {chromium,webkit}=require("playwright");
const BASE="http://127.0.0.1:8765/dodendraad/";
async function open(browser,viewport={width:1366,height:768}){
 const page=await browser.newPage({viewport,reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",err=>errors.push(err.message));
 page.on("requestfailed",req=>errors.push("Network: "+req.url()));
 const response=await page.goto(BASE,{waitUntil:"domcontentloaded"});
 assert.equal(response.status(),200);
 await page.locator("#start").click();
 assert.equal(await page.locator("#intro").isHidden(),true);
 return{page,errors};
}
async function pick(page,index=0){
 await page.locator("#talk").click();
 await page.locator("#choices .action").nth(index).click();
 const feedback=await page.locator("#story").textContent();
 assert.ok(feedback.length>20);
 await page.locator("#choices .action.primary").click();
}
(async()=>{
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
try{
 await test("Keuzemoment aan de grens: drie verschillende verhaallijnen",async()=>{
  for(const [index,name,location] of [[0,"De vluchteling","De weg naar Nederland"],[1,"Het grensgezin","De boerderij aan de grens"],[2,"De grensbewaking","Bij het wachthuis"]]){
   const {page,errors}=await open(browser);
   try{
    assert.equal(await page.locator("#choices .action").count(),0);
    await page.locator("#talk").click();
    assert.equal(await page.locator("#choices .action").count(),3);
    await page.locator("#choices .action").nth(index).click();
    await page.locator("#choices .action.primary").click();
    assert.equal(await page.locator("#place").textContent(),location);
    assert.match(await page.locator("#chapter").textContent(),new RegExp(name));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Verhaal verandert door tweede keuze: opvang of achterblijvers",async()=>{
  for(const [second,expected] of [[0,"De opvangplaats"],[1,"Aan de overkant"]]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,0);await pick(page,second);
    assert.equal(await page.locator("#place").textContent(),expected);
    await pick(page);
    assert.equal(await page.locator("#place").textContent(),"Bij de grens na de oorlog");
    await pick(page);
    assert.equal(await page.locator("#outro").isVisible(),true);
    assert.match(await page.locator("#endtitle").textContent(),/De vluchteling/);
    const logbook=await page.locator("#reflection").textContent();
    assert.match(logbook,/Logboekvraag/);
    assert.match(logbook,/Nieuwe onderzoeksvraag/);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Andere personages en bewijs op de gezins- en bewakingsroute",async()=>{
  for(const [branch,secondary,location,ending] of [
   [1,0,"Het afgesloten landpad","Het grensgezin"],
   [1,1,"Bij de waarschuwing","Het grensgezin"],
   [2,0,"Het grenscommando","De grensbewaking"],
   [2,1,"De elektrische draad","De grensbewaking"]
  ]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,branch);await pick(page,secondary);
    assert.equal(await page.locator("#place").textContent(),location);
    await pick(page,0);await pick(page,0);
    assert.equal(await page.locator("#outro").isVisible(),true);
    assert.match(await page.locator("#endtitle").textContent(),new RegExp(ending));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Teruglopen maakt wisselen van verhaallijn mogelijk",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,0);assert.equal(await page.locator("#place").textContent(),"De weg naar Nederland");
   await page.locator("#back").click();assert.equal(await page.locator("#place").textContent(),"Bij de grensweg");
   await pick(page,2);assert.equal(await page.locator("#place").textContent(),"Bij het wachthuis");
   assert.match(await page.locator("#chapter").textContent(),/De grensbewaking/);
   await pick(page,1);assert.equal(await page.locator("#place").textContent(),"De elektrische draad");
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Geen scrollen op telefoon, iPad en digibord",async()=>{
  for(const viewport of [{width:390,height:844},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    await pick(page,1);await pick(page,1);
    const metrics=await page.evaluate(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight}));
    assert.ok(metrics.w<=metrics.vw+2&&metrics.h<=metrics.vh+2,JSON.stringify({viewport,metrics}));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("WebKit op iPhone: verhaallijn kiezen en terugkeren",async()=>{
  const safari=await webkit.launch({headless:true});
  try{
   const {page,errors}=await open(safari,{width:390,height:844});
   try{
    await pick(page,2);assert.equal(await page.locator("#place").textContent(),"Bij het wachthuis");
    await page.locator("#back").click();
    await pick(page,1);assert.equal(await page.locator("#place").textContent(),"De boerderij aan de grens");
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }finally{await safari.close();}
 });
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
