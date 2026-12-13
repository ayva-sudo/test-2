(function(){var s=document.querySelectorAll(".a5.v4");if(!s.length)return;document.documentElement.classList.add("js");
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.18});s.forEach(function(x){io.observe(x)})}else s.forEach(function(x){x.classList.add("in")});
if(rm)return;var cs=[].map.call(s,function(x){return x.querySelector(".card")}),tk=0;
function up(){tk=0;var vh=innerHeight;cs.forEach(function(c){var t=c.parentNode.getBoundingClientRect().top+40,p=Math.min(1,Math.max(0,(vh-t)/(vh*.65)));p=1-Math.pow(1-p,3);
c.style.transform="scale("+(0.94+0.06*p).toFixed(4)+")";c.style.borderRadius=(40-20*p).toFixed(1)+"px"})}
addEventListener("scroll",function(){if(!tk){tk=requestAnimationFrame(up)}},{passive:true});addEventListener("resize",up);up()})();
(function(){var s=document.querySelectorAll(".a5v5");if(!s.length)return;document.documentElement.classList.add("js");
if(!("IntersectionObserver" in window)){s.forEach(function(x){x.classList.add("in")});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});s.forEach(function(x){io.observe(x)})})();