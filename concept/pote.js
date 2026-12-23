// Desenha o pote 3D e os rótulos em canvas. Fontes: M600, M700, M800 (Montserrat).
(()=>{
const W=1080,H=1920;
const C={g:'#072F28',g2:'#0E463B',o:'#D8AE6B',c:'#F5EEE2',k:'#0A2621',r:'#D2452F',w:'#fff',goi:'#E25563',ok:'#2E8B62'};
const cl=v=>v<0?0:v>1?1:v, out=v=>1-Math.pow(1-cl(v),4), inn=v=>Math.pow(cl(v),3), io=v=>{v=cl(v);return v<.5?8*v**4:1-Math.pow(-2*v+2,4)/2};
const back=v=>{v=cl(v)-1;return 1+2.2*v*v*v+1.2*v*v}; const s=(t,a,d)=>cl((t-a)/d); const mix=(a,b,p)=>a+(b-a)*p;
const font=(c,w,z)=>{c.font=`${z}px M${w}`};
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function T(c,str,x,y,z,w,col,al='left',ls=0){font(c,w,z);c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.letterSpacing=ls+'px';c.fillText(str,x,y);c.letterSpacing='0px'}
// linha de apoio
function sup(c,str,t,t0,t1,y,col,z=62){const p=out(s(t,t0,.22)),e=s(t,t1,.14);if(p<=0||e>=1)return;c.save();c.globalAlpha*=p*(1-e);if(p<.98)c.filter=`blur(${10*(1-p)}px)`;T(c,str,540,y-20*e,z,600,col,'center',-1);c.restore()}
// palavra grande letra por letra
function big(c,str,t,t0,t1,y,col,max=200,mw=850,step=.036){const e=s(t,t1,.14);if(t<t0||e>=1)return;font(c,800,100);const k=.04;
 const w100=c.measureText(str).width-k*100*(str.length-1);const z=Math.min(max,mw/w100*100);font(c,800,z);c.textAlign='left';c.textBaseline='alphabetic';
 const x0=540-w100*z/200;for(let i=0;i<str.length;i++){if(str[i]==' ')continue;const p=out((t-t0-i*step)/.31);if(p<=0)continue;const x=x0+c.measureText(str.slice(0,i+1)).width-c.measureText(str[i]).width-k*z*i;
 c.save();c.globalAlpha*=p*(1-e);if(p<.97)c.filter=`blur(${14*(1-p)}px)`;c.fillStyle=col;c.fillText(str[i],x+30*(1-p),y+25*(1-p)-20*e);c.restore()}return z}
function hex(c,x,y,r,rot=0){c.beginPath();for(let i=0;i<6;i++){const a=rot-Math.PI/2+i*Math.PI/3;c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}c.closePath()}
function line(c,pts,p,col,w){if(p<=0)return;let L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const m=L.at(-1)*cl(p);
 c.beginPath();c.moveTo(...pts[0]);let q=pts[0];for(let i=1;i<pts.length;i++){if(L[i]<=m){q=pts[i];c.lineTo(...q)}else{const f=(m-L[i-1])/(L[i]-L[i-1]);q=[mix(pts[i-1][0],pts[i][0],f),mix(pts[i-1][1],pts[i][1],f)];c.lineTo(...q);break}}
 c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();return q}
const ell=(x,y,a,b,r=0,n=60)=>Array.from({length:n+4},(_,i)=>{const g=-2.2+i/n*6.283,k=1+.0012*i;const X=a*k*Math.cos(g),Y=b*k*Math.sin(g);return[x+X*Math.cos(r)-Y*Math.sin(r),y+X*Math.sin(r)+Y*Math.cos(r)]});
function check(c,x,y,r,p,bg=C.ok,fg='#fff'){if(p<=0)return;const k=back(p);c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=bg;c.fill();line(c,[[-r*.42,r*.02],[-r*.1,r*.34],[r*.45,-r*.3]],s(p,.3,.7),fg,r*.2);c.restore()}
function cross(c,x,y,r,p){if(p<=0)return;const k=back(p);c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=C.r;c.fill();const q=r*.34;line(c,[[-q,-q],[q,q]],1,'#fff',r*.2);line(c,[[q,-q],[-q,q]],1,'#fff',r*.2);c.restore()}
function card(c,x,y,w,h,r,col='#fff',sh='rgba(3,24,20,.32)'){c.save();c.shadowColor=sh;c.shadowBlur=60;c.shadowOffsetY=28;rr(c,x,y,w,h,r);c.fillStyle=col;c.fill();c.restore()}
function lupa(c,x,y,w){const k=w/260;c.save();c.translate(x,y);c.scale(k,k);rr(c,0,0,260,104,10);c.fillStyle='#fff';c.fill();c.strokeStyle='#000';c.lineWidth=5;c.stroke();
 c.beginPath();c.arc(44,42,22,0,7);c.lineWidth=8;c.stroke();line(c,[[60,60],[76,80]],1,'#000',11);T(c,'ALTO EM',92,36,30,800,'#000');rr(c,88,46,162,48,6);c.fillStyle='#000';c.fill();T(c,'AÇÚCAR',169,67,19,800,'#fff','center');T(c,'ADICIONADO',169,87,19,800,'#fff','center');c.restore()}
function guava(c,x,y,r){c.save();c.translate(x,y);for(const[a,b]of[[1,'#7FA648'],[.93,'#F9C9B4'],[.86,'#F28A83'],[.55,'#D9404F']]){c.beginPath();c.arc(0,0,r*a,0,7);c.fillStyle=b;c.fill()}
 for(let i=0;i<22;i++){const g=i*2.4,d=r*.1+r*.38*Math.sqrt(i/22);c.save();c.translate(d*Math.cos(g),d*Math.sin(g));c.rotate(g);c.beginPath();c.ellipse(0,0,r*.05,r*.032,0,0,7);c.fillStyle='#FCE6C8';c.fill();c.restore()}c.restore()}
function leaf(c,x,y,l,a,col='#7FA648'){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-l*.42,l,0);c.quadraticCurveTo(l*.5,l*.42,0,0);c.fillStyle=col;c.fill();line(c,[[l*.08,0],[l*.88,0]],1,'rgba(7,47,40,.35)',l*.025);c.restore()}
// painel frontal 640x560
function front(c,st,o={}){o={lupa:1,peso:1,nome:1,...o};c.save();
 if(st=='nice'){c.fillStyle=o.bg||C.goi;c.fillRect(0,0,640,560);c.beginPath();c.arc(560,500,300,0,7);c.fillStyle='rgba(255,255,255,.13)';c.fill();
  T(c,'SUA MARCA',46,74,30,800,C.c,'left',4);T(c,'Geleia de',46,252,58,600,C.c,'left',-1);T(c,o.fruta||'goiaba',42,362,126,800,'#fff','left',-5);
  if(!o.simple){leaf(c,470,372,120,-.9);leaf(c,560,356,110,-.3,'#A9C46C');guava(c,530,474,112)}else{leaf(c,440,470,150,-.5,'rgba(255,255,255,.5)')}
  if(o.peso)T(c,'Peso líquido 220 g',46,510,28,700,C.c);if(o.lupa)lupa(c,350,32,250)}
 else{c.fillStyle='#F4F4F1';c.fillRect(0,0,640,560);c.strokeStyle='#B9B9B3';c.lineWidth=4;c.strokeRect(14,14,612,532);
  T(c,'SUA MARCA',46,84,28,600,'#444');if(o.nome)T(c,'Geleia de goiaba',46,296,54,600,'#333');else T(c,'Goiaba',46,296,54,600,'#333');if(o.peso)T(c,'Peso líquido 220 g',46,506,28,600,'#444');if(o.lupa)lupa(c,350,32,250)}
 c.restore()}
const ROWS=[['Valor energético (kcal)','260','52','3'],['Carboidratos (g)','65','13','4'],['  Açúcares totais (g)','60','12',''],['  Açúcares adicionados (g)','45','9','18'],['Proteínas (g)','0','0','0'],['Gorduras totais (g)','0','0','0'],['  Gorduras saturadas (g)','0','0','0'],['  Gorduras trans (g)','0','0','0'],['Fibras alimentares (g)','3,5','0,7','3'],['Sódio (mg)','5','1','0']];
// tabela em base 760 de largura, altura 700
function table(c,x,y,w,porc='20 g'){const k=w/760;c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#fff';c.fillRect(0,0,760,712);c.strokeStyle='#000';c.lineWidth=5;c.strokeRect(0,0,760,712);
 T(c,'INFORMAÇÃO NUTRICIONAL',380,58,44,800,'#000','center',-1);c.fillRect(0,80,760,4);T(c,'Porções por embalagem: 11',24,126,31,600,'#000');T(c,'Porção: '+porc+' (1 colher de sopa)',24,170,31,600,'#000');c.fillRect(0,190,760,10);
 T(c,'100 g',478,236,28,800,'#000','center');T(c,porc,592,236,28,800,'#000','center');T(c,'%VD*',700,236,28,800,'#000','center');
 ROWS.forEach((r,i)=>{const Y=252+i*40;c.fillRect(0,Y,760,2);T(c,r[0].trim(),r[0][0]==' '?46:24,Y+30,26,600,'#000');T(c,r[1],478,Y+30,27,600,'#000','center');T(c,r[2],592,Y+30,27,600,'#000','center');T(c,r[3],700,Y+30,27,600,'#000','center')});
 c.fillRect(0,652,760,5);for(const X of[420,536,648])c.fillRect(X,200,2,452);T(c,'*Percentual de valores diários fornecidos pela porção.',24,692,23,600,'#000');c.restore()}
// textura completa 2400x560 (volta inteira)
function wrap(st,o={}){const k=Object.assign(document.createElement('canvas'),{width:2400,height:560}),c=k.getContext('2d');const n=st=='nice';c.fillStyle=n?(o.bg||C.goi):'#F4F4F1';c.fillRect(0,0,2400,560);
 c.save();c.translate(880,0);c.beginPath();c.rect(0,0,640,560);c.clip();front(c,st,o);c.restore();
 if(o.so)return k;if(n){c.fillStyle=C.c;c.fillRect(290,0,540,560);c.fillRect(1570,0,540,560)}
 table(c,310,45,500);T(c,'INGREDIENTES:',1600,80,26,800,'#111');['Polpa de goiaba, açúcar,','geleificante pectina e','acidulante ácido cítrico.','','NÃO CONTÉM GLÚTEN','','Conservar em geladeira','após aberto.','','Lote e validade: ver tampa'].forEach((l,i)=>T(c,l,1600,118+i*34,25,l.startsWith('NÃO')?800:600,'#111'));
 for(let i=0,x=1610;x<1850;i++){const w=2+(i*7%5)*1.6;c.fillStyle='#111';c.fillRect(x,468,w,70);x+=w+3+(i*5%4)}return k}
// pote: raio 230, corpo 470
function jar(c,x,y,k,ang,tex,o={}){const R=230,ry=34,top=-190,bot=250;c.save();c.translate(x,y);if(o.roll)c.rotate(o.roll);c.scale(k,k);if(o.a!=null)c.globalAlpha*=o.a;
 if(o.sh!==0){c.save();c.translate(0,bot+30);c.scale(1,.17);const g=c.createRadialGradient(0,0,60,0,0,330);g.addColorStop(0,'rgba(2,18,15,.55)');g.addColorStop(1,'rgba(2,18,15,0)');c.fillStyle=g;c.fillRect(-340,-340,680,680);c.restore()}
 const body=()=>{c.beginPath();c.moveTo(-R+26,top-34);c.quadraticCurveTo(-R,top-10,-R,top+30);c.lineTo(-R,bot-24);c.bezierCurveTo(-R,bot+ry+8,R,bot+ry+8,R,bot-24);c.lineTo(R,top+30);c.quadraticCurveTo(R,top-10,R-26,top-34);c.closePath()};
 const jam=o.jam||['#4E0B14','#B02A37','#D8505A','#7C1522'];let g=c.createLinearGradient(-R,0,R,0);[0,.28,.42,1].forEach((p,i)=>g.addColorStop(p,jam[i]));body();c.fillStyle=g;c.fill();
 c.save();body();c.clip();g=c.createLinearGradient(0,top-40,0,top+40);g.addColorStop(0,'rgba(255,240,230,.75)');g.addColorStop(1,'rgba(255,240,230,0)');c.fillStyle=g;c.fillRect(-R,top-40,2*R,80);c.restore();
 const ly=-150,lh=340;if(tex){const la=o.la==null?1:o.la;c.save();c.globalAlpha*=la;const st=2.5/Math.max(k,.5);const U=a=>((a/6.28318+.5)%1+1)%1*2400;
  for(let px=-R;px<R;px+=st){const a=Math.asin(px/R),b=Math.asin(Math.min(1,(px+st)/R));const u=U(ang+a),w=Math.max(.5,(b-a)/6.28318*2400);c.drawImage(tex,Math.min(u,2400-w),0,w,560,px,ly+ry*Math.cos((a+b)/2),st+.6,lh)}c.restore()}
 c.save();body();c.clip();g=c.createLinearGradient(-R,0,R,0);[[0,'rgba(0,0,0,.5)'],[.16,'rgba(0,0,0,.12)'],[.22,'rgba(255,255,255,.34)'],[.29,'rgba(255,255,255,.1)'],[.34,'rgba(255,255,255,0)'],[.66,'rgba(0,0,0,.02)'],[.88,'rgba(0,0,0,.24)'],[.94,'rgba(255,255,255,.12)'],[1,'rgba(0,0,0,.5)']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fillRect(-R,top-40,2*R,560);c.restore();
 // tampa
 const L=214,lt=top-116,lb=top-34,e=30;g=c.createLinearGradient(-L,0,L,0);(o.lid||['#7A5A28','#F0D29B','#D8AE6B','#8A672F']).forEach((q,i)=>g.addColorStop([0,.25,.55,1][i],q));
 c.beginPath();c.moveTo(-L,lt);c.lineTo(-L,lb);c.ellipse(0,lb,L,e,0,Math.PI,0,true);c.lineTo(L,lt);c.closePath();c.fillStyle=g;c.fill();
 c.save();c.clip();for(let i=0;i<44;i++){const a=((i/44*6.283-ang)%6.283+6.283)%6.283;if(Math.cos(a)<0)continue;const X=L*Math.sin(a);c.fillStyle='rgba(60,38,8,.22)';c.fillRect(X,lt,5*Math.cos(a)+.6,130)}c.restore();
 c.beginPath();c.ellipse(0,lt,L,e,0,0,7);g=c.createLinearGradient(-L,lt-30,L,lt+30);g.addColorStop(0,'#F7E2B8');g.addColorStop(1,o.lid?o.lid[2]:'#C99A52');c.fillStyle=g;c.fill();c.beginPath();c.ellipse(0,lt+2,L*.86,e*.8,0,0,7);c.strokeStyle='rgba(90,60,20,.28)';c.lineWidth=3;c.stroke();
 c.restore()}
function bg(c,col,lit='rgba(255,255,255,.07)',cy=900){c.fillStyle=col;c.fillRect(-60,-60,W+120,H+120);const g=c.createRadialGradient(540,cy,0,540,cy,1000);g.addColorStop(0,lit);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-60,-60,W+120,H+120)}
function cursor(c,x,y,p,press=0){if(p<=0)return;c.save();c.globalAlpha*=cl(p);c.translate(x,y);c.scale(1-.18*press,1-.18*press);c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=22;c.shadowOffsetY=8;c.beginPath();c.arc(0,0,38,0,7);c.fillStyle='rgba(7,47,40,.9)';c.fill();c.shadowColor='transparent';c.lineWidth=5;c.strokeStyle='#fff';c.stroke();c.restore()}
window.Pote={wrap,jar};
})();
