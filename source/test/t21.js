// step 9: voice sheet, years read as years, more Draw it, two-game deals
const {open,setName,startShow,ALLRULES,audit}=require('./lib');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
const stub=(voices,ua)=>`(function(){
  var V=${JSON.stringify(voices)};window.__said=[];
  var fake={getVoices:function(){return V;},cancel:function(){},speak:function(u){window.__said.push({text:u.text,voice:u.voice?(u.voice.voiceURI||u.voice.name):null,lang:u.lang,rate:u.rate,pitch:u.pitch});if(u.onstart)u.onstart();if(u.onend)setTimeout(u.onend,5);},addEventListener:function(){}};
  Object.defineProperty(window,'speechSynthesis',{value:fake,configurable:true});
  window.SpeechSynthesisUtterance=function(t){this.text=t;};
  ${ua?`Object.defineProperty(navigator,'userAgent',{get:function(){return ${JSON.stringify(ua)};}});`:''}
})();`;
const AND='Mozilla/5.0 (Linux; Android 14; SAMSUNG SM-S918U) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36';
const named=[{name:'Zira',lang:'en-US',voiceURI:'u1'},{name:'Microsoft Aria Online (Natural) - English (United States)',lang:'en-US',voiceURI:'u2'},{name:'Google UK English Female',lang:'en-GB',voiceURI:'u3'},{name:'Hans',lang:'de-DE',voiceURI:'u4'},{name:'Samantha',lang:'en-US',voiceURI:'u5'}];
const dupes=[{name:'English United States',lang:'en-US',voiceURI:'a'},{name:'English United States',lang:'en-US',voiceURI:'b'},{name:'English United States',lang:'en-US',voiceURI:'c'}];
const android=[{name:'Deutsch Deutschland',lang:'de_DE'},{name:'English Australia',lang:'en_AU'},{name:'English Canada',lang:'en_CA'},{name:'English United Kingdom',lang:'en_GB'},{name:'English India',lang:'en_IN'},{name:'English Nigeria',lang:'en_NG'},{name:'English United States',lang:'en_US'},{name:'English South Africa',lang:'en_ZA'},{name:'español España',lang:'es_ES'}];
const one=[{name:'English United States',lang:'en_US'}];
async function toSheet(page){await page.locator('.iconbtn[aria-label="Menu"]').first().click();await page.waitForTimeout(120);await page.locator('.sheet.menu .mgrid button',{hasText:'Voice'}).click();await page.waitForTimeout(120);}
const note=(page,label)=>page.locator('.sheet.voice .mgrid button',{hasText:label}).locator('small').innerText();
const last=page=>page.evaluate(()=>window.__said[window.__said.length-1]);
(async()=>{
  // ---- named voices (computer, iPhone)
  let {browser,page,errs}=await open({init:stub(named)});
  await toSheet(page);
  let a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'voice sheet layout '+a.issues.join('; '));
  await page.screenshot({path:__dirname+'/shots/voice-sheet.png'});
  const seenNames=[],seenVoices=[];
  for(let i=0;i<4;i++){seenNames.push(await note(page,'Voice'));await page.locator('.sheet.voice .mgrid button',{hasText:'Voice'}).click();await page.waitForTimeout(80);seenVoices.push((await last(page)).voice);}
  ok(new Set(seenNames).size===4&&/1 of 4/i.test(seenNames[0]),'the box shows a different voice after every tap: '+seenNames.join(' | '));
  ok(new Set(seenVoices).size===4,'and the spoken sample really uses a different voice each time: '+seenVoices.join(','));
  ok(/nineteen sixty-nine/.test((await last(page)).text),'the sample says the year as a year: '+(await last(page)).text);
  await page.locator('.sheet.voice .mgrid button',{hasText:'Speed'}).click();await page.waitForTimeout(80);
  let u=await last(page);ok(u.rate<1&&await note(page,'Speed')==='SLOWER'||u.rate<1,'Speed tap: slower ('+u.rate+') label '+await note(page,'Speed'));
  await page.locator('.sheet.voice .mgrid button',{hasText:'Speed'}).click();await page.waitForTimeout(80);
  u=await last(page);ok(u.rate>1,'Speed tap again: faster ('+u.rate+') label '+await note(page,'Speed'));
  await page.locator('.sheet.voice .mgrid button',{hasText:'Tone'}).click();await page.waitForTimeout(80);
  u=await last(page);ok(u.pitch<1,'Tone tap: lower ('+u.pitch+') label '+await note(page,'Tone'));
  const picked=await note(page,'Voice');
  await page.locator('.sheet.voice .btn',{hasText:'Done'}).click();await page.waitForTimeout(150);
  ok(await page.locator('.sheet.menu .mgrid button',{hasText:'Voice'}).count()===1,'Done goes back to the menu');
  await page.reload();await page.waitForTimeout(500);
  await toSheet(page);
  ok(await note(page,'Voice')===picked&&/FASTER/i.test(await note(page,'Speed'))&&/LOWER/i.test(await note(page,'Tone')),'voice, speed and tone are remembered after closing: '+await note(page,'Voice')+' / '+await note(page,'Speed')+' / '+await note(page,'Tone'));
  ok(errs.length===0,'no page errors '+errs.slice(0,2).join(' | '));
  await browser.close();
  // ---- same-named voices: the old button got stuck here
  ({browser,page,errs}=await open({init:stub(dupes)}));
  await toSheet(page);const dv=[];
  for(let i=0;i<3;i++){await page.locator('.sheet.voice .mgrid button',{hasText:'Voice'}).click();await page.waitForTimeout(80);dv.push((await last(page)).voice);}
  ok(new Set(dv).size===3,'three voices with the same name: each tap moves on ('+dv.join(',')+')');
  await browser.close();
  // ---- Android phone: a list of countries, most of them the same voice
  ({browser,page,errs}=await open({init:stub(android,AND)}));
  const vs=await page.evaluate(()=>window.__bt.voices());
  ok(vs.n===4&&vs.names.join(',')==='American,British,Australian,Indian','Android list boiled down to real accents: '+vs.names.join(','));
  await toSheet(page);const al=[];
  for(let i=0;i<4;i++){await page.locator('.sheet.voice .mgrid button',{hasText:'Voice'}).click();await page.waitForTimeout(80);al.push((await last(page)).lang);}
  ok(al.join(',')==='en_GB,en_AU,en_IN,en_US','each tap asks the phone for a different accent, in the form the phone gave: '+al.join(','));
  a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'voice sheet layout on phone list '+a.issues.join('; '));
  await browser.close();
  // ---- a phone with one voice
  ({browser,page,errs}=await open({init:stub(one,AND)}));
  await toSheet(page);
  ok(/ONLY ONE/i.test(await note(page,'Voice')),'one voice: the box says so ('+await note(page,'Voice')+')');
  ok(/Text-to-speech/.test(await page.locator('.sheet.voice .status').innerText()),'and points to the phone settings');
  a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'one-voice sheet layout '+a.issues.join('; '));
  await page.screenshot({path:__dirname+'/shots/voice-one.png'});
  const before=await page.evaluate(()=>window.__said.length);
  await page.locator('.sheet.voice .mgrid button',{hasText:'Tone'}).click();await page.waitForTimeout(80);
  u=await last(page);ok(await page.evaluate(()=>window.__said.length)===before+1&&u.pitch!==1,'Tone still changes the one voice (pitch '+u.pitch+')');
  await page.locator('.sheet.voice .btn',{hasText:'Done'}).click();await page.waitForTimeout(100);
  // read aloud off: the sheet can still play a sample, questions stay quiet, the setting is untouched
  await page.locator('.sheet.menu .mgrid button',{hasText:'Read aloud'}).click();await page.waitForTimeout(100);
  await page.locator('.sheet.menu .mgrid button',{hasText:'Voice'}).click();await page.waitForTimeout(100);
  const n0=await page.evaluate(()=>window.__said.length);
  await page.locator('.sheet.voice .btn',{hasText:'Hear it'}).click();await page.waitForTimeout(80);
  ok(await page.evaluate(()=>window.__said.length)===n0+1,'Hear it plays even with read aloud off');
  await page.locator('.sheet.voice .btn',{hasText:'Done'}).click();await page.waitForTimeout(100);
  ok(/OFF/i.test(await page.locator('.sheet.menu .mgrid button',{hasText:'Read aloud'}).locator('small').innerText()),'read aloud is still off afterward');
  await page.locator('.sheet.menu .mgrid button',{hasText:'Read aloud'}).click();await page.waitForTimeout(100);
  await page.keyboard.press('Escape');
  await browser.close();
  // ---- wording, the question reader, and dealing
  ({browser,page,errs}=await open({init:stub(named)}));
  const W=await page.evaluate(()=>{const s=window.__bt.speakable;return [s('In 1969, people first walked on the Moon.'),s('Which 1975 movie made people afraid to go in the ocean?'),s('the 1990s'),s('In 2005'),s('World War II ended in 1945'),s('Henry VIII'),s('Super Bowl XXXI'),s('A mile is 1760 yards.'),s('It cost $3,995.'),s('What is 1200 + 800?'),s('1912',true),s('1912')];});
  ok(/nineteen sixty-nine, people/.test(W[0])&&/nineteen seventy-five movie/.test(W[1])&&W[2]==='the nineteen nineties'&&W[3]==='In two thousand five','years: '+W.slice(0,4).join(' | '));
  ok(W[4]==='World War 2 ended in nineteen forty-five'&&W[5]==='Henry the eighth'&&W[6]==='Super Bowl 31','Roman numerals: '+W.slice(4,7).join(' | '));
  ok(/1760 yards/.test(W[7])&&/\$3,995/.test(W[8])&&/1200 \+ 800/.test(W[9])&&W[10]==='1912'&&W[11]==='nineteen twelve','counts, prices and sums are left as numbers: '+W.slice(7).join(' | '));
  for(let i=0;i<6;i++)await setName(page,i,['A','B','C','D','E','F'][i]);
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);await page.evaluate(()=>window.__bt.fast());
  // the reader
  await page.evaluate(()=>{window.__bt.make('cat',0,'history');});
  await page.locator('.stage .pick').nth(0).click();await page.waitForTimeout(60);
  await page.evaluate(()=>{const e=window.__bt.G().event;e.q={q:'In what year did the Titanic sink?',answer:'1912',choices:['1905','1912','1898','1923'],fact:'',e:''};window.__said.length=0;window.__bt.render();});
  await page.locator('.stage .iconbtn[aria-label="Read the question aloud"]').click();await page.waitForTimeout(80);
  let t=(await last(page)).text;ok(/A: nineteen oh five\. B: nineteen twelve\. C: eighteen ninety-eight\. D: nineteen twenty-three\./.test(t),'year answers are read as years: '+t);
  await page.evaluate(()=>{const e=window.__bt.G().event;e.q={q:'How many feet tall is the tower, built in 1889?',answer:'1063',choices:['1063','1250','1500','2000'],fact:'',e:''};window.__bt.render();});
  await page.locator('.stage .iconbtn[aria-label="Read the question aloud"]').click();await page.waitForTimeout(80);
  t=(await last(page)).text;ok(/built in eighteen eighty-nine\? A: 1063\. B: 1250\. C: 1500\. D: 2000\./.test(t),'in a how-many question the year is a year and the answers stay numbers: '+t);
  // dealing
  const D=await page.evaluate(()=>{
    const g=window.__bt.G(),out={n:0,two:0,twoCats:0,same:0,runs:0,games:{},dbl:0};let prev=false;
    g.turn=0;const P=g.players[0];P.dbl=false;
    for(let i=0;i<6000;i++){window.__bt.dealNow();const d=g.deal,c=d.filter(x=>x.t==='cat').length;out.n++;
      if(c===0){out.two++;if(d[0].t===d[1].t)out.same++;if(prev)out.runs++;prev=true;}else prev=false;
      if(c===2)out.twoCats++;d.forEach(x=>{if(x.t!=='cat')out.games[x.t]=(out.games[x.t]||0)+1;});}
    P.dbl=true;for(let i=0;i<300;i++){window.__bt.dealNow();if(g.deal.filter(x=>x.t==='cat').length!==1)out.dbl++;}P.dbl=false;
    return out;});
  const tot=Object.values(D.games).reduce((x,y)=>x+y,0),pct=k=>(100*D.games[k]/tot).toFixed(1);
  ok(D.twoCats===0,'never two trivia cards in '+D.n+' deals');
  ok(D.two/D.n>.18&&D.two/D.n<.28,'two games on about 1 turn in 4: '+(100*D.two/D.n).toFixed(1)+'%');
  ok(D.same===0&&D.runs===0,'a two-game turn is always two different games, never twice running for the same player');
  ok(D.dbl===0,'a player holding a double always gets a trivia card to use it on');
  ok(Math.abs(D.games.draw/tot-3/26)<.012&&Math.abs(D.games.wheel/tot-1/26)<.012,'Draw it '+pct('draw')+'% of game cards (was 4%), wheel '+pct('wheel')+'% (was 8%)');
  ok(Object.keys(D.games).length===23,'every game still comes up: '+Object.keys(D.games).length+' kinds');
  const M=await page.evaluate(()=>{const g=window.__bt.G();let wheel=0,draw=0,n=0;for(let i=0;i<400;i++){window.__bt.make('mystery',0);n++;const x=g.event.next;if(x==='wheel')wheel++;if(x==='draw')draw++;}return {wheel,draw,n};});
  ok(M.wheel===0&&M.draw>0,'the mystery card never turns into the wheel now, still can be Draw it ('+M.draw+' of '+M.n+')');
  // a two-game turn on screen, picked, saved and brought back
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';for(let i=0;i<200;i++){g.players[g.turn].twoLast=false;window.__bt.dealNow();if(!g.deal.some(x=>x.t==='cat')&&!g.deal.some(x=>x.t==='mystery'))break;}window.__bt.save();});
  await page.locator('.btn',{hasText:'Flip the cards'}).click();await page.waitForTimeout(700);
  const kinds=await page.locator('.dcard .kind').allInnerTexts();
  ok(kinds.length===2&&kinds.every(k=>/^GAME$/i.test(k)),'both cards say Game: '+kinds.join(','));
  a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'two-game table layout '+a.issues.join('; '));
  await page.screenshot({path:__dirname+'/shots/two-games.png'});
  const dealBefore=await page.evaluate(()=>JSON.stringify(window.__bt.G().deal));
  await page.reload();await page.waitForTimeout(600);
  ok(await page.evaluate(()=>JSON.stringify(window.__bt.G().deal))===dealBefore,'a two-game turn survives closing and reopening');
  await page.locator('.btn',{hasText:'Flip the cards'}).click();await page.waitForTimeout(700);
  await page.locator('.dcard').nth(1).click();await page.waitForTimeout(300);
  const st=await page.evaluate(()=>{const g=window.__bt.G();return {step:g.step,ev:g.event&&g.event.type,space:g.space&&g.space.t,sheet:[...document.querySelectorAll('.sheet')].map(s=>s.className).join(',')};});
  ok(st.step==='event'&&st.space&&st.space!=='cat','picking card B starts that game '+JSON.stringify(st));
  // rules page wording
  ok(await page.evaluate(()=>document.body.innerHTML.length>0),'page alive');
  ok(errs.length===0,'no page errors '+errs.slice(0,2).join(' | '));
  await browser.close();
  console.log('FAILS '+fails);
})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1);});
