const opentype = require('opentype.js'); const fs = require('fs');
const _b = fs.readFileSync('node_modules/@fontsource/russo-one/files/russo-one-latin-400-normal.woff'); const font = opentype.parse(_b.buffer.slice(_b.byteOffset,_b.byteOffset+_b.byteLength));
const BG='#0A0A12', PANEL='#15151F', PINK='#FF3DBD', CYAN='#22E3FF', YEL='#FFE94A', WHITE='#FFFFFF';
// text -> path data, returns {d, w} with baseline at y, tracking in px
function word(text, size, x, y, track=0){
  let d='', cx=x; const scale=size/font.unitsPerEm;
  for(const ch of text){ const g=font.charToGlyph(ch); d+=g.getPath(cx,y,size).toPathData(2); cx+=g.advanceWidth*scale+track; }
  return {d, w:cx-track-x};
}
const capH = s => s*(font.tables.os2.sCapHeight||font.ascender*0.7)/font.unitsPerEm;
// brain mark, top view, two halves. centered at 0,0, radius ~50
function brain(cx,cy,s,opt={}){
  const L=opt.left||PINK, R=opt.right||CYAN, fold=opt.fold||BG;
  const lobes=[[22,-30,20],[36,-8,19],[34,18,19],[18,34,17],[14,2,26]];
  const half=(sign,fill)=>{
    const circles=lobes.map(([x,y,r])=>`<circle cx="${sign*x}" cy="${y}" r="${r}"/>`).join('');
    const clip = sign<0?`<rect x="-80" y="-80" width="76.5" height="160"/>`:`<rect x="3.5" y="-80" width="76.5" height="160"/>`;
    const id='c'+Math.random().toString(36).slice(2,8);
    const folds=[
      `M ${sign*8} -22 C ${sign*22} -26, ${sign*26} -12, ${sign*38} -16`,
      `M ${sign*8} 0 C ${sign*20} 6, ${sign*24} -8, ${sign*34} 0 S ${sign*46} 8, ${sign*52} 2`,
      `M ${sign*8} 22 C ${sign*18} 14, ${sign*26} 28, ${sign*36} 20`,
      `M ${sign*22} 36 C ${sign*24} 42, ${sign*20} 46, ${sign*18} 50`
    ].map(p=>`<path d="${p}" fill="none" stroke="${fold}" stroke-width="5" stroke-linecap="round"/>`).join('');
    return `<clipPath id="${id}">${clip}</clipPath><g clip-path="url(#${id})"><g fill="${fill}">${circles}</g>${folds}</g>`;
  };
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${half(-1,L)}${half(1,R)}</g>`;
}
function bolt(cx,cy,s,fill=YEL,stroke=BG,sw=4){
  return `<path transform="translate(${cx} ${cy}) scale(${s})" d="M 8 -44 L -18 6 L -2 6 L -10 44 L 20 -10 L 3 -10 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
function svg(w,h,body,bg=BG){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;}

// ---------- Concept 1: stacked marquee ----------
function c1(){
  const W=640,H=300; let b='';
  const s2=118, n2=word('NOGGIN',s2,0,0,2); const x2=(W-n2.w)/2, y2=240;
  const s1=62, n1=word('NEON',s1,0,0,16); const x1=x2+4, y1=y2-capH(s2)-34;
  const N1=word('NEON',s1,x1,y1,16), N2=word('NOGGIN',s2,x2,y2,2);
  // brain sits right of NEON, on the top line
  b+=`<path d="${N1.d}" fill="none" stroke="${PINK}" stroke-width="4" stroke-linejoin="round"/>`;
  b+=`<path d="${N2.d}" transform="translate(6 6)" fill="${PINK}"/>`;
  b+=`<path d="${N2.d}" fill="${YEL}" stroke="${BG}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>`;
  const bx=x2+n2.w-64, by=y1-capH(s1)/2-2;
  b+=brain(bx,by,0.7)+bolt(bx,by,0.56);
  // rule between brain and NEON
  b+=`<rect x="${x1+N1.w+18}" y="${by-2}" width="${bx-58-(x1+N1.w+18)}" height="4" fill="${CYAN}"/>`;
  return svg(W,H,b);
}
// ---------- Concept 2: brain as the O ----------
function c2(){
  const W=640,H=300; let b='';
  const s2=112; const y2=228;
  const a=word('N',s2,0,0), g=word('GGIN',s2,0,0,2);
  const oW=112, gap=6; const total=a.w+gap+oW+gap+g.w; const x0=(W-total)/2;
  const A=word('N',s2,x0,y2), G=word('GGIN',s2,x0+a.w+gap+oW+gap,y2,2);
  const d=A.d+G.d;
  b+=`<path d="${d}" fill="none" stroke="${CYAN}" stroke-width="5" stroke-linejoin="round"/>`;
  const ocx=x0+a.w+gap+oW/2, ocy=y2-capH(s2)/2;
  b+=brain(ocx,ocy,0.92)+bolt(ocx,ocy,0.7);
  const s1=54; const n1=word('NEON',s1,0,0,22); const N1=word('NEON',s1,(W-n1.w)/2,y2-capH(s2)-30,22);
  b+=`<path d="${N1.d}" fill="${PINK}"/>`;
  const ry=y2+26; b+=`<rect x="${x0}" y="${ry}" width="${total}" height="5" fill="${YEL}"/>`;
  return svg(W,H,b);
}
// ---------- Concept 3: badge + one line ----------
function badge(x,y,size){
  const r=size*0.2; let b=`<rect x="${x+2}" y="${y+2}" width="${size-4}" height="${size-4}" rx="${r}" fill="${PANEL}" stroke="${YEL}" stroke-width="4"/>`;
  b+=brain(x+size/2,y+size/2+1,size/150)+bolt(x+size/2,y+size/2+1,size/190);
  return b;
}
function c3(){
  const W=640,H=300; let b='';
  const S=150; const bx=40, byy=(H-S)/2;
  b+=badge(bx,byy,S);
  const s=78; const tx=bx+S+28;
  const N1=word('NEON',s,tx,byy+capH(s)+8,6);
  const N2=word('NOGGIN',s,tx,byy+S-6,2);
  b+=`<path d="${N1.d}" fill="${PINK}"/>`;
  b+=`<path d="${N2.d}" fill="${CYAN}"/>`;
  return svg(W,H,b);
}
function icon(size){ return svg(size,size,badge(0,0,size).replace(`fill="${PANEL}"`,`fill="${BG}"`)); }
fs.writeFileSync('c1.svg',c1()); fs.writeFileSync('c2.svg',c2()); fs.writeFileSync('c3.svg',c3()); fs.writeFileSync('icon.svg',icon(192));
console.log('ok');
