// aceso: uma sapataria que só abre à noite. Marca inventada.
import * as T from 'three';
import {Reflector} from './vendor/Reflector.js';
import {TENIS,NOTAS,reais} from './dados.js';
import {formas} from './forma.js';
import * as Lz from './luzes.js';
import {S as som,liga as ligaSom,chuva as somChuva} from './som.js';

const $=i=>document.getElementById(i),$$=(s,e=document)=>[...e.querySelectorAll(s)],raiz=document.documentElement;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mx=(a,b,p)=>a+(b-a)*p,io=v=>{v=cl(v);return v*v*(3-2*v)},ioo=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},ex=(k,dt)=>1-Math.exp(-k*dt),mod=(a,n)=>((a%n)+n)%n,{sin,cos,PI,abs,min,max}=Math;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const calmo=()=>raiz.classList.contains('calmo'),pc=matchMedia('(hover:hover) and (pointer:fine)').matches,q=new URLSearchParams(location.search);
const NT=TENIS.length,ESC=.85,cor=TENIS.map(()=>0);let vw=raiz.clientWidth,vh=innerHeight,port=vw/vh<.85,rolY=scrollY,tt=0;
class Mola{constructor(k,c){Object.assign(this,{k,c,x:0,v:0,a:0})}p(dt){for(let i=0;i<2;i++){const d=dt/2;this.v+=((this.a-this.x)*this.k-this.v*this.c)*d;this.x+=this.v*d}return this.x}}

/* ---------- logotipo em tubo: as mesmas curvas servem para o letreiro 3D e para o SVG ---------- */
const arco=(cx,cy,r,a,b,rx=r)=>{const n=26,o=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*PI/180;o.push([cx+cos(t)*rx,cy+sin(t)*r])}return o};
const LETRA={a:[[arco(0,0,.5,0,360)],[[[.5,.5],[.5,-.5]]]],c:[[arco(0,0,.5,48,312)]],e:[[[[-.5,0],[.5,0]].concat(arco(0,0,.5,0,312))]],s:[[arco(0,.25,.25,35,270,.36).concat(arco(0,-.25,.25,90,-145,.36))]],o:[[arco(0,0,.5,0,360)]]};
const PAL=[['a',0],['c',1.24],['e',2.4],['s',3.46],['o',4.56]],LARG=4.56;
const tracos=[];PAL.forEach(([l,x],i)=>LETRA[l].forEach(g=>g.forEach(p=>tracos.push({i,p:p.map(v=>[v[0]+x-LARG/2,v[1]])}))));
$$('.logo').forEach(e=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-2.92 -.64 5.84 1.28');s.setAttribute('aria-hidden','true');tracos.forEach(t=>{const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d','M'+t.p.map(v=>v[0].toFixed(3)+' '+(-v[1]).toFixed(3)).join('L'));s.append(p)});e.replaceChildren(s)});

/* ---------- texto que acende letra por letra ---------- */
function troca(e,txt){if(e.dataset.t===txt)return;e.dataset.t=txt;const v=$$('.ps:not(.sai)',e);v.forEach(p=>{p.classList.add('sai');setTimeout(()=>p.remove(),320)});const p=el('span','ps');let n=0;txt.split(' ').forEach((w,k)=>{const b=el('span','pl');[...w].forEach(c=>{const s=el('i','',c);s.style.animationDelay=(v.length?120:0)+n++*24+'ms';b.append(s)});if(k)p.append(' ');p.append(b)});e.append(p);e.setAttribute('aria-label',txt)}

/* ---------- 3D ---------- */
const cv=$('cena');let R=null;try{R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'})}catch(e){raiz.classList.add('sem3d')}
const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
let G=null;if(R)G=(()=>{
R.toneMapping=T.NeutralToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;const C=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,80),fim=Lz.acabamento(R);C.background=new T.Color('#05060a');
/* estúdio: caixas de luz que aparecem no reflexo dos tênis */
{const e=new T.Scene(),cx=(w,h,x,y,z,i,c='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};e.background=new T.Color('#1b1c20');cx(6,1.6,0,6,2.5,9);cx(2,5,-7,1.5,2.5,3.4,'#ffe9d2');cx(1.2,5,7,1.5,1,4,'#d6e6ff');cx(8,.5,0,1.2,8,2.2);cx(10,10,0,-6,0,.18);const p=new T.PMREMGenerator(R);C.environment=p.fromScene(e,.03).texture}
/* medidas da loja: larga no computador, alta no celular */
const L=port?{c:2,r:5,px:2.08,y:i=>7.55-i*1.62,W:3.05,H:9.35,Z:17.5,jan:9.0,let:10.1,esc:.86}:{c:5,r:2,px:2.16,y:i=>3.02-i*1.92,W:6.5,H:6.6,Z:15,jan:5.3,let:6.55,esc:1.05};
const lug=TENIS.map((_,i)=>({x:(i%L.c-(L.c-1)/2)*L.px,y:L.y(Math.floor(i/L.c)),z:.52}));
const u={uG:{value:lug.map(p=>new T.Vector4(p.x,p.y-.05,0,0))},uGc:{value:TENIS.map(()=>new T.Vector3(1,1,1))}};
const reb=tela(512,512,(g,w,h)=>{g.fillStyle='#d9d8d5';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=190+Math.random()*50|0;g.globalAlpha=.05;g.fillStyle=`rgb(${v},${v},${v-3})`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*46,3+Math.random()*16,Math.random()*3,0,7);g.fill()}g.globalAlpha=1});reb.repeat.set(3,2);
const add=(g,m,x,y,z,o=C)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);o.add(k);return k};
const parede=add(new T.PlaneGeometry(30,L.H+6),Lz.paredeMat(reb,u),0,(L.H+6)/2-.02,0);parede.receiveShadow=true;const piso=add(new T.PlaneGeometry(30,L.Z),Lz.paredeMat(null,u,true),0,0,L.Z/2);piso.rotation.x=-PI/2;
const lat=new T.MeshStandardMaterial({color:'#4a4a4b',roughness:.95});[-1,1].forEach(s=>{const m=add(new T.PlaneGeometry(L.Z,L.H+6),lat,s*(L.W+4.2),L.H/2+3,L.Z/2);m.rotation.y=-s*PI/2});
/* prateleiras com fita de luz */
const pm=new T.MeshStandardMaterial({color:'#6a6d74',roughness:.38,metalness:.55}),pg=new T.BoxGeometry(1.86,.045,.98),fg=new T.BoxGeometry(1.86,.026,.03),pi=new T.InstancedMesh(pg,pm,NT),fm=new T.MeshBasicMaterial({color:'#fff'}),fi=new T.InstancedMesh(fg,fm,NT);pi.castShadow=pi.receiveShadow=true;fi.setColorAt(0,new T.Color());const m4=new T.Matrix4;lug.forEach((p,i)=>{pi.setMatrixAt(i,m4.makeTranslation(p.x,p.y-.022,.49));fi.setMatrixAt(i,m4.makeTranslation(p.x,p.y-.03,.99));fi.setColorAt(i,new T.Color(0,0,0))});pi.frustumCulled=fi.frustumCulled=false;C.add(pi,fi);
/* luz do teto */
const alvo=new T.Object3D();C.add(alvo);const dia=new T.SpotLight('#fffaf4',0,60,port?.62:.62,1,2);dia.position.set(port?-2.4:-4.8,port?10.5:6.6,port?12.5:12.5);alvo.position.set(0,port?4.4:1.9,0);dia.target=alvo;dia.castShadow=true;dia.shadow.mapSize.set(2048,2048);dia.shadow.camera.near=3;dia.shadow.camera.far=26;dia.shadow.bias=-.0006;dia.shadow.normalBias=.012;dia.shadow.radius=5;C.add(dia);
/* lanterna */
const la=new T.Object3D();C.add(la);const lan=new T.SpotLight('#fff6e6',0,60,.125,.55,2);lan.target=la;lan.castShadow=true;lan.shadow.mapSize.set(1024,1024);lan.shadow.camera.near=2;lan.shadow.camera.far=30;lan.shadow.bias=-.0008;lan.shadow.normalBias=.015;lan.shadow.radius=3;C.add(lan);
/* rua: contraluz da vitrine e poste */
const rA=new T.Object3D();rA.position.set(0,.6,L.Z+6);C.add(rA);const rim=new T.SpotLight('#ffe7c4',0,30,.8,1,2);rim.position.set(1.5,4.4,L.Z+.4);rim.target=rA;C.add(rim);const pst=new T.SpotLight('#ffb166',0,40,.7,1,2);pst.position.set(-6,8,L.Z+9.5);pst.target=rA;C.add(pst);
/* teto com tubos */
const tub=new T.MeshBasicMaterial({color:'#000'});add(new T.PlaneGeometry(L.W*2+8.4,L.Z),new T.MeshStandardMaterial({color:'#222326',roughness:1}),0,L.H,L.Z/2).rotation.x=PI/2;for(let i=0;i<3;i++)add(new T.BoxGeometry(L.W*1.5,.05,.09),tub,0,L.H-.25,4+i*3.6);
/* fachada */
const azu=tela(256,512,(g,w,h)=>{g.fillStyle='#8a8a8a';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=128+Math.random()*52|0;g.fillStyle=`rgb(${v},${v},${v+3})`;g.fillRect(x*32+1.5,y*64+1.5,29,61);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x*32+2,y*64+2,28,3)}});
const fx=[],fa=(w,h,x,y,z=L.Z)=>{const m=Lz.fachadaMat(azu,{px:-7,py:7,rx:w/2,ry:h/4,cor:'#565d68'});fx.push(m);return add(new T.PlaneGeometry(w,h),m,x,y,z)};const TOP=L.jan,ALT=16;fa(26-L.W,ALT,-(26+L.W)/2,ALT/2);fa(26-L.W,ALT,(26+L.W)/2,ALT/2);fa(L.W*2,ALT-TOP,0,(ALT+TOP)/2);fa(L.W*2,.42,0,.21);
const mol=new T.MeshStandardMaterial({color:'#15161a',roughness:.4,metalness:.7});[[L.W*2+.3,.14,0,TOP],[L.W*2+.3,.1,0,.44]].forEach(a=>add(new T.BoxGeometry(a[0],a[1],.34),mol,a[2],a[3],L.Z+.02));(port?[-1,1]:[-1,-.63,.63,1]).forEach(k=>add(new T.BoxGeometry(.11,TOP-.4,.3),mol,k*L.W,(TOP+.4)/2,L.Z+.02));
const tol=add(new T.BoxGeometry(L.W*2+1,.09,1.1),mol,0,TOP+.2,L.Z+.5);
/* letreiro */
const let_=new T.Group();let_.position.set(0,L.let,L.Z+.34);let_.scale.setScalar(L.esc);C.add(let_);const lm=PAL.map(()=>new T.MeshBasicMaterial({color:'#fff'}));tracos.forEach(t=>{const c=new T.CatmullRomCurve3(t.p.map(v=>new T.Vector3(v[0],v[1],0)),false,'catmullrom',.0);let_.add(new T.Mesh(new T.TubeGeometry(c,t.p.length*2,.052,10,false),lm[t.i]));[t.p[0],t.p.at(-1)].forEach(v=>add(new T.SphereGeometry(.052,10,8),lm[t.i],v[0],v[1],0,let_))});add(new T.BoxGeometry(6.1,1.5,.06),mol,0,0,-.24,let_);
/* poste */
const ph=new T.Group();ph.position.set(port?-3.6:-7.6,0,L.Z+4.6);C.add(ph);const pe=new T.MeshStandardMaterial({color:'#17181b',roughness:.5,metalness:.6});add(new T.CylinderGeometry(.07,.11,8,12),pe,0,4,0,ph);add(new T.CylinderGeometry(.05,.05,1.9,8),pe,.85,7.95,0,ph).rotation.z=PI/2-.12;add(new T.BoxGeometry(.8,.12,.3),pe,1.9,8.02,0,ph);const lamp=add(new T.BoxGeometry(.6,.05,.2),new T.MeshBasicMaterial({color:new T.Color(5,2.7,1)}),1.9,7.94,0,ph);
/* calçada molhada */
const rua=new Reflector(new T.PlaneGeometry(60,40),{textureWidth:512,textureHeight:512,shader:Lz.RUA,clipBias:.002});rua.rotation.x=-PI/2;rua.position.set(0,0,L.Z+20.05);C.add(rua);const chu=Lz.chuva(port?700:1300,L.Z+1.5,L.Z+18);chu.material.uniforms.uPos.value.set(ph.position.x+1.9,7);C.add(chu);
/* caixa */
const cx=new T.Group();cx.visible=false;C.add(cx);const ct=tela(1024,512,(g,w,h)=>{g.fillStyle='#efece4';g.fillRect(0,0,w,h);g.strokeStyle='#111216';g.lineWidth=22;g.lineCap=g.lineJoin='round';tracos.forEach(t=>{g.beginPath();t.p.forEach((v,i)=>g[i?'lineTo':'moveTo'](w/2+v[0]*118,h/2-v[1]*118));g.stroke()})}),pt=tela(8,8,g=>{g.fillStyle='#efece4';g.fillRect(0,0,8,8)});const bm=new T.MeshStandardMaterial({map:pt,roughness:.6}),bf=new T.MeshStandardMaterial({map:ct,roughness:.6}),be=new T.MeshBasicMaterial({color:'#fff'}),BW=2.05,BH=.92,BD=1;
const pl=(w,h,d,x,y,z,m,o=cx)=>{const k=add(new T.BoxGeometry(w,h,d),m,x,y,z,o);k.castShadow=true;return k};pl(BW,.03,BD,0,0,0,bm);pl(BW,BH,.03,0,BH/2,BD/2,[bm,bm,bm,bm,bf,bm]);pl(BW,BH,.03,0,BH/2,-BD/2,bm);pl(.03,BH,BD,-BW/2,BH/2,0,bm);pl(.03,BH,BD,BW/2,BH/2,0,bm);const dentro=add(new T.PlaneGeometry(BW-.08,BD-.08),be,0,.05,0,cx);dentro.rotation.x=-PI/2;const tam=new T.Group();tam.position.set(0,BH+.01,-BD/2-.02);cx.add(tam);pl(BW+.07,.04,BD+.07,0,.02,BD/2+.02,[bm,bm,bf,bm,bm,bm],tam);pl(BW+.07,.2,.03,0,-.08,BD+.055,bm,tam);pl(.03,.2,BD+.05,-BW/2-.035,-.08,BD/2+.02,bm,tam);pl(.03,.2,BD+.05,BW/2+.035,-.08,BD/2+.02,bm,tam);const fecho=add(new T.BoxGeometry(BW+.02,.03,.03),be,0,-.185,BD+.05,tam);
/* barra que varre a cor */
const varM=new T.MeshBasicMaterial({color:'#fff',transparent:true,blending:T.AdditiveBlending,depthWrite:false}),vara=add(new T.PlaneGeometry(.022,1.75),varM,0,0,0);vara.visible=false;
const TL=new T.TextureLoader(),tx=(n,s)=>new Promise((ok,no)=>TL.load(n,t=>{t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());if(s)t.colorSpace=s;ok(t)},0,no));
return{R,C,cam,fim,L,lug,u,fi,dia,lan,la,rim,pst,tub,fx,lm,let_,lamp,rua,chu,cx,tam,be,bm,bf,vara,varM,parede,tx,pares:[],passos:[],niv:1}})();
if(G){R.setPixelRatio(1);const gl=R.getContext(),g=gl.getExtension('WEBGL_debug_renderer_info');G.fraco=!q.has('completo')&&/basic render|swiftshader|llvmpipe|software/i.test(g?gl.getParameter(g.UNMASKED_RENDERER_WEBGL):'')}
function pinta(m,i,c,lado='A'){const k=TENIS[i].cores[c],u=m.userData.u;for(let j=0;j<5;j++)u['u'+lado].value[j].set(k[j+1]);u['uL'+lado.toLowerCase()].value.set(k[6]).multiplyScalar(1)}
const luzCor=i=>TENIS[i].cores[cor[i]][6],cT=new T.Color,cT2=new T.Color,v3=new T.Vector3,v4=new T.Vector3;

/* ---------- estado ---------- */
const E={sel:-1,ult:0,sobre:-1,noite:false,abriu:false,tam:0,compra:-1,varre:-1};const pz=new Mola(38,11.2),luz=new Float32Array(NT),sobe=TENIS.map(()=>new Mola(120,15)),foco=[new Mola(34,11),new Mola(34,11)];
let diaV=0,noiteV=0,pisca=[],ti=-1,gx=0,gy=0,vx=0,arr=null,mX=0,mY=0,sX=0,sY=0,temMouse=false,M={};
const sac=[];
function acento(i){raiz.style.setProperty('--luz',luzCor(i))}

/* ---------- interface ---------- */
const alvos=TENIS.map((t,i)=>{const b=el('button','alvo');b.type='button';b.append(el('span','',t.n));b.setAttribute('aria-label',`${t.n}, ${reais(t.preco)}`);const on=()=>{if(E.sel<0&&E.sobre!=i){E.sobre=i;acento(i);som.passa()}},off=()=>{if(E.sobre==i)E.sobre=-1};b.onpointerenter=e=>e.pointerType=='mouse'&&on();b.onpointerleave=off;b.onfocus=()=>b.matches(':focus-visible')&&on();b.onblur=off;b.onclick=()=>abre(i);$('alvos').append(b);return b});
const notas=[0,1,2].map(()=>{const l=document.createElementNS('http://www.w3.org/2000/svg','line'),c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',3.5);$('fios').append(l,c);const p=el('span','nota');$('notas').append(p);return{l,c,p,k:0}});
for(let n=34;n<45;n++){const b=el('button','',n);b.type='button';b.onclick=()=>{E.tam=n;tams()};$('tams').append(b)}
function tams(){$$('#tams button').forEach(b=>b.setAttribute('aria-pressed',+b.textContent==E.tam));$('comprar').disabled=!E.tam||E.compra>=0;$('comprar').firstElementChild.textContent=E.tam?'Colocar na sacola':'Escolhe o tamanho'}tams();
function ficha(i){const t=TENIS[i];troca($('nome'),t.n);$('frase').textContent=t.f;$('preco').textContent=reais(t.preco);const c=$('cores');c.replaceChildren(...t.cores.map((k,j)=>{const b=el('button');b.type='button';b.setAttribute('aria-label',k[0]);b.setAttribute('aria-pressed',j==cor[i]);b.style.background=`linear-gradient(115deg,${k[1]} 0 50%,${k[5]==k[1]?k[2]:k[5]} 50% 72%,${k[6]} 72%)`;b.onclick=()=>pintaCor(j);return b}));$('corN').textContent=t.cores[cor[i]][0];notas.forEach((o,k)=>{o.p.textContent=NOTAS[t.forma][k];o.w=0});acento(i)}
function abre(i){if(E.compra>=0)return;if(ti<9)ti=9;E.abriu=true;if(E.sel<0){som.mergulha();foco[0].x=G?G.lug[i].x:0;foco[1].x=G?G.lug[i].y:0;foco[0].v=foco[1].v=0}else som.volta();E.sel=E.ult=i;E.sobre=-1;pz.a=1;gx=gy=vx=0;notas.forEach(n=>n.k=-.6);raiz.classList.add('aberto');raiz.classList.remove('dica');$('ficha').inert=$('lado').inert=$('nav').inert=false;$('alvos').inert=true;ficha(i);if(rolY>4)scrollTo({top:0,behavior:'instant'});if(G)foco[0].a=G.lug[i].x,foco[1].a=G.lug[i].y}
function fecha(){if(E.sel<0||E.compra>=0)return;som.volta();const b=alvos[E.sel];E.sel=-1;pz.a=0;raiz.classList.remove('aberto');$('ficha').inert=$('lado').inert=$('nav').inert=true;$('alvos').inert=false;b.focus({preventScroll:true})}
const passa=d=>{if(E.sel>=0)abre(mod(E.sel+d,NT))};
function pintaCor(j){const i=E.sel;if(i<0||j==cor[i]||E.varre>=0||E.compra>=0)return;if(G){pinta(G.pares[i].material,i,j,'B');E.varre=0;E.prox=j;G.varM.color.set(TENIS[i].cores[j][6]).multiplyScalar(3);G.pares[i].material.userData.u.uLc.value.set(TENIS[i].cores[j][6]);som.varre()}cor[i]=j;ficha(i)}
$('volta').onclick=fecha;$('ant').onclick=()=>passa(-1);$('prox').onclick=()=>passa(1);
function chave(v){E.noite=v;som.chave();raiz.classList.toggle('noite',v);$('chave').setAttribute('aria-checked',!v);$('chaveT').textContent=v?'Acender a luz':'Apagar a luz';const t=tt;pisca=calmo()?[]:v?[[t+.05,.25],[t+.11,.9],[t+.16,.1],[t+.24,.5],[t+.29,0]]:[[t+.06,.5],[t+.1,.05],[t+.24,.8],[t+.29,.15],[t+.42,1]]}
$('chave').onclick=()=>chave(!E.noite);let somV=false;$('som').onclick=()=>{somV=!somV;ligaSom(somV);$('som').setAttribute('aria-pressed',somV);$('som').firstElementChild.textContent=somV?'Som ligado':'Som desligado';som.sacola()};
/* sacola */
function sacola(){$('qt').textContent=sac.length;const l=$('lista');l.replaceChildren(...sac.map((s,k)=>{const li=el('li'),d=el('div'),x=el('button','tira','Tirar');x.type='button';x.setAttribute('aria-label','Tirar '+s.n);x.onclick=()=>{sac.splice(k,1);sacola()};if(s.img){const m=new Image();m.src=s.img;m.alt='';li.append(m)}d.append(el('b','',s.n),el('span','',`${s.c}, tamanho ${s.t}`),el('span','',reais(s.p)));li.append(d,x);return li}));$('vazia').hidden=sac.length>0;$('tot').textContent=reais(sac.reduce((a,b)=>a+b.p,0))}
const gav=v=>{$('gaveta').classList.toggle('on',v);$('gaveta').inert=!v;$('sac').setAttribute('aria-expanded',v);if(v)$('fechaS').focus({preventScroll:true})};$('sac').onclick=()=>gav(!$('gaveta').classList.contains('on'));$('fechaS').onclick=()=>{gav(false);$('sac').focus()};sacola();
$('comprar').onclick=()=>{if(E.compra>=0||!E.tam)return;const i=E.sel,t=TENIS[i];E.item={n:t.n,c:t.cores[cor[i]][0],t:E.tam,p:t.preco};if(!G||calmo()){guarda();return}E.item.img=foto(i);E.compra=0;E.marcos=0;tams();raiz.classList.add('levando')};
function guarda(){sac.push(E.item);sacola();som.sacola();const s=$('sac');s.classList.remove('pula');s.offsetWidth;s.classList.add('pula')}

/* ---------- foto pequena para a sacola ---------- */
let mini=null;function foto(i){if(!mini){mini={s:new T.Scene(),c:new T.PerspectiveCamera(24,1.5,.1,30),r:new T.WebGLRenderTarget(240,160,{samples:4})};mini.s.environment=G.C.environment;mini.s.background=new T.Color('#24262b');const l=new T.DirectionalLight('#fff',2.6);l.position.set(-2,4,5);mini.s.add(l);mini.c.position.set(0,.55,5)}const p=G.pares[i],m=new T.Mesh(p.geometry,p.material),u=p.material.userData.u,L=u.uLed.value.z;u.uLed.value.z=0;m.scale.setScalar(ESC);m.rotation.set(.12,-.3,0);m.position.y=p.geometry.userData.alt*-ESC/2+.5;mini.s.add(m);R.setRenderTarget(mini.r);R.render(mini.s,mini.c);const b=new Uint8Array(240*160*4);R.readRenderTargetPixels(mini.r,0,0,240,160,b);R.setRenderTarget(null);mini.s.remove(m);u.uLed.value.z=L;const c=document.createElement('canvas');c.width=240;c.height=160;const g=c.getContext('2d'),d=g.createImageData(240,160);for(let y=0;y<160;y++)for(let x=0;x<240;x++){const a=((159-y)*240+x)*4,o=(y*240+x)*4;for(let k=0;k<3;k++)d.data[o+k]=255*Math.pow(b[a+k]/255,1/2.2);d.data[o+3]=255}g.putImageData(d,0,0);return c.toDataURL('image/jpeg',.86)}

/* ---------- câmera ---------- */
const TAN=()=>Math.tan(G.cam.fov*PI/360);
function poses(){const L=G.L,asp=vw/vh,Z=L.Z;if(!port){const h=max(5.6,11.9/asp);G.cam.fov=max(28,Math.atan(h/2/13.4)*360/PI);G.cam.updateProjectionMatrix()}const t=TAN();if(port){const h=max(10.9,4.3/asp);M.par=[[0,h/2-.3,h/2/t],[0,h/2-.3,0]]}else{const h=max(5.6,11.9/asp),y=h/2-.68;M.par=[[0,y,h/2/t],[0,y,0]]}
 const W=L.W,fora=port?[[0,3.9,Z+19],[0,5.4,Z]]:[[0,2.2,Z+max(18.5,21/asp)],[0,3.75,Z]];M.fora=fora;const y0=L.lug0=G.lug[0].y;
 const via=port?[[[-2.5,y0+.9,5],[-.9,y0+.15,.5]],[[2.3,G.lug[5].y+.9,5],[.95,G.lug[5].y+.15,.5]],[[-2.4,G.lug[8].y+.9,5],[-.9,G.lug[8].y+.15,.5]]]:[[[-6.3,y0+.62,3.5],[-3.9,y0+.42,.5]],[[-.9,y0+.62,3.3],[1.2,y0+.42,.5]],[[2.5,y0+.7,3.4],[4.4,y0+.42,.4]]];
 const p=port?[[[.7,1.8,Z+16.8],[0,1.45,Z+6]],[[-.5,1.5,Z+16],[.05,1.35,Z+6]]]:[[[-1.7,1.25,Z+13.2],[-.1,.98,Z+5.8]],[[1.1,1.0,Z+12.3],[.1,.86,Z+5.8]]];
 const v0=M.v[0],v1=M.v[0]+M.v[1]-vh,p0=M.p[0],p1=M.p[0]+M.p[1]-vh,f0=M.f[0],f1=M.f[0]+M.f[1]-vh;
 M.k=[[0,M.par],[v0,via[0]],[(v0+v1)/2,via[1]],[v1,via[2]],[mx(v1,p0,.42),[[port?0:.4,port?3.6:2.1,Z-5],[0,port?2.6:1.5,Z+4]]],[mx(v1,p0,.72),[[0,1.6,Z+7],[0,1.1,Z+12]]],[p0,p[0]],[p1,p[1]],[f0+(f1-f0)*.35,fora],[max(f1,f0+1),[[0,fora[0][1]+.2,fora[0][2]-1.2],fora[1]]]];M.k[5][1]=[[port?.3:-1.2,1.5,Z+8.6],[0,1.05,Z+4]]}
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function trilho(y,o){const k=M.k;let i=0;while(i<k.length-2&&y>k[i+1][0])i++;const t=io(cl((y-k[i][0])/(k[i+1][0]-k[i][0])))*.5+cl((y-k[i][0])/(k[i+1][0]-k[i][0]))*.5,a=k[max(0,i-1)][1],b=k[i][1],c=k[i+1][1],d=k[min(k.length-1,i+2)][1],l=(i==0||i>=3)?1:0;for(let g=0;g<2;g++)for(let j=0;j<3;j++)o[g*3+j]=l?mx(b[g][j],c[g][j],ioo(t)):cr(a[g][j],b[g][j],c[g][j],d[g][j],t);return i}
let suave=0;const po=[0,0,0,0,0,0],ca=new T.Vector3(0,0,30),al=new T.Vector3,ant={x:0,y:0,z:0};

/* ---------- pés na chuva ---------- */
const PES=[{x0:-3.4,x1:-1.0,z:.42,a:.02,b:.42,m:1},{x0:-3.4,x1:.95,z:-.34,a:.34,b:.78,m:-1}],on=[{t:99,f:0},{t:99,f:0}];
const n0=k=>{if(on[k].f&&on[k].t>1)on[k].f=on[k].f};function pe(o,g){const s=cl((g-o.a)/(o.b-o.a)),h=sin(PI*cl(s*1.02))*1.15+(1-io(s*3))*.0,x=mx(o.x0,o.x1,io(s)),r=s<.5?mx(-.75,.1,io(s*2)):mx(.1,.42,io((s-.5)*2.6))*(1-io((s-.86)/.14));return{x,y:h*(s>=1?0:1),r:s>=1?0:r,ch:s>=.985}}

/* ---------- quadro ---------- */
function luzes(dt){const L=G.L,n=NT;while(pisca.length&&tt>=pisca[0][0]){diaV=pisca.shift()[1];pisca._=1}const alvoD=ti<1.75?0:E.noite?0:1;if(!pisca.length)diaV+=(alvoD-diaV)*ex(ti<4?3.4:9,dt);noiteV+=((E.noite?1:0)-noiteV)*ex(6,dt);
 for(let i=0;i<n;i++){const ord=port?i*.1:(i%L.c)*.13+(i>=L.c?.42:0),t0=ti-.45-ord;let a=0;if(ti<4.2&&t0>0)a=t0<.06?1.5:t0<.12?.15:1.25*(1-io((ti-3.1)/1.1));if(E.sobre==i||E.sel==i)a=1.25;if(E.compra>2.25&&E.sel==i)a=1.25+2.4*(1-cl((E.compra-2.25)/.5));const vi=M.v&&rolY>vh*.35&&rolY<M.p[0]+vh*.3?1:0;if(vi){const y=G.lug[i];a=max(a,io(1.5-abs(y.x-al.x)*.75-abs(y.y-al.y)*(port?.5:.4))*.85)}luz[i]+=(a-luz[i])*ex(a>luz[i]?22:7,dt);
  cT.set(luzCor(i));if(E.varre>=0&&i==E.sel)cT.set(luzCor(i));const g=G.u.uG.value[i];g.z=luz[i];G.u.uGc.value[i].set(cT.r,cT.g,cT.b);cT.multiplyScalar(luz[i]*2.2);cT.r+=.02;cT.g+=.02;cT.b+=.022;G.fi.setColorAt(i,cT)}G.fi.instanceColor.needsUpdate=true;
 const dentro=diaV;G.dia.intensity=dentro*(port?900:860);G.C.environmentIntensity=mx(.05,.62,dentro);G.tub.color.setScalar(.02+dentro*1.9);
 const lt=ti>1.15?(ti<1.95&&!calmo()?(sin(ti*47)>.1||ti>1.75?1:.12):1):.0;cT.set(luzCor(E.ult));cT2.set('#ffe3b8').lerp(cT,.0);G.lm.forEach((m,k)=>{const f=k==3&&!calmo()&&fract(tt*.11)>.93&&sin(tt*60)>0?.2:1;m.color.copy(cT2).multiplyScalar(.03+lt*f*2.7)});G.fx.forEach(m=>{const u=m.uniforms;u.uLet.value.set(0,L.let,lt,2.5*L.esc);u.uLc.value.copy(cT2);u.uJan.value=dentro;u.uPos.value.set(G.lamp.parent.position.x+1.9,7.4,1)});
 G.rim.intensity=90+dentro*260;G.pst.intensity=520;G.lan.intensity=noiteV*2300*(rolY<vh*1.2?1:.0)}
const fract=v=>v-Math.floor(v);
function passo(dt,mudo){tt+=dt;if(!G)return;const L=G.L;if(ti<9)ti+=dt*(calmo()?3:1);
 if(ti>.45&&ti<3&&som){const k=Math.floor((ti-.45)/.13);if(k!=passo.k&&k<10){passo.k=k;som.luz(k)}}
 suave+=(rolY-suave)*ex(calmo()?14:6.2,dt);const z=pz.p(dt);foco[0].p(dt);foco[1].p(dt);
 trilho(suave,po);if(ti<4.4){const e=ioo((ti-1.35)/2.75);for(let j=0;j<6;j++)po[j]=mx(M.fora[j/3|0][j%3],po[j],e);if(!port)po[1]+=sin(e*PI)*-.5}
 if(z>.0005){const f=foco,e=z,D=port?max(2.3/(vw/vh),4.8)/2/TAN():max(4.35/(vw/vh),2.5)/2/TAN(),d=[f[0].x+(port?0:.05),f[1].x+(port?-.38:.62),D+1,f[0].x,f[1].x+(port?-.38:.56),.9];const v=Math.hypot(f[0].v,f[1].v);d[2]+=min(v*.16,1.6);const cp=E.compra>=0?io(E.compra/.5)*(1-io((E.compra-1.95)/.7)):0;E.cp=cp;d[2]+=cp*(port?1.4:1.9);d[1]+=cp*.25;d[4]-=cp*.12;for(let j=0;j<6;j++)po[j]=mx(po[j],d[j],e)}
 sX+=(mX-sX)*ex(5,dt);sY+=(mY-sY)*ex(5,dt);const par=(calmo()?.35:1)*mx(1,.35,z);ca.set(po[0]+sX*.42*par,po[1]-sY*.2*par,po[2]);if(!calmo())ca.y+=sin(tt*.5)*.012;al.set(po[3]+sX*.06,po[4],po[5]);const cam=G.cam;cam.position.copy(ca);cam.lookAt(al);cam.updateMatrixWorld();
 /* lanterna */
 let lx=sX,ly=sY;if(!temMouse){lx=sin(tt*.55)*.32;ly=cos(tt*.37)*.24-.06}v3.set(lx*2,-ly*2,.5).unproject(cam).sub(cam.position).normalize();const td=(.75-cam.position.z)/v3.z;v4.copy(cam.position).addScaledVector(v3,td>0?td:12);G.la.position.copy(v4);G.lan.position.set(cam.position.x+.5,cam.position.y+.35,cam.position.z+.2);G.lan.angle=mx(.125,.2,z)*(port?1.25:1);Lz.lant.p.value.copy(G.lan.position);Lz.lant.d.value.copy(v4).sub(G.lan.position).normalize();Lz.lant.i.value=noiteV*(rolY<vh?1.7:0);
 luzes(dt);
 /* tênis nas prateleiras */
 const fora=cam.position.z>L.Z-.5,ce=E.compra;if(ce>=0)E.compra+=dt;
 for(let i=0;i<NT;i++){const p=G.pares[i],o=G.lug[i],u=p.material.userData.u,s=i==E.sel,h=sobe[i];h.a=s||E.sobre==i?1:0;h.p(dt);const e=(i==E.sel||i==E.ult)?z*cl(1-Math.hypot(foco[0].x-o.x,foco[1].x-o.y)*.55):0;let x=o.x,y=o.y+h.x*.07*(1-e)+e*(.17+(calmo()?0:sin(tt*1.3)*.022)),zz=o.z+h.x*.06+e*.55,ry=-h.x*.2*(1-e)-.12*e+(s?gx:0),rx=s?gy*e:0,rz=0,k=ESC,vis=true;
  if(!s&&ti<4)y+=0;
  if(s&&ce>=0){const a=E.compra;if(a<2.2){const t1=io(a/.42),t2=cl((a-.55)/.28);y+=t1*.95-t2*t2*1.42;zz+=t1*.62;ry=mx(ry,0,t1);rx=mx(rx,0,t1);k*=1-.1*t1-(TENIS[i].forma=='cano'?.14*t1:0);vis=a<1.3}else{const t=cl((a-2.25)/.42),b=t<1?1-(1-t)**3:1;y+=(1-b)*1.5;vis=a>2.25;ry=mx(PI*.9,ry,b)}}
  p.visible=vis&&(!fora||true);p.position.set(x,y,zz);p.rotation.set(rx,ry,rz);p.scale.setScalar(k);u.uT.value=tt;u.uBr.value=s||e>.5?1:mx(1,.16,z);const li=luz[i];u.uLed.value.set(o.y+.0,1.02+e*.25,li*mx(1,.75,e),o.x);if(!(E.varre>=0&&s))u.uLc.value.set(luzCor(i));u.uL.value=mx(mx(2.3,.55,diaV),1.7,max(e*.75,h.x*.6))*(ti<.5?.0:1)*(1+(s&&ce>2.25?3*(1-cl((ce-2.25)/.6)):0))}
 if(!arr){vx*=Math.exp(-3.2*dt);gx+=vx*dt*60;gy*=Math.exp(-2.2*dt);if(abs(vx)<.0015&&E.sel>=0){const n=Math.round(gx/(2*PI))*2*PI;gx+=(n-gx)*ex(1.1,dt)}}
 /* troca de cor */
 const va=G.vara;va.visible=false;if(E.varre>=0&&E.sel>=0){E.varre+=dt/(calmo()?.35:.78);const i=E.sel,p=G.pares[i],u=p.material.userData.u,s=mx(-1.3,1.3,io(E.varre));u.uS.value=s;va.visible=true;va.position.set(p.position.x+s*ESC*cos(p.rotation.y),p.position.y+.5,p.position.z+.42-s*ESC*sin(p.rotation.y));va.material.opacity=sin(PI*cl(E.varre));if(E.varre>=1){pinta(p.material,i,cor[i],'A');u.uS.value=-2;E.varre=-1;va.visible=false}}else if(E.varre>=0)E.varre=-1;
 /* caixa */
 const bx=G.cx;bx.visible=false;if(ce>=0&&E.sel>=0){const a=E.compra,o=G.lug[E.sel],m=E.marcos;cT.set(luzCor(E.sel));if(a>.08&&a<2){bx.visible=true;const s=cl((a-.08)/.45),b=1+2.2*(s-1)**3+1.2*(s-1)**2,f=cl((a-1.36)/.6),q=f*f*(3-2*f),am=a>.83&&a<1.1?sin((a-.83)*36)*Math.exp(-(a-.83)*13)*.09:0;const y0=o.y-.32;v3.set(port?.7:.93,port?.93:.9,.5).unproject(G.cam).sub(G.cam.position).normalize().multiplyScalar(2.2).add(G.cam.position);bx.position.set(mx(o.x,v3.x,q),mx(y0-(1-b)*2.4,v3.y,q)+sin(PI*q)*.35,mx(o.z+1.17,v3.z,q));bx.scale.set(mx(1,.05,q),mx(1,.05,q)*(1-am),mx(1,.05,q));bx.rotation.set(f*.5,-.0+f*1.1,-f*.35);const t=cl((a-.92)/.3),r=t<1?-2.05*(1-t*t):(a<1.42?-.09*abs(sin((a-1.22)*22))*Math.exp(-(a-1.22)*16):0);G.tam.rotation.x=r;const v=cl(1-t)*2.2+(t>=1?.55:0);G.be.color.copy(cT).multiplyScalar(v+.05)}
  const marco=(n,t,f)=>{if(E.marcos==n&&a>=t){E.marcos++;f()}};marco(0,.05,()=>som.volta());marco(1,.83,()=>som.caixa());marco(2,1.22,()=>som.caixa());marco(3,1.94,()=>guarda());marco(4,2.45,()=>som.passo());if(a>2.9){E.compra=-1;tams();raiz.classList.remove('levando')}}
 /* rua */
 const r=G.rua,ru=r.material.uniforms,naRua=cam.position.z>L.Z-.8||suave>M.v[0]+M.v[1]-vh*1.02;r.visible=G.chu.visible=naRua;const q2=cl((suave-M.p[0]+vh*.22)/(M.p[1]-vh*.55)),mostra=suave>M.v[0]+M.v[1]-vh*.7;ru.uT.value=G.chu.material.uniforms.uT.value=tt%600;G.chu.material.uniforms.uA.value=calmo()?.35:1;
 G.passos.forEach((p,k)=>{const o=PES[k],s=pe(o,q2);const sai=cl((suave-M.p[0]-M.p[1]+vh*.95)/(vh*.8)),sk=cl(sai*1.35-(1-k)*.0-(k?0:.3));p.visible=mostra&&sai<.99;const zc=L.Z+6;p.position.set(s.x*(port?.62:1)+io(sk)*7,s.y+sin(PI*sk)*.9,zc+o.z);s.r+=sin(PI*sk)*-.4;if(sk>.01)n0(k);p.rotation.set(0,(port?-.55:-.32)+(k?.05:0),s.r);p.scale.set(ESC,ESC,ESC*o.m);p.scale.z=ESC*o.m;const n=on[k];if(s.ch&&!n.f){n.f=1;n.t=0;if(mostra&&!mudo)som.passo()}if(!s.ch&&n.f&&q2<o.b-.02)n.f=0;n.t+=dt;ru.uR.value[k].set(p.position.x+.1,p.position.z,min(n.t,30),n.f?1:0);const u=p.material.userData.u;u.uT.value=tt;u.uL.value=1.5+(n.f?1.6*Math.exp(-n.t*3):0);u.uBr.value=1;u.uLed.value.z=0;u.uLc.value.set(luzCor(E.ult));if(k==1)ru.uLuz.value.set(p.position.x,p.position.z,mostra?1:0,0)});cT.set(luzCor(E.ult));ru.uLc.value.copy(cT);ru.uJan.value=diaV;
 somChuva(naRua?1:0);
 /* imagem */
 const F=G.fim,vel=cam.position.distanceTo(ant)/max(dt,.001);const dz=(ant.z-cam.position.z)/max(dt,.001),dxv=(cam.position.x-ant.x)/max(dt,.001),dyv=(cam.position.y-ant.y)/max(dt,.001),dis=max(cam.position.distanceTo(al),1.5);ant.x=cam.position.x;ant.y=cam.position.y;ant.z=cam.position.z;const k=calmo()?0:.011/dis*(1/TAN()/2);F.u.uV.value.set(cl(dxv*k/(vw/vh),-.06,.06),cl(dyv*k,-.06,.06),cl(dz*.011/dis,-.16,.16));if(Math.hypot(F.u.uV.value.x,F.u.uV.value.y,F.u.uV.value.z)<.004)F.u.uV.value.set(0,0,0);F.u.uT.value=tt%7;F.u.uE.value=(port?1.05:1)*mx(1,1.0,z)*io(ti*2.2);
 const nv=suave>vh*.5&&suave<M.p[0]-vh*.6?1:0,np=suave>=M.p[0]-vh*.6&&suave<M.f[0]-vh*.1?1:0;let fo=dis,ap=0;if(z>.02){fo=cam.position.z-1.05-(E.cp||0)*.9;ap=z*1.5}else if(nv){fo=cam.position.distanceTo(v3.set(al.x,al.y,.55));ap=1.5}else if(np){fo=cam.position.distanceTo(v3.set(0,.4,L.Z+6));ap=2.2}F.cu.uFo.value+=(fo-F.cu.uFo.value)*ex(9,dt);F.cu.uAp.value+=(ap-F.cu.uAp.value)*ex(5,dt);
 if(!mudo){G.dia.shadow.autoUpdate=diaV>.02;G.lan.shadow.autoUpdate=noiteV>.02;F.faz(G.C,cam)}
 dom(dt,z)}
const TELA=(o)=>{o.project(G.cam);return[(o.x*.5+.5)*vw,(-o.y*.5+.5)*vh]};
function dom(dt,z){const L=G.L,ab=E.abriu;if(rolY<vh&&z<.6){alvos.forEach((b,i)=>{const o=G.lug[i],a=TELA(v3.set(o.x-.98,o.y+1.08,.98)),c=TELA(v4.set(o.x+.98,o.y-.09,.98));b.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px)`;b.style.width=(c[0]-a[0]).toFixed(1)+'px';b.style.height=(c[1]-a[1]).toFixed(1)+'px';b.classList.toggle('on',E.sobre==i)})}
 if(z>.3||notas[0].k>0){const i=E.sel>=0?E.sel:E.ult,p=G.pares[i],t=TENIS[i],ALT=p.geometry.userData.alt,PA={baixo:[[.1,.12,.32],[.52,.42,.18],[-.93,.8,0]],cano:[[.1,.14,.32],[.34,.52,.2],[-.84,1.06,.1]],plataforma:[[-.35,.24,.34],[.8,.5,.12],[.2,.2,.38]],corrida:[[.95,.33,.1],[.45,.5,.2],[-1.05,.22,.12]]}[t.forma],DE=port?(t.forma=='corrida'?[[.0,.14],[-.3,.2],[0,0]]:[[-.24,.11],[.1,.19],[0,0]]):{baixo:[[-.2,.16],[.1,-.27],[-.14,-.2]],cano:[[-.22,.17],[.1,-.3],[-.17,.1]],plataforma:[[-.24,.12],[.1,-.3],[.2,.12]],corrida:[[.02,.2],[-.02,-.33],[-.17,-.1]]}[t.forma];
  notas.forEach((n,k)=>{n.k=cl(n.k+(E.sel>=0&&E.compra<0&&z>.8?dt*1.5:-dt*5),-.6,1.6);const v=cl(n.k-k*.16);p.localToWorld(v3.set(...PA[k]));const a=TELA(v3),e=ioo(v),mob=port&&(k==2||k==1&&(notas[0].w+(n.w||n.p.offsetWidth)>vw-26||vh<700));let bx=a[0]+DE[k][0]*vw,by=a[1]+DE[k][1]*vh;const mw=(n.w||(n.w=n.p.offsetWidth))/2+10;bx=cl(bx,mw,(port?vw:M.lim)-mw);n.l.setAttribute('x1',a[0]);n.l.setAttribute('y1',a[1]);n.l.setAttribute('x2',mx(a[0],bx,e));n.l.setAttribute('y2',mx(a[1],by,e));n.c.setAttribute('cx',a[0]);n.c.setAttribute('cy',a[1]);const o=mob?0:cl(v*4);n.l.style.opacity=n.c.style.opacity=o;n.p.style.opacity=mob?0:cl((v-.72)*4);n.p.style.transform=`translate(${bx.toFixed(1)}px,${by.toFixed(1)}px) translate(-50%,-50%) scale(${mx(.7,1,io((v-.7)*3.3)).toFixed(3)})`})}
 const r=(e,a)=>cl((suave-e[0])/(e[1]-vh));if(M.v){const g=r(M.v);$$('#viagem p').forEach((e,i)=>e.classList.toggle('on',suave>M.v[0]-vh*.45&&suave<M.v[0]+M.v[1]-vh*.75&&min(2,Math.floor(g*3))==i));const w=(suave-M.p[0]+vh*.22)/(M.p[1]-vh*.55),na=suave>M.p[0]-vh*.45&&suave<M.p[0]+M.p[1]-vh*.7;$('choveu').classList.toggle('on',na&&w<.4);$('pisa').classList.toggle('on',na&&w>=.4);$('poca_t').classList.toggle('on',na&&w>=.62)}
 raiz.classList.toggle('rolou',suave>vh*.12);raiz.classList.toggle('chegou',ti>3.2);raiz.classList.toggle('letreiro',ti<2.6||suave>M.f[0]-vh*.5)}
$('avanca').onclick=()=>scrollTo({top:M.v[0]+2,behavior:'smooth'});$$('[data-loja]').forEach(b=>b.onclick=()=>{scrollTo({top:0,behavior:calmo()?'instant':'smooth'})});

/* ---------- entradas ---------- */
addEventListener('scroll',()=>{rolY=max(0,scrollY);if(E.sel>=0&&rolY>vh*.06)fecha();if(ti<4&&rolY>20)ti=max(ti,3.4)},{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||E.noite){mX=e.clientX/vw-.5;mY=e.clientY/vh-.5;temMouse=true}if(arr&&E.sel>=0&&E.compra<0){const d=(e.clientX-arr.x)*.0085;vx=(d-arr.d);gx+=vx;arr.d=d;gy=cl(arr.gy+(e.clientY-arr.y)*.004,-.5,.7)}},{passive:true});
$('mao').addEventListener('pointerdown',e=>{if(E.sel<0)return;arr={x:e.clientX,y:e.clientY,d:0,gy};raiz.classList.add('pega')});['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{arr=null;raiz.classList.remove('pega')}));
addEventListener('pointerdown',()=>{if(ti<3.2)ti=max(ti,1.35)});
addEventListener('keydown',e=>{if(e.key=='Escape'){if($('gaveta').classList.contains('on'))$('fechaS').click();else fecha()}else if(E.sel>=0&&e.key=='ArrowRight')passa(1);else if(E.sel>=0&&e.key=='ArrowLeft')passa(-1)});
$('mov').onclick=()=>{raiz.classList.remove('calmo');try{localStorage.setItem('movimento','1')}catch(e){}ti=-.2;scrollTo({top:0,behavior:'instant'});passo.k=-1};

/* ---------- tamanho e ciclo ---------- */
function tam(){if(!G)return;const w=cv.clientWidth,h=cv.clientHeight,d=G.fraco?.5:min(devicePixelRatio||1,port?1.75:1.5)*G.niv;R.setSize(w*d|0,h*d|0,false);G.fim.tam(w*d|0,h*d|0);G.rua.getRenderTarget().setSize(w*d*.6|0,h*d*.6|0);G.cam.aspect=w/h;G.cam.fov=port?40:28;G.cam.updateProjectionMatrix()}
function mede(){vw=raiz.clientWidth;vh=innerHeight;if(G&&(vw/vh<.85)!=port){location.reload();return}const t=e=>{const b=$(e).getBoundingClientRect();return[b.top+scrollY,b.height]};M.v=t('viagem');M.p=t('poca');M.f=t('fora');M.lim=$('lado').offsetLeft-10;notas.forEach(n=>n.w=0);tam();if(G)poses()}
let lw=vw,lh=vh;addEventListener('resize',()=>{if(raiz.clientWidth!=lw||abs(innerHeight-lh)>140){lw=raiz.clientWidth;lh=innerHeight;mede()}});document.fonts.ready.then(mede);
let t0=0,som1=0,qn=0;function ciclo(n){const real=(n-t0)/1000,dt=min(.045,real||.016);t0=n;passo(dt);if(ti>6&&real<.5){som1+=real;if(++qn>=70){if(som1/qn>.026&&G.niv>.55){G.niv-=.18;tam()}som1=qn=0}}if(!window.__parado)requestAnimationFrame(ciclo)}
window.__passo=(n=60)=>{for(let i=0;i<n;i++)passo(1/60,i<n-1)};window.__e=E;window.__v=v=>{ti=v};window.__m=M;
window.addEventListener('unhandledrejection',e=>console.error(e.reason));
if(G)(async()=>{const [masc,det,normal,orm]=await Promise.all(['masc.jpg','det.jpg','normal.jpg','orm.jpg'].map(n=>G.tx(n)));const fs=formas();TENIS.forEach((t,i)=>{const m=Lz.tenisMat(t,{masc,det,normal,orm});pinta(m,i,0);const p=new T.Mesh(fs[t.forma],m);p.castShadow=true;p.frustumCulled=false;G.C.add(p);G.pares.push(p)});
 G.passos=[0,1].map(()=>{const p=new T.Mesh(G.pares[0].geometry,G.pares[0].material);p.frustumCulled=false;p.visible=false;G.C.add(p);return p});G.calca=()=>{const o=G.pares[E.ult];G.passos.forEach((p,k)=>{if(p.userData.i!==E.ult||p.userData.c!==cor[E.ult]){p.userData.i=E.ult;p.userData.c=cor[E.ult];const m=p.userData.m=Lz.tenisMat(TENIS[E.ult],{masc,det,normal,orm});pinta(m,E.ult,cor[E.ult]);p.material.dispose&&p.userData.m0&&p.userData.m0.dispose();p.userData.m0=m;p.material=m;p.geometry=o.geometry}})};G.calca();addEventListener('scroll',()=>{if(rolY>vh*.5)G.calca()},{passive:true});
 mede();ti=q.has('direto')?9:calmo()?1.2:0;R.compile(G.C,G.cam);raiz.classList.add('pronto');if(!window.__parado)requestAnimationFrame(n=>{t0=n;ciclo(n)})})().catch(e=>{console.error(e);raiz.classList.add('sem3d','pronto','chegou')});
else raiz.classList.add('pronto','chegou');
