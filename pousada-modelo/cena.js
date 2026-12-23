/* A cena inteira depende de uma hora só: céu, mar, luzes e a janela do quarto. */
(function(){
var $=function(i){return document.getElementById(i)},cv=$('cena'),x=cv.getContext('2d'),W=0,H=0,hora=6,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,visivel=true;
var K=[// hora, céu alto, céu baixo, mar longe, mar perto, noite 0-1
[5.5,'#5b5f95','#f0a48c','#8d7fa0','#3f6d86',.42],[6.4,'#8fb4d4','#ffd3ac','#c4b3a8','#4e95a5',.12],[8,'#93d0ea','#e3f4f3','#6fbccb','#2f93a3',0],[12,'#6fc3e8','#d5f0f6','#4db3c9','#2389a0',0],[15.5,'#83c6e4','#f3efd9','#5fb2c0','#2b8797',0],[17.4,'#f3c98f','#ffe0a3','#d7b083','#4d8c93',.06],[18.6,'#e98d73','#ffc07a','#c98378','#4a6d85',.3],[19.4,'#51467c','#d9808a','#6e5a86','#2c4767',.68],[20.4,'#17264a','#3c3f70','#243a62','#15304c',1],[23,'#0c1730','#1c2b50','#182b4d','#0f2340',1]];
function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function mix(a,b,p){a=typeof a=='string'?rgb(a):a;b=typeof b=='string'?rgb(b):b;return a.map(function(v,i){return v+(b[i]-v)*p})}
function css(c,a){c=typeof c=='string'?rgb(c):c;return 'rgba('+c.map(Math.round).join()+','+(a==null?1:a)+')'}
function luz(h){var i=0;while(i<K.length-2&&h>K[i+1][0])i++;var a=K[i],b=K[i+1],p=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));return {c1:mix(a[1],b[1],p),c2:mix(a[2],b[2],p),m1:mix(a[3],b[3],p),m2:mix(a[4],b[4],p),n:a[5]+(b[5]-a[5])*p}}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r);x.fill()}
function pol(p,c){x.fillStyle=c;x.beginPath();p.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath();x.fill()}
function brilho(a,b,r,c,al){var g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,css(c,al));g.addColorStop(1,css(c,0));x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}
var est=[];for(var i=0;i<110;i++)est.push([Math.abs(Math.sin(i*127.1)*43758.5)%1,Math.abs(Math.sin(i*311.7)*24634.6)%1,.6+(i%5)*.28,i]);
function desenha(s){
 var L=luz(hora),n=L.n,cel=W<700,hz=H*(cel?.55:.57),u=Math.min(W/1200,H/760)*(cel?1.62:1.08),quente=Math.max(0,1-Math.abs(hora-18.3)/1.5);
 var T=function(c){return mix(mix(c,'#ff9a5c',quente*.2),'#12213f',n*.66)},g=x.createLinearGradient(0,0,0,hz);
 g.addColorStop(0,css(L.c1));g.addColorStop(1,css(L.c2));x.fillStyle=g;x.fillRect(0,0,W,hz+2);
 if(n>.5)est.forEach(function(e){x.fillStyle='rgba(255,255,255,'+(n-.5)*2*(.45+.4*Math.sin(s*1.3+e[3]))+')';x.beginPath();x.arc(e[0]*W,e[1]*hz*.92,e[2],0,7);x.fill()});
 // sol nasce no mar, à esquerda, e se põe atrás do morro
 var p=(hora-5.6)/13.3,sx=W*(.1+.82*p),sy=hz+10-Math.sin(Math.PI*Math.max(0,Math.min(1,p)))*hz*.86,ast=null;
 if(p>-.03&&p<1.03){var baixo=1-Math.min(1,Math.sin(Math.PI*Math.max(0,Math.min(1,p)))*1.7);brilho(sx,sy,(170+200*baixo)*u,mix('#fffbe6','#ffb35c',baixo),.75);x.fillStyle=css(mix('#fffdf0','#ffd166',baixo));x.beginPath();x.arc(sx,sy,(34+10*baixo)*u,0,7);x.fill();ast=[sx,mix('#ffffff','#ffc36b',baixo),.62]}
 if(hora>19.3){var q=(hora-19.3)/7,lx=W*(cel?.86-.1*q:.87+.07*q),ly=hz*(cel?.3-.2*Math.sin(q*2.2):.5-.24*Math.sin(q*2.2));brilho(lx,ly,150*u,'#dfe9ff',.35);x.fillStyle='#f3f6ff';x.beginPath();x.arc(lx,ly,24*u,0,7);x.fill();x.fillStyle='rgba(190,203,232,.7)';[[ -7,-5,5],[8,4,4],[-2,10,3]].forEach(function(k){x.beginPath();x.arc(lx+k[0]*u,ly+k[1]*u,k[2]*u,0,7);x.fill()});ast=[lx,rgb('#e6eeff'),.5]}
 // nuvens
 [[.18,.3,1],[.62,.16,1.25],[.88,.42,.8]].forEach(function(k,i){var a=((k[0]*W+s*(3+i))%(W+320*u))-160*u,b=k[1]*hz,z=k[2]*u;x.fillStyle=css(mix(mix('#ffffff',L.c2,.25),'#2a3866',n*.8),.72-.3*n);x.beginPath();x.ellipse(a,b,92*z,15*z,0,0,7);x.ellipse(a-26*z,b-13*z,40*z,19*z,0,0,7);x.ellipse(a+24*z,b-9*z,34*z,14*z,0,0,7);x.fill()});
 // morros
 var mo=function(b,h,c,f){x.fillStyle=css(c);x.beginPath();x.moveTo(W*b,hz+2);for(var a=W*b;a<=W+8;a+=8){var v=(a-W*b)/(W-W*b);x.lineTo(a,hz-h*u*Math.pow(Math.sin(Math.min(1,v*1.25)*Math.PI/2),1.5)*(1+.16*Math.sin(v*7+f))-6*u*Math.sin(v*31+f)*v)}x.lineTo(W+8,hz+2);x.fill()};
 mo(cel?.42:.5,120,mix(T('#6f9d9b'),L.c2,.42),.4);mo(cel?.6:.66,150,mix(T('#3f7a68'),L.c2,.12),2);
 // mar
 g=x.createLinearGradient(0,hz,0,H*.92);g.addColorStop(0,css(L.m1));g.addColorStop(1,css(L.m2));x.fillStyle=g;x.fillRect(0,hz,W,H-hz);
 if(ast)for(i=0;i<34;i++){var d=i/34,yy=hz+4+d*d*(H*.3)+d*24,ww=(14+d*95)*u*(.5+.5*Math.abs(Math.sin(i*2.4+s*1.5)));x.fillStyle=css(ast[1],ast[2]*(1-d*.75)*(.55+.45*Math.sin(i*1.9+s*2.2)));rr(ast[0]-ww/2+Math.sin(i*3.3+s*.7)*12*u*d,yy,ww,(1.6+3*d)*u,2)}
 x.lineCap='round';for(i=0;i<9;i++){d=i/9;yy=hz+14*u+d*d*H*.32+d*30*u;x.strokeStyle=css(mix(L.m1,'#ffffff',.45),.16+.2*d);x.lineWidth=(1+2.2*d)*u;x.beginPath();for(var a=-20;a<=W+20;a+=14){var w=yy+Math.sin(a*.012/(.5+d)+s*(.6+d)+i*1.7)*(2+6*d)*u;a<0?x.moveTo(a,w):x.lineTo(a,w)}x.stroke()}
 // barco de pesca
 var bx=W*(cel?.3:.4)+Math.sin(s*.05)*40*u,by=hz+20*u+Math.sin(s*1.1)*1.6*u;x.save();x.translate(bx,by);x.scale(u,u);x.rotate(Math.sin(s*.9)*.02);pol([[-34,0],[36,0],[27,13],[-26,13]],css(T('#d8452f')));pol([[-34,0],[36,0],[35,3],[-33,3]],css(T('#ffffff')));x.fillStyle=css(T('#fff8e6'));rr(-14,-17,22,17,2);x.fillStyle=css(n>.45?'#ffd76a':T('#5e8f98'));rr(-9,-12,11,7,1);x.strokeStyle=css(T('#3c4a4a'));x.lineWidth=1.8;x.beginPath();x.moveTo(15,0);x.lineTo(15,-34);x.lineTo(30,-6);x.stroke();if(n>.45)brilho(-4,-9,30,'#ffd76a',.5);x.restore();
 // boto
 var c=(s%8)/1.5;if(c<1&&!calmo){var jx=W*(cel?.62:.2)+c*130*u,jy=hz+95*u-Math.sin(c*Math.PI)*62*u;x.save();x.beginPath();x.rect(0,0,W,hz+97*u);x.clip();x.translate(jx,jy);x.rotate((c-.5)*2.1);x.scale(u*.95,u*.95);x.fillStyle=css(T('#5d7c86'));x.beginPath();x.moveTo(46,3);x.quadraticCurveTo(30,-13,4,-13);x.quadraticCurveTo(-24,-12,-44,3);x.lineTo(-58,-7);x.lineTo(-54,6);x.lineTo(-60,15);x.lineTo(-42,8);x.quadraticCurveTo(-6,16,28,9);x.closePath();x.moveTo(4,-12);x.lineTo(-10,-26);x.lineTo(-13,-10);x.fill();x.restore();x.fillStyle='rgba(255,255,255,.65)';[-1,1].forEach(function(k){if(c<.25||c>.75)for(var j=0;j<4;j++){x.beginPath();x.arc(jx+k*(8+j*6)*u,hz+95*u-(j%2*9+3)*u,2.4*u,0,7);x.fill()}})}
 // praia
 var pr=function(a){return H*(cel?.79:.8)-Math.pow(Math.max(0,a/W),1.7)*H*(cel?.1:.13)+Math.sin(a*.006)*5*u},on=Math.sin(s*.8)*7*u;
 [[-15*u+on,css(mix(L.m2,'#ffffff',.3),.7)],[-5*u+on*.8,css(mix(T('#ffffff'),L.c2,.15),.92)],[5*u+on*.35,css(T('#d9c39a'))],[17*u,css(T('#f0dcae'))]].forEach(function(k){x.fillStyle=k[1];x.beginPath();x.moveTo(-40,H+5);for(var a=-40;a<=W+14;a+=14)x.lineTo(a,pr(a)+k[0]+Math.sin(a*.02+s*.5)*3*u);x.lineTo(W+14,H+5);x.fill()});
 // pousada
 var ox=cel?W*.62:W*.745,oy=pr(ox)+44*u;x.save();x.translate(ox,oy);x.scale(u*1.12,u*1.12);
 x.fillStyle=css(T('#c9b382'),.55);x.beginPath();x.ellipse(8,3,205,15,0,0,7);x.fill();
 var ac=Math.max(0,Math.min(1,(n-.28)/.3)),jan=function(a,b,w,h){x.fillStyle=css(T('#ffffff'));rr(a-4,b-4,w+8,h+8,2);x.fillStyle=css(mix(mix('#7fb9c4',L.c1,.45),'#ffd470',ac));x.fillRect(a,b,w,h);x.fillStyle=css(T('#ffffff'));x.fillRect(a+w/2-1.2,b,2.4,h);x.fillRect(a,b+h*.45,w,2.2)};
 [[-118,4],[-60,4],[10,4],[112,4]].forEach(function(k){x.fillStyle=css(T('#7a5a3c'));x.fillRect(k[0]-3,-16,6,18)});
 x.fillStyle=css(T('#fbf7ea'));x.fillRect(-104,-168,200,152);x.fillStyle=css(T('#e6ddc6'));x.fillRect(30,-168,66,152);
 x.strokeStyle=css(T('#d9cfb5'),.7);x.lineWidth=1;for(i=0;i<9;i++){x.beginPath();x.moveTo(-104,-154+i*16);x.lineTo(96,-154+i*16);x.stroke()}
 pol([[-124,-164],[-4,-236],[116,-164],[116,-154],[-4,-225],[-124,-154]],css(T('#17595a')));pol([[-108,-160],[-4,-224],[100,-160]],css(T('#fbf7ea')));x.fillStyle=css(T('#ffffff'));x.beginPath();x.arc(-4,-184,15,0,7);x.fill();x.fillStyle=css(mix(T('#7fb9c4'),'#ffd470',ac));x.beginPath();x.arc(-4,-184,11,0,7);x.fill();
 jan(-84,-146,34,36);jan(-26,-146,44,46);jan(48,-146,32,36);jan(-84,-72,40,40);jan(50,-72,30,40);
 x.fillStyle=css(T('#ffc93c'));rr(-22,-76,36,60,2);x.fillStyle=css(T('#17595a'));x.beginPath();x.arc(7,-46,2.2,0,7);x.fill();
 x.fillStyle=css(T('#a87b4f'));x.fillRect(-150,-18,272,9);x.fillRect(-116,-98,224,7);x.strokeStyle=css(T('#ffffff'));x.lineWidth=2.6;x.beginPath();x.moveTo(-114,-116);x.lineTo(106,-116);for(i=0;i<12;i++){x.moveTo(-114+i*20,-116);x.lineTo(-114+i*20,-98)}x.stroke();
 x.strokeStyle=css(T('#7a5a3c'));x.lineWidth=5;x.beginPath();[-112,-34,26,104].forEach(function(a){x.moveTo(a,-92);x.lineTo(a,-16)});x.moveTo(-148,-18);x.lineTo(-148,-84);x.stroke();
 var re=Math.sin(s*1.1)*3;x.fillStyle=css(T('#e2553d'));x.beginPath();x.moveTo(-148,-74);x.quadraticCurveTo(-130+re,-22,-112,-74);x.quadraticCurveTo(-130+re,-44,-148,-74);x.fill();
 if(ac){[[-67,-128],[-4,-122],[64,-128],[-64,-52],[65,-52]].forEach(function(k){brilho(k[0],k[1],62,'#ffc65c',.34*ac)});brilho(-4,-10,150,'#ffb84d',.2*ac)}
 // butiazeiro e varal de luzes
 x.strokeStyle=css(T('#8a6a49'));x.lineWidth=11;x.beginPath();x.moveTo(170,4);x.quadraticCurveTo(162,-70,176,-128);x.stroke();for(i=0;i<11;i++){a=-Math.PI*(1.12-i*.124)+Math.sin(s*.9+i)*.03;d=74+(i%3)*9;x.strokeStyle=css(T(i%2?'#4c8a5a':'#66a066'));x.lineWidth=7;x.beginPath();x.moveTo(176,-128);x.quadraticCurveTo(176+Math.cos(a)*d*.6,-128+Math.sin(a)*d*.85-12,176+Math.cos(a)*d,-128+Math.sin(a)*d*.62+22);x.stroke()}
 x.strokeStyle=css(T('#3c4a4a'),.8);x.lineWidth=1.3;x.beginPath();x.moveTo(104,-96);x.quadraticCurveTo(140,-62,172,-98);x.stroke();for(i=1;i<7;i++){d=i/7;a=104+68*d;w=-96*(1-d)*(1-d)-2*62*d*(1-d)-98*d*d+4;x.fillStyle=css(mix(T('#ffffff'),'#ffe08a',ac));x.beginPath();x.arc(a,w,2.8,0,7);x.fill();if(ac)brilho(a,w,15,'#ffd470',.6*ac)}
 x.restore();
 // capim
 x.lineCap='round';for(i=0;i<46;i++){a=W*(cel?.0:.34)+((i*97.3)%1000)/1000*W*(cel?1:.66);yy=pr(a)+(52+(i*37%60))*u;x.strokeStyle=css(T(i%3?'#7f9a55':'#a8ab5f'));x.lineWidth=2.2*u;for(var j=-1;j<2;j++){x.beginPath();x.moveTo(a,yy);x.quadraticCurveTo(a+j*3*u,yy-13*u,a+(j*9+Math.sin(s*1.2+i)*3)*u,yy-(22+i%4*4)*u);x.stroke()}}
 return L}
var F=[[5.5,'O sol nasce no mar.'],[7.3,'Café na varanda, sem pressa.'],[10,'Praia do outro lado da rua.'],[13,'Sombra, rede e um livro.'],[16.6,'O sol se põe no morro.'],[19,'As luzes se acendem.'],[21,'Só o barulho das ondas.']];
function txt(){var h=Math.floor(hora),m=Math.floor((hora-h)*6)*10,f=F[0][1];F.forEach(function(k){if(hora>=k[0])f=k[1]});$('hh').textContent=(h<10?'0':'')+h+'h'+(m||'00');if($('ht').textContent!=f)$('ht').textContent=f;$('hr').setAttribute('aria-valuetext',h+' horas. '+f)}
function lum(c){c=c.map(function(v){v/=255;return v<.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function pagina(L){var r=document.documentElement.style,ac=Math.max(0,Math.min(1,(L.n-.28)/.3));r.setProperty('--c1',css(L.c1));r.setProperty('--c2',css(L.c2));r.setProperty('--mar',css(L.m2));r.setProperty('--luz',ac);r.setProperty('--it',lum(mix(L.c1,L.c2,.35))>.2?'#0b2625':'#ffffff')}
function tam(){var d=Math.min(devicePixelRatio||1,W<700?2:1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
var ult=0,alvo=null,ini=0;function quadro(s,forca){pagina(desenha(s))}
function passo(t){requestAnimationFrame(passo);if(!visivel||t-ult<30)return;ult=t;if(alvo!=null){if(!ini)ini=t;var p=Math.min(1,(t-ini)/3600),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;hora=6+(alvo-6)*e;$('hr').value=hora;txt();if(p==1)alvo=null}quadro(t/1000)}
window.vaiPara=function(h,s){alvo=null;hora=h;$('hr').value=h;txt();quadro(s==null?2:s)};
$('hr').addEventListener('input',function(){alvo=null;hora=+this.value;txt();if(calmo)quadro(2)});addEventListener('resize',function(){tam();quadro(2)});
tam();var ag=new Date(),h=ag.getHours()+ag.getMinutes()/60;h=h<5.5?23:Math.max(5.5,Math.min(23,h));
if(calmo){hora=h;$('hr').value=h;txt();quadro(2)}else{alvo=h;txt();requestAnimationFrame(passo)}
new IntersectionObserver(function(e){visivel=e[0].isIntersecting}).observe(cv);
})();
