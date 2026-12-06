/* Browsertests voor de vertakkende Dodendraad-geschiedeniswereld. */
const {test}=require("node:test");
const assert=require("node:assert/strict");
const {chromium,webkit}=require("playwright");
const BASE="http://127.0.0.1:8765/dodendraad/";
async function open(browser,viewport={width:1366,height:768},configure=null){
 const page=await browser.newPage({viewport,reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",err=>errors.push(err.message));
 page.on("requestfailed",req=>errors.push("Network: "+req.url()));
 if(configure)await configure(page);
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
 await test("Keuzemoment aan de grens: vier verschillende verhaallijnen",async()=>{
  for(const [index,name,location] of [[0,"De vluchteling","De weg naar Nederland"],[1,"Het grensgezin","De boerderij aan de grens"],[2,"De grensbewaking","Bij het wachthuis"],[3,"De Atlas V","Bij de Maas"]]){
   const {page,errors}=await open(browser);
   try{
    assert.equal(await page.locator("#choices .action").count(),0);
    await page.locator("#talk").click();
    assert.equal(await page.locator("#choices .action").count(),4);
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
 await test("Atlas V: twee verschillende perspectieven en historisch brononderscheid",async()=>{
  for(const [choice,location] of [[0,"Aan boord van de Atlas V"],[1,"Aan de Nederlandse oever"]]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,3);
    assert.equal(await page.locator("#place").textContent(),"Bij de Maas");
    assert.equal(await page.locator("#clue-count").textContent(),"1");
    await page.locator("#dossier-toggle").click();
    assert.match(await page.locator("#clues").textContent(),/januari 1917/);
    await page.locator("#dossier-close").click();
    await pick(page,choice);
    assert.equal(await page.locator("#place").textContent(),location);
    await pick(page,0);await pick(page,0);
    assert.equal(await page.locator("#outro").isVisible(),true);
    assert.match(await page.locator("#endtitle").textContent(),/Atlas V/);
    assert.match(await page.locator("#reflection").textContent(),/januari 1917/);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Teruglopen na samenkomst laat een andere tak kiezen zonder oude aanwijzingen",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,0);await pick(page,0);
   assert.equal(await page.locator("#place").textContent(),"De opvangplaats");
   await pick(page,0);
   assert.equal(await page.locator("#place").textContent(),"Bij de grens na de oorlog");
   await page.locator("#back").click();
   assert.equal(await page.locator("#place").textContent(),"De opvangplaats");
   await page.locator("#back").click();
   assert.equal(await page.locator("#place").textContent(),"De weg naar Nederland");
   await pick(page,1);
   assert.equal(await page.locator("#place").textContent(),"Aan de overkant");
   await page.locator("#dossier-toggle").click();
   const clues=await page.locator("#clues").textContent();
   assert.doesNotMatch(clues,/Vluchtelingen hadden onderdak en hulp nodig/);
   await page.locator("#dossier-close").click();
   await pick(page,0);await pick(page,0);
   assert.equal(await page.locator("#outro").isVisible(),true);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Twee verschillende routes leveren een bronvergelijking op in het logboek",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,3);await pick(page,0);await pick(page,1);await pick(page,0);
   assert.equal(await page.locator("#outro").isVisible(),true);
   assert.match(await page.locator("#endtitle").textContent(),/Atlas V/);
   await page.locator("#compare").click();
   assert.equal(await page.locator("#place").textContent(),"Bij de grensweg");
   await pick(page,1);await pick(page,1);await pick(page,1);await pick(page,0);
   assert.equal(await page.locator("#outro").isVisible(),true);
   const comparison=await page.locator("#reflection").textContent();
   assert.match(comparison,/eerder onderzocht je De Atlas V/);
   assert.match(comparison,/Wat verklaart het verschil/);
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
 await test("Eindscherm met twee perspectieven past op mobiel, iPad en digibord",async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    await pick(page,3);await pick(page,0);await pick(page,0);await pick(page,0);
    await page.locator("#compare").click();
    await pick(page,1);await pick(page,1);await pick(page,0);await pick(page,0);
    const layout=await page.evaluate(()=>{
      const outer=document.querySelector("#outro").getBoundingClientRect();
      const names=["#endtitle","#reflection","#compare","#savefile","#restart","#return"];
      const boxes=names.map(s=>({selector:s,rect:document.querySelector(s).getBoundingClientRect()}));
      return{outer:{top:outer.top,bottom:outer.bottom,left:outer.left,right:outer.right},
       boxes:boxes.map(({selector,rect})=>({selector,top:rect.top,bottom:rect.bottom,left:rect.left,right:rect.right})),
       w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight};
    });
    assert.ok(layout.boxes.every(r=>r.top>=layout.outer.top-2&&r.bottom<=layout.outer.bottom+2&&r.left>=layout.outer.left-2&&r.right<=layout.outer.right+2),JSON.stringify({viewport,layout}));
    assert.ok(layout.w<=layout.vw+2&&layout.h<=layout.vh+2,JSON.stringify({viewport,layout}));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Interactieve kijkpunten op de plaat geven controleerbare aanwijzingen",async()=>{
  for(const [route,expected,fragment] of [
   [0,"De bagage",/vluchtelingen|Eijsden/i],
   [1,"Een huis zo dichtbij",/draad|grensbewoners/i],
   [2,"Het wachthuis",/bezetter|grens/i],
   [3,"De Maasroute",/Atlas V|Eijsden/i]
  ]){
   const {page,errors}=await open(browser);
   try{
    await page.locator("#lookpoint").click();
    assert.equal(await page.locator("#looktitle").textContent(),"De grensweg");
    assert.match(await page.locator("#lookbody").textContent(),/1914/);
    await page.locator("#looksave").click();
    assert.equal(await page.locator("#clue-count").textContent(),"1");
    assert.equal(await page.locator("#lookpanel").isHidden(),true);
    await pick(page,route);
    await page.locator("#lookpoint").click();
    assert.equal(await page.locator("#looktitle").textContent(),expected);
    assert.match(await page.locator("#lookbody").textContent(),fragment);
    const link=await page.locator("#looksource").getAttribute("href");
    assert.ok(/^https:\/\//.test(link),link);
    await page.locator("#looksave").click();
    await page.locator("#dossier-toggle").click();
    assert.match(await page.locator("#clues").textContent(),/1914/);
    assert.match(await page.locator("#clues").textContent(),/onderzo|grens|Atlas|vlucht|Nederland|Duits/i);
    await page.locator("#dossier-close").click();
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Portretten verschillen per rol en tonen het verhaal volledig in de scène",async()=>{
  const {page,errors}=await open(browser);
  try{
   await page.locator("#talk").click();
   const base=await page.locator("#portrait svg").evaluate(x=>x.outerHTML);
   await page.locator("#choices .action").nth(2).click();
   await page.locator("#choices .action.primary").click();
   await page.locator("#talk").click();
   const guard=await page.locator("#portrait svg").evaluate(x=>x.outerHTML);
   assert.notEqual(base,guard);
   assert.match(guard,/samengesteld personage/);
   assert.equal(await page.locator("#dialogue").isVisible(),true);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Gesprekken en kijkpunten blijven volledig bruikbaar zonder scrollen op mobiel en liggende iPad",async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    await page.locator("#lookpoint").click();
    let bounds=await page.evaluate(()=>{
      const keys=["#lookpanel","#looksave","#lookclose","#looksource"];
      return keys.map(s=>{const r=document.querySelector(s).getBoundingClientRect();return{s,top:r.top,bottom:r.bottom,left:r.left,right:r.right}});
    });
    assert.ok(bounds.every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),
      JSON.stringify({viewport,bounds}));
    await page.locator("#lookclose").click();
    await page.locator("#talk").click();
    bounds=await page.evaluate(()=>{
      const keys=["#personname","#story","#choices .action:first-child","#choices .action:last-child"];
      return keys.map(s=>{const r=document.querySelector(s).getBoundingClientRect();return{s,top:r.top,bottom:r.bottom,left:r.left,right:r.right}});
    });
    assert.ok(bounds.every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),
      JSON.stringify({viewport,bounds}));
    const scroll=await page.evaluate(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight}));
    assert.ok(scroll.w<=scroll.vw+2&&scroll.h<=scroll.vh+2,JSON.stringify({viewport,scroll}));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Filmische overgang verduidelijkt 1914 naar 1915 of 1917 zonder klok",async()=>{
  for(const [route,expected,year] of [[1,/Een jaar later/,/1915/],[3,/bij de Maas/,/1917/]]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,route);
    assert.equal(await page.locator("#tijdsprong").isVisible(),true);
    assert.match(await page.locator("#tijdsprong").textContent(),expected);
    assert.match(await page.locator("#chapter").textContent(),year);
    assert.equal(await page.locator("#clock").count(),0);
    await page.locator("#tijdsprong").waitFor({state:"hidden",timeout:3500});
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Filminleiding toont de oorspronkelijke grenswereld uit 1914",async()=>{
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  try{
   await page.goto(BASE);
   assert.equal(await page.locator("#intro-landscape svg").count(),1);
    await page.waitForFunction(()=>document.querySelector("#intro-landscape img")?.naturalWidth>0);
    assert.match(await page.locator("#intro-landscape img").getAttribute("src"),/start_1914_full\.webp$/);
   assert.equal(await page.locator("#intro").isVisible(),true);
   assert.match(await page.locator("#intro").textContent(),/België wordt bezet.*Nederland blijft neutraal/s);
   await page.locator("#start").click();
   assert.equal(await page.locator("#intro").isHidden(),true);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Kindante-lesbrug bewaart de startvraag en sluit aan op het bestaande logboek",async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const page=await browser.newPage({viewport,reducedMotion:"reduce"});
   const errors=[];page.on("pageerror",err=>errors.push(err.message));
   try{
    await page.goto(BASE,{waitUntil:"domcontentloaded"});
    assert.match(await page.locator("#intro").textContent(),/Neem de startvraag uit jullie les mee/);
    const dims=await page.locator("#intro .panel").evaluate(el=>{
     const r=el.getBoundingClientRect();return{top:r.top,bottom:r.bottom,left:r.left,right:r.right};
    });
    assert.ok(dims.top>=-2&&dims.bottom<=viewport.height+2&&dims.left>=-2&&dims.right<=viewport.width+2,JSON.stringify({viewport,dims}));
    await page.locator("#start").click();
    const result=await page.evaluate(()=>logboekText());
    assert.match(result,/Terug naar de start van onze les/);
    assert.match(result,/Welke ontdekking uit dit onderzoek/);
    assert.match(result,/echte bronnen/);
    assert.doesNotMatch(result,/Tweede Wereldoorlog|Mesch 1944/);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Broncontrole verandert per verhaallijn en verwart reconstructie niet met bewijs",async()=>{
  for(const [route,pattern,answer] of [
   [0,/vluchtelingenregister/,/geregistreerd en opgevangen/],
   [1,/historische kaart/,/weg en een grensversperring/],
   [2,/militair bevel/,/de bezetter wilde uitvoeren/],
   [3,/geschilderde schip/,/artistieke voorstelling/]
  ]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,route);
    await page.locator("#dossier-toggle").click();
    await page.locator("#bronstart").click();
    assert.match(await page.locator("#bronvraag").textContent(),pattern);
    assert.match(await page.locator("#bronkeuzes .action").first().textContent(),answer);
    await page.locator("#bronkeuzes .action").last().click();
    assert.match(await page.locator("#bronfeedback").textContent(),/Kijk nog eens kritisch/);
    await page.locator("#bronkeuzes .action").first().click();
    assert.match(await page.locator("#bronfeedback").textContent(),/Goed onderbouwd/);
    await page.locator("#bronstart").click();
    assert.equal(await page.locator("#clues").isVisible(),true);
    await page.locator("#dossier-close").click();
    assert.equal(await page.locator("#dossier").isHidden(),true);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Atlas V speelt zich af in de nacht, met historisch gedocumenteerde aankomst",async()=>{
  for(const [route,night] of [[0,"false"],[1,"false"],[2,"false"],[3,"true"]]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,route);
    assert.equal(await page.locator("#stage").getAttribute("data-night"),night);
    if(night==="true"){
      assert.match(await page.locator("#chapter").textContent(),/Nacht van 3 op 4 januari/);
      await page.locator("#talk").click();
      assert.match(await page.locator("#story").textContent(),/Jules Hentjens/);
      assert.match(await page.locator("#story").textContent(),/één uur/);
      await page.locator("#close").count();
    }
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Bronnencheck blijft volledig binnen een klein telefoonscherm",async()=>{
   for(const viewport of [{width:390,height:844},{width:844,height:390}]){
    const {page,errors}=await open(browser,viewport);
    try{
     await pick(page,0);
     await page.locator("#dossier-toggle").click();
     await page.locator("#bronstart").click();
     const bounds=await page.evaluate(()=>{
      const keys=["#dossiercheck","#bronvraag","#bronkeuzes .action:first-child","#bronkeuzes .action:last-child","#bronstart","#dossier-close"];
      return keys.map(s=>{const r=document.querySelector(s).getBoundingClientRect();return{s,top:r.top,bottom:r.bottom,left:r.left,right:r.right}});
     });
     assert.ok(bounds.every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),JSON.stringify({viewport,bounds}));
     assert.deepEqual(errors,[]);
    }finally{await page.close();}
   }
 });
 await test("Na per ongeluk herladen hervat de gekozen verhaallijn met bewaarde aanwijzingen",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,3);
   await page.locator("#lookpoint").click();
   await page.locator("#looksave").click();
   const name=await page.locator("#place").textContent();
   assert.equal(name,"Bij de Maas");
   const before=await page.locator("#clue-count").textContent();
   assert.equal(before,"2");
   await page.reload({waitUntil:"domcontentloaded"});
   assert.equal(await page.locator("#intro").isVisible(),true);
   assert.match(await page.locator("#start").textContent(),/Hervat jouw verhaal/);
   await page.locator("#start").click();
   assert.equal(await page.locator("#place").textContent(),name);
   assert.equal(await page.locator("#clue-count").textContent(),before);
   await page.locator("#dossier-toggle").click();
   assert.match(await page.locator("#clues").textContent(),/Atlas V/);
   await page.locator("#dossier-close").click();
   await page.locator("#back").click();
   await page.reload({waitUntil:"domcontentloaded"});
   await page.locator("#start").click();
   assert.equal(await page.locator("#place").textContent(),"Bij de grensweg");
   await pick(page,1);
   assert.equal(await page.locator("#place").textContent(),"De boerderij aan de grens");
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Nieuw spel na voltooien verwijdert bewaarde eerdere route",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,0);await pick(page,0);await pick(page,0);await pick(page,0);
   assert.equal(await page.locator("#outro").isVisible(),true);
   await page.locator("#restart").click();
   assert.equal(await page.locator("#place").textContent(),"Bij de grensweg");
   assert.equal(await page.locator("#clue-count").textContent(),"0");
   await page.reload({waitUntil:"domcontentloaded"});
   assert.doesNotMatch(await page.locator("#start").textContent(),/Hervat/);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Leerling kan eigen onderzoeksnotities voor Kindante-logboek downloaden",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,3);await pick(page,0);await pick(page,0);await pick(page,0);
   assert.equal(await page.locator("#outro").isVisible(),true);
   const preview=await page.evaluate(()=>logboekText());
   assert.match(preview,/Atlas V/);
   assert.match(preview,/MIJN EIGEN ANTWOORDEN/);
   assert.match(preview,/zelf invullen/);
   assert.match(preview,/artistieke reconstructies/);
   const promise=page.waitForEvent("download");
   await page.locator("#savefile").click();
   const download=await promise;
   assert.equal(download.suggestedFilename(),"Dodendraad-mijn-onderzoek.txt");
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Alle verhaalplekken hebben een eigen omgeving en geladen illustratie",async()=>{
  const {page,errors}=await open(browser);
  try{
   const check=await page.evaluate(()=>{
    return scenes.map(s=>({
     id:s.id,
     imageLength:hills(s).length,
     vignetteLength:sceneVignetteSVG(s).length,
     river:!!s.river,
     different:hills(s)!==hills(scenes[0])
    }));
   });
   assert.equal(check.length,14);
   assert.ok(check.every(x=>x.imageLength>1500),JSON.stringify(check));
   assert.ok(check.slice(1).every(x=>x.different),JSON.stringify(check));
   assert.ok(check.filter(x=>!x.river).every(x=>x.vignetteLength>100),JSON.stringify(check));
   assert.ok(check.filter(x=>x.river).every(x=>x.imageLength>4500),JSON.stringify(check));
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Historische bronnen tonen exacte herkomst en onderscheid met spelreconstructie",async()=>{
  for(const [route,title,place,incorrect,correct] of [
   [0,/Belgische vluchtelingen, 1914/,/niet.*Eijsden|niet vastgesteld/i,/alle vluchtelingen kwamen via Eijsden/i,/plaats van de opname is niet vastgesteld/i],
   [1,/Dodendraad bij Sluis/,/niet.*Eijsden/i,/overal precies hetzelfde/i,/situatie bij Sluis/i],
   [2,/Dodendraad bij Sluis/,/niet.*Eijsden/i,/overal precies hetzelfde/i,/situatie bij Sluis/i]
  ]){
   const {page,errors}=await open(browser);
   await page.route("https://upload.wikimedia.org/**",route=>route.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL6KQAAAABJRU5ErkJggg==","base64")}));
   try{
    assert.equal(await page.locator("#archief-toggle").isHidden(),true);
    await pick(page,route);
    assert.equal(await page.locator("#archief-toggle").isVisible(),true);
    await page.locator("#archief-toggle").click();
    assert.match(await page.locator("#archive-title").textContent(),title);
    assert.match(await page.locator("#archive-description").textContent(),place);
    const href=await page.locator("#archive-source").getAttribute("href");
    assert.ok(href.startsWith("https://commons.wikimedia.org/wiki/File:"),href);
    assert.match(await page.locator("#archive-license").textContent(),/publiek domein/);
    assert.match(await page.locator("#archive-photo").getAttribute("src"),/upload.wikimedia.org/);
    assert.match(await page.locator("#archive-options .action").nth(1).textContent(),incorrect);
    await page.locator("#archive-options .action").nth(1).click();
    assert.match(await page.locator("#archive-feedback").textContent(),/Niet helemaal/);
    await page.locator("#archive-options .action").first().click();
    assert.match(await page.locator("#archive-feedback").textContent(),/Goed onderzocht/);
    assert.match(await page.locator("#archief-toggle").textContent(),/Bron onderzocht/);
    await page.locator("#archive-close").click();
    await page.locator("#dossier-toggle").click();
    assert.match(await page.locator("#clues").textContent(),/foto|vluchtelingenfoto/i);
    await page.locator("#dossier-close").click();
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Bronnenvenster past zonder scrollen op mobiel, iPad en digibord",async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   await page.route("https://upload.wikimedia.org/**",route=>route.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL6KQAAAABJRU5ErkJggg==","base64")}));
   try{
    await pick(page,1);
    await page.locator("#archief-toggle").click();
    const layout=await page.evaluate(()=>{
     const selectors=["#archive-title","#archive-description","#archive-question","#archive-options .action:first-child","#archive-options .action:last-child","#archive-source","#archive-license","#archive-close"];
     return selectors.map(s=>{const r=document.querySelector(s).getBoundingClientRect();return{s,top:r.top,bottom:r.bottom,left:r.left,right:r.right}});
    });
    assert.ok(layout.every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),JSON.stringify({viewport,layout}));
    const scroll=await page.evaluate(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight}));
    assert.ok(scroll.w<=scroll.vw+2&&scroll.h<=scroll.vh+2,JSON.stringify({viewport,scroll}));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Archiefknop, titel en dossier overlappen niet op telefoon en iPad",async()=>{
  for(const viewport of [{width:390,height:844},{width:430,height:932},{width:844,height:390},{width:820,height:1180}]){
   const {page,errors}=await open(browser,viewport);
   // Houd de layouttest onafhankelijk van de netwerktoegang tot Wikimedia Commons.
   await page.route("https://upload.wikimedia.org/**",route=>route.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL6KQAAAABJRU5ErkJggg==","base64")}));
   try{
    await pick(page,1);
    const layout=await page.evaluate(()=>{
     const h=document.querySelector("h1").getBoundingClientRect();
     const nav=document.querySelector(".top-actions").getBoundingClientRect();
     return{heading:{left:h.left,top:h.top,right:h.right,bottom:h.bottom},
      navigation:{left:nav.left,top:nav.top,right:nav.right,bottom:nav.bottom}};
    });
    const overlap=layout.heading.left<layout.navigation.right&&layout.heading.right>layout.navigation.left&&
      layout.heading.top<layout.navigation.bottom&&layout.heading.bottom>layout.navigation.top;
    assert.equal(overlap,false,JSON.stringify({viewport,layout}));
    await page.locator("#archief-toggle").click();
    assert.equal(await page.locator("#archive").isVisible(),true);
    await page.locator("#archive-close").click();
    assert.equal(await page.locator("#archive").isHidden(),true);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Alle vier verhaallijnen hebben een kosteloos gesprek met een echte tegenvraag",async()=>{
  for(const [route,title] of [[0,"De vluchteling"],[1,"Het grensgezin"],[2,"De grensbewaking"],[3,"De Atlas V"]]){
   const {page,errors}=await open(browser);
   try{
    await page.locator("#talk").click();
    await page.locator("#choices .action").nth(route).click();
    const followup=page.locator("#choices .action").nth(1);
    assert.match(await followup.textContent(),/doorvragen/i);
    await followup.click();
    assert.match(await page.locator("#story").textContent(),/vraagt jou:/i);
    assert.equal(await page.locator("#choices .action").count(),3);
    const myReply=await page.locator("#choices .action").first().textContent();
    await page.locator("#choices .action").first().click();
    assert.equal(await page.locator("#choices .action.primary").count(),1);
    await page.locator("#choices .action.primary").click();
    assert.match(await page.locator("#chapter").textContent(),new RegExp(title));
    const exported=await page.evaluate(()=>logboekText());
    assert.match(exported,/Mijn reacties op tegenvragen/);
    assert.ok(exported.includes(myReply),JSON.stringify({route,myReply,exported}));
    assert.match(exported,/geen historische bron/);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Doorvraag-antwoord overleeft herladen en wordt niet een historische aanwijzing",async()=>{
  const {page,errors}=await open(browser);
  try{
   await page.locator("#talk").click();
   await page.locator("#choices .action").nth(3).click();
   await page.locator("#choices .action").nth(1).click();
   const reflection=await page.locator("#choices .action").first().textContent();
   await page.locator("#choices .action").first().click();
   assert.equal(await page.locator("#clue-count").textContent(),"0");
   await page.reload({waitUntil:"domcontentloaded"});
   await page.locator("#start").click();
   const logbook=await page.evaluate(()=>logboekText());
   assert.ok(logbook.includes(reflection));
   assert.match(logbook,/geen historische bron/);
   assert.equal(await page.locator("#clue-count").textContent(),"1");
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Doorvraag met twee antwoorden en verderknop past op iPad liggend en telefoon",async()=>{
  for(const viewport of [{width:844,height:390},{width:390,height:844},{width:820,height:1180}]){
   const {page,errors}=await open(browser,viewport);
   try{
    await page.locator("#talk").click();
    await page.locator("#choices .action").nth(3).click();
    await page.locator("#choices .action").nth(1).click();
    const bounds=await page.evaluate(()=>{
     return ["#personname","#story","#choices .action:first-child","#choices .action:nth-child(2)","#choices .action.primary"].map(s=>{
      const r=document.querySelector(s).getBoundingClientRect();return{s,top:r.top,bottom:r.bottom,left:r.left,right:r.right};
     });
    });
    assert.ok(bounds.every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),JSON.stringify({viewport,bounds}));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Januari 1917 heeft kale bomen bij de Maas, maar geen verzonnen sneeuw",async()=>{
  const {page,errors}=await open(browser);
  try{
   const art=await page.evaluate(()=>{
    const zomer=painterlyForegroundSVG(byId.get("vlucht"));
    const winter=painterlyForegroundSVG(byId.get("atlas"));
    const horizon=skyAtmosphereSVG(byId.get("atlas"));
    const river=hills(byId.get("atlasboot"));
    return{zomer,winter,horizon,river,night:byId.get("atlas").night};
   });
   assert.equal(art.night,true);
   assert.match(art.zomer,/fill="#354a37"/);
   assert.doesNotMatch(art.winter,/fill="#354a37"/);
   assert.match(art.winter,/stroke="#3b3631"/);
   assert.match(art.horizon,/stroke="#37474d"/);
   assert.match(art.river,/river-ripples/);
   assert.doesNotMatch(art.river,/snowflake|sneeuwvlok/);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Echte bronnen en geschilderde kijkpunten verhogen teller en komen in logboek",async()=>{
  const {page,errors}=await open(browser);
  await page.route("https://upload.wikimedia.org/**",route=>route.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL6KQAAAABJRU5ErkJggg==","base64")}));
  try{
   await pick(page,1);
   assert.equal(await page.locator("#clue-count").textContent(),"1");
   await page.locator("#archief-toggle").click();
   await page.locator("#archive-options .action").first().click();
   await page.locator("#archive-close").click();
   assert.equal(await page.locator("#clue-count").textContent(),"2");
   await page.locator("#lookpoint").click();
   await page.locator("#looksave").click();
   assert.equal(await page.locator("#clue-count").textContent(),"3");
   const exported=await page.evaluate(()=>logboekText());
   assert.match(exported,/Authentieke bronnen die ik heb vergeleken:/);
   assert.match(exported,/commons.wikimedia.org\/wiki\/File:/);
   assert.match(exported,/Sluis/);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Veertien scènes bieden een inhoudelijke vervolgvraag met twee reacties",async()=>{
  const {page,errors}=await open(browser);
  try{
   const result=await page.evaluate(()=>scenes.map(s=>({
     id:s.id,prompt:vervolgGesprekken[s.id]?.prompt,
     counter:vervolgGesprekken[s.id]?.tegenvraag,
     answerCount:vervolgGesprekken[s.id]?.antwoorden?.length
   })));
   assert.equal(result.length,14);
   assert.ok(result.every(x=>x.prompt?.length>15&&x.counter?.length>15&&x.answerCount===2),JSON.stringify(result));
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Filmische camerabeweging volgt vooruit en terug en respecteert verminder beweging",async()=>{
  const {page,errors}=await open(browser);
  try{
   await pick(page,0);
   assert.equal(await page.locator("#sceneart").evaluate(el=>el.style.getPropertyValue("--camera-drift")),"1.4%");
   await page.locator("#back").click();
   assert.equal(await page.locator("#sceneart").evaluate(el=>el.style.getPropertyValue("--camera-drift")),"-1.4%");
   const reduced=await page.locator("#sceneart svg").evaluate(el=>getComputedStyle(el).animationName);
   assert.equal(reduced,"none");
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Echte gecomprimeerde olieverfschildering verschijnt alleen in juiste 1915-scène",async()=>{
  const {page,errors}=await open(browser);
  try{
    await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
    assert.match(await page.locator("#sceneart img.scene-painting").getAttribute("src"),/start_1914_full\.webp$/);
    assert.match(await page.locator("#painting-caption").textContent(),/1914/);
    assert.equal(await page.evaluate(()=>schilderijBij({...byId.get("start"),year:"1915"})),null);
    assert.equal(await page.evaluate(()=>schilderijBij({...byId.get("vlucht"),year:"1915"})),null);
   await pick(page,1);
   assert.equal(await page.locator("#place").textContent(),"De boerderij aan de grens");
   const painted=page.locator("#sceneart img.scene-painting");
   await painted.waitFor({state:"visible"});
   await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.complete,true);
   const img=await painted.evaluate(el=>({src:el.getAttribute("src"),width:el.naturalWidth,height:el.naturalHeight,complete:el.complete}));
   assert.equal(img.src,"assets/dodendraad_1915_schildering_full.avif");
   assert.equal(img.width,1024);
   assert.equal(img.height,576);
   assert.equal(img.complete,true);
   assert.equal(await page.locator("#painting-caption").isVisible(),true);
   assert.match(await page.locator("#painting-caption").textContent(),/geen archieffoto/);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Geen AVIF? Dan blijft de oorspronkelijke schilderachtige SVG speelbaar",async()=>{
  const {page,errors}=await open(browser,undefined,page=>page.route("**/dodendraad/assets/*.avif",route=>route.fulfill({status:200,contentType:"text/plain",body:"geen image"})));
  try{
   await pick(page,1);
   await page.waitForFunction(()=>!document.querySelector("#sceneart img.scene-painting"));
   assert.equal(await page.locator("#sceneart svg").count(),1);
   assert.equal(await page.locator("#painting-caption").isHidden(),true);
   assert.equal(await page.locator("#talk").isVisible(),true);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Ontbrekende grote schildering gebruikt de kleine variant",async()=>{
  const {page,errors}=await open(browser,{width:1920,height:1080},page=>page.route("**/dodendraad/assets/*_full.avif",route=>route.fulfill({status:200,contentType:"text/plain",body:"geen image"})));
  try{
   await pick(page,1);
   await page.waitForFunction(()=>{const img=document.querySelector("#sceneart img.scene-painting");return img?.naturalWidth>0&&img.dataset.loading==="false"});
   assert.match(await page.locator("#sceneart img.scene-painting").getAttribute("src"),/_mobile\.avif$/);
   assert.equal(await page.locator("#painting-caption").isVisible(),true);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Schildering en gesprek blijven bruikbaar in portret-, iPad- en digibordformaat",async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    await pick(page,1);
    assert.equal(await page.locator("#sceneart img.scene-painting").count(),1);
    const chosen=await page.locator("#sceneart img.scene-painting").getAttribute("src");
    const expected=viewport.width<800?"assets/dodendraad_1915_schildering_mobile.avif":"assets/dodendraad_1915_schildering_full.avif";
    assert.equal(chosen,expected,JSON.stringify({viewport,chosen,expected}));
    await page.locator("#talk").click();
    assert.equal(await page.locator("#dialogue").isVisible(),true);
    const layout=await page.evaluate(()=>{
     const selectors=["#personname","#story","#choices .action:first-child","#choices .action:last-child","#close"];
     return selectors.map(s=>{const el=document.querySelector(s),r=el.getBoundingClientRect();return{s,hidden:el.hidden,top:r.top,bottom:r.bottom,left:r.left,right:r.right}});
    });
    assert.ok(layout.filter(x=>!x.hidden).every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),JSON.stringify({viewport,layout}));
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Zes locaties zijn visueel en ruimtelijk geen herhaling van dezelfde grensweg",async()=>{
  const {page,errors}=await open(browser);
  try{
   const artworks=await page.evaluate(()=>{
    const ids=["opvang","bevel","gevaar","atlaskade","atlasboot","slot"];
    return ids.map(id=>({id,content:hills(byId.get(id)),useSpecial:andereWereldSVG(byId.get(id)).length>1800}));
   });
   assert.equal(new Set(artworks.map(a=>a.content)).size,6);
   assert.ok(artworks.every(a=>a.useSpecial),JSON.stringify(artworks.map(({id,useSpecial})=>({id,useSpecial}))));
   const find=id=>artworks.find(x=>x.id===id).content;
   assert.match(find("opvang"),/id="wall"/);
   assert.match(find("bevel"),/id="glow"/);
   assert.match(find("gevaar"),/id="stone"/);
   assert.match(find("atlaskade"),/id="riverNight"/);
   assert.match(find("atlasboot"),/id="riverNight"/);
   assert.match(find("slot"),/id="after"/);
   for(const id of ["opvang","slot"])assert.doesNotMatch(find(id),/HOCHSPANNUNG|ACHTUNG|LEBENSGEFAHR/);
   assert.notEqual(find("atlasboot"),find("atlaskade"));
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Zes unieke speellocaties passen op telefoon, iPad en digibord",async()=>{
  const ids=["opvang","bevel","gevaar","atlaskade","atlasboot","slot"];
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    for(const id of ids){
     const result=await page.evaluate(id=>{
      current=id;history=[];completed.clear();pendingNext=null;currentChoice=null;
      render();
      const art=document.querySelector("#sceneart svg").getBoundingClientRect();
      const root=document.documentElement;
      return{svg:document.querySelector("#sceneart svg")!==null,art:{top:art.top,bottom:art.bottom,left:art.left,right:art.right},w:root.scrollWidth,h:root.scrollHeight,vw:innerWidth,vh:innerHeight};
     },id);
     assert.equal(result.svg,true,JSON.stringify({id,viewport,result}));
     assert.ok(result.w<=result.vw+2&&result.h<=result.vh+2,JSON.stringify({id,viewport,result}));
     assert.ok(result.art.top>=-2&&result.art.bottom<=viewport.height+2&&result.art.left>=-2&&result.art.right<=viewport.width+2,JSON.stringify({id,viewport,result}));
    }
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Tijdsprongen noemen de juiste route; geen Maasverhaal bij de bewaking",async()=>{
  for(const [route,choice,expected] of [[2,0,/bewaakt/],[2,1,/bewaakt/],[1,0,/dagelijks leven/],[0,0,/vluchtelingen een nieuw bestaan/]]){
   const {page,errors}=await open(browser);
   try{
    await pick(page,route);await pick(page,choice);
    const banner=await page.locator("#tijdsprong").textContent();
    assert.match(banner,expected);assert.doesNotMatch(banner,/Maas/);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Schilderingen worden vooruit geladen en blijven aan het juiste jaar gebonden",async()=>{
  const {page,errors}=await open(browser);
  try{
   const result=await page.evaluate(()=>({cached:schilderijCache.has(schilderijBestand(GESCHILDERDE_PLATEN.familie)),wrong:schilderijBij({...byId.get("familie"),year:"1914"})}));
   assert.equal(result.cached,true);assert.equal(result.wrong,null);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Atlas V: lokale tekstbron werkt zonder ontbrekende foto en telt slechts eenmaal",async()=>{
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    await pick(page,3);
    await page.locator("#archief-toggle").click();
    assert.match(await page.locator("#archive-title").textContent(),/Atlas V/);
    assert.equal(await page.locator("#archive-photo").isHidden(),true);
    assert.match(await page.locator("#archive-image-fallback").textContent(),/tekstbron/);
    assert.match(await page.locator("#archive-source").getAttribute("href"),/eijsdensverleden/);
    assert.match(await page.locator("#archive-extra").getAttribute("href"),/binnenvaarterfgoed/);
    assert.equal(await page.locator("#archive").getAttribute("data-text-source"),"");
    assert.equal(await page.locator("#stage").getAttribute("data-scene"),"atlas");
    await page.locator("#archive-options .action").first().click();
    const bounds=await page.evaluate(()=>["#archive-title","#archive-options .action:last-child","#archive-feedback","#archive-source","#archive-extra","#archive-license","#archive-close"].map(sel=>{const r=document.querySelector(sel).getBoundingClientRect();return{sel,top:r.top,bottom:r.bottom,left:r.left,right:r.right}}));
    assert.ok(bounds.every(r=>r.top>=-2&&r.bottom<=viewport.height+2&&r.left>=-2&&r.right<=viewport.width+2),JSON.stringify({viewport,bounds}));
    await page.locator("#archive-close").click();
    assert.equal(await page.locator("#clue-count").textContent(),"2");
    await pick(page,0);
    assert.match(await page.locator("#archief-toggle").textContent(),/Bron onderzocht/);
    await page.locator("#archief-toggle").click();
    await page.locator("#archive-options .action").first().click();
    await page.locator("#archive-close").click();
    assert.equal(await page.locator("#clue-count").textContent(),"3");
    assert.match(await page.evaluate(()=>logboekText()),/Atlas V · het lokale historische verslag/);
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 });
 await test("Extern beeldregister activeert Atlas V alleen in de passende scène",async()=>{
  const {page,errors}=await open(browser,undefined,page=>page.route("**/dodendraad/assets/extra-platen.js",route=>route.fulfill({status:200,contentType:"application/javascript",body:'window.DODENDRAAD_EXTRA_PLATEN={atlasboot:{jaar:"1917",bestand:"assets/dodendraad_1915_schildering_mobile.avif",bestandGroot:"assets/dodendraad_1915_schildering_full.avif",bijschrift:"Testbeeld – geen archieffoto",focusMobiel:"34% 50%"}};'})));
  try{
   assert.equal(await page.evaluate(()=>schilderijBij({...byId.get("atlasboot"),year:"1915"})),null);
   await pick(page,3);
   assert.equal(await page.locator("#sceneart img.scene-painting").count(),0);
   await pick(page,0);
   await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
   assert.match(await page.locator("#painting-caption").textContent(),/Testbeeld/);
   assert.equal(await page.locator("#sceneart img.scene-painting").evaluate(el=>el.style.getPropertyValue("--paint-mobile-focus")),"34% 50%");
   await page.locator("#back").click();
   assert.equal(await page.locator("#sceneart img.scene-painting").count(),0);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Lokale vluchtelingenroute onderscheidt de verwoesting van 1914 van de draad in 1915",async()=>{
  const {page,errors}=await open(browser);
  try{
   const data=await page.evaluate(()=>({vlucht:byId.get("vlucht"),achterblijvers:byId.get("achterblijvers"),bron:kijkpunten.achterblijvers}));
   assert.equal(data.vlucht.year,"1914");assert.equal(data.vlucht.wire,false);
   assert.match(data.vlucht.story,/Moelingen.*augustus 1914/);
   assert.equal(data.achterblijvers.year,"1915");assert.equal(data.achterblijvers.wire,true);
   assert.match(data.achterblijvers.story,/augustus 1914/);
   assert.match(data.bron.source,/inventaris.onroerenderfgoed.be/);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Kijkpunt volgt een geschilderd object bij staande en liggende uitsnede",async()=>{
  const {page,errors}=await open(browser,{width:1366,height:768});
  try{
   await pick(page,1);
   await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
   const point=await page.evaluate(()=>{
    const record=GESCHILDERDE_PLATEN.familie,plaat=document.querySelector("#sceneart img.scene-painting");
    record.kijkpunt={x:.5,y:.5};
    plaatsSchilderijKijkpunt(plaat,record);
    return parseFloat(document.querySelector("#lookpoint").style.getPropertyValue("--look-x"));
   });
   assert.ok(Math.abs(point-50)<1);
   await page.setViewportSize({width:390,height:844});
   const result=await page.evaluate(()=>{
    const record=GESCHILDERDE_PLATEN.familie,plaat=document.querySelector("#sceneart img.scene-painting");
    record.kijkpunt={x:.99,y:.5};plaatsSchilderijKijkpunt(plaat,record);
    const button=document.querySelector("#lookpoint");
    return {fallback:button.hasAttribute("data-crop-fallback"),label:button.textContent};
   });
   assert.equal(result.fallback,true);assert.match(result.label,/Onderzoek de scène/);
   await page.locator("#back").click();
   assert.equal(await page.locator("#lookpoint").getAttribute("data-crop-fallback"),null);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("Lokaal beeldpakket: import, jaarcontrole, intro en herladen zonder routeverlies",async()=>{
  const {page,errors}=await open(browser,{width:390,height:844});
  try{
   const url=await page.evaluate(()=>{const canvas=document.createElement("canvas");canvas.width=640;canvas.height=360;const c=canvas.getContext("2d");c.fillStyle="#715c44";c.fillRect(0,0,640,360);return canvas.toDataURL("image/webp",.7);});
   const record={jaar:"1914",bestand:url,bestandGroot:url,focus:"50% 50%",focusMobiel:"30% 50%",kijkpunt:{x:.5,y:.5},bijschrift:"Testreconstructie · geen archieffoto"};
   const valid={format:"dodendraad-beelden-v1",platen:{start:record,vlucht:{...record}}};
   await page.locator("#help").click();await page.locator("#beeldpakket-open").click();
   const upload=async(data)=>page.locator("#beeldpakket-file").setInputFiles({name:"beelden.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(data))});
   await upload({format:valid.format,platen:{start:{...record,jaar:"1915"}}});
   await page.waitForFunction(()=>document.querySelector("#beeldpakket-status").textContent.includes("Niet geïnstalleerd"));
   assert.match(await page.locator("#beeldpakket-status").textContent(),/jaar klopt niet/);
   await upload(valid);
   await page.waitForFunction(()=>document.querySelector("#beeldpakket-status").textContent.includes("lokaal bewaard"));
   assert.match(await page.locator("#beeldpakket-status").textContent(),/2 extra schilderingen/);
   await page.locator("#beeldpakket-sluit").click();
   await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
   assert.match(await page.locator("#painting-caption").textContent(),/Testreconstructie/);
   await pick(page,0);
   await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
   const before=await page.locator("#clue-count").textContent();
   await page.reload({waitUntil:"domcontentloaded"});
   await page.waitForFunction(()=>document.querySelector("#intro-landscape img")?.naturalWidth===640);
   await page.locator("#start").click();
   assert.equal(await page.locator("#place").textContent(),"De weg naar Nederland");
   assert.equal(await page.locator("#clue-count").textContent(),before);
   await page.locator("#help").click();await page.locator("#beeldpakket-open").click();
   await page.locator("#beeldpakket-wis").click();
   await page.waitForFunction(()=>document.querySelector("#beeldpakket-status").textContent.includes("pakket verwijderd"));
   await page.locator("#beeldpakket-sluit").click();
    await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
    assert.match(await page.locator("#sceneart img.scene-painting").getAttribute("src"),/vlucht_1914_(mobile|full)\.webp$/);
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 });
 await test("R7: alle acht gepubliceerde schilderingen laden in beide beeldformaten",async()=>{
  for(const viewport of [{width:390,height:844},{width:820,height:1180},{width:1920,height:1080}]){
   const {page,errors}=await open(browser,viewport);
   try{
    for(const id of ["start","vlucht","opvang","achterblijvers","boer","kind","bevel","atlasboot"]){
     await page.evaluate(id=>{current=id;render()},id);
     await page.waitForFunction(()=>document.querySelector("#sceneart img.scene-painting")?.dataset.loading==="false");
     const result=await page.evaluate(id=>{const img=document.querySelector("#sceneart img.scene-painting");return {path:img.getAttribute("src"),expected:schilderijBestand(GESCHILDERDE_PLATEN[id]),width:img.naturalWidth,caption:document.querySelector("#painting-caption").textContent}},id);
     assert.equal(result.path,result.expected);
     assert.ok(result.width>=960);
     assert.match(result.caption,/reconstructie/);
    }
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
