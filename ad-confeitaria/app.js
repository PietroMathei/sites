'use strict';
/* AD Confeitaria: cardápio, montador de bolo e pedido pelo WhatsApp */
const ZAP='5584991731049';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const el=(t,a={},...f)=>{const n=document.createElement(t);for(const k in a){if(k==='class')n.className=a[k];else if(k==='text')n.textContent=a[k];else if(k.startsWith('on'))n.addEventListener(k.slice(2),a[k]);else n.setAttribute(k,a[k])}n.append(...f);return n};
const rs=v=>'R$ '+v.toFixed(2).replace('.',',');
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FIMNATAL=new Date('2027-01-01T00:00:00-03:00'),natal=Date.now()<FIMNATAL;

/* ---------- dados do cardápio (Instagram e catálogo do WhatsApp, 25/12/2026) ---------- */
const S=(t,l,max=1,obr=true)=>({t,l,max,obr});
const DADOS=[
{id:'dia',n:'Delivery do dia',nota:'Terça a domingo, das 14h30 às 19h. Entrega em 30 a 40 minutos.',itens:[
 {id:'coxinha',n:'Coxinha rainha crocante',img:'f-cox',r:1,bg:'#f6b43c',d:'A mais crocante e desejada de São Miguel do Gostoso.',de:1,op:[S('Sabor',[['Frango com requeijão',9],['Carne de sol na nata',10],['Calabresa com mussarela',8]])]},
 {id:'combo1',n:'Combo 1',img:'s-cox',p:15,d:'15 mini salgados e refrigerante de 220 ml.'},
 {id:'combo2',n:'Combo 2',img:'s-bol',p:20,d:'20 mini salgados e refrigerante de 350 ml.'},
 {id:'porcao',n:'Porção de mini salgados',img:'s-med',p:12,d:'15 unidades.'},
 {id:'cookie',n:'Cookie recheado',img:'v-cookie',p:15,d:'Seis sabores.',op:[S('Sabor',['Kinder Bueno','Nutella','Maracujá','Kit Kat','Ovomaltine','Ferrero'])]},
 {id:'vulcao',n:'Vulcão baby',img:'v-vulcao',d:'Bolinho com cobertura escorrendo, em nove sabores.',de:1,op:[S('Sabor',[['Ninho com morango fresco',17],['Brigadeiro',16],['Ninho com Nutella',18],['Ovomaltine',18],['Ferrero',18],['Amendoim',16],['Ninho com geleia de morango',16],['Beijinho de coco',16],['Brigadeiro com morango fresco',17]])]},
 {id:'fatia',n:'Fatia de chocotone',img:'k-fatia',p:17,d:'Fatia recheada e coberta.',op:[S('Sabor',['Ninho com morango fresco','Ninho com Nutella','Brigadeiro com Ovomaltine','Ferrero','Brigadeiro com morango fresco','Doce de leite'])]},
 {id:'brownie',n:'Brownie de Nutella',img:'v-brownie',p:6,d:'Promoção do dia.'},
 {id:'minipudim',n:'Mini pudim',img:'r-pudim',r:1,bg:'#8a2f0c',p:8,d:'100 g.'}]},
{id:'sobremesas',n:'Sobremesas',enc:24,nota:natal?'Peça com pelo menos 24 horas. Este é o cardápio de fim de ano, disponível até 31 de dezembro.':'Peça com pelo menos 24 horas. A AD confirma no WhatsApp o que está disponível na semana.',itens:[
 {id:'travessa',n:'Morango cravejado na travessa',img:'r-trav',r:1,bg:'#6d0f2c',p:127,d:'Brigadeiro branco em camada dupla, morango fresco, casquinha de chocolate branco e caramelo do morango do amor. 1,4 kg, serve 12 pessoas.'},
 {id:'torta',n:'Torta cookie',img:'t-torta2',p:257,d:'Massa amanteigada com gotas de chocolate e recheio cremoso. 2,3 kg.',op:[S('Recheio',['Ninho com Nutella','Brigadeiro com Ovomaltine'])]},
 {id:'cheesecake',n:'Cheesecake',img:'t-garfo',p:150,d:'1,5 kg, serve de 12 a 15 pessoas.',op:[S('Sabor',['Banoffee','Limão','Maracujá','Oreo','Chocolate','Morango'])]},
 {id:'velvet',n:'Guirlanda red velvet',img:'t-velvet',p:117,d:'Massa red velvet, brigadeiro de leite Ninho, chocolates e morangos. Serve de 10 a 12 pessoas.'},
 {id:'guirbrownie',n:'Guirlanda de brownie',img:'t-guir',p:117,d:'1,3 kg, serve de 10 a 12 pessoas.'},
 {id:'pudim',n:'Pudim de leite',img:'r-pudim',r:1,bg:'#8a2f0c',p:57,d:'Lisinho, sem gelatina e sem amido de milho. 600 g, serve 8 pessoas.'},
 {id:'pave',n:'Pavê premium',img:'t-pave',p:97,d:'1,3 kg, serve de 10 a 12 pessoas.',op:[S('Sabor',['Ouro Branco','Kit Kat','Oreo','Ninho com Nutella','Ovomaltine','Dois Amores com morango'])]},
 {id:'abacaxi',n:'Delícia de abacaxi com coco',img:'t-abac',p:87,d:'Há 4 anos no cardápio. 1,2 kg, serve de 10 a 12 pessoas.'},
 {id:'empsal',n:'Empadão salgado',img:'t-empsal',p:97,d:'1,2 kg, serve de 10 a 12 pessoas.',op:[S('Sabor',['Carne de sol na nata','Frango com requeijão','Calabresa com queijo e mussarela','Caipira (frango com mussarela e milho)'])]},
 {id:'empdoc',n:'Empadão doce',img:'t-empdoc',p:67,d:'1 kg, serve de 8 a 10 pessoas.',op:[S('Sabor',['Leite condensado','Coco','Amendoim'])]}]},
{id:'festa',n:'Doces e salgados de festa',enc:48,nota:'Peça com pelo menos 48 horas. Doces de 15 g, na forminha e na caixinha.',itens:[
 {id:'cento',n:'Cento de doces gourmet',img:'d-brig',p:155,d:'100 unidades, até 2 sabores.',op:[S('Sabores',0,2)]},
 {id:'meio',n:'Meio cento de doces gourmet',img:'d-red',p:80,d:'50 unidades, 1 sabor.',op:[S('Sabor',0,1)]},
 {id:'csalg',n:'Cento de mini salgados',img:'s-cox',p:65,d:'100 unidades, até 2 sabores.',op:[S('Sabores',1,2)]},
 {id:'msalg',n:'Meio cento de mini salgados',img:'s-med',p:35,d:'50 unidades.',op:[S('Sabor',1,1)]},
 {id:'churros',n:'Cento de mini churros',img:'s-churros',p:75,d:'100 unidades.'}]},
{id:'chocotones',n:'Chocotones',enc:24,nota:natal?'Massa artesanal. Peça com pelo menos 24 horas, até 31 de dezembro.':'Massa artesanal. A AD confirma no WhatsApp se ainda tem.',itens:[
 {id:'crech',n:'Chocotone recheado',img:'k-aberto',p:77,d:'700 g, em dez sabores.',op:[S('Sabor',['Ninho com Nutella','Ferrero','Brigadeiro 50%','Ninho com geleia de morango','Ouro Branco','Kit Kat','Doce de leite','Oreo','Kinder Bueno','Maracujá']),S('Embalagem',[['Saquinho com laço',0],['Caixinha para presente',5]])]},
 {id:'cmor',n:'Chocotone de morango cravejado',img:'r-cmor',r:1,bg:'#6d0f2c',p:87,d:'Brigadeiro branco, morango fresco e o quebradinho do morango do amor. 800 g, serve de 10 a 12 pessoas.',op:[S('Embalagem',[['Saquinho com laço',0],['Caixinha para presente',5]])]},
 {id:'ctrad',n:'Chocotone tradicional',img:'k-mao',p:43,d:'Gotas de chocolate e casquinha de chocolate. 500 g.',op:[S('Embalagem',[['Saquinho com laço',0],['Caixinha para presente',5]])]},
 {id:'cmini',n:'Mini chocotone',img:'k-mini',de:1,p:12,min:5,faixa:q=>q>=20?10:q>=10?11:12,un:'a partir de 20',menor:10,d:'100 g, para lembrancinha. De 5 a 9, R$ 12 cada. De 10 a 19, R$ 11. De 20 em diante, R$ 10.',op:[S('Embalagem',[['Saquinho com lacinho e tag',0],['Caixinha',2.5]])]}]}
];
const DOCES=['Brigadeiro tradicional','Brigadeiro branco','Beijinho de coco','Amendoim','Confete','Oreo','Churros','Limão','Maracujá','Ferrero','Dois Amores','Ninho com Nutella','Bicho de pé'],SALG=['Coxinha de frango','Bolinha de calabresa com queijo','Medalhão de salsicha','Bolinha de carne de sol'];
const ITEM={};DADOS.forEach(c=>c.itens.forEach(i=>{i.enc=c.enc||0;(i.op||[]).forEach(o=>{if(o.l===0)o.l=DOCES;if(o.l===1)o.l=SALG;o.l=o.l.map(x=>Array.isArray(x)?x:[x,null])});ITEM[i.id]=i}));
const menor=i=>i.menor||(i.de&&i.op?Math.min(...i.op[0].l.map(x=>x[1])):i.p);

/* ---------- vitrine que rola ---------- */
const VIT=[
 {id:'torta',nm:'Cookie',img:'r-torta',w:950,h:584,bg:[205,135,62],nc:'#6a2410',t:'#3a0716',tx:'Torta cookie com recheio de Ninho com Nutella ou brigadeiro com Ovomaltine.',s:'2,3 kg'},
 {id:'cheesecake',nm:'Cheesecake',img:'r-cheese',w:880,h:649,bg:[214,222,150],nc:'#5e0b24',t:'#3a0716',tx:'Cheesecake de limão, maracujá, banoffee, Oreo, chocolate ou morango.',s:'Serve de 12 a 15 pessoas'},
 {id:'pudim',nm:'Pudim',img:'r-pudim',w:940,h:648,bg:[116,32,8],nc:'#f5b64a',t:'#ffeccd',tx:'Lisinho, cremoso, sem gelatina e sem amido de milho.',s:'Serve 8 pessoas'},
 {id:'cmor',nm:'Chocotone',img:'r-cmor',w:1000,h:702,bg:[242,168,170],nc:'#8d1030',t:'#3a0716',tx:'De morango cravejado, com brigadeiro branco e morango fresco.',s:'Serve de 10 a 12 pessoas'},
 {id:'velvet',nm:'Velvet',img:'r-velvet',w:1100,h:875,bg:[250,222,182],nc:'#7a1231',t:'#3a0716',tx:'Guirlanda red velvet com brigadeiro de leite Ninho.',s:'Serve de 10 a 12 pessoas'}];
const palco=$('#palco'),vit=$('#vitrine');
VIT.forEach((v,k)=>{const i=ITEM[v.id];v.n=el('div',{class:'it'},
 v.a=el('div',{class:'nm sc','aria-hidden':'true'},v.sp=el('span',{text:v.nm})),
 v.b=el('div',{class:'im'},el('img',{src:'img/'+v.img+'.webp',width:v.w,height:v.h,alt:i.n,loading:k?'lazy':'eager',decoding:'async'})),
 v.c=el('div',{class:'bx'},el('p',{text:v.tx}),el('p',{text:v.s})),
 v.d=el('div',{class:'pr'},el('b',{},el('small',{text:'R$'}),String(i.p)),el('button',{class:'bt v',type:'button',text:'Quero esse',onclick:()=>abre(i)})));
 v.a.style.color=v.nc;v.n.style.color=v.t;if(k===2){const q=$('.bt',v.d);q.className='bt o'}$('#itens').append(v.n)});
let TW=0,TH=0,LEN=0,pts=[];const tp=$('#tp'),an=$('#an'),ai=$('img',an);
function mede(){const r=$('.trilha').getBoundingClientRect();TW=r.width;TH=r.height;const y=TH*.66,a=TH*.2;$('#tsv').setAttribute('viewBox',`0 0 ${TW} ${TH}`);
 tp.setAttribute('d',`M${-40} ${y} C${TW*.14} ${y-a*1.6} ${TW*.2} ${y+a*1.5} ${TW*.36} ${y} S${TW*.55} ${y-a*1.7} ${TW*.66} ${y} S${TW*.86} ${y+a*1.6} ${TW+40} ${y-a}`);LEN=tp.getTotalLength();pts=[];for(let k=0;k<=160;k++){const p=tp.getPointAtLength(LEN*k/160);pts.push([p.x,p.y])}tp.style.strokeDasharray=LEN;alt=an.offsetHeight;const cel=innerWidth<821;VIT.forEach(v=>{v.a.style.fontSize='100px';const f=Math.min(innerHeight*(cel?.24:.44),innerWidth*(cel?.9:.88)/(v.sp.getBoundingClientRect().width/100));v.a.style.fontSize=f+'px'});vt=vit.offsetTop;vh=vit.offsetHeight;H=innerHeight;W=innerWidth;
 PX.forEach(o=>{o.y=o.e.getBoundingClientRect().top+scrollY-(o.v||0);o.h=o.e.offsetHeight});const q=$('#of').getBoundingClientRect();ofy=q.top+scrollY;ofh=q.height}
let alt=0,vt=0,vh=0,H=1,W=1,pv=0,vel=0,dir=1,ofy=0,ofh=1;
const PX=$$('[data-px]').map(e=>({e,k:+e.dataset.px,r:+(e.dataset.rot||0),v:0}));
const lis=$$('#of li'),topo=$('#topo');
function pinta(p){
 const i=cl(p)*(VIT.length-1),a=Math.min(VIT.length-2,Math.floor(i)),f=i-a,g=f*f*(3-2*f),A=VIT[a].bg,B=VIT[a+1].bg;
 palco.style.backgroundColor=`rgb(${A.map((x,k)=>Math.round(x+(B[k]-x)*g))})`;
 VIT.forEach((v,k)=>{const d=i-k,m=Math.abs(d);if(m>.98){v.n.style.visibility='hidden';return}v.n.style.visibility='visible';
  const e=Math.sign(d)*Math.pow(cl((m-.12)/.86),1.35),o=cl(1-(m-.14)*3.4);
  v.b.style.transform=`translate3d(${-e*W*.98}px,${Math.abs(e)*H*.05}px,0) rotate(${-e*62-d*5}deg) scale(${1-Math.abs(e)*.22})`;
  v.a.style.transform=`translate3d(0,${-e*H*.95}px,0)`;v.c.style.opacity=v.d.style.opacity=o;v.c.style.transform=v.d.style.transform=`translate3d(0,${-e*70}px,0)`;v.d.style.pointerEvents=o>.6?'auto':'none'});
 const u=.085+cl(p)*.75,q=u*160,n=Math.min(159,Math.floor(q)),P=pts[n],Q=pts[n+1],x=P[0]+(Q[0]-P[0])*(q-n),y=P[1]+(Q[1]-P[1])*(q-n),ang=Math.atan2(Q[1]-P[1],Q[0]-P[0])*57.3,pa=p*150;
 tp.style.strokeDashoffset=LEN*(1-u);const w=an.offsetWidth||90;
 an.style.transform=`translate3d(${x-w*.45}px,${y-alt+4-Math.abs(Math.sin(pa))*7}px,0) rotate(${ang*.5+Math.sin(pa)*4}deg)`;ai.style.transform=`scaleX(${dir})`}
let alvo=0,s=0,vivo=false,ult=0;
function passo(t){const dt=Math.min(50,t-ult||16);ult=t;const k=calmo?1:1-Math.exp(-dt/85),d=alvo-s;s+=Math.abs(d)<.3?d:d*k;
 const p=(s-vt)/(vh-H);if(p>-.25&&p<1.25){if(Math.abs(p-pv)>1e-5)dir+=((p>pv?1:-1)-dir)*.2;pv=p;pinta(p)}
 if(!calmo)PX.forEach(o=>{const c=(s+H*(o.y<H?0:.5)-(o.y<H?0:o.y+o.h/2));if(Math.abs(c)<H*1.6){o.v=c*o.k;o.e.style.transform=`translate3d(0,${o.v}px,0) rotate(${o.r*cl(c/H,-1,1)}deg)`}});
 const h=cl((s+H*.72-ofy)/(ofh+H*.12))*lis.length;lis.forEach((l,i)=>l.style.setProperty('--k',cl(h-i).toFixed(3)));
 topo.classList.toggle('f',s>vt+vh-90);const cr=s<vt-50?'':VIT[Math.round(cl(p)*(VIT.length-1))].t;if(cr!==topo.dataset.c){topo.dataset.c=cr;topo.style.color=cr}
 if(Math.abs(alvo-s)>.2)requestAnimationFrame(passo);else vivo=false}
function acorda(){alvo=scrollY;if(!vivo){vivo=true;ult=performance.now();requestAnimationFrame(passo)}}
addEventListener('scroll',acorda,{passive:true});let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{mede();s=scrollY-1;acorda()},120)});

/* ---------- aberto agora ---------- */
(function(){const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Fortaleza',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),g=k=>f.find(x=>x.type===k).value,m=(+g('hour')%24)*60+ +g('minute'),seg=g('weekday')==='Mon',st=$('#st'),x=$('span',st);
 if(Date.now()<new Date('2026-12-28T00:00:00-03:00')){x.textContent='O delivery volta no dia 28/12';return}
 if(!seg&&m>=870&&m<1140){st.classList.add('on');x.textContent='Aberto agora, até as 19h'}else x.textContent=seg?'Fechado hoje, abre terça às 14h30':m<870?'Abre hoje às 14h30':g('weekday')==='Sun'?'Fechado agora, abre terça às 14h30':'Fechado agora, abre amanhã às 14h30'})();
ITEM.coxinha.op[0].l.forEach(([n,p])=>$('#lp').append(el('li',{},el('span',{text:n}),el('b',{text:rs(p)}),el('button',{class:'mais',type:'button','aria-label':'Colocar coxinha de '+n+' no pedido',onclick:()=>poe({id:'coxinha',n:ITEM.coxinha.n,d:n,p,q:1,enc:0})}))));
[['combo1','15 mini salgados e refri de 220 ml'],['combo2','20 mini salgados e refri de 350 ml']].forEach(([id,d])=>{const i=ITEM[id];$('#lp').append(el('li',{},el('span',{},i.n,el('small',{text:d})),el('b',{text:rs(i.p)}),el('button',{class:'mais',type:'button','aria-label':'Colocar '+i.n+' no pedido',onclick:()=>poe({id,n:i.n,d:'',p:i.p,q:1,enc:0})})))});

/* ---------- cardápio ---------- */
const tabs=$('#tabs'),gr=$('#gr');
function mostra(k,rola){const c=DADOS[k];$$('button',tabs).forEach((b,i)=>{b.setAttribute('aria-selected',i===k);b.tabIndex=i===k?0:-1});$('#nota').textContent=c.nota;gr.style.setProperty('--n',{9:3,5:5}[c.itens.length]||4);gr.setAttribute('aria-labelledby','tab-'+c.id);
 gr.replaceChildren(...c.itens.map(i=>{const f=el('button',{class:'ft'+(i.r?' r':''),type:'button',tabindex:'-1','aria-hidden':'true',onclick:()=>abre(i)},el('img',{src:'img/'+i.img+'.webp',alt:'',loading:'lazy',decoding:'async'}));if(i.bg)f.style.background=i.bg;
  const v=el('b',{text:(rs(menor(i))).replace(',00','')});if(i.de)v.prepend(el('small',{text:'a partir de'}));
  return el('article',{class:'cd'},f,el('h3',{text:i.n}),el('p',{text:i.d}),el('div',{class:'pe'},v,el('button',{class:'bt v',type:'button','aria-label':(i.op?'Escolher ':'Colocar no pedido: ')+i.n,text:i.op?'Escolher':'Colocar',onclick:()=>abre(i)})))}));
 if(rola){const b=$$('button',tabs)[k];tabs.scrollTo({left:b.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2,behavior:calmo?'auto':'smooth'});const y=$('#cardapio .cab').getBoundingClientRect().bottom+scrollY-60;if(scrollY>y)scrollTo({top:y,behavior:'auto'})}mede()}
DADOS.forEach((c,k)=>tabs.append(el('button',{type:'button',role:'tab',id:'tab-'+c.id,'aria-controls':'gr',text:c.n,onclick:()=>mostra(k,1)})));
tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const b=$$('button',tabs),i=b.indexOf(document.activeElement);if(i<0)return;const n=(i+d+b.length)%b.length;mostra(n,1);b[n].focus()});

/* ---------- janela de escolha ---------- */
const esc=$('#esc'),bag=$('#bag');let at=null,qt=1;
function abrejan(d){d.showModal();document.documentElement.classList.add('trava')}
[esc,bag].forEach(d=>{d.addEventListener('close',()=>{if(!esc.open&&!bag.open)document.documentElement.classList.remove('trava')});d.addEventListener('click',e=>{if(e.target===d)d.close()});$('.fch',d).addEventListener('click',()=>d.close())});
function abre(i){at=i;qt=i.min||1;$('h3',esc).textContent=i.n;$('form>p',esc).textContent=i.d;const im=$('.ft img',esc),fx=$('.ft',esc);im.src='img/'+i.img+'.webp';fx.className='ft'+(i.r?' r':'');fx.style.background=i.bg||'';
 $('.ops',esc).replaceChildren(...(i.op||[]).map((o,k)=>el('fieldset',{},el('legend',{},o.t,...(o.max>1?[el('small',{text:'até '+o.max})]:[])),el('div',{class:'op'},...o.l.map(([n,p],j)=>{const c=el('input',{type:o.max>1?'checkbox':'radio',name:'o'+k,value:j});if(o.t==='Embalagem'&&!j)c.checked=true;c.addEventListener('change',()=>{if(o.max>1){const m=$$('input:checked',c.closest('fieldset'));if(m.length>o.max){m.find(x=>x!==c).checked=false}}$('.er',esc).textContent='';conta()});return el('label',{},c,el('span',{text:n+(p?(o.t==='Embalagem'?' (+ '+rs(p)+')':' · '+rs(p)):'')}))})))));
 $('.er',esc).textContent='';conta();abrejan(esc);esc.scrollTop=0;$('form',esc).scrollTop=0}
function escolha(){let p=at.faixa?at.faixa(qt):(at.p||0),d=[],falta=null;(at.op||[]).forEach((o,k)=>{const m=$$(`[name=o${k}]:checked`,esc).map(x=>o.l[+x.value]);if(!m.length&&o.obr&&!falta)falta=o.t;m.forEach(([n,v])=>{if(o.t==='Embalagem'){p+=v}else if(v)p=v});if(m.length)d.push(m.map(x=>x[0]).join(' e '))});return{p:p||menor(at),d:d.join(', '),falta}}
function conta(){const e=escolha();$('output',esc).textContent=qt;$('.pe2 .bt',esc).textContent='Colocar · '+rs(e.p*qt)}
$$('.qt button',esc).forEach((b,k)=>b.addEventListener('click',()=>{qt=cl(qt+(k?1:-1),at.min||1,200);conta()}));
$('form',esc).addEventListener('submit',e=>{e.preventDefault();const x=escolha();if(x.falta){$('.er',esc).textContent='Escolha: '+x.falta.toLowerCase()+'.';$('.er',esc).scrollIntoView({block:'nearest'});return}poe({id:at.id,n:at.n,d:x.d,p:x.p,q:qt,enc:at.enc});esc.close()});

/* ---------- montador ---------- */
const TAM=[[14,137,15],[16,167,20],[18,207,25],[20,267,35],[22,357,45],[24,417,55]],
MAS={Amanteigada:['#eec277','#d9a452'],Chocolate:['#5d2f19','#43200f'],Mesclada:['#e6b768','#6b3a20'],'Red Velvet':['#941a2b','#6e0f1d']},
REC={Amendoim:'#cf9a5b','Beijinho de coco':'#fbf5e6',Brigadeiro:'#4b2212',Ninho:'#fdf2cf','Delícia de abacaxi':'#f6d777',Maracujá:'#f0b02b','Doce de leite':'#b96a27','Mousse de morango':'#f38ea0','Mousse de maracujá':'#f8d978'},
PRE={'Morango fresco':'#d9222f',Nutella:'#53290f',Ovomaltine:'#a8652c',Oreo:'#2a2222','Kinder Bueno':'#e2b77d','Ouro Branco':'#fff1cf','Kit Kat':'#7b4021','Geleia de morango':'#b3122a','Geleia de maracujá':'#eba21c','Geleia de ameixa':'#4a1230'},
COR={Branco:'#fffaf0',Rosa:'#f6a5b6',Vermelho:'#c8263a',Azul:'#2f78b5',Verde:'#8fbf9a',Amarelo:'#f8d568',Lilás:'#bba3dc',Chocolate:'#6b3a22'};
const B={t:3,m:'Amanteigada',r:['Ninho','Mousse de morango'],e:[],c:'Rosa'};
const opc=(alvo,tipo,nome,lista,val,marc,ao)=>$(alvo).append(...lista.map((x,k)=>{const c=el('input',{type:tipo,name:nome,value:val(x,k)});c.checked=marc(x,k);c.addEventListener('change',()=>ao(c,x,k));return el('label',{},c,x.nodeType?x:el('span',{text:x}))}));
opc('#otam','radio','tam',TAM.map(t=>el('span',{},t[0]+' cm',el('small',{text:'até '+t[2]+' pessoas'}))),(x,k)=>k,(x,k)=>k===B.t,(c,x,k)=>{B.t=k;bolo()});
opc('#omas','radio','mas',Object.keys(MAS),x=>x,x=>x===B.m,(c,x)=>{B.m=x;bolo()});
opc('#orec','checkbox','rec',Object.keys(REC),x=>x,x=>B.r.includes(x),(c,x)=>{if(c.checked){B.r.push(x);if(B.r.length>2){const y=B.r.shift();$$('#orec input').find(i=>i.value===y).checked=false}}else B.r=B.r.filter(y=>y!==x);bolo()});
opc('#opre','checkbox','pre',Object.keys(PRE),x=>x,()=>false,(c,x)=>{if(c.checked)B.e.push(x);else B.e=B.e.filter(y=>y!==x);if(B.e.length>2){const y=B.e.shift();$$('#opre input').find(i=>i.value===y).checked=false}bolo()});
Object.entries(COR).forEach(([n,h])=>{const c=el('input',{type:'radio',name:'cor',value:n,'aria-label':n});c.checked=n===B.c;c.addEventListener('change',()=>{B.c=n;bolo()});const q=el('span',{title:n});q.style.setProperty('--c',h);$('#ocor').append(el('label',{},c,q))});
const NS='http://www.w3.org/2000/svg',sv=(t,a)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);return n};
const esc2=(h,k)=>{const n=parseInt(h.slice(1),16),f=c=>Math.round(cl(k<0?c*(1+k):c+(255-c)*k,0,255));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
let rAt=null,rAl=0,anb=0;
function bolo(){rAl=112+(TAM[B.t][0]-14)*8.8;const t=TAM[B.t],n=B.r.length;$('#crec').textContent=n===2?'2 escolhidos':n===1?'escolha mais 1':'escolha 2';
 $$('.rt').forEach(p=>p.replaceChildren(`Bolo de ${t[0]} cm`,el('br'),`até ${t[2]} pessoas`));$$('.rp').forEach(b=>b.textContent=rs(t[1]));
 if(rAt===null||calmo){rAt=rAl;des();return}cancelAnimationFrame(anb);const go=()=>{rAt+=(rAl-rAt)*.2;if(Math.abs(rAl-rAt)<.4)rAt=rAl;des();if(rAt!==rAl)anb=requestAnimationFrame(go)};go()}
function des(){const g=$('#bolo'),R=rAt,ry=R*.27,cx=300,H0=178,by=400,ty=by-H0,co=COR[B.c],o=[],a=.86,b=-.80;
 const P=(th,y,k=1)=>[cx+Math.sin(th)*R*k,y+Math.cos(th)*ry*k],C=[cx,ty],D=[cx,by],A1=P(-a,ty),A2=P(-a,by),B1=P(a,ty),B2=P(a,by),j=p=>p.map(x=>x.toFixed(1)).join(' ');
 const add=(t,x)=>{const n=sv(t,x);o.push(n);return n};let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const df=sv('defs',{});df.innerHTML='';const lg=sv('linearGradient',{id:'lb',x1:0,x2:1});[[0,-.24],[.16,.06],[.42,.12],[.75,-.05],[1,-.32]].forEach(([k,v])=>lg.append(sv('stop',{offset:k,'stop-color':esc2(co,v)})));df.append(lg);o.push(df);
 add('ellipse',{cx,cy:by+26,rx:R*1.36,ry:ry*1.5,fill:'#1a0008',opacity:.45});
 add('ellipse',{cx,cy:by+9,rx:R*1.24,ry:ry*1.27,fill:'#c89436'});add('ellipse',{cx,cy:by+2,rx:R*1.24,ry:ry*1.27,fill:'#fff6e6'});add('ellipse',{cx,cy:by+7,rx:R*1.05,ry:ry*1.05,fill:'#5e0b2430'});
 // lateral
 add('path',{d:`M${j([cx-R,ty])}V${by}A${R} ${ry} 0 0 0 ${j(A2)}L${j(A1)}A${R} ${ry} 0 0 1 ${j([cx-R,ty])}Z`,fill:'url(#lb)'});
 add('path',{d:`M${j([cx+R,ty])}V${by}A${R} ${ry} 0 0 1 ${j(B2)}L${j(B1)}A${R} ${ry} 0 0 0 ${j([cx+R,ty])}Z`,fill:'url(#lb)'});
 // miolo: cobertura, massa, recheio, massa, recheio, massa
 const r1=REC[B.r[0]]||'#f3dfc0',r2=REC[B.r[1]]||'#f3dfc0',L=[[0,.075,co,0],[.075,.28,0,1],[.28,.40,r1,2],[.40,.62,0,1],[.62,.74,r2,2],[.74,1,0,1]];
 [[A1,-.13],[B1,.04]].forEach(([E,sb],f)=>{const q=(u,v)=>[E[0]+(C[0]-E[0])*u,E[1]+(C[1]-E[1])*u+H0*v];
  L.forEach(([v0,v1,c,tp],k)=>{const M=MAS[B.m],bc=tp===1?(B.m==='Mesclada'&&k===3?M[1]:M[0]):c;let d=`M${j(q(0,v0))}`;const w=(u,v)=>{const z=q(u,v);return[z[0],z[1]+(tp===2||tp===1?Math.sin(u*17+k*2+f)*1.6:0)]};for(let i=1;i<=12;i++)d+='L'+j(w(i/12,v0));for(let i=12;i>=0;i--)d+='L'+j(w(i/12,v1));add('path',{d:d+'Z',fill:esc2(bc,sb)});
   if(tp===1){for(let i=0;i<34;i++){const z=q(.03+rn()*.95,v0+.02+rn()*(v1-v0-.04)),s=.8+rn()*2.5;add('ellipse',{cx:z[0].toFixed(1),cy:z[1].toFixed(1),rx:s.toFixed(1),ry:(s*.7).toFixed(1),fill:rn()>.45?esc2(M[1],sb-.05):esc2(M[0],.25),opacity:.55})}
    if(B.m==='Mesclada')for(let i=0;i<5;i++){const z=q(.12+i*.19+rn()*.06,(v0+v1)/2),y=q(.2+i*.19,(v0+v1)/2+.03);add('path',{d:`M${j(z)}q${8} ${-9} ${(y[0]-z[0]).toFixed(1)} ${(y[1]-z[1]).toFixed(1)}`,stroke:esc2(k===3?M[0]:M[1],sb),'stroke-width':7,fill:'none','stroke-linecap':'round',opacity:.85})}}
   if(tp===2){const x=B.e[k===2?0:1]||(B.e.length===1?B.e[0]:null);if(x){const n=8;for(let i=0;i<n;i++){const z=q((i+.5)/n,(v0+v1)/2+(rn()-.5)*.03);if(x.startsWith('Geleia'))add('ellipse',{cx:z[0],cy:z[1],rx:Math.abs(C[0]-E[0])/n*.72,ry:4.6,fill:esc2(PRE[x],sb)});else if(x==='Morango fresco'){add('ellipse',{cx:z[0],cy:z[1],rx:9,ry:9.500,fill:esc2(PRE[x],sb)});add('ellipse',{cx:z[0],cy:z[1]+1,rx:4,ry:5,fill:'#ffb9b4',opacity:.8})}else add('rect',{x:z[0]-6,y:z[1]-5,width:9+rn()*6,height:8+rn()*3,rx:2,fill:esc2(PRE[x],sb+rn()*.12),transform:`rotate(${(rn()*60-30).toFixed(0)} ${z[0].toFixed(1)} ${z[1].toFixed(1)})`})}}
    else for(let i=0;i<5;i++){const z=q(.1+rn()*.8,v0+.03);add('ellipse',{cx:z[0],cy:z[1],rx:9,ry:1.500,fill:'#fff',opacity:.28})}}})});
 add('path',{d:`M${j(C)}V${by}`,stroke:'#2a000a',opacity:.28,'stroke-width':2.500});
 // topo
 add('path',{d:`M${j(C)}L${j(A1)}A${R} ${ry} 0 1 1 ${j(B1)}Z`,fill:esc2(co,.16)});
 for(let i=1;i<4;i++)add('path',{d:`M${j(P(-a,ty,i*.23))}A${R*i*.23} ${ry*i*.23} 0 1 1 ${j(P(a,ty,i*.23))}`,fill:'none',stroke:esc2(co,-.1),'stroke-width':2,opacity:.5});
 // rosetas de chantininho
 const N=Math.round(9+R/16),W=[];for(let i=0;i<N;i++){const th=a+.12+(2*Math.PI-2*a-.24)*(i+.5)/N;W.push([th,...P(th,ty-6,.86)])}W.sort((x,y)=>x[2]-y[2]);
 W.forEach(([th,x,y],i)=>{const s=15+R*.045;add('ellipse',{cx:x,cy:y+5,rx:s,ry:s*.62,fill:esc2(co,-.17)});add('ellipse',{cx:x,cy:y-1,rx:s*.92,ry:s*.62,fill:esc2(co,.12)});add('ellipse',{cx:x-1,cy:y-s*.38,rx:s*.62,ry:s*.44,fill:esc2(co,.3)});add('path',{d:`M${x-s*.34} ${y-s*.5}q${s*.3} ${-s*.62} ${s*.5} ${-s*.12}q${-s*.02} ${s*.26} ${-s*.36} ${s*.16}`,fill:esc2(co,.52)});
  if(B.e.includes('Morango fresco')&&i%2===0){add('path',{d:`M${x-9} ${y-s*.62}q9 -9 18 0q1 13 -9 19q-10 -6 -9 -19Z`,fill:'#d6202e',transform:`rotate(${i%4?14:-12} ${x} ${y-s})`});add('path',{d:`M${x-8} ${y-s*.7}q8 -8 16 0q-4 3 -8 1q-4 2 -8 -1Z`,fill:'#4e8a35'})}});
 // granulado
 for(let i=0;i<26;i++){const th=a+.2+rn()*(2*Math.PI-2*a-.4),z=P(th,ty,Math.sqrt(rn())*.62);add('circle',{cx:z[0].toFixed(1),cy:z[1].toFixed(1),r:1.900,fill:'#e2a73d'})}
 // régua
 add('path',{d:`M${cx-R} 512H${cx+R}M${cx-R} 505V519M${cx+R} 505V519`,stroke:'#e9b24c','stroke-width':2,fill:'none'});const tt=add('text',{x:cx,y:543,'text-anchor':'middle',fill:'#ffe3a1','font-size':25,'font-weight':700,'font-family':'"Source Serif 4",serif'});tt.textContent=TAM[B.t][0]+' cm';
 g.replaceChildren(...o)}
$$('.addb').forEach(b=>b.addEventListener('click',()=>{if(B.r.length<2){aviso('Escolha 2 recheios para o bolo');$('#orec').scrollIntoView({block:'center',behavior:calmo?'auto':'smooth'});return}const t=TAM[B.t],tm=$('#tema').value.trim();
 poe({id:'bolo',n:`Bolo decorado de ${t[0]} cm`,d:`Massa ${B.m.toLowerCase()}, recheio de ${B.r.map(x=>x.toLowerCase()).join(' e ')}${B.e.length?'. Premium: '+B.e.join(' e ')+' (valor a consultar)':''}. Cobertura: ${B.c.toLowerCase()}${tm?'. Tema: '+tm:''}`,p:t[1],q:1,enc:48,pr:B.e.length>0})}));

/* ---------- galeria ---------- */
[['b-nuza',1000,1033,'Bolo rosa degradê com o nome Nuza'],['b-azul',1000,1615,'Alan segurando um bolo branco e azul'],['b-flor',900,1180,'Bolo branco de quatro andares com flores'],['b-verm',900,1277,'Bolo branco com pétalas vermelhas'],['b-alan',1000,1336,'Alan com um bolo de casamento com orquídeas'],['b-nu',900,1104,'Bolo de chocolate com morangos e laço branco'],['b-ouro',900,1196,'Bolo de dois andares com flores e faixa dourada'],['b-azul2',900,926,'Bolo azul e branco com topo dourado'],['b-praia',900,1316,'Bolo azul-claro com flores azuis']].forEach(([n,w,h,a])=>$('#fx').append(el('img',{src:'img/'+n+'.webp',width:w,height:h,alt:a,loading:'lazy',decoding:'async',draggable:'false'})));
(function(){const f=$('#fx');let d=0,x0=0,s0=0;f.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=1;x0=e.clientX;s0=f.scrollLeft;f.setPointerCapture(e.pointerId)});f.addEventListener('pointermove',e=>{if(d){f.classList.add('p');f.scrollLeft=s0-(e.clientX-x0)}});['pointerup','pointercancel'].forEach(n=>f.addEventListener(n,()=>{d=0;f.classList.remove('p')}))})();

/* ---------- pedido ---------- */
let PED=[];const CH='ad-pedido';
try{const x=JSON.parse(localStorage.getItem(CH)||'[]');if(Array.isArray(x))PED=x.filter(i=>i&&(i.id==='bolo'||ITEM[i.id])&&typeof i.d==='string'&&i.d.length<500).map(i=>{const q=cl(Math.round(Number(i.q))||1,1,200),p=Number(i.p);const o=i.id==='bolo'?TAM.map(t=>t[1]).includes(p)&&/^Bolo decorado de \d\d cm$/.test(i.n):p>=menor(ITEM[i.id])&&p<=300;return o?{id:i.id,n:i.id==='bolo'?i.n:ITEM[i.id].n,d:i.d,p,q,enc:i.id==='bolo'?48:ITEM[i.id].enc,pr:!!i.pr}:null}).filter(Boolean)}catch(e){}
const guarda=()=>{try{localStorage.setItem(CH,JSON.stringify(PED))}catch(e){}$('#qtd').textContent=PED.reduce((a,i)=>a+i.q,0)};
let ot;function aviso(t){const o=$('#oi');o.textContent=t;o.classList.add('on');clearTimeout(ot);ot=setTimeout(()=>o.classList.remove('on'),2300)}
function reprec(i){const m=ITEM[i.id];if(m&&m.faixa){const cx=i.d.includes('Caixinha')?2.5:0;i.p=m.faixa(i.q)+cx}}
function poe(i){const j=PED.find(x=>x.id===i.id&&x.d===i.d);if(j){j.q=Math.min(200,j.q+i.q);reprec(j)}else PED.push(i);guarda();aviso(i.n+' no pedido')}
const F={nome:'',data:'',modo:'Entrega',end:'',obs:''};
function campo(k,rot,a={},area){const c=el(area?'textarea':'input',{...a,name:k});c.value=F[k];c.addEventListener('input',()=>{F[k]=c.value;if(k==='data')prazo()});return el('label',{},rot,c)}
const minH=()=>Math.max(0,...PED.map(i=>i.enc));
function dataMin(h){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Fortaleza'}).format(new Date(Date.now()+h*36e5))}
function prazo(){const e=$('#pz');if(!e)return;const h=minH();const fa=natal&&F.data>'2026-12-31'&&PED.some(i=>i.enc===24);e.textContent=fa?'O cardápio de fim de ano vai até 31/12. A AD confirma se ainda consegue fazer.':F.data&&F.data<dataMin(h)?`Falta menos de ${h} horas. A AD vai conferir se consegue encaixar.`:`Peça com pelo menos ${h} horas.`}
function abrebag(){desenha();abrejan(bag)}
function desenha(){const t=PED.reduce((a,i)=>a+i.p*i.q,0),h=minH(),x=$('#its'),f=$('#fim');
 if(!PED.length){x.replaceChildren(el('div',{class:'vz'},el('img',{src:'img/f-amor.webp',width:520,height:606,alt:''}),el('p',{text:'Ainda não tem nada aqui. A formiga está esperando.'})));f.replaceChildren(el('button',{class:'bt v',type:'button',text:'Ver o cardápio',onclick:()=>{bag.close();$('#cardapio').scrollIntoView()}}));return}
 const enc=PED.filter(i=>i.enc).reduce((a,i)=>a+i.p*i.q,0);
 const fm=el('div',{class:'fm'},campo('nome','Seu nome',{autocomplete:'name',maxlength:60}));
 if(h){fm.append(campo('data','Para quando?',{type:'date',min:dataMin(0)}),el('p',{class:'av2',id:'pz'}))}
 fm.append(el('div',{class:'op',role:'radiogroup','aria-label':'Entrega ou retirada'},...['Entrega','Retirada'].map(m=>{const c=el('input',{type:'radio',name:'modo',value:m});c.checked=F.modo===m;c.addEventListener('change',()=>{F.modo=m;desenha()});return el('label',{},c,el('span',{text:m}))})));
 if(F.modo==='Entrega')fm.append(campo('end','Endereço em São Miguel do Gostoso',{autocomplete:'street-address',maxlength:160}));
 fm.append(campo('obs','Quer avisar algo?',{maxlength:200}));
 x.replaceChildren(...PED.map((i,k)=>{const mn=(ITEM[i.id]||{}).min||1;const q=el('div',{class:'qt'},el('button',{type:'button','aria-label':'Diminuir '+i.n,text:'−',onclick:()=>{if(i.q>mn){i.q--;reprec(i)}else PED.splice(k,1);guarda();desenha()}}),el('output',{text:i.q}),el('button',{type:'button','aria-label':'Aumentar '+i.n,text:'+',onclick:()=>{i.q=Math.min(200,i.q+1);reprec(i);guarda();desenha()}}));
  return el('div',{class:'li'},el('div',{},el('h4',{text:i.n}),el('p',{text:i.d}),q),el('b',{text:rs(i.p*i.q)}))}),fm);
 const txt=[];if(enc)txt.push(`Sinal de 50% das encomendas: ${rs(enc/2)}.`);if(PED.some(i=>i.pr))txt.push('Recheio premium é cobrado à parte.');if(F.modo==='Entrega')txt.push(!enc&&t<20?'Pedido abaixo de R$ 20 tem taxa de R$ 1.':'Taxa de entrega a confirmar.');
 f.replaceChildren(el('div',{class:'tt'},el('span',{text:'Total'}),el('b',{text:rs(t)})),el('p',{class:'av2',text:txt.join(' ')}),el('button',{class:'bt v',type:'button',id:'mandar',text:'Mandar no WhatsApp',onclick:manda}));prazo()}
function texto(){const t=PED.reduce((a,i)=>a+i.p*i.q,0),L=['Oi, AD! Quero fazer um pedido pelo site:',''];PED.forEach(i=>L.push(`• ${i.q}x ${i.n}${i.d?' ('+i.d+')':''}: ${rs(i.p*i.q)}`));L.push('',`Total: ${rs(t)}`);
 if(F.nome.trim())L.push('Nome: '+F.nome.trim());if(minH()&&F.data)L.push('Para: '+F.data.split('-').reverse().join('/'));L.push(F.modo==='Entrega'?'Entrega: '+(F.end.trim()||'vou mandar o endereço'):'Vou retirar');if(F.obs.trim())L.push('Obs.: '+F.obs.trim());return L.join('\n')}
function manda(){if(minH()&&!F.data){aviso('Escolha para quando é a encomenda');const d=$('#bag [name=data]');d.focus();d.scrollIntoView({block:'center'});return}
 open('https://wa.me/'+ZAP+'?text='+encodeURIComponent(texto()),'_blank','noopener')}
$('#abrebag').addEventListener('click',abrebag);

/* ---------- começo ---------- */
bolo();mostra(0);guarda();mede();s=scrollY;alvo=s;vivo=true;requestAnimationFrame(passo);
const pronto=()=>document.documentElement.classList.add('pronto');
Promise.race([Promise.all([document.fonts.load('40px Norican'),$('.hero .prod img').decode().catch(()=>0)]),new Promise(r=>setTimeout(r,1500))]).then(()=>{pronto();mede();acorda()});
addEventListener('load',()=>{mede();s=scrollY-1;acorda()});if('ResizeObserver' in window)new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{mede();acorda()},150)}).observe(document.body);
