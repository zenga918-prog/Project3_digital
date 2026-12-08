/* ===== History: a header like Explore's, then two parts, each with its own photographs =====
   "History & Meaning" has three pieces of text with three shrine photographs; "Everyday Use" has three pieces with the bag, gift-box and stand photographs.
   HPH (hphotos.js) holds the eight photographs as [data, width, height]; there is no list of sources on this page */
ROUTES.history=view=>{
  const BL=COL.blue;
  const img=(k,alt)=>{ const [src,w,hh]=HPH[k]; return h('img',{src,alt,width:w,height:hh,loading:'lazy',decoding:'async'}); };

  const PART1=[
    {t:'A tradition of protection',k:'shrine',c:'var(--pink)',alt:'A shrine maiden in a red robe bows low before the inner altar of a shrine, between two wooden pillars.',
     p:'Omamori belong to a long tradition of carrying objects believed to offer protection. Earlier protective objects included stones, mirrors, and other items associated with spiritual power. Over time, these practices took different forms, including small talismans kept inside protective pouches. The familiar cloth omamori continues this idea of keeping protection close to the body.'},
    {t:'From a sacred place',k:'counter',c:'var(--lime)',alt:'The wooden amulet office of a shrine: a counter under a row of banners, with charms on display and notice boards on either side.',
     p:'Omamori are offered at both Shinto shrines and Buddhist temples. At a shrine, they are prepared through prayer and ritual before being given to visitors. Many familiar cloth versions contain a small paper or wooden talisman. Their meaning comes from this religious connection, extending beyond the embroidery and decoration visible on the outside.'},
    {t:'A wish made personal',k:'trays',c:'var(--blue)',alt:'Trays of omamori on a wooden counter, each charm in its own compartment with a small price label.',
     p:'Different omamori are associated with different wishes, such as health, safe travel, success in study, or good relationships. People choose one that relates to something important in their lives. The lettering may name its purpose or the shrine or temple it comes from. A small object becomes connected to a particular person and a particular hope.'}
  ];

  /* motion: each block eases up as it comes into view; with reduced motion, or without IntersectionObserver, everything is simply there */
  const io=('IntersectionObserver' in window&&!reduce)?new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.remove('hx-pre'); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -10% 0px'}):null;
  const rv=el=>{ el.classList.add('hx-r'); if(io){ el.classList.add('hx-pre'); io.observe(el); } return el; };
  STEP_IO=io;

  const head=(kick,title,id)=>h('header',{class:'hx-head'},h('small',{class:'hx-k'},kick),h('h2',{class:'hx-h2',id},title));
  const text=o=>h('div',{class:'hx-tx'},h('h3',{class:'hx-t'},o.t),h('p',{class:'hx-p'},o.p));

  /* the header is laid out like Explore's: the word on the left, two small pictures on the right (a four-leaf clover and a butterfly) */
  const art=h('div',{class:'ex-art','aria-hidden':'true',html:`<span class="xa xa1">${flowerSVG('clover',COL.pink,'flower',true)}</span><span class="xa xa2">${flowerSVG('butterfly',COL.blue,'flower',true)}</span>`});
  view.append(h('header',{class:'ex-head'},h('h1',{},'History'),art));

  /* part one: history and meaning */
  view.append(h('section',{class:'hx hx-1','aria-labelledby':'hx-h1'},
    head('History & Meaning','From a wish for protection to something we carry.','hx-h1'),
    PART1.map((o,i)=>rv(h('article',{class:'hx-row'+(i%2?' rev':'')},h('figure',{class:'hx-ph',style:{'--c':o.c}},img(o.k,o.alt)),text(o))))));

  /* part two: everyday use */
  const strip=h('div',{class:'hx-strip'},
    h('figure',{},img('bag','A purple omamori hanging from a clip on a black leather bag, beside a gold clip with a strand of beads and a red knot.')),
    h('figure',{},img('sachets','Four small sachet charms in orange, lilac, pink and blue, hanging from braided cords clipped to a pink bag.')),
    h('figure',{},img('flag','A red embroidered omamori and a strand of green beads hanging on the front of a black handbag, over a small paper flag of Japan.')));
  const card=(o,tone)=>h('article',{class:'hx-card'},h('div',{class:'hx-cut '+tone},img(o.k,o.alt)),h('div',{class:'hx-ct'},text(o)));
  view.append(h('section',{class:'hx hx-2','aria-labelledby':'hx-h2'},
    head('Everyday Use','From a sacred place into everyday life.','hx-h2'),
    rv(h('article',{class:'hx-use'},text({t:'Carried close',p:'Omamori are often attached to a bag or kept inside a purse or pocket. Their small size allows them to accompany someone through everyday journeys, keeping a wish for protection close at hand.'}),strip)),
    h('div',{class:'hx-cards'},
      rv(card({t:'Given with care',k:'box',alt:'A pair of wedding omamori, one black and one white, in an octagonal wooden box; the lid beside it has a red knot.',p:'An omamori can also be given to a family member or friend. Choosing one for someone turns a personal wish for their safety, health, or happiness into something they can keep and carry.'},'pink')),
      rv(card({t:'Kept in view',k:'stand',alt:'A black cat figure resting on a carved wooden stand, with three colourful omamori hanging from its arms.',p:'Here, three colorful charms hang together on a small stand. Their cords, embroidered surfaces, and different patterns remain visible, making the display part of the surrounding everyday space.'},'lime')))));

};
