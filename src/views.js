/* ===== home ===== */
/* each omamori hangs by its own cord, held on the lime rail by a peg */
function hangOmamori(parent,o){
  const slot=h('div',{class:'hang'});
  const sw=h('div',{class:'swing'}); const img=h('img',{src:A(o.k),alt:'',draggable:'false'});
  sw.append(img); slot.append(sw,h('i',{class:'peg'})); parent.append(slot);
  const s=swing(sw,{w:2.2,z:.1,max:45,idle:.5}); hoverKick(slot,s,-1.1); dragSwing(slot,s);
  o.img=img; o.slot=slot;
}
/* the charms hang from one rail, sized to fit the column they are in; if the column is narrow they overlap a little, like real charms on a hook */
function layoutHero(art){
  const W=art.clientWidth, n=OMA.length;
  const T=OMA.reduce((p,o)=>p+o.h*OMA_META[o.k].aspect,0);
  const sc=Math.min(W<520?.95:1.15,(W+18*(n-1))/T);
  const ws=OMA.map(o=>Math.round(o.h*sc*OMA_META[o.k].aspect));
  const gap=Math.min(28,Math.max(-30,(W-ws.reduce((p,c)=>p+c,0))/(n-1)));
  let x=0;
  OMA.forEach((o,i)=>{ const m=OMA_META[o.k]; o.slot.style.left=(x+m.px*ws[i])+'px'; o.img.style.width=ws[i]+'px'; o.img.style.left=(-m.px*ws[i])+'px'; x+=ws[i]+gap; });
  art.style.height=(Math.max(...OMA.map(o=>o.h))*sc+40)+'px';
}
/* the big title is sized so that it spans the page */
function fitCover(title){
  const span=title.firstChild, cw=title.clientWidth; title.style.fontSize='100px';
  let w=span.getBoundingClientRect().width||1, fs=100*cw/w; title.style.fontSize=fs+'px';
  w=span.getBoundingClientRect().width||1; if(Math.abs(w-cw)>1) title.style.fontSize=(fs*cw/w)+'px';   /* second pass: exact fit once the real font is in */
}
ROUTES.home=view=>{
  /* 1. the cover: one big word, which the page wipes away as you scroll */
  const deco=(k,col,cls)=>h('div',{class:'cd '+cls,html:flowerSVG(k,col,'flower',true)});
  const title=h('h1',{class:'cover-title'},h('span',{},'Omamori'));
  const cover=h('section',{class:'cover'},
    h('div',{class:'cover-deco','aria-hidden':'true'},deco('radial',COL.pink,'cd1'),deco('gourd',COL.pink,'cd2'),deco('butterfly',COL.cream,'cd3'),deco('fish',COL.lime,'cd4')),
    h('div',{class:'cover-in'},title));

  /* 2. the sheet that slides over it: the words on the left, the charms hanging on the right, then the three doors */
  const art=h('div',{class:'hero-art','aria-label':'Omamori hanging from a rail. Drag them to swing.'});
  OMA.forEach(o=>hangOmamori(art,o));
  const hero=h('section',{class:'hero'},
    h('div',{class:'hero-copy'},h('p',{class:'lede'},'Omamori and xiangnang are small cloth pouches that carry a wish: for safety, study, health or a little extra luck. Here you can swing them around and make one of your own.')),
    art);
  const door=(col,to,title,text,kind,fcol)=>h('a',{class:'door '+col,href:'#'+to},h('div',{},h('h2',{},title),h('p',{},text)),h('span',{class:'arrow','aria-hidden':'true'},'→'),h('div',{class:'deco',html:flowerSVG(kind,fcol,'flower',true)}));
  const doors=h('section',{class:'doors','aria-label':'Sections'},
    door('blue','explore','Explore','Look closely at the charms.','radial',COL.pink),
    door('lime','history','History','Where charms come from.','five',COL.blue),
    door('pink','play','Play','Make one of your own.','four',COL.lime),
    door('lime','stories','Stories','Five stories.','radial',COL.pink));
  view.append(cover,h('div',{class:'sheet'},hero,doors));

  layoutHero(art); fitCover(title);
  const onResize=()=>{ if(!art.isConnected){ removeEventListener('resize',onResize); return; } layoutHero(art); fitCover(title); };
  addEventListener('resize',onResize);
  if(document.fonts&&document.fonts.load) document.fonts.load('400 100px "Zen Loop"').then(()=>{ if(art.isConnected) fitCover(title); }).catch(()=>{});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{ if(art.isConnected){ layoutHero(art); fitCover(title); } });
  [400,1200,2500].forEach(ms=>setTimeout(()=>{ if(art.isConnected){ layoutHero(art); fitCover(title); } },ms));

  /* the title and its shapes drift up and shrink a little as the sheet covers them */
  if(!reduce){
    let tick=0;
    const onScroll=()=>{
      if(!cover.isConnected){ removeEventListener('scroll',onScroll); return; }
      if(tick) return; tick=requestAnimationFrame(()=>{ tick=0; cover.style.setProperty('--p',clamp(scrollY/Math.max(1,cover.offsetHeight),0,1).toFixed(3)); });
    };
    addEventListener('scroll',onScroll,{passive:true}); onScroll();
  }
};

/* ===== stories: the index, in the book's order ===== */
ROUTES.stories=view=>{
  view.append(h('header',{class:'page-head'},h('h1',{},'Five Stories')));
  const grid=h('div',{class:'s-index'});
  STORIES.forEach(s=>grid.append(h('a',{class:`s-card ${s.col} sp${s.sp}`,href:'#'+s.id},h('h2',{},s.title),h('div',{class:'deco','aria-hidden':'true',html:flowerSVG(s.deco,s.dcol,'flower',true)}))));
  view.append(grid);
};
STORIES.forEach(s=>{ ROUTES[s.id]=view=>storyPage(s,view); });
