(function(){var b=document.querySelector(".box.sp");if(!b)return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var tx=0,ty=0,x=0,y=0,raf=0,auto=!matchMedia("(hover: hover) and (pointer: fine)").matches,t0=performance.now(),vis=true;
function sz(){return b.getBoundingClientRect()}
function tick(now){if(auto){if(!vis){raf=requestAnimationFrame(tick);return}var r=sz(),t=(now-t0)/1000;tx=r.width*(.5+.32*Math.sin(t*.45));ty=r.height*(.42+.26*Math.sin(t*.7+1))}
x+=(tx-x)*.12;y+=(ty-y)*.12;b.style.setProperty("--x",x.toFixed(1)+"px");b.style.setProperty("--y",y.toFixed(1)+"px");raf=requestAnimationFrame(tick)}
if(auto){if("IntersectionObserver" in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(b)}b.classList.add("on");var r0=sz();x=r0.width/2;y=r0.height/2;raf=requestAnimationFrame(tick);return}
b.addEventListener("mouseenter",function(e){var r=sz();x=tx=e.clientX-r.left;y=ty=e.clientY-r.top;b.classList.add("on");if(!raf)raf=requestAnimationFrame(tick)});
b.addEventListener("mousemove",function(e){var r=sz();tx=e.clientX-r.left;ty=e.clientY-r.top});
b.addEventListener("mouseleave",function(){b.classList.remove("on");setTimeout(function(){if(!b.classList.contains("on")){cancelAnimationFrame(raf);raf=0}},600)});
})();
/* labels-d */
(function(){var b=document.querySelector(".box.sp");if(!b)return;var ts=[].slice.call(b.querySelectorAll(".m .t")),ls=[].slice.call(b.querySelectorAll(".lbs .lb")),cur=-1;
function step(){var r=b.getBoundingClientRect(),on=b.classList.contains("on"),x=parseFloat(b.style.getPropertyValue("--x"))+r.left,y=parseFloat(b.style.getPropertyValue("--y"))+r.top,k=-1;
if(on&&!isNaN(x)&&r.bottom>0&&r.top<innerHeight){for(var i=0;i<ts.length;i++){var q=ts[i].getBoundingClientRect();if(x>=q.left&&x<q.right&&y>=q.top&&y<q.bottom){k=i;break}}}
if(k!==cur){if(cur>=0)ls[cur].classList.remove("on");if(k>=0)ls[k].classList.add("on");cur=k}requestAnimationFrame(step)}requestAnimationFrame(step)})();
