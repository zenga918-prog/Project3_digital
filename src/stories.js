/* ===== one template for every story: a pinned stage on the left, short steps that scroll past on the right ===== */
const BUILD={};
const layer=(cls,...kids)=>h('div',{class:'layer '+(cls||'')},...kids);
function pendLayer(html,live){
  const wrap=h('div',{class:'pend-wrap'}); const sw=h('div',{class:'swing',html}); wrap.append(sw);
  const L=layer(live?'live':'',wrap); return {L,wrap,sw};
}
function watchSteps(steps,fn){
  if(!('IntersectionObserver' in window)){ fn(0); return; }
  const mob=matchMedia('(max-width:900px)').matches;
  STEP_IO=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting) fn(+e.target.dataset.i); }); },{rootMargin:mob?'-60% 0px -22% 0px':'-44% 0px -44% 0px'});
  steps.forEach(s=>STEP_IO.observe(s));
}
function storyPage(s,view){
  view.append(h('header',{class:`s-head ${s.col}`},h('div',{},h('h1',{},s.title)),h('div',{class:'deco','aria-hidden':'true',html:flowerSVG(s.deco,s.dcol,'flower',true)})));
  const stage=h('div',{class:'stage'});
  const steps=PROSE[s.id].map((ps,i)=>h('div',{class:'step','data-i':i},h('div',{class:'step-in'},ps.map(t=>h('p',{},t)))));
  view.append(h('section',{class:'story'},h('div',{class:'stage-col'},stage),h('div',{class:'steps'},steps)));
  const idx=STORIES.findIndex(x=>x.id===s.id), next=STORIES[idx+1];
  view.append(h('div',{class:'s-end'},
    s.more?h('a',{class:'btn lime',href:'#'+s.more},'More details in Explore →'):null,
    h('a',{class:'btn pink',href:'#play'},'Make your own →'),
    next?h('a',{class:'btn',href:'#'+next.id},next.title+' →'):h('a',{class:'btn',href:'#stories'},'All stories →')));
  const scene=BUILD[s.id](stage); scene(0); watchSteps(steps,scene);
}

/* 01 — a wish gets an outline, a surface and a cord */
BUILD['story-wish']=stage=>{
  const L0=layer('',h('div',{class:'wishring','aria-hidden':'true',html:'<svg viewBox="-100 -100 200 200"><circle r="82" fill="none" stroke="#253A9F" stroke-width="5" stroke-dasharray="1 14" stroke-linecap="round"/><circle r="54" fill="none" stroke="#F024A2" stroke-width="5" stroke-dasharray="1 12" stroke-linecap="round"/><circle r="26" fill="none" stroke="#C4F445" stroke-width="6" stroke-dasharray="1 10" stroke-linecap="round"/></svg>'}));
  const snap=demoSnap();
  const P1=pendLayer(pendantSVG({snap,bare:true}),false);
  const P2=pendLayer(pendantSVG({snap,cord:COL.pink}),true);
  stage.append(L0,P1.L,P2.L);
  const s=swing(P2.sw,{w:2.3,z:.1,max:48}); dragSwing(P2.wrap,s); hoverKick(P2.wrap,s,-1.2);
  let last=-1;
  return i=>{
    L0.classList.toggle('on',i===0); P1.L.classList.toggle('on',i===1); P2.L.classList.toggle('on',i>=2);
    if(i===2&&last!==2){ P2.sw.innerHTML=pendantSVG({snap,cord:COL.pink,anim:true}); }
    if(i===3&&last!==3) setTimeout(()=>s.kick(rand(40,60)*(Math.random()<.5?-1:1)),250);
    last=i;
  };
};

/* 02 — a pouch is stitched in front of you: border, flower, finer thread, letters, a repeated pattern */
BUILD['story-stitched']=stage=>{
  const CR='#FCFAF4', BL='#253A9F', PK='#F024A2', LI='#C4F445', INK='#141B4D';
  const f1=n=>Math.round(n*10)/10;
  /* scanline "satin" fill: horizontal stitches across a polygon */
  const hatch=(pts,step,w,col,d0,dd,cls='st')=>{
    const ys=pts.map(p=>p[1]), y0=Math.min(...ys), y1=Math.max(...ys); let out='',n=0;
    for(let y=y0+step/2;y<y1;y+=step){
      const xs=[]; for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length]; if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y)) xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0])); }
      xs.sort((p,q)=>p-q);
      for(let k=0;k+1<xs.length;k+=2){ const L=n%2?xs[k+1]:xs[k], R=n%2?xs[k]:xs[k+1]; out+=`<path class="${cls}" pathLength="1" d="M${f1(L)} ${f1(y)}L${f1(R)} ${f1(y)}" stroke="${col}" stroke-width="${w}" style="--d:${Math.round(d0+n*dd)}ms"/>`; n++; }
    }
    return {svg:out,n};
  };
  const ell=(cx,cy,rx,ry,rot=0,k=36)=>[...Array(k)].map((_,i)=>{ const t=i/k*Math.PI*2, x=Math.cos(t)*rx, y=Math.sin(t)*ry, c=Math.cos(rot), s=Math.sin(rot); return [cx+x*c-y*s,cy+x*s+y*c]; });
  /* cloth */
  const cloth='M124 158H276L300 184V424Q300 442 282 442H118Q100 442 100 424V184Z';
  const bpath='M126 176H274Q286 176 286 188V412Q286 428 270 428H130Q114 428 114 412V188Q114 176 126 176Z';
  /* G0 — border: a running stitch, sampled from the path itself */
  const probe=document.createElementNS('http://www.w3.org/2000/svg','path'); probe.setAttribute('d',bpath);
  const BL_=probe.getTotalLength(); const dash=11, gap=7, bpts=[]; let border='';
  for(let s=0,i=0;s<BL_-dash;s+=dash+gap,i++){ const a=probe.getPointAtLength(s), b=probe.getPointAtLength(s+dash); bpts.push([a.x,a.y]); border+=`<path class="st bd" pathLength="1" d="M${f1(a.x)} ${f1(a.y)}L${f1(b.x)} ${f1(b.y)}" stroke-width="4.5" style="--d:${i*30}ms"/>`; }
  const bn=bpts.length;
  /* G1 — flower: radial satin stitches in five petals */
  const FX=200, FY=302, fl=[], flpts=[]; let flower='';
  for(let k=0;k<5;k++){
    const base=(-90+k*72)*Math.PI/180;
    for(let n=0;n<15;n++){
      const ph=(-34+n*68/14)*Math.PI/180, notch=1-.34*Math.exp(-Math.pow(ph*180/Math.PI/6,2));
      const R=(58*Math.pow(Math.max(0,Math.cos(ph*90/36)),.34)*notch+7);
      const a=base+ph, x1=FX+Math.cos(a)*13, y1=FY+Math.sin(a)*13, x2=FX+Math.cos(a)*R, y2=FY+Math.sin(a)*R;
      const idx=k*15+n; flpts.push([x2,y2]);
      flower+=`<path class="st" pathLength="1" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${n%2?'#FF6FC0':PK}" stroke-width="4" style="--d:${idx*26}ms"/>`;
    }
  }
  for(let k=0;k<8;k++){ const a=k/8*Math.PI*2, r=k?8:0; flower+=`<circle class="pop" cx="${f1(FX+Math.cos(a)*r)}" cy="${f1(FY+Math.sin(a)*r)}" r="3.8" fill="${LI}" stroke="${INK}" stroke-width="1.4" style="--d:${75*26+k*90}ms"/>`; }
  /* G2 — finer thread: a small sprout of two green leaves on a stem */
  const leaf1=hatch(ell(158,392,13,32,.7),3.6,2.6,LI,0,32), leaf2=hatch(ell(246,392,13,32,-.7),3.6,2.6,LI,380,32);
  const fly=leaf1.svg+leaf2.svg+`<path class="st" pathLength="1" d="M200 364Q200 392 200 420" stroke="${LI}" stroke-width="3" style="--d:0ms"/>`;
  const flyPts=[[158,392],[200,392],[246,392]];
  /* G3 — letters stitched as a dashed outline, then filled */
  const jp='font-family="Hiragino Sans,Yu Gothic,Noto Sans CJK JP,Noto Sans JP,Meiryo,sans-serif" font-weight="700"';
  let letters=''; ['安','産','御','守'].forEach((c,i)=>{ letters+=`<text class="ltr" x="200" y="${232+i*56}" text-anchor="middle" font-size="48" ${jp} style="--d:${i*520}ms">${c}</text>`; });
  const sm=(x,y,d)=>`<g class="pop" style="--d:${d}ms"><g transform="translate(${x} ${y})">${[0,1,2,3,4].map(k=>`<circle cx="${f1(Math.cos(k*1.2566-1.57)*6)}" cy="${f1(Math.sin(k*1.2566-1.57)*6)}" r="4.4" fill="${k%2?CR:'#FFD1EC'}"/>`).join('')}<circle r="2.4" fill="${LI}"/></g></g>`;
  let smalls=''; [[134,214],[266,204],[130,300],[270,290],[134,386],[266,380],[200,196]].forEach(([x,y],i)=>{ if(i<6) smalls+=sm(x,y,2200+i*160); });
  letters+=smalls;
  /* G4 — repetition: a field of small flowers */
  let rep=''; const rp=[]; for(let r=0;r<5;r++) for(let c=0;c<4;c++){ const x=140+c*40+(r%2?20:0)-(r%2?0:0), y=206+r*46; if(x>276) continue; const col=(r+c)%3===0?LI:(r+c)%2?PK:CR; rp.push([x,y]);
    rep+=`<g class="pop rp" style="--d:${(r*4+c)*75}ms;--p:${(r+c)*180}ms"><g transform="translate(${x} ${y})">${[0,1,2,3,4].map(k=>`<circle cx="${f1(Math.cos(k*1.2566-1.57)*8)}" cy="${f1(Math.sin(k*1.2566-1.57)*8)}" r="5.6" fill="${col}" stroke="${BL}" stroke-width="1.6"/>`).join('')}<circle r="3.4" fill="${col===LI?PK:LI}" stroke="${BL}" stroke-width="1.3"/></g></g>`; }
  const svg=`<svg class="stitch s0" viewBox="0 0 400 520" aria-label="A pouch being embroidered, stitch by stitch">
    <defs><clipPath id="stclip"><path d="${cloth}"/></clipPath></defs>
    <ellipse cx="200" cy="486" rx="120" ry="10" fill="${BL}" opacity=".1"/>
    <path d="M191 170C184 70 216 70 209 170" fill="none" stroke="${BL}" stroke-width="12" stroke-linecap="round"/>
    <path d="M191 170C184 70 216 70 209 170" fill="none" stroke="${CR}" stroke-width="6" stroke-linecap="round"/>
    <path class="cloth" d="${cloth}" stroke="${BL}" stroke-width="7" stroke-linejoin="round"/>
    <g clip-path="url(#stclip)">
      <g class="gr g-border" style="opacity:1">${border}</g>
      <g class="gr g-flower">${flower}</g>
      <g class="gr g-fly">${fly}</g>
      <g class="gr g-letters">${letters}</g>
      <g class="gr g-repeat">${rep}</g>
    </g>
    <g stroke="${BL}" stroke-width="5" fill="${CR}" stroke-linejoin="round"><ellipse cx="177" cy="166" rx="20" ry="11" transform="rotate(-14 177 166)"/><ellipse cx="223" cy="166" rx="20" ry="11" transform="rotate(14 223 166)"/><circle cx="200" cy="170" r="8"/></g>
    <g class="needle"><path d="M0 0L0 -64" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 0L0 -64" stroke="${CR}" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="0" cy="-54" rx="1.6" ry="4.6" fill="${INK}"/><path class="thread" d="M0 -54C26 -74 -14 -94 20 -120" fill="none" stroke-width="3.2" stroke-linecap="round"/></g>
  </svg>`;
  const art=h('div',{class:'stitch-art',html:svg}); stage.append(layer('on',art));
  const sv=art.querySelector('svg'), needle=sv.querySelector('.needle');
  const G={border:sv.querySelector('.g-border'),flower:sv.querySelector('.g-flower'),fly:sv.querySelector('.g-fly'),letters:sv.querySelector('.g-letters'),repeat:sv.querySelector('.g-repeat')};
  const VIS=[['border'],['border','flower'],['border','flower','fly'],['border','letters'],['border','repeat']];
  const THREAD=[CR,PK,CR,CR,PK];
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let raf=0; const rest=()=>{ needle.style.transition='transform .8s cubic-bezier(.5,.1,.2,1)'; needle.style.transform='translate(338px,470px) rotate(78deg)'; };
  const put=(x,y)=>{ needle.style.transform=`translate(${f1(x)}px,${f1(y)}px) rotate(24deg)`; };
  function follow(pts,ms){
    cancelAnimationFrame(raf); if(reduce||!pts.length){ rest(); return; }
    needle.style.transition='none'; const t0=performance.now(), n=pts.length-1;
    const tick=now=>{ const t=Math.max(0,Math.min(1,(now-t0)/ms)), f=t*n, a=Math.min(n,Math.floor(f)), b=Math.min(n,a+1), u=f-a;
      put(pts[a][0]+(pts[b][0]-pts[a][0])*u, pts[a][1]+(pts[b][1]-pts[a][1])*u);
      if(t<1) raf=requestAnimationFrame(tick); else setTimeout(rest,500); };
    raf=requestAnimationFrame(tick);
  }
  const PATH={border:[bpts,(bn-1)*30+350],flower:[flpts,75*26+400],fly:[flyPts,1200],letters:[[[200,232],[200,288],[200,344],[200,400]],2400],repeat:[rp,20*75+400]};
  const done=new Set();
  function play(name,anim){
    const g=G[name]; g.classList.remove('in');
    if(!anim||reduce){ sv.classList.add('snap'); void sv.getBoundingClientRect(); g.classList.add('in'); requestAnimationFrame(()=>requestAnimationFrame(()=>sv.classList.remove('snap'))); done.add(name); return; }
    void sv.getBoundingClientRect(); g.classList.add('in'); done.add(name); const [pts,ms]=PATH[name]; follow(pts,ms);
  }
  rest();
  let last=-1;
  return i=>{
    sv.className.baseVal='stitch s'+i; sv.style.setProperty('--th',THREAD[i]);
    const names=VIS[i], cur=names[names.length-1];
    names.slice(0,-1).forEach(n=>{ if(!done.has(n)) play(n,false); });
    if(i>last||!done.has(cur)) play(cur,i>last); else { G[cur].classList.add('in'); }
    last=i;
  };
};

/* 03 — the cord on one Chinese sachet, drawn: a loop, a pan-chang knot, a metal plate, two tassels; the view moves in on each */
BUILD['story-tied']=stage=>{
  const CR='#FCFAF4', BL='#253A9F', PK='#F024A2', LI='#C4F445', INK='#141B4D';
  const f1=n=>Math.round(n*10)/10;
  /* a cord is drawn twice: a blue edge, then the colour on top; `pathLength` lets every cord draw itself */
  const cord=(d,cls='',delay=0,w1=8.6,w2=4.8,col=LI)=>`<path class="tc ${cls}" pathLength="1" d="${d}" stroke="${BL}" stroke-width="${w1}" style="--d:${delay}s"/><path class="tc ${cls}" pathLength="1" d="${d}" stroke="${col}" stroke-width="${w2}" style="--d:${delay}s"/>`;
  /* the pan-chang knot: three loops across and three loops down, woven over and under */
  const L=46, T=9, R=T, hs=[-30,0,30];
  const loopH=yc=>`M${-L+R} ${yc-T}H${L-R}A${R} ${R} 0 0 1 ${L-R} ${yc+T}H${-L+R}A${R} ${R} 0 0 1 ${-L+R} ${yc-T}Z`;
  const loopV=xc=>`M${xc-T} ${-L+R}V${L-R}A${R} ${R} 0 0 0 ${xc+T} ${L-R}V${-L+R}A${R} ${R} 0 0 0 ${xc-T} ${-L+R}Z`;
  let weave='';
  hs.forEach((c,i)=>{ weave+=cord(loopH(c),'wv',i*.28,8.6,4.8); });
  hs.forEach((c,i)=>{ weave+=cord(loopV(c),'wv',.84+i*.28,8.6,4.8); });
  const eH=[],eV=[]; hs.forEach(c=>{ eH.push(c-T,c+T); eV.push(c-T,c+T); });
  let over='';
  eH.forEach((y,k)=>eV.forEach((x,m)=>{ if(Math.abs(x)>=L-R-1||Math.abs(y)>=L-R-1) return; if((k+m)%2) return;
    over+=`<path d="M${x-6.5} ${y}H${x+6.5}" stroke="${BL}" stroke-width="8.6"/><path d="M${x-7.5} ${y}H${x+7.5}" stroke="${LI}" stroke-width="4.8"/>`; }));
  /* a tassel: a small head, a pink band, and a soft skirt of thread that opens out as the camera arrives */
  const tassel=(x,y)=>{
    const sk=`M${x-6} ${y+17}C${x-8.5} ${y+32} ${x-11.5} ${y+46} ${x-12} ${y+60}Q${x-8.5} ${y+64} ${x-6} ${y+60}Q${x-3} ${y+65} ${x} ${y+61}Q${x+3} ${y+65} ${x+6} ${y+60}Q${x+8.5} ${y+64} ${x+12} ${y+60}C${x+11.5} ${y+46} ${x+8.5} ${y+32} ${x+6} ${y+17}Z`;
    const ln=[-4.4,-1.5,1.5,4.4].map(u=>`<path d="M${f1(x+u*.5)} ${y+21}Q${f1(x+u*1.2)} ${y+40} ${f1(x+u*2.3)} ${y+59}" fill="none" stroke="${BL}" stroke-width="1.2" stroke-linecap="round" opacity=".42"/>`).join('');
    return `<g class="fib" style="transform-origin:${x}px ${y+17}px"><path d="${sk}" fill="${LI}" stroke="${BL}" stroke-width="2.4" stroke-linejoin="round"/>${ln}</g>
      <rect x="${x-6}" y="${y}" width="12" height="19" rx="5.5" fill="${LI}" stroke="${BL}" stroke-width="2.4"/>
      <rect x="${x-7.5}" y="${y+12}" width="15" height="6" rx="2" fill="${PK}" stroke="${BL}" stroke-width="2.1"/>`; };
  /* the pouch: a gently flared bag, a stitched edge, a row of waves and one flower with two leaves */
  const body='M146 306H254Q263 306 263 315L267 450Q268 473 245 473H155Q132 473 133 450L137 315Q137 306 146 306Z';
  const edge='M153 326H247Q254 326 254 333L257 446Q258 463 242 463H158Q142 463 143 446L146 333Q146 326 153 326Z';
  let waves=''; for(let r=0;r<2;r++) for(let i=0;i<(r?4:5);i++){ const x0=(r?167:156)+i*22; waves+=`M${x0} ${r?452:441}a11 11 0 0 1 22 0`; }
  let flower=`<ellipse cx="177" cy="386" rx="15" ry="6.5" transform="rotate(-28 177 386)" fill="${LI}" stroke="${CR}" stroke-width="1.6"/><ellipse cx="223" cy="386" rx="15" ry="6.5" transform="rotate(28 223 386)" fill="${LI}" stroke="${CR}" stroke-width="1.6"/>`;
  for(let k=0;k<5;k++){ const a=k/5*Math.PI*2-Math.PI/2; flower+=`<circle cx="${f1(200+Math.cos(a)*16)}" cy="${f1(372+Math.sin(a)*16)}" r="12" fill="${PK}" stroke="${CR}" stroke-width="1.9"/>`; }
  flower+=`<circle cx="200" cy="372" r="7" fill="${LI}" stroke="${CR}" stroke-width="1.7"/>`;
  const pouch=`<path d="${body}" fill="${BL}" stroke="${BL}" stroke-width="4" stroke-linejoin="round"/><path d="${edge}" fill="none" stroke="${CR}" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/><path d="${waves}" fill="none" stroke="${LI}" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>${flower}`;
  const svg=`<svg class="t0" viewBox="0 0 400 520" aria-label="A Chinese sachet: a cord forms a loop, a pan-chang knot, passes through a metal plate and ends in two tassels">
    <g class="cam"><g class="obj">
      <ellipse cx="200" cy="500" rx="96" ry="7" fill="${BL}" opacity=".1"/>
      <g class="ln g-top">
        ${cord('M190 124C166 78 164 26 200 26C236 26 234 78 210 124','tc-in',0)}
        ${cord('M180 208C154 234 128 268 122 326','tc-in',.5)}${cord('M220 208C246 234 272 268 278 326','tc-in',.5)}
      </g>
      ${pouch}
      <g class="ln g-thread">${cord('M200 214V302','th',0)}</g>
      <rect x="148" y="290" width="104" height="25" rx="7.5" fill="${PK}" stroke="${BL}" stroke-width="3.2"/>
      <circle cx="160" cy="302.5" r="2.6" fill="${CR}"/><circle cx="240" cy="302.5" r="2.6" fill="${CR}"/><path d="M168 302.5H184M216 302.5H232" stroke="${CR}" stroke-width="2.6" stroke-dasharray="2.2 6" stroke-linecap="round"/>
      <rect x="192.5" y="293" width="15" height="19" rx="7.5" fill="${INK}"/>
      <g class="ln g-thread2"><path class="tc th" pathLength="1" d="M200 274V303" stroke="${BL}" stroke-width="8.6" style="--d:.5s"/><path class="tc th" pathLength="1" d="M200 274V303" stroke="${LI}" stroke-width="4.8" style="--d:.5s"/></g>
      ${tassel(122,326)}${tassel(278,326)}
      <g class="ln g-knot" transform="translate(200 168)">${weave}<g class="ov" stroke-linecap="butt">${over}</g></g>
    </g></g>
  </svg>`;
  const art=h('div',{class:'tie-art',html:svg}); stage.append(layer('on',art));
  const sv=art.querySelector('svg'); let last=-1;
  const replay=cls=>{ sv.classList.remove(cls); void sv.getBoundingClientRect(); sv.classList.add(cls); };
  sv.classList.add('kd','td','go');
  return i=>{
    ['t0','t1','t2','t3'].forEach(c=>sv.classList.remove(c)); sv.classList.add('t'+i);
    if(!reduce){ if(i===1&&last<1) replay('kd'); if(i===2&&last<2) replay('td'); }
    last=i;
  };
};

/* 04 — an exam morning: one omamori drops onto the bag, then the view moves in on it, and it says 合格, "pass" */
BUILD['story-incase']=stage=>{
  const CR='#FCFAF4', BL='#253A9F', PK='#F024A2', LI='#C4F445';
  const jp='font-family="Hiragino Sans,Yu Gothic,Noto Sans CJK JP,Noto Sans JP,Meiryo,sans-serif" font-weight="700"';
  const cord=(d,w1,w2)=>`<path d="${d}" fill="none" stroke="${BL}" stroke-width="${w1}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${CR}" stroke-width="${w2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* an omamori, drawn from its hanging point: loop of cord, double-loop knot at the neck, a pouch with cut shoulders, a stitched edge and a lettered panel */
  const och=`<g id="och">
    ${cord('M-9 42C-15 16 -9 1 0 1C9 1 15 16 9 42',7,3.2)}
    <path d="M-36 68L-26 48H26L36 68V144Q36 152 28 152H-28Q-36 152 -36 144Z" style="fill:var(--c,${PK})" stroke="${BL}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-30 70L-22 54H22L30 70V142Q30 146 26 146H-26Q-30 146 -30 142Z" fill="none" stroke="${CR}" stroke-width="1.8" stroke-dasharray="4 3.2" stroke-linecap="round"/>
    <rect x="-17" y="66" width="34" height="66" rx="3" fill="${CR}" stroke="${BL}" stroke-width="2.4"/>
    <text x="0" y="93" text-anchor="middle" font-size="25" ${jp} fill="${BL}">合</text><text x="0" y="123" text-anchor="middle" font-size="25" ${jp} fill="${BL}">格</text>
    ${cord('M-4 52C-16 36 -36 40 -34 51C-32 62 -14 62 -4 54',7,3.2)}${cord('M4 52C16 36 36 40 34 51C32 62 14 62 4 54',7,3.2)}
    <rect x="-8" y="43" width="16" height="17" rx="6" fill="${CR}" stroke="${BL}" stroke-width="3"/>
  </g>`;
  const svg=`<svg class="jic0" viewBox="0 0 400 520" aria-label="An exam morning: an omamori marked 合格, pass, drops onto a bag, and the view moves in on it">
    <defs>${och}</defs>
    <g class="cam">
      <g class="clk"><circle r="44" fill="${CR}" stroke="${BL}" stroke-width="5"/><path d="M0 -36V-30M36 0H30M0 36V30M-36 0H-30" stroke="${BL}" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="-20" transform="rotate(230)" stroke="${BL}" stroke-width="6" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="-31" transform="rotate(240)" stroke="${BL}" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="${PK}"/></g>
      <g class="bag">
        <path d="M150 244C150 186 250 186 250 244" fill="none" stroke="${BL}" stroke-width="6" stroke-linecap="round"/>
        <g transform="rotate(-7 166 214)"><rect x="118" y="150" width="96" height="120" rx="6" fill="${CR}" stroke="${BL}" stroke-width="4"/><path d="M132 176H196M132 192H186M132 208H196" stroke="${BL}" stroke-width="4" stroke-linecap="round" opacity=".4"/></g>
        <g transform="rotate(6 238 210)"><rect x="190" y="138" width="96" height="132" rx="6" fill="${CR}" stroke="${BL}" stroke-width="4"/><path d="M204 166H268M204 182H258M204 198H268" stroke="${BL}" stroke-width="4" stroke-linecap="round" opacity=".4"/></g>
        <g transform="translate(272 244) rotate(16)"><rect x="-6" y="-108" width="12" height="108" fill="${PK}" stroke="${BL}" stroke-width="3.5"/><path d="M-6 -108L0 -126L6 -108Z" fill="${CR}" stroke="${BL}" stroke-width="3.5" stroke-linejoin="round"/></g>
        <rect x="96" y="236" width="208" height="236" rx="28" fill="${CR}" stroke="${BL}" stroke-width="5"/>
        <path d="M96 266Q96 236 126 236H274Q304 236 304 266V312Q200 346 96 312Z" fill="${PK}" stroke="${BL}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="200" cy="326" r="9" fill="${LI}" stroke="${BL}" stroke-width="4"/>
      </g>
      <g class="mc"><use href="#och"/></g>
    </g>
    <g class="pass"><rect x="80" y="456" width="240" height="38" rx="19" fill="${LI}" stroke="${BL}" stroke-width="4"/><text x="200" y="481" text-anchor="middle" font-size="16" font-family="Arial Narrow,Archivo Narrow,Hiragino Sans,Noto Sans CJK JP,Arial,sans-serif" font-weight="700" letter-spacing="1" fill="${BL}">合格 = PASS THE EXAM</text></g>
  </svg>`;
  const art=h('div',{class:'jic-art',html:svg}); stage.append(layer('on',art));
  const sv=art.querySelector('svg'), mc=sv.querySelector('.mc');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const HANG=[200,326,.9], DROP=[200,-8,.9];
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, clamp=t=>Math.max(0,Math.min(1,t));
  const put=(x,y,s)=>mc.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`);
  let raf=0, dropT=0, timer=0;
  /* the charm drops from above along a gentle curve and stops where the cord meets the bag */
  const fall=(a,b,ms)=>{ cancelAnimationFrame(raf); const t0=performance.now();
    const tick=now=>{ const t=clamp((now-t0)/ms), u=t*t;   /* speeds up, like something let go of */
      put(a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u, a[2]); if(t<1) raf=requestAnimationFrame(tick); else put(...b); };
    raf=requestAnimationFrame(tick); };
  /* the charm drops as soon as its paragraph arrives, and the view only moves in once it has landed, however fast the page is scrolled */
  const DWELL=[0,1700,0,0];
  let shown=-1, want=0, since=0, dropped=false;   /* once the charm has dropped it stays on the bag, even if the page is scrolled back up */
  const enter=(i,from)=>{
    cancelAnimationFrame(raf); clearTimeout(dropT);
    sv.setAttribute('class','jic'+i+(dropped?' has':'')); shown=i; since=performance.now();
    if(i===0) put(...(dropped?HANG:DROP));
    else if(i===1&&from<2&&!dropped){ put(...DROP); dropT=setTimeout(()=>{ dropped=true; fall(DROP,HANG,reduce?1:1300); },reduce?0:150); }
    else put(...HANG);
  };
  const go=()=>{ clearTimeout(timer); if(shown===want) return;
    if(want<shown){ enter(want,shown); return; }
    const wait=reduce?0:Math.max(0,DWELL[shown]-(performance.now()-since));
    timer=setTimeout(()=>{ enter(shown+1,shown); go(); },wait); };
  const fitPass=()=>{ const p=sv.querySelector('.pass'), t=p.querySelector('text'), b=t.getBBox(); if(!b.width) return; const w=b.width+36, r=p.querySelector('rect'); r.setAttribute('width',w); r.setAttribute('x',200-w/2); };
  fitPass(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitPass);
  enter(0,-1);
  /* nothing moves until the visitor starts to scroll: the first paragraph already sits where the second would trigger on a tall screen */
  let armed=false; const evs=['scroll','wheel','touchmove','keydown'];
  const arm=()=>{ if(armed) return; armed=true; evs.forEach(e=>removeEventListener(e,arm)); go(); };
  evs.forEach(e=>addEventListener(e,arm,{passive:true}));
  return i=>{ want=i; if(armed) go(); };
};

/* 05 — packing a bag: the charm goes on last, and stays when the rest is gone */
BUILD['story-close']=stage=>{
  const svg=`<svg viewBox="0 0 400 520" aria-label="A bag being packed">
    <path d="M120 276 C120 150 280 150 280 276" fill="none" stroke="#253A9F" stroke-width="7" stroke-linecap="round"/>
    <g class="it" style="--d:0s"><circle cx="112" cy="238" r="26" fill="none" stroke="#253A9F" stroke-width="9"/><circle cx="112" cy="238" r="26" fill="none" stroke="#C4F445" stroke-width="4"/><rect x="104" y="262" width="16" height="70" fill="#C4F445" stroke="#253A9F" stroke-width="3"/></g>
    <g class="it" style="--d:.25s"><rect x="150" y="222" width="104" height="84" rx="10" fill="#F024A2" stroke="#253A9F" stroke-width="4"/><circle cx="236" cy="262" r="9" fill="#FCFAF4" stroke="#253A9F" stroke-width="3"/></g>
    <g class="it" style="--d:.5s"><rect x="266" y="192" width="56" height="112" rx="10" fill="#253A9F"/><rect x="272" y="202" width="44" height="80" rx="4" fill="#FCFAF4"/></g>
    <rect x="60" y="272" width="280" height="236" rx="22" fill="#FCFAF4" stroke="#253A9F" stroke-width="7"/>
  </svg>`;
  const wrap=h('div',{class:'bagwrap'},h('div',{class:'bagsvg',html:svg}));
  const pend=h('div',{class:'bagcharm'}); const sw=h('div',{class:'swing',html:pendantSVG({snap:demoSnap(),cord:COL.pink})}); pend.append(sw); wrap.append(pend);
  stage.append(layer('on live',wrap));
  const s=swing(sw,{w:2.4,z:.1,max:50}); dragSwing(pend,s); hoverKick(pend,s,-1.2);
  let last=-1;
  return i=>{
    wrap.classList.toggle('in',i>=1); pend.classList.toggle('on',i>=2);
    if(i>=2&&last!==i) setTimeout(()=>s.kick(rand(50,70)*(Math.random()<.5?-1:1)),300);
    last=i;
  };
};
