(function(){
var nav=document.querySelector('.nav');
var ch=/Chrome\//.test(navigator.userAgent)&&!/Edg\/|OPR\//.test(navigator.userAgent)||/Edg\//.test(navigator.userAgent);if(ch&&CSS.supports('backdrop-filter','url(#lgf)'))document.documentElement.classList.add('lg-refract');
function bgDark(el){if(el.closest('.cta,.foot.navy,.serve'))return true;while(el&&el.nodeType===1){var c=getComputedStyle(el).backgroundColor,m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5)){return (.299*m[0]+.587*m[1]+.114*m[2])<110}el=el.parentElement}return false}
function sc(){if(!nav)return;nav.classList.toggle('sc',scrollY>40);var r=nav.getBoundingClientRect(),y=r.top+r.height/2,v=0,xs=[.2,.5,.8];xs.forEach(function(f){var els=document.elementsFromPoint(innerWidth*f,y);for(var i=0;i<els.length;i++){if(els[i].closest('.nav,.rails'))continue;if(bgDark(els[i]))v++;break}});nav.classList.toggle('over-dark',v>=2)}addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);sc();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');if(e.target.id==='demo')runDemo();io.unobserve(e.target)}})},{threshold:.18});
document.querySelectorAll('.rv,.demo,.cta,.tl,.bars-w').forEach(function(el){io.observe(el)});
/* hero demo: email in -> drafted ERP order (example data from v6), auto-plays on load and loops */
function runDemo(){var d=document.getElementById('demo');if(!d)return;
 var c1=d.querySelector('.c1'),c2=d.querySelector('.c2'),li=[].slice.call(d.querySelectorAll('.body li')),L=[].slice.call(d.querySelectorAll('.ln')),tot=d.querySelector('#tot'),st=d.querySelector('#dst'),stt=d.querySelector('#dstt'),amts=L.map(function(l){return +l.dataset.a}),fl=d.querySelector('.ln.fl'),fb=fl.querySelector('b');
 var red=matchMedia('(prefers-reduced-motion: reduce)').matches,T=[];
 function fmt(n){return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
 function at(ms,f){T.push(setTimeout(f,ms))}
 function done(){c1.classList.add('show');c2.classList.add('show');li.forEach(function(x){x.classList.add('show')});L.forEach(function(l){l.classList.add('on')});fl.classList.add('res');fb.textContent='Simpson H2.5A Hurricane Tie';tot.textContent=fmt(2096.48);st.className='st ok';stt.textContent='Order created · SO-10482'}
 if(red){done();return}
 function reset(){T.forEach(clearTimeout);T=[];[c1,c2].forEach(function(c){c.classList.remove('show')});li.forEach(function(x){x.classList.remove('show')});L.forEach(function(l){l.classList.remove('on','res')});fb.textContent='Simpson hurricane tie';tot.textContent=fmt(0);st.className='st';stt.textContent='Waiting'}
 function cycle(){reset();var t=500;at(t,function(){c1.classList.add('show')});li.forEach(function(x,i){at(t+700+i*220,function(){x.classList.add('show')})});
  t=2700;at(t,function(){c2.classList.add('show');stt.textContent='Drafting'});
  var sum=0;t+=700;L.forEach(function(l,i){at(t,function(){l.classList.add('on');sum+=amts[i];tot.textContent=fmt(sum);if(l.classList.contains('fl'))stt.textContent='1 line to check'});t+=620});
  t+=900;at(t,function(){fl.classList.add('res');fb.textContent='Simpson H2.5A Hurricane Tie';stt.textContent='Ready to submit'});
  t+=1300;at(t,function(){st.className='st ok';stt.textContent='Order created · SO-10482'});
  t+=5200;at(t,function(){c1.classList.remove('show');c2.classList.remove('show')});t+=900;at(t,cycle)}
 cycle()}
runDemo();
})();
/* How it works: scroll drives the active step; clicking a step jumps to it */
(function(){var tr=document.querySelector('.howtrack');if(!tr)return;var lis=[].slice.call(tr.querySelectorAll('.hsteps>li')),pns=[].slice.call(tr.querySelectorAll('.pn')),cur=-1;
function set(i){if(i===cur)return;cur=i;lis.forEach(function(l,k){l.classList.toggle('on',k===i)});pns.forEach(function(p,k){p.classList.toggle('on',k===i)})}
function upd(){if(innerWidth<=980)return;var r=tr.getBoundingClientRect(),span=tr.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/span));set(Math.min(lis.length-1,Math.floor(p*lis.length*.999)))}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
lis.forEach(function(l,k){l.addEventListener('click',function(){if(innerWidth<=980)return;var span=tr.offsetHeight-innerHeight;scrollTo({top:tr.getBoundingClientRect().top+scrollY+span*((k+.5)/lis.length),behavior:'smooth'})})})})();

;(function(){var w=document.getElementById('cw'),d=document.getElementById('erpL');if(!w||!d)return;var L=JSON.parse(d.textContent),i=0,cur=w.firstElementChild;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function mk(x){var s=document.createElement('span');s.className='cn';s.innerHTML='<img src="assets/erp/pill-'+x[1]+'.png" style="width:'+x[2]+'em;height:'+x[3]+'em" alt=""><span>'+x[0]+'</span>';return s}
w.style.width=cur.offsetWidth+'px';setInterval(function(){i=(i+1)%L.length;var n=mk(L[i]);n.style.position='absolute';w.appendChild(n);var nw=n.offsetWidth;w.style.width=nw+'px';requestAnimationFrame(function(){requestAnimationFrame(function(){cur.classList.add('out');cur.classList.remove('on');n.style.position='';n.classList.add('on');var o=cur;setTimeout(function(){o.remove()},500);cur=n})})},1800)})();

/* nav-dd */
;(function(){var b=document.querySelector('.nav .mb'),m=document.getElementById('mnav');
if(b&&m){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',o?'false':'true');m.hidden=o});
m.addEventListener('click',function(e){if(e.target.closest('a')){b.setAttribute('aria-expanded','false');m.hidden=true}})}
var d=document.querySelector('.nav .dd'),t=d&&d.querySelector('.ddt');
if(d&&t){function st(v){t.setAttribute('aria-expanded',v)}d.addEventListener('mouseenter',function(){st('true')});d.addEventListener('mouseleave',function(){st('false')});d.addEventListener('focusin',function(){st('true')});d.addEventListener('focusout',function(e){if(!d.contains(e.relatedTarget))st('false')})}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(m&&!m.hidden){m.hidden=true;b.setAttribute('aria-expanded','false');b.focus()}if(d&&d.contains(document.activeElement))document.activeElement.blur()}})})();
