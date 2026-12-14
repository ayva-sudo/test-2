/* break-v4 pop-out (13 Dec 2026). Mirrors the homepage hero (short.js): scroll-linked, linear in scroll, rAF-throttled passive listener,
   scale 1 - .06*p with growing rounded corners. The CTA card stays on white with the FAQ (13 Dec 20:17) and only rounds its bottom corners; the VENTURA footer card
   zooms back in to full width as it comes up. Disabled for prefers-reduced-motion (static layout from scoop.css). */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var pq=document.querySelector('.zpop .zpq'),pf=document.querySelector('.zpop .zpf');if(!pq||!pf)return;
var cq=pq.querySelector('.cq'),ft=pf.querySelector('footer');if(!cq||!ft)return;
function cl(x){return x<0?0:x>1?1:x}
var a0=0,aL=1,b0=0,bL=1;
function top(el){return el.getBoundingClientRect().top+scrollY}
function measure(){
 var vh=innerHeight,ms=Math.max(0,document.documentElement.scrollHeight-vh);
 a0=top(pq)-vh;aL=Math.max(1,vh*.55);                       // CTA card: zooms out as it scrolls into view
 b0=top(pf)-vh;bL=Math.max(1,Math.min(vh*.7,ms-b0));        // footer card: zooms in, finished by the bottom of the page
 upd()}
function upd(){var y=scrollY,p=cl((y-a0)/aL),q=cl((y-b0)/bL);if(q>.985)q=1;   // snap the last few px so no navy sliver is left under the VENTURA card
 var rb=(12+14*p).toFixed(1);cq.style.borderRadius='0 0 '+rb+'px '+rb+'px';   // CTA card stays full width on white (no navy above or beside it); only its bottom corners round into the navy
 ft.style.transform=q<1?'scale('+(.94+.06*q).toFixed(4)+')':'';
 var r=(12+14*(1-q)).toFixed(1);ft.style.borderRadius=r+'px '+r+'px 0 0'}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;upd()})}},{passive:true});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(measure,150)});
addEventListener('load',function(){setTimeout(measure,300)});measure();
})();
