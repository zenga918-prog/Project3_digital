/* ===== the charm itself: six pouch shapes and six knots =====
   every pouch sits inside the same 262 x 432 box (x 36 to 298, y 37.5 to 469.5), so the drawing canvas, the stage and the bag all stay the same;
   `top` is where the cord enters the pouch, and the knot moves with it */
const POUCH_ID=['tag','arch','ema','gourd','round','sachet'];
const POUCHES=(()=>{
  const f=n=>n.toFixed(2), cx=167;
  /* two circles that overlap: a small one above a large one, with a waist between them */
  const c1y=129.5,r1=92,c2y=338.5,r2=131, dd=c2y-c1y, a=(dd*dd+r1*r1-r2*r2)/(2*dd), hh=Math.sqrt(r1*r1-a*a), iy=c1y+a;
  const gourd=`M${f(cx+hh)} ${f(iy)} A${r1} ${r1} 0 1 0 ${f(cx-hh)} ${f(iy)} A${r2} ${r2} 0 1 0 ${f(cx+hh)} ${f(iy)} Z`;
  return {
    tag:{name:'Classic',d:SHAPES.pouch,top:37.5,y0:37.5,h:432},
    arch:{name:'Arch',d:'M36 168.5 A131 131 0 0 1 298 168.5 V456.5 Q298 469.5 285 469.5 H49 Q36 469.5 36 456.5 Z',top:37.5,y0:37.5,h:432},
    shield:{name:'Shield',d:'M60 37.5 H274 Q298 37.5 298 61.5 V300 C298 392 232 436 167 469.5 C102 436 36 392 36 300 V61.5 Q36 37.5 60 37.5 Z',top:37.5,y0:37.5,h:432},
    ema:{name:'Ema',d:'M167 37.5 Q172 37.5 176 40.5 L292 128 Q298 133 298 141 V455 Q298 469.5 283.5 469.5 H50.5 Q36 469.5 36 455 V141 Q36 133 42 128 L158 40.5 Q162 37.5 167 37.5 Z',top:37.5,y0:37.5,h:432},
    gourd:{name:'Gourd',d:gourd,top:37.5,y0:37.5,h:432},
    /* a small drawstring sachet, just the bag: a narrow gathered neck where the knot sits, and a full round body.
       the knot is placed from `top`, a little above the neck, so it sits across the opening */
    sachet:{name:'Sachet',d:'M139 198Q167 190 195 198C236 222 298 306 298 412C298 454 284 469.5 246 469.5H88C50 469.5 36 454 36 412C36 306 98 222 139 198Z',top:160,y0:193,h:276.5},
    round:{name:'Round',d:'M36 285.5 A131 131 0 1 1 298 285.5 A131 131 0 1 1 36 285.5 Z',top:154.5,y0:154.5,h:262}
  };
})();

/* knots: each is drawn around (0,0); sx and sy say where the two cords start, so they disappear into the knot */
const KNOT_ID=['kano','ume','kiku','bow','coin','clover'];
const KNOTS=(()=>{
  const B=COL.blue, f=n=>n.toFixed(2);
  const cordSeg=(d,c,w1=9.5,w2=5.5,cap='round')=>`<path d="${d}" fill="none" stroke="${B}" stroke-width="${w1}" stroke-linecap="${cap}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w2}" stroke-linecap="${cap}" stroke-linejoin="round"/>`;
  return {
    kano:{s:1,name:'Kanō',sx:17,sy:-14.4,draw:c=>`<path d="${SHAPES.knotAbs}" transform="translate(-167 -78.4)" fill="${c}" stroke="${B}" stroke-width="1.6" stroke-linejoin="round"/>`},
    ume:{s:1.3,name:'Ume',sx:9,sy:-4,draw:c=>{ let s=''; for(let k=0;k<5;k++){ const a=k/5*Math.PI*2-Math.PI/2, x=Math.cos(a)*19, y=Math.sin(a)*19; s+=`<circle cx="${f(x)}" cy="${f(y)}" r="13.5" fill="${c}" stroke="${B}" stroke-width="2"/><circle cx="${f(x)}" cy="${f(y)}" r="7" fill="none" stroke="${B}" stroke-width="1.5" opacity=".6"/>`; }
      return s+`<circle r="11.5" fill="${c}" stroke="${B}" stroke-width="2"/><circle r="4" fill="${B}" opacity=".75"/>`; }},
    kiku:{s:1.25,name:'Kiku',sx:8,sy:-4,draw:c=>{ let s=''; for(let k=0;k<12;k++) s+=`<g transform="rotate(${k*30})"><ellipse cy="-21" rx="6.2" ry="15" fill="${c}" stroke="${B}" stroke-width="1.8"/><path d="M0 -33V-13" stroke="${B}" stroke-width="1.1" opacity=".45"/></g>`;
      return s+`<circle r="9.5" fill="${c}" stroke="${B}" stroke-width="2"/><circle r="3.4" fill="${B}" opacity=".75"/>`; }},
    bow:{s:1,name:'Bow',sx:5,sy:-4,draw:c=>{
      /* two cord loops that meet under a small wrap, and two loose tails; the strands from above end under the wrap */
      const loopL='M-2 0C-8 -22 -44 -27 -45 -6C-46 15 -10 15 -2 0Z', loopR='M2 0C8 -22 44 -27 45 -6C46 15 10 15 2 0Z';
      const tailL='M-1 3C-5 18 -17 30 -25 47', tailR='M1 3C5 18 17 30 25 47';
      return cordSeg(loopL,c)+cordSeg(loopR,c)+cordSeg(tailL,c)+cordSeg(tailR,c)
        +`<rect x="-8.5" y="-9.5" width="17" height="19" rx="6.5" fill="${c}" stroke="${B}" stroke-width="2.4"/><path d="M-8 -3.5L8 -1.5M-8 2.5L8 4.5" fill="none" stroke="${B}" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>`; }},
    coin:{s:1,name:'Double coin',sx:13,sy:-17,draw:(c,id)=>{
      /* two cord rings. Where they cross at the top, the left ring is redrawn on top of the right ring's cord, clipped to
         exactly that cord, so the over-and-under has no seams; at the bottom the right ring stays on top */
      const R=19, X=13, Y=2, hw=4.75+.6;
      const ring=x=>`M${f(x-R)} ${Y}a${R} ${R} 0 1 0 ${2*R} 0a${R} ${R} 0 1 0 ${-2*R} 0Z`;
      const circ=(cx,cy,r)=>`M${f(cx-r)} ${f(cy)}a${r} ${r} 0 1 0 ${f(2*r)} 0a${r} ${r} 0 1 0 ${f(-2*r)} 0Z`;
      const topY=Y-Math.sqrt(R*R-X*X);
      return `<clipPath id="${id}a"><path clip-rule="evenodd" d="${circ(X,Y,R+hw)}${circ(X,Y,R-hw)}"/></clipPath><clipPath id="${id}b"><circle cx="0" cy="${f(topY)}" r="11"/></clipPath>`
        +cordSeg(ring(-X),c)+cordSeg(ring(X),c)
        +`<g clip-path="url(#${id}a)"><g clip-path="url(#${id}b)">${cordSeg(ring(-X),c)}</g></g>`; }},
    clover:{s:1,name:'Clover',sx:12.9,sy:-31.6,draw:(c,id)=>{
      /* four cord rings, one in each corner, woven round and round: every ring lies over the next one and under the one before it.
         the rings' cords run into each other in the middle, where a small wrap ties them; the two cords from above end on the two top rings */
      const R=16.5, q=12.9, hw=4.75+.6, m=Math.sqrt(R*R-q*q), o=q+m;
      const C4=[[-q,-q],[q,-q],[q,q],[-q,q]], X4=[[0,-o],[o,0],[0,o],[-o,0]];
      const circ=(cx,cy,r)=>`M${f(cx-r)} ${f(cy)}a${r} ${r} 0 1 0 ${f(2*r)} 0a${r} ${r} 0 1 0 ${f(-2*r)} 0Z`;
      const ring=i=>cordSeg(circ(C4[i][0],C4[i][1],R),c);
      let s='';
      for(let i=0;i<4;i++){ const j=(i+1)%4; s+=`<clipPath id="${id}a${i}"><path clip-rule="evenodd" d="${circ(C4[j][0],C4[j][1],R+hw)}${circ(C4[j][0],C4[j][1],R-hw)}"/></clipPath><clipPath id="${id}b${i}"><circle cx="${f(X4[i][0])}" cy="${f(X4[i][1])}" r="14.5"/></clipPath>`; }
      for(let i=0;i<4;i++) s+=ring(i);
      for(let i=0;i<4;i++) s+=`<g clip-path="url(#${id}a${i})"><g clip-path="url(#${id}b${i})">${ring(i)}</g></g>`;
      return s+`<circle r="10.2" fill="${c}" stroke="${B}" stroke-width="2.4"/><path d="M-9 -3L9 -1M-9 3L9 5" fill="none" stroke="${B}" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>`; }}
  };
})();
let knotUid=0;
const knotSVG=(k,c)=>{ const K=KNOTS[k]; return `<g transform="scale(${K.s})">${K.draw(c,'kn'+(++knotUid))}</g>`; };
/* little previews for the pickers */
const pouchPreview=p=>{ const P=POUCHES[p]; return `<svg viewBox="26 ${P.y0-10} 282 ${P.h+20}" aria-hidden="true"><path d="${P.d}" fill="${COL.cream}" stroke="${COL.blue}" stroke-width="14" stroke-linejoin="round"/></svg>`; };
const knotPreview=(k,c)=>`<svg viewBox="-58 -42 116 94" aria-hidden="true">${knotSVG(k,c)}</svg>`;
