// repeat protection: the question writer hands back the SAME questions every time; three games must show no question twice
const {open,S,setName}=require('./lib');
const stub=()=>{
  const cats=["movies","toons","heroes","music","vgames","games","sports","animals","sci","space","world","usa","history","food","riddles","life"];
  const words=["alpha","bravo","charlie","delta","echo","foxtrot","golf","hotel","india","juliet","kilo","lima","mike","november","oscar","papa"];
  window.__calls=0;
  const sample=(prompt,o)=>{
    window.__calls++;
    let out="";
    if(/multiple-choice questions/.test(prompt)){
      cats.forEach((c,ci)=>["easy","medium","hard"].forEach((d,di)=>{for(let k=0;k<2;k++){
        out+=JSON.stringify({c:c,d:d,q:"STUB "+c+" "+d+" number "+k+"?",choices:["right"+words[ci]+d+k,"wrongone"+ci+di+k,"wrongtwo"+ci+di+k,"wrongthree"+ci+di+k],answer:0,fact:"A stub fact."})+"\n";
      }}));
    }
    return new Promise(r=>setTimeout(()=>{o.onText({delta:out});r();},30));
  };
  window.claude={use:()=>Promise.resolve(sample)};
};
(async()=>{
  const {browser,page,errs}=await open({dsf:1,init:stub});
  const shown=[];
  for(let game=0;game<3;game++){
    if(game===0){
      for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'][i]);
      await page.selectOption('#page5',{index:0});
      await page.getByRole('button',{name:'Next'}).click();
      await page.getByRole('button',{name:/Quick/}).click();
      await page.getByRole('button',{name:/Off/}).first().click();   // final wager off
      await require('./lib').startShow(page);
    }else{
      await page.reload();await page.waitForTimeout(500);              // a new night: page reloaded, memory comes from storage
      await page.getByRole('button',{name:'Next'}).click();
      await require('./lib').startShow(page);
    }
    await page.evaluate(()=>window.__bt.fast());
    for(let step=0;step<3000;step++){
      const st=await page.evaluate(()=>{const g=window.__bt.G();const e=g.event;return {phase:g.phase,step:g.step,deal:g.deal&&g.deal.map(d=>d.t),ev:e?{type:e.type,phase:e.phase,q:e.q&&e.q.q,locked:e.locked}:null};});
      if(st.phase==='over')break;
      if(step%400===399)console.log('  step',step,JSON.stringify(st).slice(0,260));
      if(step>1500){console.log('GIVING UP');break;}
      if(!st.ev){
        if(st.step==='ready'){await page.getByRole('button',{name:/flip the cards/i}).click();await page.waitForTimeout(450);continue;}
        if(st.step==='choose'){if(st.deal.indexOf('cat')<0){await page.evaluate(()=>window.__bt.next());await page.waitForTimeout(80);continue;}await page.locator('.dcard').nth(st.deal.indexOf('cat')).click();await page.waitForTimeout(80);continue;}
        await page.waitForTimeout(60);continue;
      }
      await page.waitForTimeout(60);
      const nextBtn=page.locator('.stage .btn',{hasText:/^(Next player|Go again|See the winner|Halftime|Final wager|Tiebreaker|Back to the game|First question|Start the betting|Take 50 and go on)$/});
      if(await nextBtn.count()){if(st.ev.q)shown.push({game,q:st.ev.q,step,type:st.ev.type,phase:st.ev.phase,info:await page.evaluate(()=>{const g=window.__bt.G(),e=g.event;return [g.round,g.turn,e&&e.mode,e&&e.cat,e&&e.diff,e&&e.asked,e&&e.q&&e.q.src,e&&e.q&&Object.keys(e.q).join('.')].join('/');})});await nextBtn.first().click();await page.waitForTimeout(60);continue;}
      if(['half','tiebreak','power'].includes(st.ev.type)){const b=page.locator('.stage .foot .btn');if(await b.count())await b.first().click();else await page.locator('.stage .pick').first().click();await page.waitForTimeout(60);continue;}
      if(st.ev.phase==='steal'){const ns=page.getByRole('button',{name:/no steal/i});if(await ns.count())await ns.first().click();await page.waitForTimeout(60);continue;}
      if(st.ev.phase==='pick'){const p=page.locator('.stage .pick');const n=await p.count();if(n<3){console.log('PICK<3',n,JSON.stringify(st),await page.evaluate(()=>[!!document.querySelector('.sheet'),document.querySelector('.sheet')&&document.querySelector('.sheet').className,document.querySelector('.stage')&&document.querySelector('.stage').innerText.slice(0,200)]));await page.screenshot({path:'shots/t4-stuck.png'});await page.waitForTimeout(500);if(n===0)continue;}await p.nth(Math.floor(Math.random()*Math.min(3,n))).click();continue;}
      if(st.ev.phase==='q'&&st.ev.q&&st.ev.locked===null){const o=page.locator('.stage .opt:not([disabled])');if(await o.count())await o.first().click();continue;}
    }
    console.log('game',game+1,'questions so far',shown.length,'writer calls',await page.evaluate(()=>window.__calls));
  }
  const count={};shown.forEach(x=>{count[x.q]=(count[x.q]||0)+1;});
  const reps=Object.keys(count).filter(q=>count[q]>1);
  reps.forEach(q=>console.log('REPEAT',JSON.stringify(shown.filter(x=>x.q===q))));
  console.log('total shown',shown.length,'unique',Object.keys(count).length,'REPEATS',reps.length,reps.slice(0,5));
  console.log('from the stub writer',shown.filter(x=>/^STUB/.test(x.q)).length,'| per game',[0,1,2].map(g=>shown.filter(x=>x.game===g&&/^STUB/.test(x.q)).length).join('/'));
  console.log('ERRS',errs.join('\n')||'none');
  await browser.close();
})();
