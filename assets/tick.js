/* Order-lines pill: live tick (13 Dec 2026). Starts at the published number (or the higher saved one),
   then adds 1-3 every 2-4 s with an odometer roll per changed digit. Reduced motion: plain text updates. */
(function(){
var old=document.querySelector(".ordx .cnt");if(!old)return;
var c=old.cloneNode(false);old.parentNode.replaceChild(c,old); /* detaches the old one-off count-up */
var base=+old.dataset.n||0,K="vt_olm",n=base;
try{var sv=+localStorage.getItem(K);if(sv>n)n=sv}catch(e){}
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var st=document.createElement("style");
st.textContent=".ordx .cnt{font-variant-numeric:tabular-nums;display:inline-flex;align-items:baseline}"+
".ordx .cnt .od{display:inline-block;height:1em;line-height:1;overflow:hidden;vertical-align:baseline;position:relative}"+
".ordx .cnt .od>i{display:block;font-style:normal;transition:transform .7s cubic-bezier(.2,.7,.2,1);will-change:transform}"+
".ordx .cnt .od>i>b{display:block;height:1em;line-height:1;font-weight:inherit}"+
".ordx .cnt .sep{display:inline-block;line-height:1}";
document.head.appendChild(st);
function fmt(v){return v.toLocaleString("en-US")}
function label(v){c.setAttribute("aria-label",fmt(v));var s=c.closest("section");if(s)s.setAttribute("aria-label",fmt(v)+" order lines matched")}
var cols=[];
function build(v){
 c.textContent="";cols=[];
 if(rm){c.textContent=fmt(v);label(v);return}
 var t=fmt(v);
 for(var k=0;k<t.length;k++){var ch=t[k];
  if(ch<"0"||ch>"9"){var sp=document.createElement("span");sp.className="sep";sp.textContent=ch;sp.setAttribute("aria-hidden","true");c.appendChild(sp);continue}
  var od=document.createElement("span");od.className="od";od.setAttribute("aria-hidden","true");
  var col=document.createElement("i");for(var d=0;d<10;d++){var b=document.createElement("b");b.textContent=d;col.appendChild(b)}
  col.style.transform="translateY(-"+ch+"em)";od.appendChild(col);c.appendChild(od);cols.push(col)}
 label(v)}
function set(v){
 var t=fmt(v);
 if(rm){c.textContent=t;label(v);return}
 var digits=t.replace(/\D/g,"");
 if(digits.length!==cols.length){build(v);return}
 for(var k=0;k<cols.length;k++)cols[k].style.transform="translateY(-"+digits[k]+"em)";
 label(v)}
build(n);
function step(){
 n+=1+Math.floor(Math.random()*3);set(n);
 try{localStorage.setItem(K,String(n))}catch(e){}
 setTimeout(step,2000+Math.random()*2000)}
setTimeout(step,2000+Math.random()*2000);
})();
