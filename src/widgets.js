/* ===== the pendant: one SVG used by the editor, the finished charm and the bag ===== */
let pendUid=0;
function stitchColour(ground){ return ground===COL.blue||ground===COL.pink?COL.cream:COL.blue; }
function pendantSVG({snap=null,cord=COL.cream,ground=COL.cream,anim=false,bare=false,pouch='tag',knot='kano'}={}){
  const id='pc'+(++pendUid); const P=POUCHES[pouch]||POUCHES.tag, K=KNOTS[knot]||KNOTS.kano;
  const d=13,cx=167,cy=P.y0+P.h/2,sx=(262-2*d)/262,sy=(P.h-2*d)/P.h;
  const ky=78.4+(P.top-37.5), ys=ky+K.sy, k=(ys+100)/164;       /* where the knot sits, and where its two cords start */
  const strands=[`M${167-K.sx} ${ys} C${167-K.sx-4} ${(ys-68*k).toFixed(1)} 158 -70 167 -100`,`M${167+K.sx} ${ys} C${167+K.sx+4} ${(ys-68*k).toFixed(1)} 176 -70 167 -100`];
  const strokes=(col,wd)=>strands.map(dd=>`<path ${anim?'class="cord-line anim" pathLength="1"':''} d="${dd}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>`).join('');
  return `<svg viewBox="26 -100 282 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Your charm">
    <defs><clipPath id="${id}"><path d="${P.d}"/></clipPath></defs>
    ${snap?`<image href="${snap}" x="36.02" y="37.5" width="262" height="432" clip-path="url(#${id})" preserveAspectRatio="none"/>`:''}
    <path d="${P.d}" fill="none" stroke="${COL.blue}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="${P.d}" transform="translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})" fill="none" stroke="${stitchColour(ground)}" stroke-width="2.6" stroke-dasharray="7 5.5" stroke-linecap="round"/>
    ${bare?'':`${strokes(COL.blue,9.5)}${strokes(cord,5.5)}
    <g transform="translate(167 ${ky.toFixed(1)}) scale(${K.s})">${K.draw(cord,id+'k')}</g>
    <circle cx="167" cy="-96" r="5.5" fill="${COL.lime}" stroke="${COL.blue}" stroke-width="2.4"/>`}
  </svg>`;
}

/* the things a finished charm can hang from: a bag you can tap to move it about, a phone and a set of keys */
const CARRY=(()=>{
  const B=COL.blue,C=COL.cream,P=COL.pink,L=COL.lime;
  const key=(tf,col)=>`<g transform="${tf}"><rect x="-6" y="14" width="12" height="88" fill="${col}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/><rect x="6" y="70" width="13" height="9" fill="${col}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/><rect x="6" y="86" width="10" height="8" fill="${col}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/><circle r="18" fill="${col}" stroke="${B}" stroke-width="4"/><circle r="5.5" fill="${C}" stroke="${B}" stroke-width="3"/></g>`;
  return {
    bag:{label:'Bag',x:.77,y:.2,h:60,free:true,svg:`<svg viewBox="50 205 300 355" aria-label="A bag">
    <ellipse cx="200" cy="531" rx="136" ry="12" fill="#253A9F" opacity=".1"/>
    <path d="M150 304 C150 224 290 224 290 304" fill="none" stroke="#253A9F" stroke-width="7" stroke-linecap="round"/>
    <rect x="70" y="290" width="260" height="214" rx="24" fill="#FCFAF4" stroke="#253A9F" stroke-width="7"/>
    <path d="M70 340 H330" stroke="#253A9F" stroke-width="7"/>
    <rect x="178" y="326" width="44" height="28" rx="8" fill="#F024A2" stroke="#253A9F" stroke-width="4"/>
  </svg>`},
    keys:{label:'Keys',x:.5,y:98/355,h:56,svg:`<svg viewBox="0 0 300 355" aria-label="A set of keys">
      <rect x="120" y="6" width="60" height="22" rx="8" fill="${B}"/><circle cx="150" cy="40" r="9" fill="${B}"/>
      ${key('translate(150 104) rotate(38)',P)}${key('translate(150 104) rotate(-38)',L)}
      <circle cx="150" cy="76" r="28" fill="none" stroke="${B}" stroke-width="10"/><circle cx="150" cy="76" r="28" fill="none" stroke="${L}" stroke-width="4.5"/>
    </svg>`},
    gift:{label:'Gift',x:.5,y:96/355,h:56,svg:`<svg viewBox="0 0 300 355" aria-label="A gift box">
      <ellipse cx="150" cy="322" rx="112" ry="9" fill="${B}" opacity=".1"/>
      <rect x="58" y="136" width="184" height="176" rx="10" fill="${P}" stroke="${B}" stroke-width="7"/>
      <rect x="46" y="100" width="208" height="46" rx="10" fill="${P}" stroke="${B}" stroke-width="7"/>
      <rect x="130" y="100" width="40" height="212" fill="${L}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M150 98 C120 50 78 58 92 88 C100 104 134 102 150 98 Z" fill="${L}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M150 98 C180 50 222 58 208 88 C200 104 166 102 150 98 Z" fill="${L}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="150" cy="98" r="11" fill="${L}" stroke="${B}" stroke-width="5"/>
    </svg>`}
  };
})();

/* ===== the bag: tap to move your charm, drag it to swing it, walk to shake it ===== */
/* an animated bag the finished charm can hang from; tap the bag to hang it somewhere else, Walk to make the bag sway */
function bagStage({kind='bag',onPlace}={}){
  const svg=CARRY[kind].svg;
  const z=h('div',{class:'zoom bagbody',html:svg});
  const st=h('div',{class:'bag-stage'},z); const hung=[];
  function hang(html,x,y,hPct){
    const pend=h('div',{class:'pend',style:{left:(x*100)+'%',top:(y*100)+'%',height:hPct+'%',aspectRatio:'282/580',transform:'translateX(-50%)'}});
    const sw=h('div',{class:'swing',html}); pend.append(sw); z.append(pend);
    const s=swing(sw,{w:2.5,z:.12,max:50}); dragSwing(pend,s); s.kick(rand(40,70)*(Math.random()<.5?-1:1));
    const rec={pend,s}; hung.push(rec); return rec;
  }
  let down=null;
  st.addEventListener('pointerdown',e=>{ down={x:e.clientX,y:e.clientY,onPend:!!e.target.closest('.pend')}; });
  st.addEventListener('pointerup',e=>{
    if(!down||down.onPend||Math.hypot(e.clientX-down.x,e.clientY-down.y)>8) return;
    const r=z.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(onPlace&&x>=0&&x<=1&&y>=0&&y<=1) onPlace(x,y);
  });
  st.hang=hang;
  st.walk=()=>{ z.classList.remove('walk'); void z.offsetWidth; z.classList.add('walk'); let i=0; const t=setInterval(()=>{ hung.forEach(r=>r.s.kick((i%2?-1:1)*rand(45,80))); if(++i>=7) clearInterval(t); },420); };
  return st;
}

/* ===== PNG of a finished charm (downloads are blocked in the published page, so it is shown in a dialog) ===== */
function pendantPNG(svgString,done){
  const W=1128,Hh=2320; const img=new Image();
  img.onload=()=>{ const c=document.createElement('canvas'); c.width=W; c.height=Hh; const x=c.getContext('2d'); x.fillStyle=COL.cream; x.fillRect(0,0,W,Hh); x.drawImage(img,0,0,W,Hh); try{ done(c.toDataURL('image/png')); }catch(e){ done(null); } };
  img.onerror=()=>done(null);
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgString.replace('<svg ','<svg width="1128" height="2320" '));
}

/* a ready-made pouch pattern, used wherever a charm is shown before the visitor has made one */
function demoSnap(pouch='tag'){
  const S=3,PX=36.02,PY=37.5,PW=262,PH=432; const c=document.createElement('canvas'); c.width=PW*S; c.height=PH*S; const x=c.getContext('2d');
  x.setTransform(S,0,0,S,-PX*S,-PY*S); x.save(); x.clip(path2d('pouch:'+pouch)); x.fillStyle=COL.cream; x.fillRect(PX-2,PY-2,PW+4,PH+4);
  [['radial',COL.pink,72,.4,112,168],['four',COL.blue,66,.2,222,246],['five',COL.lime,62,.1,118,336],['radial',COL.blue,46,.7,226,388],['four',COL.pink,40,.5,170,430]].forEach(([k,col,s,rot,px,py])=>{
    x.save(); x.translate(px,py); x.rotate(rot); const kk=s/100; x.scale(kk,kk); const p=path2d(k); x.fillStyle=col; x.fill(p);
    if(col===COL.lime){ x.lineWidth=1.8/kk; x.strokeStyle=COL.blue; x.lineJoin='round'; x.stroke(p); } x.restore();
  });
  x.restore(); return c.toDataURL('image/png');
}
