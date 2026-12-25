'use strict';(()=>{const{T,$,raiz,cl,mx,io,calmo,mouse,modelo,luzes,poe,peca,copia,mat,vai,tela,sombra,escolhe,zap,R$,dias,nome,cena}=K;const oi='Oi! ';
let div=0;const S=['Da casa','Calabresa','Marguerita','Quatro queijos'],A=escolhe('a',[['Média, 6 fatias',52],['Grande, 8 fatias',64],['Família, 12 fatias',82]],u,1),B=escolhe('m',S,u),C=escolhe('c',['Igual',...S],u);
function u(){const s=C.v!='Igual'&&C.v!=B.v;div=s?1:0;$('v').textContent=R$(A.v[1]);zap($('ir'),oi+'Quero uma pizza:\n'+A.v[0]+'\n'+(s?'Metade '+B.v.toLowerCase()+', metade '+C.v.toLowerCase():'Inteira '+B.v.toLowerCase())+'\nTotal: '+R$(A.v[1]))}u();
/*          x y s rx ry rz fatia metades */
const web={topo:[2.15,-.15,4.1,1.12,0,-.12,0,0],fatia:[.1,.1,3.1,.95,0,0,1,0],meia:[0,0,2.7,1.45,0,0,0,1],pedido:[-1.4,0,2.75,1.2,0,.08,0,.5],fim:[1.7,.3,2.9,.8,0,-.1,0,0]},cel={topo:[.35,-.55,2.7,1.15,0,-.12,0,0],fatia:[0,.05,1.9,1,0,0,1,0],meia:[0,.35,1.45,1.45,0,0,0,1],pedido:[0,.86,1.5,1.2,0,0,0,.5],fim:[.1,.5,1.75,.85,0,-.1,0,0]};
let o,mA,mB,fa,pl,g=0,ft=0,me=0;const V=T.Vector3,pw=[0,1,2,3].map(()=>new T.Plane()),nn=new V(),pt=new V();
/* corta a pizza: A e B sao as metades, fa e a fatia */
cena({web,cel,luz:.62,tom:1.08,async monta(M){M.R.localClippingEnabled=true;luzes(M.S,{a:['#ffdcae',3,[-3,6,4]],b:['#ff7a33',3,[4,.6,-4]]});const z=await modelo('pizza',{por:'largura'});o=new T.Group();M.S.add(o);const tab=peca(z,/Tarelka/);pl=new T.Group();
 mA=copia(z);mB=copia(z);fa=copia(z);[mA,mB,fa].forEach(q=>{q.traverse(m=>{if(m.isMesh&&/Tarelka/.test(m.name))m.visible=false;if(m.isMesh){m.material.clipShadows=true;m.material.side=2}});o.add(q)});z.traverse(m=>{if(m.isMesh&&!/Tarelka/.test(m.name))m.visible=false});o.add(z);o.tab=z;
 o.lA=[new T.Plane(new V(1,0,0),0)];o.lB=[new T.Plane(new V(-1,0,0),0)];const a=Math.PI/8;/* fatia para frente (z+) dentro da metade A e B */
 o.w=[new V(Math.cos(a),0,Math.sin(a)),new V(-Math.cos(a),0,Math.sin(a))]},
quadro(M,dt,t){const p=M.pose;g+=dt*(calmo||p[6]>.4||p[7]>.7?0:.09);const gg=(g+mouse.g)*(1-cl(p[6]+(p[7]>.7?1:0)));o.position.set(p[0],p[1]+Math.sin(t*.8)*.01,0);o.scale.setScalar(p[2]);o.rotation.set(p[3],0,p[5]);o.rotateY(gg);
 ft=vai(ft,p[6]*(M.cena=='fatia'?io(cl(M.pr2*1.6)):0),dt,8);me=vai(me,p[7]*(M.cena=='pedido'?div*2:1),dt,7);const mm=M.cena=='pedido'?me*.55:me;
 mA.position.x=mm*.09;mB.position.x=-mm*.09;mA.rotation.y=-mm*.05;mB.rotation.y=mm*.05;fa.position.set(0,ft*.16,ft*.3);fa.rotation.x=ft*.12;o.updateMatrixWorld(true);
 const pla=(q,n)=>{nn.copy(n).transformDirection(q.matrixWorld);pt.set(0,0,0).applyMatrix4(q.matrixWorld);return new T.Plane().setFromNormalAndCoplanarPoint(nn,pt)},X=new V(1,0,0),W=o.w,neg=v=>v.clone().negate();
 const cor=ft>.002;[[mA,X],[mB,neg(X)]].forEach(([q,n],i)=>{const lado=pla(q,n),w=pla(q,neg(W[i?0:1]).negate().negate());q.traverse(m=>{if(m.isMesh){m.material.clippingPlanes=cor?[lado,pla(q,i?neg(W[0]):neg(W[1]))]:[lado]}})});
 fa.visible=cor;if(cor){const a=pla(fa,W[0]),b=pla(fa,W[1]);fa.traverse(m=>{if(m.isMesh)m.material.clippingPlanes=[a,b]})}}})
})()
