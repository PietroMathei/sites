(function(){
try{if(navigator.webdriver||navigator.globalPrivacyControl||localStorage.getItem('sf_n'))return}catch(e){}
var id,Q=[],seg=0,ult=Date.now(),feito={},prim=true,p=location.pathname,q=new URLSearchParams(location.search);
try{id=sessionStorage.getItem('sf_s')}catch(e){}
if(!/^[0-9a-f]{16}$/.test(id||'')){id=[].map.call(crypto.getRandomValues(new Uint8Array(8)),function(b){return('0'+b.toString(16)).slice(-2)}).join('');try{sessionStorage.setItem('sf_s',id)}catch(e){}}
var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
var o=q.get('utm_source')||(ref&&ref!=location.hostname?ref:'direto'),c=q.get('utm_campaign')||'',d=matchMedia('(pointer:coarse)').matches?(Math.min(screen.width,screen.height)>=600?'tablet':'celular'):'computador';
function ev(k,x){Q.push([k,String(x).replace(/\s+/g,' ').trim().slice(0,80),Date.now()])}
function vai(){if(!Q.length&&!seg)return;var n=Date.now(),b=JSON.stringify({s:id,p:p,o:o,c:c,d:d,t:Math.min(seg,60),e:Q.splice(0,30).map(function(a){return[a[0],a[1],n-a[2]]})});seg=0;
 try{if(!navigator.sendBeacon||!navigator.sendBeacon('/api/v',new Blob([b],{type:'application/json'})))fetch('/api/v',{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:b}).catch(function(){})}catch(e){}}
ev('p',p);vai();
function nome(a){if(a.classList.contains('wa-float'))return'Bolinha do WhatsApp';if(a.id=='bolha')return'Bolha Premium';var b=a.matches('[role=checkbox]')&&a.querySelector('b');if(b)return(b.firstChild||b).textContent;return a.getAttribute('aria-label')||a.textContent.trim()||(a.querySelector('img')||{}).alt||a.getAttribute('href')||'botão'}
document.addEventListener('click',function(e){ult=Date.now();if(!e.isTrusted||!e.target.closest)return;var a=e.target.closest('a,button,summary,[role=checkbox]');if(!a)return;var t=nome(a);
 if(a.id=='go'){setTimeout(function(){var r=(document.getElementById('err')||{}).textContent;r?ev('x',r):ev('o','Enviou o pedido');vai()},0);return}
 if(/wa\.me|api\.whatsapp/.test(a.href||'')){ev('w',t);vai();return}
 if(a.matches('[role=checkbox]'))setTimeout(function(){ev('m',(a.getAttribute('aria-checked')=='true'?'Marcou: ':'Tirou: ')+t)},0);
 else ev(a.closest('#monte')?'m':'c',t);
 if(a.href)vai()},true);
var CAMPO={dom:'Endereço do site',cup:'Cupom','o-desc':'Descrição do negócio','o-ref':'Referências'};
document.addEventListener('input',function(e){ult=Date.now();var i=e.target.id;if(!CAMPO[i]||feito[i])return;feito[i]=1;ev('f',CAMPO[i])},true);
if('IntersectionObserver'in window){var rel={},io=new IntersectionObserver(function(es){es.forEach(function(x){var i=x.target.id;if(x.isIntersecting)rel[i]=setTimeout(function(){if(feito['s'+i])return;feito['s'+i]=1;ev('s',i);io.unobserve(x.target)},900);else clearTimeout(rel[i])})},{rootMargin:'-35% 0px -35% 0px'});[].forEach.call(document.querySelectorAll('section[id]'),function(s){io.observe(s)})}
['scroll','pointermove','keydown','touchstart'].forEach(function(n){addEventListener(n,function(){ult=Date.now()},{passive:true})});
var k=0;setInterval(function(){if(document.visibilityState!='visible'||Date.now()-ult>60000)return;seg++;k++;if(k%20==0||(Q.length&&k%3==0))vai()},1000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState=='hidden')vai()});addEventListener('pagehide',vai);
})();
