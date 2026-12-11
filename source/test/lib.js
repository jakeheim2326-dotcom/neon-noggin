const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const S=path.resolve(__dirname,'..');
const F=p=>fs.readFileSync(path.join(__dirname,'fonts',path.basename(p)));
const fonts={'/russo.woff2':F('russo-one/files/russo-one-latin-400-normal.woff2'),'/i500.woff2':F('inter/files/inter-latin-500-normal.woff2'),'/i600.woff2':F('inter/files/inter-latin-600-normal.woff2'),'/i700.woff2':F('inter/files/inter-latin-700-normal.woff2')};
const css=`@font-face{font-family:"Russo One";src:url(https://fonts.gstatic.com/russo.woff2) format("woff2");font-weight:400}
@font-face{font-family:Inter;src:url(https://fonts.gstatic.com/i500.woff2) format("woff2");font-weight:500}
@font-face{font-family:Inter;src:url(https://fonts.gstatic.com/i600.woff2) format("woff2");font-weight:600}
@font-face{font-family:Inter;src:url(https://fonts.gstatic.com/i700.woff2) format("woff2");font-weight:700}`;
function page_html(){
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>:root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>'+fs.readFileSync(path.join(S,'neon-noggin.html'),'utf8');
}
async function open(opts={}){
  const browser=await chromium.launch();
  const ctx=await browser.newContext({viewport:{width:opts.w||800,height:opts.h||360},deviceScaleFactor:opts.dsf||1,hasTouch:!!opts.touch});
  const page=await ctx.newPage();
  const errs=[];
  page.on('pageerror',e=>errs.push('PAGEERR '+e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_/.test(m.text()))errs.push('CONSOLE '+m.text());});
  await ctx.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.hostname==='game.test')return r.fulfill({contentType:'text/html; charset=utf-8',body:page_html()});
    if(u.hostname==='fonts.googleapis.com')return r.fulfill({contentType:'text/css',body:css});
    if(u.hostname==='fonts.gstatic.com'&&fonts[u.pathname])return r.fulfill({contentType:'font/woff2',body:fonts[u.pathname],headers:{'access-control-allow-origin':'*'}});
    return r.abort();
  });
  if(opts.init)await page.addInitScript(opts.init);
  if(process.env.SEEN==='1')await page.addInitScript(r=>{try{if(!localStorage.getItem('bt-rules'))localStorage.setItem('bt-rules',JSON.stringify(r));}catch(e){}},{walk:9,trivia:9,nobrainer:9,bet:9,tod:9,wheel:9,challenge:9,duel:9,draw:9,speed:9,plinko:9,know:9,vote:9,hilo:9,wordp:9,simon:9,stopc:9,wyr:9,closest:9,survey:9,picture:9,pairs:9,don:9,ttt:9});
  if(process.env.NOAUDIO==='1')await page.addInitScript(()=>{delete window.AudioContext;delete window.webkitAudioContext;window.AudioContext=undefined;window.webkitAudioContext=undefined;});
  if(process.env.NOAUDIO==='2')await page.addInitScript(()=>{window.AudioContext=window.webkitAudioContext=function(){throw new Error('no audio here');};});
  await page.goto('https://game.test/');
  await page.waitForFunction(()=>document.fonts&&document.fonts.status==='loaded');
  await page.waitForTimeout(300);
  return {browser,ctx,page,errs};
}
/* anything cut off or spilling out of the card, and any text under 14px */
async function audit(page){
  return page.evaluate(()=>{
    const st=document.getElementById('st'), sr=st.getBoundingClientRect(), sc=sr.width/800, out=[];
    const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
    let small=0, minfs=99;
    st.querySelectorAll('*').forEach(e=>{
      if(!vis(e))return;
      const cs=getComputedStyle(e);
      const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
      if(own){const fs=parseFloat(cs.fontSize);if(fs<minfs)minfs=fs;if(fs<13.99){small++;out.push('SMALL '+fs+' '+e.className+' "'+e.textContent.trim().slice(0,30)+'"');}}
      const r=e.getBoundingClientRect();
      if(r.right>sr.right+1||r.bottom>sr.bottom+1||r.left<sr.left-1||r.top<sr.top-1){if(!e.closest('.fly,.flashfx'))out.push('OFFSTAGE '+e.tagName+'.'+e.className);}
      if((e.matches('.sbody,.main,.scores,.setup,.end,.sheet,.side,.dcard,.banner,.pick,.opt,.btn,.tile,.sbrow,.prow,.shead,.headline,.plist,.optlist,.win'))&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)){
        if(!(e.matches('.sbrow,.tile')&&e.scrollWidth<=e.clientWidth+2&&e.scrollHeight<=e.clientHeight+6))out.push('OVERFLOW '+e.className.slice(0,40)+' sh'+e.scrollHeight+'/'+e.clientHeight+' sw'+e.scrollWidth+'/'+e.clientWidth);
      }
    });
    return {minfs,issues:[...new Set(out)].slice(0,12)};
  });
}
async function setName(page,i,name){await page.locator('#pname'+i).click();await page.keyboard.type(name);await page.keyboard.press('Enter');}
/* press Start, and skip the first-time walkthrough if it shows */
async function startShow(page){
  await page.getByRole('button',{name:/start the show/i}).click();
  await page.waitForTimeout(200);
  const sk=page.locator('.sheet.guide .btn',{hasText:'Skip'});
  if(await sk.count())await sk.click();
}
const ALLRULES={walk:9,trivia:9,nobrainer:9,bet:9,tod:9,wheel:9,challenge:9,duel:9,draw:9,speed:9,plinko:9,know:9,vote:9,hilo:9,wordp:9,simon:9,stopc:9,wyr:9,closest:9,survey:9,picture:9,pairs:9,don:9,ttt:9};
module.exports={open,audit,S,setName,startShow,ALLRULES};
