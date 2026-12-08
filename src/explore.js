/* ===== Explore: a close look at lettering, embroidery and knots =====
   every detail is a square crop of one photograph, the same size and shape; captions are in English */
const XD={
  /* lettering: protection words */
  goshu:{title:'Omamori, framed',line:'Gold characters in a framed panel spell 御守, “protection”. No particular wish is named.'},
  omamori:{title:'Omamori, in a medallion',line:'A medallion on the front spells the word itself. It is built on mamoru, to protect.'},
  hie:{title:'Hie Jinja',line:'A gold medallion and 御守 on white cloth patterned with green scrolls: a general charm for protection.'},
  gold:{title:'Omamori, on gold',line:'御守 in gold on a white panel, set in gold brocade with white and orange flowers and scrolls. It names the charm and asks for nothing in particular.'},
  /* lettering: specific wishes */
  study:{title:'Study',line:'学業御守 in gold on purple brocade: a charm for success in study.'},
  health:{title:'Health',line:'健康御守 on a white label, stitched in black on navy: a charm for good health.'},
  travel:{title:'Safe travels',line:'出入平安 asks for safety in going out and coming back. A small bell hangs over the panel.'},
  slim:{title:'Fitness',line:'健身御守 in gold on a cream panel, between rows of orange flowers on pale blue cloth: a charm for keeping the body fit.'},
  birth:{title:'Safe childbirth',line:'安産御守 in orange on pink: a wish for an easy delivery.'},
  traffic:{title:'Traffic safety',line:'交通安全御守 in gold down the middle of purple brocade, with pale blue woven motifs on either side: a charm for safety on the road.'},
  musubi:{title:'Musubi',line:'Musubi means to tie or to bond. A charm for good relationships.',src:'Suwa Taisha'},
  career:{title:'Career success',line:'成就事业 in red on a white panel edged in gold, over blue-green cloth with gold and red flowers: a wish for success in one’s work. A small gold bell hangs below the knot.'},
  /* lettering: shrine names */
  hokkaido:{title:'Hokkaido Jingu',line:'The shrine’s name runs down the front in gold. The first three characters name the island: north, sea, road.'},
  himuro:{title:'Himuro Shrine',line:'Gold characters run down pale lilac cloth among cherry blossoms: the shrine’s name, 氷室神社.'},
  fuji:{title:'A shrine name',line:'Gold characters on a red panel, set in red brocade with purple diamonds, give the shrine’s name, ending in 神社, jinja.'},
  tenman:{title:'Ōno Tenmangū',line:'Gold characters run down navy cloth: 市川大野 大野天満宮, a place and its shrine, and beside them the temple name 奉光寺. Smiling faces, waves and flowers fill the rest.'},
  /* embroidery: floral */
  sakura:{title:'Cherry blossoms',line:'Cream petals with gold-brown centres on a dark red ground, and buds along thin branches.'},
  radial:{title:'Radial flower',line:'Gold thread fans out from one centre. Each petal is a single straight line.'},
  five:{title:'Five-lobed flower',line:'Navy thread around a pale centre, filled with stitches that point inward.'},
  lattice:{title:'Repeating chrysanthemums',line:'Round flowers repeat in white and gold across purple brocade.'},
  /* embroidery: animals */
  cat:{title:'Cat and butterfly',line:'A black cat with pale patches sits on blue swirls, with a butterfly above and leaves beside it.'},
  deer:{title:'Deer',line:'A doe and a fawn in brown and white thread on red satin, above a square gold seal.'},
  gourd:{title:'Gourd sachet',line:'Embroidered on black silk: a butterfly at the top and small animals below.'},
  birds:{title:'Birds and blossom',line:'Birds and a flowering stem inside a scalloped border. The National Museum of Taiwan History identifies the rooster and peony on this sachet with hopes for advancement and wealth.',src:'National Museum of Taiwan History'},
  /* embroidery: geometric */
  wave:{title:'Wave pattern',line:'Rows of overlapping arcs repeat like waves, in blue on pale blue, with pink blossoms laid over them. The pattern is called seigaiha.'},
  fret:{title:'Key-fret line',line:'A square spiral of red thread runs along the edge of the sachet.'},
  border:{title:'Scroll border',line:'Thin red scrolls frame the lettering panel and repeat along its edge.'},
  seiga:{title:'Green waves',line:'Rows of overlapping green arcs repeat across cream cloth, the seigaiha wave pattern, with 御守 in gold on a plain panel.'},
  /* embroidery: crests and symbols */
  crest:{title:'Round crest',line:'Two flowers inside one ring, worked in orange thread.'},
  seal:{title:'Seal mark',line:'Square, seal-style characters woven in gold on red satin.'},
  bell:{title:'Bell',line:'A small gold bell is fixed to the front, over the lettering panel.'},
  tomoe:{title:'Three-comma crest',line:'Three gold commas turn inside one ring: a mitsudomoe, centred on red cloth among green scrolling vines.'},
  /* embroidery: new designs */
  clouds:{title:'Cloud and stars',line:'Two sleepers on a cloud among stars, outlined in brown thread on pink.'},
  hk:{title:'Hello Kitty',line:'A character charm on pink brocade, under the single character 恋, “love”, among plum blossoms.'},
  blackcat:{title:'Black cat',line:'A black cat reaches forward across yellow cloud swirls, on a charm for 開運, “opening luck”.'},
  clover:{title:'Four-leaf clover',line:'A small rabbit sits inside a clover on pale blue, with the words “odd rabbits” along the bottom.'},
  /* knots (round crops) */
  kn_p6:{title:'White cord, navy cloth',line:'A thick doubled cord. The loops are layered and the centre is wrapped several times.'},
  kn_p3:{title:'White cord, pink brocade',line:'Two loops pull apart from a tight centre, with a small loop below.'},
  kn_ume:{title:'Blue cord, five petals',line:'Five rounded loops of blue cord are woven around the centre, like a plum blossom.'},
  kn_kiku:{title:'Pink and white cord',line:'Loops spread around the centre like petals. One half is pink and the other half white.'},
};
const XSEC=[
  {id:'lettering',col:'lime',title:'Lettering',intro:'The words on a charm say what it is for.',groups:[
    {t:'Protection words',p:'御守 and 御守護 name the charm itself. They promise protection and ask for nothing in particular.',items:['goshu','omamori','hie','gold']},
    {t:'Specific wishes',p:'開運, 縁結, 学業成就, 合格成就, 交通安全 and 厄除 say what the charm asks for.',items:['study','health','travel','slim','birth','traffic','musubi','career']},
    {t:'Shrine and temple names',p:'Names such as 明治神宮, a local 神社 or a 寺 tell you where the charm comes from.',items:['hokkaido','himuro','fuji','tenman']}]},
  {id:'embroidery',col:'pink',title:'Embroidery',intro:'Every image is built from thread.',groups:[
    {t:'Floral & Botanical Motifs',p:'Cherry blossom, chrysanthemum, plum, lily of the valley, leaves and vines.',look:'Petal count, the centre, branches and leaves, how the flowers are arranged.',items:['sakura','radial','five','lattice']},
    {t:'Animal Motifs',p:'Crane, tortoise, deer, butterfly, dragonfly.',look:'Outline, pose, and whether they come in pairs or alone.',items:['cat','deer','gourd','birds']},
    {t:'Geometric & Repeating Patterns',p:'Hemp leaf, tortoiseshell, seven treasures, blue ocean waves, checkerboard.',look:'The repeating unit, symmetry, spacing and density.',items:['wave','fret','border','seiga']},
    {t:'Crests & Symbols',p:'Hanabishi, mokko and mitsudomoe crests, plus symbols such as bells and horseshoes.',look:'Central placement, symmetry, and how easily the symbol is recognised.',items:['crest','seal','bell','tomoe']},
    {t:'New designs',p:'Playful pictures on recent charms.',items:['clouds','hk','blackcat','clover']}]},
  {id:'knots',col:'blue',title:'Knots',intro:'A cord and a knot decide how a charm hangs.',groups:[
    {t:'Double Kanō Knot',jp:'二重叶結び',p:'Symmetric loops on the left and right with a tightly woven centre. The typical knot at the mouth of an omamori.',items:['kn_p3']},
    {t:'Ume Knot',jp:'梅結び',p:'Looks like a five-petal plum blossom: rounded and compact.',items:['kn_ume']},
    {t:'Kiku Knot',jp:'菊結び',p:'Many loops spread outward like petals around the centre.',items:['kn_kiku']}]},
];
const XORDER=XSEC.flatMap(s=>s.groups.flatMap(g=>g.items));
const exSec=k=>XSEC.find(s=>s.groups.some(g=>g.items.includes(k)));

/* Explore detail: whole charm as a cut-out (no frame). Details of fabric with no whole photo show as a round swatch. */
const OMAP={goshu:'goshu',omamori:'b025',hie:'hie',study:'p17',health:'p6',travel:'travel2',slim:'p7',birth:'p3',traffic:'p12',musubi:'b006',
 hokkaido:'b013',himuro:'himuro',fuji:'p19',sakura:'sakura',radial:'b013',lattice:'b027',deer:'p20',five:'green',cat:'catsachet',gourd:'gourd',birds:'fence',wave:'wave',
 fret:'green',border:'p5',crest:'p3',seal:'p20',bell:'p5',clouds:'twin',hk:'hk',blackcat:'cat2',clover:'rabbit',gold:'gold',career:'career',tenman:'tenman',seiga:'seiga',tomoe:'tomoe',kn_p6:'p6',kn_p3:'p3',kn_ume:'ume',kn_kiku:'kiku'};
const exWhole=k=>OMAP[k]
  ? h('span',{class:'ex-whole'},h('img',{src:A('o_'+OMAP[k]),alt:XD[k].title+' (whole charm)',draggable:'false',decoding:'async'}))
  : exPic(k,true);
const exPic=(k,round)=>h('span',{class:'ex-img'+(round||k.startsWith('kn_')?' round':'')},h('img',{src:A('x_'+k),alt:XD[k].title,draggable:'false',decoding:'async'}));
function exTile(k){
  const d=XD[k];
  return h('button',{class:'ex-tile',type:'button','aria-label':d.title+'. Open larger.',onclick:()=>openDetail(k)},exPic(k),h('span',{class:'ex-cap'},h('b',{},d.title),h('i',{},d.line)));
}
function openDetail(k){
  const d=XD[k], sec=exSec(k), i=XORDER.indexOf(k);
  const go=n=>openDetail(XORDER[(i+n+XORDER.length)%XORDER.length]);
  const view=h('div',{class:'ex-view',role:'dialog','aria-modal':'true','aria-label':d.title},
    h('button',{class:'x','aria-label':'Close',onclick:closeOverlay},'×'),
    exWhole(k),
    h('div',{class:'txt'},
      h('small',{class:'kick'},sec.title),
      h('h3',{},d.title),
      h('p',{},d.line),
      d.src?h('small',{class:'cr'},'Photograph: '+d.src):null,
      h('div',{class:'ex-step'},h('button',{class:'btn small ghost',onclick:()=>go(-1)},'← Previous'),h('button',{class:'btn small ghost',onclick:()=>go(1)},'Next →'))));
  openOverlay(view); EX_KEY=e=>{ if(e.key==='ArrowRight') go(1); if(e.key==='ArrowLeft') go(-1); };
}
let EX_KEY=null;
document.addEventListener('keydown',e=>{ if(EX_KEY&&$('#overlay .ex-view')) EX_KEY(e); });


ROUTES.explore=view=>{
  const secs={}; const btns={};
  const nav=h('nav',{class:'ex-nav','aria-label':'Jump to a section'},XSEC.map(s=>(btns[s.id]=h('button',{type:'button',class:s.col,onclick:()=>secs[s.id].scrollIntoView({behavior:'smooth',block:'start'})},s.title))));
  /* two small pictures on the right of the title: a deer and a flower */
  const art=h('div',{class:'ex-art','aria-hidden':'true',html:`<span class="xa xa1">${flowerSVG('deer',COL.pink,'flower',true)}</span><span class="xa xa2">${flowerSVG('sakura',COL.blue,'flower',true)}</span>`});
  view.append(h('header',{class:'ex-head'},h('h1',{},'Explore'),art),nav);
  const bar=$('#bar'); const setTop=()=>{ const t=bar?bar.offsetHeight:68; nav.style.top=t+'px'; view.style.setProperty('--barh',t+'px'); };
  setTop();
  XSEC.forEach(s=>{
    const sec=h('section',{class:'ex-sec',id:'ex-'+s.id,'aria-labelledby':'exh-'+s.id});
    sec.append(h('header',{class:'ex-band '+s.col},h('h2',{id:'exh-'+s.id},s.title),h('p',{},s.intro)));
    const groups=h('div',{class:'ex-groups'});
    s.groups.forEach(g=>groups.append(h('div',{class:'ex-group'},h('div',{class:'ex-gtxt'},h('h3',{},g.t),g.jp?h('small',{class:'jp',lang:'ja'},g.jp):null,h('p',{},g.p),g.look?h('p',{class:'look'},h('b',{},'Look at: '),g.look):null),h('div',{class:'ex-grid'},g.items.map(exTile)))));
    sec.append(groups); secs[s.id]=sec; view.append(sec);
  });
  /* the button for the section on screen stays filled in */
  const mark=id=>XSEC.forEach(s=>btns[s.id].setAttribute('aria-current',String(s.id===id)));
  const onScroll=()=>{
    if(!nav.isConnected){ removeEventListener('scroll',onScroll); removeEventListener('resize',setTop); return; }
    const line=(bar?bar.offsetHeight:68)+nav.offsetHeight+30; let cur=null;
    XSEC.forEach(s=>{ if(secs[s.id].getBoundingClientRect().top<=line) cur=s.id; });
    mark(cur);
  };
  addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',setTop); onScroll();
};
