(function(){
var ACC='#FFD93B';
var st={open:true,sales:0,bump:false,step:1};
var $=function(id){return document.getElementById(id)};
function render(){
  var o=st.open, coins=Math.min(2+st.sales,6);
  $('signBg').setAttribute('fill', o?'#1B1A10':ACC);
  $('signTitle').setAttribute('fill', o?ACC:'#1B1A10');
  $('signText').setAttribute('fill', o?'#FFFFFF':'#1B1A10');
  $('signText').textContent=o?'OPEN':'CLOSED';
  $('flipBtn').textContent='Sign: '+(o?'open':'closed');
  $('flipBtn').setAttribute('aria-pressed', o?'true':'false');
  $('cups').style.transform='translateY('+(st.bump?-6:0)+'px)';
  for(var i=1;i<=6;i++){var c=$('coin'+i);c.style.opacity=coins>=i?1:0;c.style.transform='translateY('+(coins>=i?0:-18)+'px)';}
  var m;
  if(!o) m='The sign says closed. Flip it to open the stand.';
  else if(st.sales===0) m='Tap a cup or the pitcher to make your first sale.';
  else if(st.sales===1) m="First customer! That's how every business starts.";
  else if(st.sales<6) m='Word is spreading. Keep selling.';
  else m='Business is booming. Ready to build a real one? Join #lemonade.';
  $('standMsg').textContent=m;
  $('salesLine').textContent='SALES '+st.sales+' \u00b7 COINS '+coins;
  $('progressText').textContent=st.step===0?'TAP A STEP TO TRACK YOUR PROGRESS':'PROGRESS: STEP '+st.step+' OF 4 \u00b7 TAP A STEP TO CHANGE IT';
  for(var j=1;j<=4;j++){
    var b=$('step'+j);
    b.style.background=st.step>=j?ACC:'#FFFFFF';
    b.setAttribute('aria-pressed', st.step>=j?'true':'false');
    document.querySelector('[data-tick="'+j+'"]').style.display=st.step>=j?'':'none';
  }
}
function sell(){
  if(!st.open) return;
  st.sales++; st.bump=true; render();
  setTimeout(function(){st.bump=false;render();},150);
}
function flip(){st.open=!st.open;render();}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-act],[data-step]'); if(!t) return;
  if(t.dataset.act==='sell') sell();
  else if(t.dataset.act==='flip') flip();
  else if(t.dataset.step){var n=+t.dataset.step; st.step=st.step===n?n-1:n; render();}
});
// keyboard access for the SVG hotspots
['sign','pitcher','cups'].forEach(function(id){
  var g=$(id); g.setAttribute('tabindex','0'); g.setAttribute('role','button');
  g.setAttribute('aria-label', id==='sign'?'Flip the open/closed sign':'Sell a cup');
  g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();g.dataset.act==='flip'?flip():sell();}});
});
render();
})();

// Header: shadow once you scroll, and highlight the section you're reading
(function(){
var head=document.querySelector('.site-head');
var links=[].slice.call(document.querySelectorAll('.nav-link'));
function onScroll(){head.classList.toggle('scrolled',window.scrollY>8);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(!('IntersectionObserver' in window)) return;
var byId={};links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)byId[s.id]=a;});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('active');a.removeAttribute('aria-current');});var a=byId[e.target.id];if(a){a.classList.add('active');a.setAttribute('aria-current','true');}}});},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(byId).forEach(function(id){io.observe(document.getElementById(id));});
})();
