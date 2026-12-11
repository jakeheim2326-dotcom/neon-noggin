// Couch Clash logo concepts. Same palette and typeface as before. No ids, no clip paths.
const opentype = require('opentype.js'); const fs = require('fs');
const _b = fs.readFileSync('node_modules/@fontsource/russo-one/files/russo-one-latin-400-normal.woff'); const font = opentype.parse(_b.buffer.slice(_b.byteOffset,_b.byteOffset+_b.byteLength));
const BG='#0A0A12', PANEL='#15151F', PINK='#FF3DBD', CYAN='#22E3FF', YEL='#FFE94A';
function word(text, size, x, y, track=0){
  let d='', cx=x; const scale=size/font.unitsPerEm;
  for(const ch of text){ const g=font.charToGlyph(ch); d+=g.getPath(cx,y,size).toPathData(1); cx+=g.advanceWidth*scale+track; }
  return {d, w:cx-track-x};
}
const capH = s => s*font.tables.os2.sCapHeight/font.unitsPerEm;
const r1 = n => +n.toFixed(1);
// couch, front view, two halves that do not touch. centered at 0,0, about 124 wide and 84 tall
function couch(cx,cy,s,opt={}){
  const L=opt.left||PINK, R=opt.right||CYAN, line=opt.line||BG;
  const half=(g,fill)=>{
    const X=v=>g*v;
    const back=`M ${X(4)} -40 H ${X(30)} Q ${X(46)} -40 ${X(46)} -24 V 12 H ${X(4)} Z`;
    const seat=`M ${X(4)} 6 H ${X(42)} V 32 H ${X(4)} Z`;
    const arm=`M ${X(38)} -6 Q ${X(38)} -18 ${X(50)} -18 Q ${X(62)} -18 ${X(62)} -6 V 26 Q ${X(62)} 34 ${X(54)} 34 H ${X(38)} Z`;
    const foot=`M ${X(40)} 34 H ${X(54)} V 44 H ${X(44)} Z`;
    const lines=[`M ${X(9)} 7 H ${X(36)}`,`M ${X(37)} -4 V 30`]
      .map(p=>`<path d="${p}" fill="none" stroke="${line}" stroke-width="5" stroke-linecap="round"/>`).join('');
    return `<path d="${back}${seat}${arm}${foot}" fill="${fill}"/>${lines}`;
  };
  return `<g transform="translate(${r1(cx)} ${r1(cy)}) scale(${s})">${half(-1,L)}${half(1,R)}</g>`;
}
const BOLT="M 8 -44 L -18 6 L -2 6 L -10 44 L 20 -10 L 3 -10 Z";
function bolt(cx,cy,s,fill=YEL,stroke=BG,sw=4){
  return `<path transform="translate(${r1(cx)} ${r1(cy)}) scale(${s})" d="${BOLT}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
function mark(cx,cy,s){ return couch(cx,cy,s)+bolt(cx,cy-2*s,s*1.02); }
function svg(w,h,body,bg=BG){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;}

// each concept returns {W,H,body} drawn tight, so the same art goes into the game
// ---------- 1: marquee ----------
function c1(){
  const s2=150, n2=word('CLASH',s2,0,0,2); const x2=8, y2=176;
  const s1=50, y1=y2-capH(s2)-22;
  const N2=word('CLASH',s2,x2,y2,2), N1=word('COUCH',s1,x2+4,y1,14);
  let b=`<path d="${N1.d}" fill="none" stroke="${PINK}" stroke-width="4" stroke-linejoin="round"/>`;
  b+=`<path d="${N2.d}" transform="translate(6 6)" fill="${PINK}"/>`;
  b+=`<path d="${N2.d}" fill="${YEL}" stroke="${BG}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>`;
  const ms=.5, mx=x2+n2.w-62*ms-2, my=y1-capH(s1)/2;
  b+=mark(mx,my,ms);
  const rx=x2+4+N1.w+18; b+=`<rect x="${r1(rx)}" y="${r1(my-2)}" width="${r1(mx-62*ms-16-rx)}" height="4" fill="${CYAN}"/>`;
  return {W:Math.ceil(n2.w+22),H:188,body:b};
}
// ---------- 2: the crack ----------
function c2(){
  const s=88, top=word('COUCH',s,0,0,4); const x0=8, y1=8+capH(s);
  const gap=34, y2=y1+gap+capH(s);
  const bw=word('CLASH',s,0,0,0).w, tr=(top.w-bw)/4;
  const A=word('COUCH',s,x0,y1,4), B=word('CLASH',s,x0,y2,tr);
  let b=`<path d="${A.d}" fill="${PINK}"/>`;
  b+=`<path d="${B.d}" fill="none" stroke="${CYAN}" stroke-width="5" stroke-linejoin="round"/>`;
  // a jagged yellow crack between the two words
  const cy=y1+gap/2, x1=x0, x2=x0+top.w, m=(x1+x2)/2;
  const crack=`M ${r1(x1)} ${r1(cy+3)} L ${r1(m-34)} ${r1(cy+3)} L ${r1(m+14)} ${r1(cy-13)} L ${r1(m+6)} ${r1(cy-3)} L ${r1(x2)} ${r1(cy-3)} L ${r1(x2)} ${r1(cy+2)} L ${r1(m+30)} ${r1(cy+2)} L ${r1(m-16)} ${r1(cy+13)} L ${r1(m-8)} ${r1(cy+8)} L ${r1(x1)} ${r1(cy+8)} Z`;
  b+=`<path d="${crack}" fill="${YEL}"/>`;
  // the couch sits to the right, as tall as both words
  const ms=1.02, mx=x2+26+62*ms, my=(y1-capH(s)+y2)/2;
  b+=mark(mx,my,ms);
  return {W:Math.ceil(mx+62*ms+8),H:Math.ceil(y2+10),body:b};
}
// ---------- 3: badge and two lines ----------
function badge(x,y,size,fill=PANEL){
  let b=`<rect x="${x+2}" y="${y+2}" width="${size-4}" height="${size-4}" rx="${r1(size*.2)}" fill="${fill}" stroke="${YEL}" stroke-width="4"/>`;
  return b+mark(x+size/2,y+size/2,size/168);
}
function c3(){
  const S=168, s=84, tx=S+24;
  const top=word('COUCH',s,0,0,3), bw=word('CLASH',s,0,0,0).w, tr=(top.w-bw)/4;
  const A=word('COUCH',s,tx,capH(s)+10,3), B=word('CLASH',s,tx,S-10,tr);
  let b=badge(0,0,S)+`<path d="${A.d}" fill="${PINK}"/><path d="${B.d}" fill="${CYAN}"/>`;
  return {W:Math.ceil(tx+top.w+6),H:S,body:b};
}
function frame(c){ const W=640,H=300, k=Math.min(600/c.W,250/c.H,1.25); return svg(W,H,`<g transform="translate(${r1((W-c.W*k)/2)} ${r1((H-c.H*k)/2)}) scale(${r1(k*100)/100})">${c.body}</g>`); }
function tight(c){ return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c.W} ${c.H}">${c.body}</svg>`; }
function icon(size){ return svg(size,size,badge(0,0,size,BG)); }
const C={1:c1(),2:c2(),3:c3()};
for(const k in C){ fs.writeFileSync('cc'+k+'.svg',frame(C[k])); fs.writeFileSync('cc'+k+'-tight.svg',tight(C[k])); fs.writeFileSync('cc'+k+'.json',JSON.stringify(C[k])); console.log(k,C[k].W,C[k].H,(C[k].W/C[k].H).toFixed(2),C[k].body.length); }
fs.writeFileSync('ccicon.svg',icon(192));
