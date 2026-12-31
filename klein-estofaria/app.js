"use strict";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const VAZIO="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
$$("img").forEach(i=>{const f=()=>{if(i.dataset.f)return;i.dataset.f=1;i.removeAttribute("srcset");i.src=VAZIO};i.addEventListener("error",f);addEventListener("load",()=>{if(i.loading!=="lazy"&&i.complete&&!i.naturalWidth)f()})});
const val=n=>{const e=$('input[name="'+n+'"]:checked');return e?e.value:""},vals=n=>$$('input[name="'+n+'"]:checked').map(e=>e.value),txt=id=>$("#"+id).value.trim().slice(0,160);
const zap=(num,t)=>"https://wa.me/"+num+"?text="+encodeURIComponent(t);
const cv=$("#cap"),cx=cv.getContext("2d"),W=cv.width,H=cv.height,cache={};
function ruido(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function relevo(mat,cap){
 const id=mat+cap;if(cache[id])return cache[id];
 const h=new Float32Array(W*H),dif=new Float32Array(W*H),esp=new Float32Array(W*H),sx=180,sy=148;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let z;
  if(cap){const a=x/sx+.5,b=y/sy+.5,u=a+b,v=a-b,su=Math.abs(Math.sin(Math.PI*u)),sv=Math.abs(Math.sin(Math.PI*v));z=62*Math.pow(su*sv+.0009,.33);
   const fu=u-Math.round(u),fv=v-Math.round(v),d=Math.hypot((fu+fv)/2*sx,(fu-fv)/2*sy);if(d<15)z=20+Math.sqrt(225-d*d)*.95}
  else{const yy=y/H;z=70*Math.pow(Math.abs(Math.sin(Math.PI*x/(W/2)))+.0009,.22)*Math.pow(Math.sin(Math.PI*Math.min(.999,yy*.94+.03)),.2)}
  h[y*W+x]=z}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,l=h[x?i-1:i],r=h[x<W-1?i+1:i],t=h[y?i-W:i],b=h[y<H-1?i+W:i];
  let nx=(l-r)*.62,ny=(t-b)*.62,nz=1;
  if(mat==="Linho"){nx+=(Math.sin(x*1.55)*.17)*(ruido(x>>2,y)+.3);ny+=(Math.sin(y*1.55)*.17)*(ruido(x,y>>2)+.3)}
  if(mat==="Couro"){nx+=(ruido(x>>1,y>>1)-.5)*.13;ny+=(ruido((x>>1)+9,y>>1)-.5)*.13}
  const n=Math.hypot(nx,ny,nz);nx/=n;ny/=n;nz/=n;
  const d=Math.max(0,nx*-.42+ny*-.6+nz*.68),s=Math.max(0,nx*-.25+ny*-.36+nz*.9);
  const vale=cap?Math.min(1,.42+h[i]/70):Math.min(1,.5+h[i]/95);
  if(mat==="Veludo"){dif[i]=(.34+.5*d+.75*Math.pow(1-nz,1.4))*vale;esp[i]=0}
  else if(mat==="Couro"){dif[i]=(.3+.86*d)*vale;esp[i]=Math.pow(s,34)*.42*vale}
  else{dif[i]=(.42+.74*d+(ruido(x,y)-.5)*.07)*vale;esp[i]=0}}
 return cache[id]={dif,esp}}
function pinta(){const i=$('input[name="tom"]:checked'),c=i.dataset.c,rgb=[1,3,5].map(k=>parseInt(c.substr(k,2),16)),{dif,esp}=relevo(val("mat"),val("acab")==="Capitonê"),im=cx.createImageData(W,H),d=im.data;
 for(let p=0,q=0;p<W*H;p++,q+=4){const a=dif[p]*1.12,b=esp[p]*255;d[q]=rgb[0]*a+b;d[q+1]=rgb[1]*a+b*.95;d[q+2]=rgb[2]*a+b*.88;d[q+3]=255}
 cx.putImageData(im,0,0);$("#nometom").textContent=i.value}
function texto(){const o=txt("obs"),p=val("peca"),t="Olá, Klein Estofaria! Queria um orçamento.\n\nPeça: "+p+"\nServiço: "+val("serv").toLowerCase()+"\nRevestimento: "+val("mat").toLowerCase()+", cor "+$('input[name="tom"]:checked').value.toLowerCase()+"\nAcabamento: "+val("acab").toLowerCase()+(o?"\nEstado: "+o:"")+"\n\nVou mandar as fotos em seguida.";$("#previa").textContent=t;$("#enviar").href=zap("5548991647506",t)}
$("#f").addEventListener("input",e=>{if(["mat","acab","tom"].includes(e.target.name))pinta();texto()});$("#f").addEventListener("submit",e=>e.preventDefault());pinta();texto();
