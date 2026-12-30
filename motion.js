(()=>{
const $=selector=>document.querySelector(selector);
const all=selector=>Array.from(document.querySelectorAll(selector));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ{}<>_+0123456789';
const timers=new WeakMap();
function scramble(node,ms=460){
 if(reduce.matches||node.children.length)return;
 const final=node.dataset.final||node.textContent;
 node.dataset.final=final;
 node.setAttribute('aria-label',final);
 clearInterval(timers.get(node));
 const start=performance.now();
 const timer=setInterval(()=>{
   const t=(performance.now()-start)/ms;
   if(t>=1||!node.isConnected||reduce.matches){clearInterval(timer);node.textContent=final;return}
   node.textContent=Array.from(final,(c,i)=>i<final.length*t||!/[a-z0-9]/i.test(c)?c:chars[Math.floor(Math.random()*chars.length)]).join('');
 },40);
 timers.set(node,timer);
}
all('header>*,.columns li,.entries>*,.frames button,.essay>*').forEach((el,i)=>el.style.setProperty('--delay',Math.min(520,i*48)+'ms'));
all('.intro,.sub h1,.home,nav a,.entries a,.columns h2,.switch button').forEach((el,i)=>setTimeout(()=>scramble(el,el.matches('.p-lists h1')?1800:el.matches('.intro,.sub h1')?1050:500),i*50));
all('a,.intro,.switch button,.p-lists h1').forEach(el=>{
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')scramble(el)});
 el.addEventListener('focus',()=>scramble(el));
});
if(!$('.frames'))return;
const photos=all('.frames button'), deck=$('.deck');
let index=0, touch=null;
const cards=photos.map(button=>deck.appendChild(button.querySelector('img').cloneNode()));
function turn(delta){
 index=(index+delta+photos.length)%photos.length;
 cards.forEach((card,i)=>{
  const n=(i+photos.length-index)%photos.length;
  card.style.zIndex=photos.length-n;
  card.setAttribute('aria-hidden',String(n!==0));
  card.hidden=n>=3;card.style.transform=['rotate(-2deg)','translateX(10%) rotate(8deg) scale(.96)','translateX(-10%) rotate(-9deg) scale(.92)'][n%3];
 });
 const caption=$('#caption');
 caption.dataset.final=String(index+1).padStart(3,'0')+' / '+photos[index].dataset.caption;
 caption.textContent=caption.dataset.final;
 scramble(caption,350);
}
function mode(stack){
 $('.frames').hidden=stack;
 $('.viewer').hidden=!stack;
 $('#stack').setAttribute('aria-pressed',String(stack));
 $('#grid').setAttribute('aria-pressed',String(!stack));
 if(stack)turn(0);
}
photos.forEach((button,i)=>button.onclick=()=>{index=i;mode(true);$('#next').focus({preventScroll:true})});
$('#grid').onclick=()=>mode(false);
$('#stack').onclick=()=>mode(true);
$('#prev').onclick=()=>turn(-1);
$('#next').onclick=()=>turn(1);
deck.onpointerdown=e=>touch=e.clientX;
deck.onpointercancel=()=>touch=null;
deck.onpointerup=e=>{if(touch!==null)turn(e.clientX-touch>35?-1:1);touch=null};
document.addEventListener('keydown',e=>{
 if($('.viewer').hidden)return;
 if(e.key==='ArrowLeft')turn(-1);
 if(e.key==='ArrowRight')turn(1);
 if(e.key==='Escape'){mode(false);photos[index].focus()}
});
const clock=()=>{$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata'})+' IST'};
clock();setInterval(clock,1000);
})();
