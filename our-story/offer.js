'use strict';
// One-time offer: The Animated Film for $157. Shown once per visitor. At launch the server must decide who gets this price.
(()=>{
const PREVIEW=true; // set to false at launch: then it really shows only once
const K='ourstory-offer',get=()=>{try{return localStorage.getItem(K)}catch{return null}};let mem=null;
const put=v=>{mem=v;try{localStorage.setItem(K,v)}catch{}};
const state=()=>mem||get();
window.offer={preview:PREVIEW,taken:()=>state()==='taken',seen:()=>!!state(),reset(){mem=null;try{localStorage.removeItem(K)}catch{}},
ask(done){
 if(document.querySelector('.offer[open]'))return;
 if(state()&&!PREVIEW){done(false);return}
 const d=document.createElement('dialog');d.className='offer';d.setAttribute('aria-labelledby','ofT');
 d.innerHTML='<div class="oimg"><img src="couple-drama.webp" width="1100" height="1113" alt=""></div><div class="obody"><p class="tag">One-time offer</p><h2 id="ofT">Last chance: get the full film for 20% off</h2><p>Your story as an animated film of up to two minutes, scene by scene, in your email within 24 hours.</p><p class="ofp"><s>$197</s> <strong>$157</strong></p><button type="button" class="btn" id="ofY">Get The Animated Film for $157</button><button type="button" class="ofn" id="ofN">Continue with The Trailer, $79</button><p class="fine">We only show this once.</p></div>';
 document.body.append(d);let r=false;
 const end=v=>{if(r)return;r=true;put(v?'taken':'no');d.close();setTimeout(()=>d.remove(),450);done(v)};
 d.querySelector('#ofY').onclick=()=>end(true);d.querySelector('#ofN').onclick=()=>end(false);
 d.addEventListener('cancel',e=>{e.preventDefault();end(false)});d.showModal();d.querySelector('#ofY').focus();
}};
})();
