/* Site Pronto pra Vender: le um modelo, aplica as edicoes e exporta o site final.
   Estado (st): n nome, logo, z whatsapp, cid cidade, site endereco, t textos, f fotos,
   it itens, h horarios, o perguntas, c cores, op opcoes dos modelos 3D, s secoes escondidas */
const Modelo=(()=>{
const BASE=new URL('modelos/',document.baseURI).href,guarda={};
const url=id=>BASE+(id.includes('-')?id+'.html':id+'/index.html');
const tipo=id=>!id.includes('-')?'especial':id.endsWith('-premium')?'premium':'padrao';
const pega=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('Arquivo não encontrado: '+u);return r};
const carrega=async id=>guarda[id]??=await(await pega(url(id))).text();
const real=v=>v===0?'Grátis':'R$ '+(+v).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fone=v=>{const d=(v||'').replace(/\D/g,'');return d.length==10||d.length==11?'55'+d:d.length>11?d:''};
const json=o=>JSON.stringify(o).replace(/</g,'\\u003c').replace(/\u2028|\u2029/g,'');

/* ---------- textos editaveis, sempre na mesma ordem ---------- */
const FORA='script,style,svg,canvas,nav,input,textarea,select,#mod,#kb,.sl,[data-n],.li,.site .fx,.site table,.cred,.av,#mov,.op,.am,.sabs,.cores,#pk,#eds,#pecas,#tams,#topo .n,#nm,#cn,#pt,#fase,#kg,#en,#lv,#v,#nn,#qual,.qual,#falta,#tot,#ln,.ab[data-h],[data-t]';
function grupo(el){const c=[...el.children];return c.length>1&&/^(H1|H2|P|DIV)$/.test(el.tagName)&&c.every(x=>x.tagName=='SPAN'&&x.children.length<2&&!/\s/.test(x.textContent))&&[...el.childNodes].every(n=>n.nodeType==1||!n.data.trim())}
function textos(doc){const L=[],anda=el=>{if(el.matches(FORA))return;if(grupo(el)){const letras=![...el.childNodes].some(n=>n.nodeType==3&&/\s/.test(n.data));L.push({g:el,letras,el,v:[...el.children].map(x=>x.textContent).join(letras?'':' ')});return}
 for(const n of[...el.childNodes]){if(n.nodeType==3){const v=n.data.replace(/\s+/g,' ').trim();if(/[\p{L}\d]/u.test(v))L.push({no:n,el,v})}else if(n.nodeType==1)anda(n)}};
 const r=doc.querySelector('.site');if(r)[...r.children].forEach(anda);else doc.querySelectorAll('body>header,body>main').forEach(anda);return L}
function poe(u,v){if(u.g){const p=v.trim().split(u.letras?'':/\s+/),m=u.g.firstElementChild,nv=p.flatMap((w,i)=>{const e=m.cloneNode(true);let f=e;while(f.firstElementChild)f=f.firstElementChild;f.textContent=w;(e.style.getPropertyValue('--i')!==''?e:f).style.setProperty('--i',i);return u.letras?[e]:[e,' ']});u.g.replaceChildren(...nv)}
 else{const a=/^\s/.test(u.no.data)?' ':'',b=/\s$/.test(u.no.data)?' ':'';u.no.data=a+v+b}}
const fotos=doc=>[...doc.querySelectorAll('.site img,body>main img')].filter(i=>!i.closest('.li,#mod')&&!i.matches('.reserva,.logo'));
const maior=s=>Math.max(1,...s.split(/\s+/).map(w=>w.length));

/* ---------- horarios ---------- */
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
function faixas(s){const r=[];for(const m of(s||'').matchAll(/(\d{1,2})(?:[h:](\d{2})?)?\s*(?:às|as|até|a|-)\s*(\d{1,2})(?:[h:](\d{2})?)?/gi)){const a=+m[1]+(+m[2]||0)/60,b=+m[3]+(+m[4]||0)/60;if(b>a&&b<=24)r.push([a,b])}return r}
function tabela(h){const O=[1,2,3,4,5,6,0],g=[];O.forEach(d=>{const v=(h[d]||'Fechado').trim()||'Fechado',u=g[g.length-1];u&&u.v==v?u.d.push(d):g.push({v,d:[d]})});return g.map(x=>{const a=DIAS[x.d[0]],b=DIAS[x.d[x.d.length-1]];return{d:x.d.join(','),n:x.d.length==1?a:x.d.length==2?a+' e '+b.toLowerCase():a+' a '+b.toLowerCase(),v:x.v}})}

/* ---------- o que o modelo traz de fabrica ---------- */
function cenas(doc){const css=[...doc.querySelectorAll('style')].map(s=>s.textContent).join('');return[...css.matchAll(/\[data-cena=([\w-]+)\]\{--fundo:(#\w+);--tinta:(#\w+)/g)].map(m=>({id:m[1],f:m[2],t:m[3]}))}
function nomeCena(doc,id){const F={topo:'Abertura',pedido:'Pedido',fim:'Final'};if(F[id])return F[id];const s=doc.getElementById(id);const h=s&&(s.querySelector('h2')||s.querySelector('p,.n'));return h?h.textContent.trim().split(/[.!?]/)[0].slice(0,34):id}
async function padrao(id){const doc=new DOMParser().parseFromString(await carrega(id),'text/html'),tp=tipo(id),T=textos(doc),P={id,tipo:tp,nome:tp=='especial'?doc.title:doc.querySelector('[data-n]').textContent};
 P.textos=T.map((u,i)=>{const s=u.el.closest('section,header,.he'),h=s&&s.querySelector('h2');return{i,v:u.v,sec:!s||s.matches('header,.he,#topo')?'Abertura':(h?h.textContent:nomeCena(doc,s.id)).trim().replace(/\s+/g,' '),r:u.el.closest('.btn,.b')?'Botão':u.el.closest('h1')?'Título principal':u.el.closest('h2,h3,.h1')?'Título':u.el.closest('.lb,label')?'Pergunta':'Texto'}});
 const e=P.textos.find(t=>/^Rua do Exemplo/.test(t.v));P.end=e?e.i:-1;
 P.fotos=fotos(doc).map((f,i)=>({i,v:f.getAttribute('src'),alt:f.alt}));
 if(tp=='padrao'){const D=JSON.parse(doc.getElementById('dd').textContent),li=[...doc.querySelectorAll('.li>div')],sec=[...doc.querySelectorAll('main>section')],S=doc.querySelector('.site').style;
  P.itens=D.i.map((x,k)=>[x[0],x[1],x[2]===''?null:x[2],li[k]&&li[k].querySelector('img')?.getAttribute('src')||x[3]||'']);P.comFoto=!!doc.querySelector('.li img')||D.m=='pedido'&&D.p>0;P.comPreco=D.i.some(x=>x[2]!=='');
  const tr=[...doc.querySelectorAll('tr[data-d]')];P.horario=tr.length?DIAS.map((_,d)=>{const r=tr.find(r=>r.dataset.d.split(',').includes(''+d));return r?r.cells[1].textContent.trim():'Fechado'}):null;
  P.perguntas=D.p>0&&D.m=='orcamento'?D.o:null;
  P.secoes=sec.map((s,i)=>({i,n:(s.querySelector('h2')||s).textContent.trim().slice(0,46),demo:!!s.querySelector('#kb,#fid'),fixa:s.id=='contato'}));
  P.cores=Object.fromEntries(['bg','ink','ac','ai','dk','dl'].map(k=>[k,S.getPropertyValue('--'+k).trim()]))}
 if(tp=='premium')P.cenas=cenas(doc).map(c=>({...c,n:nomeCena(doc,c.id)}));
 return P}

/* ---------- aplica ---------- */
const lum=h=>{h=h.replace('#','');if(h.length==3)h=h.replace(/./g,'$&$&');const[r,g,b]=[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const contraste=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const legivel=(fundo,quer)=>quer&&contraste(fundo,quer)>=4.5?quer:contraste(fundo,'#ffffff')>=contraste(fundo,'#141210')?'#ffffff':'#141210';
function coresPadrao(c,o){const r={};if(c.ac){r.ac=c.ac;r.ai=legivel(c.ac,o.ai)}if(c.bg){r.bg=c.bg;r.ink=legivel(c.bg,o.ink)}if(c.dk){r.dk=c.dk;r.dl=legivel(c.dk,o.dl)}return r}
function cssCenas(c,o){return o.filter(x=>c[x.id]).map(x=>{const f=c[x.id],v=`{--fundo:${f};--tinta:${legivel(f,x.t)}}`;return`html[data-cena=${x.id}]${v}`+(x.id=='pedido'?`@media(max-width:760px){html #pedido${v}}`:'')}).join('')}
function qr(txt){const q=qrcode(0,'M');q.addData(txt);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" class="segno" role="img" aria-label="QR code"><path fill="#111" d="${d}"/></svg>`}

async function monta(id,st={},op={}){const P=await padrao(id),doc=new DOMParser().parseFromString(await carrega(id),'text/html'),tp=P.tipo,nome=(st.n||'').trim(),z=fone(st.z);
 const T=textos(doc),F=fotos(doc);
 if(op.marca){T.forEach((u,i)=>{if(u.g){u.g.dataset.k='t'+i;return}if([...u.el.childNodes].filter(n=>n.nodeType==1||n.data.trim()).length==1)u.el.dataset.k='t'+i;else{const s=doc.createElement('span');s.dataset.k='t'+i;u.no.replaceWith(s);s.append(u.no)}});F.forEach((f,i)=>f.dataset.k='f'+i)}
 for(const i in st.t||{})if(T[i]&&st.t[i]!=null){const h=T[i].el.closest('.he h1');if(h){const H=h.closest('.he'),k=+H.style.getPropertyValue('--k')||1,a=T[i].v,b=st.t[i]||' ';H.style.setProperty('--k',(k*Math.min(1,maior(a)/maior(b),Math.sqrt(a.length/Math.max(1,b.length)))).toFixed(3));H.style.setProperty('--wh',(+H.style.getPropertyValue('--wh')*maior(b)/maior(a)||1).toFixed(2))}poe(T[i],st.t[i])}
 for(const i in st.f||{})if(F[i]&&st.f[i]){F[i].src=st.f[i];F[i].removeAttribute('srcset');F[i].removeAttribute('sizes');F[i].style.objectPosition='50% 50%'}
 if(nome){doc.querySelectorAll('[data-n]').forEach(e=>e.textContent=nome);
  const bg=doc.querySelector('.gigante .bg');if(bg){bg.parentNode.style.setProperty('--dz','.14');bg.parentNode.style.setProperty('--n',Math.max(3.2,nome.length*.62))}
  if(tp=='especial'){const m=P.nome.split(' ')[0].toLowerCase(),inteiro=P.nome.toLowerCase();T.forEach((u,i)=>{if((st.t||{})[i]!=null)return;const v=u.v.toLowerCase();if(v==m||v==inteiro||v==m+' 1')poe(u,u.v==u.v.toUpperCase()&&u.v.length>1?nome.toUpperCase():nome)})}}
 const marca=nome||P.nome,ramo=(doc.title.split('|')[1]||'').trim();
 doc.title=marca+(ramo?' | '+ramo:'')+(st.cid?' em '+st.cid:'');
 const ds=marca+(ramo?'. '+ramo:'')+(st.cid?' em '+st.cid:'')+'. Veja serviços, horários e fale pelo WhatsApp.';
 doc.querySelectorAll('meta[name=description],meta[property="og:description"]').forEach(m=>m.content=ds);doc.querySelectorAll('meta[property="og:title"]').forEach(m=>m.content=doc.title);
 const ic=doc.querySelector('link[rel=icon]');if(ic){const C=tp=='padrao'?{...P.cores,...coresPadrao(st.c||{},P.cores)}:tp=='premium'?{ac:(st.c||{})[P.cenas[0].id]||P.cenas[0].f,ai:P.cenas[0].t}:{ac:'#111111',ai:'#ffffff'};ic.href='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${C.ac}"/><text x="32" y="45" font-family="Arial,sans-serif" font-weight="700" font-size="38" text-anchor="middle" fill="${legivel(C.ac,C.ai)}">${(marca.match(/[\p{L}\d]/u)||['S'])[0].toUpperCase()}</text></svg>`)}
 if(st.logo)doc.querySelectorAll('.tp .nm,body>header>.n,body>header>b').forEach(e=>{const i=doc.createElement('img');i.src=st.logo;i.alt=marca;i.className='logo';i.style.cssText='width:auto;height:44px;max-width:42vw;object-fit:contain;display:block';e.removeAttribute('data-n');e.replaceChildren(i)});
 doc.querySelectorAll('a[href^="https://wa.me/?"]').forEach(a=>a.setAttribute('href',a.getAttribute('href').replace('wa.me/?','wa.me/'+z+'?')));

 if(tp=='padrao'){const E=doc.getElementById('dd'),D=JSON.parse(E.textContent),S=doc.querySelector('.site').style;D.z=z;
  for(const[k,v]of Object.entries(coresPadrao(st.c||{},P.cores)))S.setProperty('--'+k,v);
  if(st.it&&st.it.length){const L=doc.querySelector('.li'),M=L&&L.firstElementChild,I=st.it.map(x=>[x[0]||'Sem nome',x[1]||'',x[2]===null||x[2]===''||isNaN(x[2])?null:+x[2],x[3]||'']);
   const troca=s=>{P.itens.forEach((o,k)=>{const n=I[k%I.length];if(s.includes(o[0]))s=s.replace(o[0],n[0])});return s};
   if(L){L.replaceChildren(...I.map(x=>{const e=M.cloneNode(true),b=e.querySelector('b'),p=e.querySelector('p'),im=e.querySelector('img');let pr=e.querySelector('.pr');b.textContent=x[0];if(p)p.textContent=x[1];if(x[2]===null)pr&&pr.remove();else{if(!pr){pr=doc.createElement('span');pr.className='pr';e.append(pr)}pr.textContent=real(x[2])}if(im){if(x[3]){im.src=x[3];im.removeAttribute('srcset')}else im.remove();im.alt=x[0]}return e}));if(L.style.getPropertyValue('--col'))L.style.setProperty('--col',I.length<5?I.length:I.length%4==0?4:3)}
   D.k=(D.k||[]).map(k=>{const a=P.itens.findIndex(o=>k[0].includes(o[0]));return a<0?k:[k[0].replace(P.itens[a][0],I[a%I.length][0]),k[1]]});
   D.i=I.map(x=>[x[0],x[1],x[2]===null?'':x[2],x[3].startsWith('data:')?x[3]:x[3].replace(/w=\d+/,'w=200')]);
   const fx=doc.querySelector('.site .fx>div,.site .fx');if(fx)fx.replaceChildren(...Array.from({length:4},()=>I).flat().map(x=>{const s=doc.createElement('span');s.textContent=x[0];return s}))}
  if(st.h&&P.horario){D.h={};st.h.forEach((v,d)=>{const f=faixas(v);if(f.length)D.h[d]=f});const tb=doc.querySelector('tr[data-d]').closest('tbody,table');tb.replaceChildren(...tabela(st.h).map(x=>{const r=doc.createElement('tr');r.dataset.d=x.d;[x.n,x.v].forEach(t=>{const c=doc.createElement('td');c.textContent=t;r.append(c)});return r}))}
  if(st.o&&P.perguntas)D.o=st.o;
  const q=doc.querySelector('svg.segno');if(q)q.outerHTML=qr(st.site?(/^https?:/.test(st.site)?st.site:'https://'+st.site):'https://wa.me/'+z);
  [...doc.querySelectorAll('main>section')].forEach((s,i)=>{if((st.s||{})[i]||op.final&&P.secoes[i].demo)s.remove()});
  E.textContent=json(D)}
 else{const o={z,op:st.op||{}};if(nome)o.n=nome.slice(0,28);const e=doc.createElement('script');e.textContent='window.__ED='+json(o);doc.head.insertBefore(e,doc.head.querySelector('script')||null);
  if(tp=='premium'&&st.c){const s=doc.createElement('style');s.id='spv-cor';s.textContent=cssCenas(st.c,P.cenas);doc.head.append(s)}}

 if(op.final)return exporta(id,tp,doc);
 doc.querySelectorAll('meta[http-equiv],link[rel=preload]').forEach(m=>m.remove());
 const b=doc.createElement('base');b.href=tp=='especial'?BASE+id+'/':BASE;doc.head.prepend(b);
 const j=doc.createElement('script');j.textContent="addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^=\"#\"]');if(!a||e.defaultPrevented)return;e.preventDefault();var h=a.getAttribute('href').slice(1),d=h?document.getElementById(h):document.body;d&&d.scrollIntoView({behavior:'smooth'})})";doc.body.append(j);
 return'<!doctype html>'+doc.documentElement.outerHTML}

/* ---------- site final ---------- */
const b64=async r=>{const b=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)};
async function exporta(id,tp,doc){doc.querySelectorAll('meta[name=robots]').forEach(m=>m.remove());const A={};
 if(tp=='padrao'){doc.querySelectorAll('link[rel=preload]').forEach(m=>m.remove());
  for(const s of doc.querySelectorAll('style')){let c=s.textContent;for(const u of new Set([...c.matchAll(/url\(([\w-]+\.woff2)\)/g)].map(m=>m[1])))c=c.replaceAll(`url(${u})`,`url(data:font/woff2;base64,${await b64(await pega(BASE+u))})`);s.textContent=c}
  const l=doc.querySelector('link[rel=stylesheet]'),s=doc.createElement('style');s.textContent=(await(await pega(BASE+'m.css')).text()).replace(/^@font-face\{[^}]*\}/,'');l.replaceWith(s);
  const j=doc.querySelector('script[src="m.js"]'),n=doc.createElement('script');n.textContent=await(await pega(BASE+'m.js')).text();j.replaceWith(n)}
 else{const pasta=tp=='especial'?BASE+id+'/':BASE,h=doc.documentElement.outerHTML,S=new Set;const acha=t=>{for(const m of t.matchAll(/(?:["'(=]|&quot;)((?:[\w-]+)\.(?:js|css|woff2|jpg|png|glb))(?=["')?&\s>])/g))S.add(m[1])};acha(h);
  if(tp=='especial')(window.ARQUIVOS||{})[id]?.forEach(f=>S.add(f));else{S.add('pc-'+id.replace('-premium','')+'.jpg');acha(await(await pega(BASE+'p.css')).text())}
  await Promise.all([...S].map(async f=>{const r=await fetch(pasta+f);if(r.ok)A[f]=new Uint8Array(await r.arrayBuffer())}))}
 A['index.html']=new TextEncoder().encode('<!doctype html>\n'+doc.documentElement.outerHTML);return A}

/* ---------- zip sem compressao ---------- */
const TC=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?3988292384^n>>>1:n>>>1;return n>>>0});
function crc(b){let c=~0;for(let i=0;i<b.length;i++)c=TC[(c^b[i])&255]^c>>>8;return~c>>>0}
function zip(A){const e=new TextEncoder,P=[],C=[];let o=0;for(const[n,b]of Object.entries(A)){const N=e.encode(n),k=crc(b),h=s=>{const v=new DataView(new ArrayBuffer(s));return v},l=h(30);l.setUint32(0,67324752,true);l.setUint16(4,20,true);l.setUint16(6,2048,true);l.setUint16(12,33,true);l.setUint32(14,k,true);l.setUint32(18,b.length,true);l.setUint32(22,b.length,true);l.setUint16(26,N.length,true);P.push(l,N,b);
 const c=h(46);c.setUint32(0,33639248,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,2048,true);c.setUint16(14,33,true);c.setUint32(16,k,true);c.setUint32(20,b.length,true);c.setUint32(24,b.length,true);c.setUint16(28,N.length,true);c.setUint32(42,o,true);C.push(c,N);o+=30+N.length+b.length}
 const t=C.reduce((a,x)=>a+(x.byteLength??x.length),0),f=new DataView(new ArrayBuffer(22)),n=Object.keys(A).length;f.setUint32(0,101010256,true);f.setUint16(8,n,true);f.setUint16(10,n,true);f.setUint32(12,t,true);f.setUint32(16,o,true);return new Blob([...P,...C,f],{type:'application/zip'})}
return{BASE,url,tipo,padrao,monta,zip,real,fone,legivel,coresPadrao,cssCenas,faixas,DIAS}})();
