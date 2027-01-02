'use strict';
(()=>{
const $=i=>document.getElementById(i),KEY='ourstory';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{}};
const str=v=>typeof v==='string'?v.slice(0,14):'';
const a=$('a'),b=$('b'),box=$('names'),sp=box.firstElementChild;
const nm=()=>[a.value.trim()||'Jack',b.value.trim()||'Emma'];
function fit(){sp.style.fontSize='100px';const w=sp.offsetWidth||1,m=innerWidth<=640;sp.style.fontSize=Math.min(m?96:210,(box.clientWidth*(m?.93:.9))/w*100)+'px'}
function names(){const [x,y]=nm();sp.textContent=x+' & '+y;$('pby').textContent=`a love story by ${x}, for ${y}`;fit()}
const old=read();a.value=str(old.you);b.value=str(old.her);
for(const e of[a,b])e.addEventListener('input',()=>{const d=read();d.you=a.value.trim();d.her=b.value.trim();save(d);names()});
addEventListener('resize',fit);names();document.fonts?.ready.then(fit);
$('start').addEventListener('submit',e=>{e.preventDefault();location.href='create.html'});
$('cT').addEventListener('click',e=>{if(offer.seen()&&!offer.preview)return;e.preventDefault();offer.ask(y=>{location.href='create.html?plan='+(y?'film':'trailer')})});
// days left, counted in the visitor's own calendar
{const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),v=new Date(2027,1,14),d=Math.round((v-t)/864e5);
 if(d>1){$('days').textContent=`${d} days until Valentine’s Day.`;$('left').textContent=`You have ${d} days. You already know how it starts.`}else if(d===1)$('days').textContent='Valentine’s Day is tomorrow.'}
// film
const f=$('film'),cues=[...document.querySelectorAll('#cues button')];
function go(t){f.controls=true;$('play').hidden=true;const s=()=>{if(t!=null)f.currentTime=t;f.play().catch(()=>{})};if(f.readyState>0)s();else{f.addEventListener('loadedmetadata',s,{once:true});f.preload='auto';f.load()}}
$('play').onclick=()=>{go(null);f.focus()};
for(const c of cues)c.onclick=()=>{go(+c.dataset.t);if(innerWidth<900)$('screen').scrollIntoView({block:'center'})};
f.addEventListener('timeupdate',()=>{let k=-1;cues.forEach((c,i)=>{if(f.currentTime>=+c.dataset.t-.1)k=i});cues.forEach((c,i)=>c.classList.toggle('on',i===k&&!f.ended))});
// moods
const M={drama:['The Wrong Coffee','Five years. One secret. And a cup of coffee that was never hers.'],comedy:['Not Your Latte','He ordered a latte. He got a girlfriend. He would still like the latte.'],epic:['The Name on the Cup','One name was called. One hand reached out. And nothing was ever the same.']};
function mood(m){$('moods').dataset.m=m;$('ptitle').textContent=M[m][0];$('line').textContent=M[m][1];$('pimg').src=`couple-${m}.webp`;document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===m))}
document.querySelectorAll('.tabs button').forEach(x=>x.onclick=()=>{mood(x.dataset.m);const d=read();d.mood=x.dataset.m;save(d)});mood('drama');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm){for(const m in M)new Image().src=`couple-${m}.webp`;
 const E='cubic-bezier(.16,1,.3,1)';
 document.querySelectorAll('.tabs button').forEach(x=>x.addEventListener('click',()=>{$('pimg').animate([{opacity:0,transform:'translateY(36px) scale(.97)'},{opacity:1,transform:'none'}],{duration:650,easing:E});for(const i of['line','ptitle'])$(i).animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,easing:E})}));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>{e.target.classList.remove('rv','in');e.target.style.transitionDelay=''},1400)}}),{rootMargin:'0px 0px -8%'});
  document.querySelectorAll('.screen,.told,.say,.moods .poster,.how h2,.how li,.plans h2,.pl,.faq h2,.faq details,.last>div').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)return;e.classList.add('rv');e.style.transitionDelay=Math.min([...e.parentNode.children].indexOf(e),5)*70+'ms';io.observe(e)})}}
})();
