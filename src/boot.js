/* never leave a single word alone on the last line of a paragraph */
function tidy(root){
  if(!root.querySelectorAll) return;
  root.querySelectorAll('p,.s-deck,.ex-cap i,figcaption,li').forEach(el=>{
    if(el.dataset.nw) return; el.dataset.nw='1';
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let last=null,n; while((n=w.nextNode())) if(n.nodeValue.trim()) last=n;
    if(!last||el.textContent.trim().split(/\s+/).length<4) return;
    const t=last.nodeValue, m=t.match(/^([\s\S]*\S)\s+(\S+)(\s*)$/); if(!m) return;
    const m2=m[1].match(/^([\s\S]*\S)\s+(\S+)$/);
    last.nodeValue=(m2&&m[2].length<=3)? m2[1]+' '+m2[2]+'\u00A0'+m[2]+m[3] : m[1]+'\u00A0'+m[2]+m[3];
  });
}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) tidy(n); }))).observe(document.documentElement,{childList:true,subtree:true});
tidy(document.documentElement);
buildNav();
$('.skip').addEventListener('click',e=>{ e.preventDefault(); $('#view').focus(); });
render();

const setBarH=()=>document.documentElement.style.setProperty('--barh',$('#bar').offsetHeight+'px'); setBarH(); addEventListener('resize',setBarH); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(setBarH);
