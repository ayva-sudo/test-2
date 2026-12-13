(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)return;
var st=document.getElementById('stage'),track=document.getElementById('hsT'),card=document.getElementById('hsC'),foot=document.querySelector('footer.foot');
function cl(x){return x<0?0:x>1?1:x}
var hold=0,pin=false,hH=0,fh=0,tuck=false;
function measure(){
 if(track){track.style.height='';st.classList.remove('pinned');hH=card.offsetHeight;
  pin=innerWidth>860&&hH<=innerHeight+4;
  if(pin){hold=Math.round(innerHeight*.5);track.style.height=(hH+hold)+'px';st.classList.add('pinned')}else hold=0}
 if(foot){document.body.classList.remove('tuck');st.style.marginBottom='';fh=foot.offsetHeight;
  tuck=fh<innerHeight*.9;if(tuck){st.style.marginBottom=fh+'px';document.body.classList.add('tuck')}}
 upd()}
function upd(){var y=scrollY;
 if(track){var p=pin?cl(y/hold):cl(y/(hH*.9));card.style.transform=p?'scale('+(1-.06*p).toFixed(4)+')':'';card.style.borderRadius=(26*p).toFixed(1)+'px'}
 if(tuck){var max=document.documentElement.scrollHeight-innerHeight,q=cl((y-(max-fh))/fh);st.style.transform=q?'scale('+(1-.04*q).toFixed(4)+')':'';st.style.borderRadius=(18*q).toFixed(1)+'px'}}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;upd()})}},{passive:true});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(measure,150)});
addEventListener('load',function(){setTimeout(measure,300)});measure();
})();
