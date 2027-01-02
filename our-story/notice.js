'use strict';
// First-visit notice. The refund rule is also shown, and accepted, right before payment.
(()=>{
const K='ourstory-ok';let ok=null;try{ok=localStorage.getItem(K)}catch{}
if(ok)return;
const d=document.createElement('section');d.className='note';d.setAttribute('aria-label','Site notice');
d.innerHTML='<p><b>Before you start</b>We save your answers in this browser so you don’t lose them. By continuing you accept our <a href="policies.html#privacy">privacy</a> and <a href="policies.html#refunds">delivery and refund</a> rules.</p><button type="button" class="btn">Accept</button>';
d.querySelector('button').onclick=()=>{try{localStorage.setItem(K,'1')}catch{}d.classList.add('bye');setTimeout(()=>d.remove(),350)};
document.body.append(d);
})();
