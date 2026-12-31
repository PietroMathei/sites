"use strict";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const VAZIO="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
$$("img").forEach(i=>{const f=()=>{if(i.dataset.f)return;i.dataset.f=1;i.removeAttribute("srcset");i.src=VAZIO};i.addEventListener("error",f);addEventListener("load",()=>{if(i.loading!=="lazy"&&i.complete&&!i.naturalWidth)f()})});
const val=n=>{const e=$('input[name="'+n+'"]:checked');return e?e.value:""},vals=n=>$$('input[name="'+n+'"]:checked').map(e=>e.value),txt=id=>$("#"+id).value.trim().slice(0,160);
const zap=(num,t)=>"https://wa.me/"+num+"?text="+encodeURIComponent(t);
const NS="http://www.w3.org/2000/svg",svg=$("#planta"),MAR="#14233f",VER="#c81f38";
const m=v=>(v/100).toFixed(2).replace(".",",")+" m";
function el(t,a,txt){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt)e.textContent=txt;svg.append(e);return e}
function desenha(){
 const L=+$("#larg").value/100,H=+$("#alt").value/100,a=val("amb");svg.replaceChildren();
 const k=Math.min(500/L,310/H),x0=96+(500-L*k)/2,chao=362,topo=chao-H*k;
 const X=v=>x0+v*k,Y=v=>chao-v*k;
 const R=(x,y,w,h,f="#fff",s=1.6)=>el("rect",{x:X(x),y:Y(y+h),width:Math.max(0,w*k),height:h*k,fill:f,stroke:MAR,"stroke-width":s});
 const Ln=(x1,y1,x2,y2,s=1.4,c=MAR)=>el("line",{x1:X(x1),y1:Y(y1),x2:X(x2),y2:Y(y2),stroke:c,"stroke-width":s});
 el("rect",{x:x0,y:topo,width:L*k,height:H*k,fill:"#f7fafd",stroke:MAR,"stroke-width":2.6});
 const mod=(x,w,y,h,larg,puxa,f="#e9dccb")=>{const n=Math.max(1,Math.round(w/larg)),p=w/n;for(let i=0;i<n;i++){R(x+i*p,y,p,h,f);const lado=i%2?x+i*p+.06:x+(i+1)*p-.06;if(puxa==="alto")Ln(lado,y+h-.22,lado,y+h-.08,2.4);else if(puxa==="baixo")Ln(lado,y+.06,lado,y+.2,2.4);else if(puxa==="meio")Ln(lado,y+h/2-.16,lado,y+h/2+.16,2.6)}};
 if(a==="Cozinha"){const g=L>=2?.75:0,b=L-g;R(0,0,b,.1,MAR);mod(0,b,.1,.77,.6,"alto");R(0,.87,b,.05,"#c3ccd6");const t=Math.min(H,2.3);mod(0,b,1.5,t-1.5,.6,"baixo","#fff");if(g){R(b,0,g,Math.min(H,2.3),"#c3ccd6");Ln(b,.75,L,.75);Ln(b+.09,.95,b+.09,1.4,2.6);Ln(b+.09,.4,b+.09,.65,2.6)}Ln(.05,1.46,b-.05,1.46,3,"#e8a628")}
 else if(a==="Guarda-roupa"){const h=Math.min(H,2.7),n=Math.max(1,Math.round(L/.55)),p=L/n;for(let i=0;i<n;i++){if(n>2&&i===Math.floor(n/2)){R(i*p,0,p,h,"#fff");[.45,.8,h-.4].forEach(y=>Ln(i*p,y,(i+1)*p,y,2));Ln(i*p,h-.52,(i+1)*p,h-.52,2.4,VER);for(let c=1;c<5;c++)Ln(i*p+c*p/5,h-.52,i*p+c*p/5,h-1.25,1.2)}else{R(i*p,.06,p,h-.06,"#e9dccb");const z=i%2?i*p+.06:(i+1)*p-.06;Ln(z,.95,z,1.35,2.6)}}}
 else if(a==="Painel de TV"){const h=Math.min(H,2.5),r=Math.min(.9,L*.24);R(0,0,L,h,"#f1e8dc");for(let x=.05;x<r;x+=.06)Ln(x,0,x,h,1.6,"#a98a63");const tw=Math.min(1.45,(L-r)*.72),tx=r+(L-r-tw)/2;R(tx,1.05,tw,tw*.56,MAR);R(r,.25,L-r,.36,"#e9dccb");const n=Math.max(1,Math.round((L-r)/.8));for(let i=1;i<n;i++)Ln(r+i*(L-r)/n,.25,r+i*(L-r)/n,.61);Ln(r,.22,L,.22,3,"#e8a628")}
 else if(a==="Banheiro"){const w=Math.min(L,1.8),x=(L-w)/2;mod(x,w,.35,.45,.45,"alto");R(x,.8,w,.06,"#c3ccd6");R(L/2-.2,.86,.4,.13,"#fff");Ln(L/2+.26,.86,L/2+.26,1.12,3);Ln(L/2+.26,1.12,L/2+.1,1.12,3);mod(x,w,1.3,.75,.6,"","#dbe7f0")}
 else if(a==="Escritório"){R(0,.72,L,.05,"#c9a97d");const g=Math.min(.5,L*.3);R(L-g,0,g,.72,"#e9dccb");[.24,.48].forEach(y=>Ln(L-g,y,L,y));Ln(.04,0,.04,.72,4);[1.35,1.75].forEach(y=>R(0,y,L*.62,.04,"#c9a97d"));for(let i=0;i<Math.min(9,L*4);i++)R(.08+i*.07,1.39,.05,.18+(i*7%5)*.025,i%3?"#fff":VER,1);mod(L*.66,L*.34,1.35,.44,.5,"baixo","#e9dccb")}
 else{const mq=Math.min(.65,L*.45);R(0,0,mq,.86,"#fff");el("circle",{cx:X(mq/2),cy:Y(.42),r:mq*.31*k,fill:"#dbe7f0",stroke:MAR,"stroke-width":2});Ln(.06,.74,mq-.06,.74);mod(mq,L-mq,.1,.76,.5,"alto");R(0,.86,L,.05,"#c3ccd6");mod(0,L,1.5,Math.min(H,2.2)-1.5,.55,"baixo","#e9dccb")}
 const seta=(x1,y1,x2,y2,t,v)=>{el("line",{x1,y1,x2,y2,stroke:VER,"stroke-width":2});[[x1,y1],[x2,y2]].forEach(([x,y])=>el("line",v?{x1:x-8,x2:x+8,y1:y,y2:y,stroke:VER,"stroke-width":2}:{x1:x,x2:x,y1:y-8,y2:y+8,stroke:VER,"stroke-width":2}));const cx=(x1+x2)/2,cy=(y1+y2)/2,o={fill:VER,"font-size":24,"font-weight":800,"font-family":"SofiaX,sans-serif","text-anchor":"middle"};if(v){o.x=cx-12;o.y=cy;o.transform="rotate(-90 "+(cx-12)+" "+cy+")"}else{o.x=cx;o.y=cy+30}el("text",o,t)};
 seta(x0,388,x0+L*k,388,m(L*100),false);seta(x0-26,topo,x0-26,chao,m(H*100),true);
}
function atualiza(){
 $("#ol").textContent=m($("#larg").value);$("#oa").textContent=m($("#alt").value);desenha();
 const b=txt("bairro");
 const t="Olá, RF Móveis! Desenhei minha parede pelo site.\n\nMóvel: "+val("amb")+"\nLargura: "+m($("#larg").value)+"\nAltura até o teto: "+m($("#alt").value)+"\nMomento: "+val("fase")+(b?"\nBairro: "+b:"")+"\n\nPodemos marcar uma medição?";
 $("#previa").textContent=t;$("#enviar").href=zap("5548999156735",t);
}
$("#f").addEventListener("input",atualiza);$("#f").addEventListener("submit",e=>e.preventDefault());atualiza();
