'use strict';(()=>{const{T,$,raiz,cl,mx,io,calmo,mouse,modelo,luzes,poe,peca,copia,mat,vai,tela,sombra,escolhe,zap,R$,dias,nome,cena}=K;const oi='Oi! ';
if(nome){const a=document.querySelector('#topo .a');a.textContent=nome;a.style.fontSize=Math.min(15,130/nome.length)+'vw';document.querySelector('#topo .z').textContent=''}
const A=escolhe('a',[['Morango com chocolate',9.5],['Cenoura com nozes',8]],u),B=escolhe('m',[['10',10,.82],['20',20,1],['30',30,1.16]],u,1),D=dias(5).slice(1),C=escolhe('c',D,u);
function u(){const v=A.v[1]*B.v[1];$('v').textContent=R$(v);zap($('ir'),oi+'Quero encomendar um bolo de '+A.v[0].toLowerCase()+' pra '+B.v[0]+' pessoas, pra '+C.v+'.\nTotal: '+R$(v))}u();
/* x y s rx ry rz troca(0 morango,1 cenoura) */
const web={topo:[.3,-1.1,9.5,.5,.4,.05,0],inteiro:[1.45,-.1,3.3,.62,1.4,0,0],cenoura:[-1.5,.25,3.1,.85,.4,-.1,1],pedido:[1.55,-.1,2.9,.6,0,0,0],fim:[1.5,.35,2.7,.55,.6,.06,0]},cel={topo:[.2,-.5,5.4,.55,.4,.05,0],inteiro:[0,.7,1.75,.7,1.4,0,0],cenoura:[0,.7,1.75,.85,.4,-.1,1],pedido:[0,.92,1.5,.6,0,0,0],fim:[0,.62,1.6,.55,.6,.06,0]};
let L=[],pt,so,es=1;
cena({web,cel,luz:.9,async monta(M){luzes(M.S,{b:['#ffd6dd',2.2,[5,2,-4]]});L=[await modelo('bolo-morango',{por:'largura'}),await modelo('bolo-cenoura',{por:'largura'})];L.forEach(q=>{M.S.add(q);q.k=0});L[0].k=1;
 const pf=[[0,0],[.5,0],[.56,.015],[.575,.03],[.565,.034],[.5,.02],[0,.02]].map(q=>new T.Vector2(...q)),pe=[[.2,-.3],[.19,-.285],[.05,-.25],[.035,-.12],[.07,-.02],[.12,0]].map(q=>new T.Vector2(...q)),mp=new T.MeshPhysicalMaterial({color:'#fff',roughness:.18,clearcoat:1,side:2});pt=new T.Group();[pf,pe].forEach(q=>{const m=new T.Mesh(new T.LatheGeometry(q,80),mp);m.castShadow=m.receiveShadow=true;pt.add(m)});M.S.add(pt)},
quadro(M,dt,t){const p=M.pose,pd=M.cena=='pedido',q=pd?A.i:p[6]>.5?1:0;es=vai(es,pd?B.v[2]:1,dt,7);const h=[.16,.215];pt.k=vai(pt.k||0,M.cena=='topo'?0:1,dt,6);L.forEach((b,i)=>{b.k=vai(b.k,i==q?1:0,dt,8);b.visible=b.k>.02;poe(b,p,mouse.g+t*(calmo?0:.14)+M.pr*.8);b.scale.multiplyScalar(Math.max(.001,b.k)*es);if(b.k<.98)b.rotateY((1-b.k)*2)});
 pt.visible=pt.k>.02;poe(pt,p,0);pt.translateY(-h[q]*p[2]*es-.02*p[2]);pt.scale.multiplyScalar(pt.k*Math.max(1,es*1.02))}})
})()
