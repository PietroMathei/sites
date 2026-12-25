// Quatro silhuetas a partir do mesmo modelo: a função move cada ponto e a normal é recalculada pela derivada dela.
import * as T from 'three';
import {nv,ni,b64} from './modelo.js';
const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
// altura da borda da sola ao longo do pé (x: -1 calcanhar, 1 bico)
const PT=[[-1,.262],[-.7,.212],[-.2,.205],[.2,.17],[.5,.142],[.75,.17],[1,.25]];
export const borda=x=>{x=Math.max(-1,Math.min(1,x));for(let i=1;i<PT.length;i++)if(x<=PT[i][0]){const a=PT[i-1],b=PT[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return .25};
const eng=(y,x,k)=>{const s=borda(x);return y<s?y*k:y+s*(k-1)};
const F={
 baixo:(x,y,z)=>[x,y,z],
 cano:(x,y,z)=>{const w=sm(.12,-.3,x);y=eng(y,x,1.18);const b=.6;if(y>b)y=b+(y-b)*(1+1.05*w);return[x-.05*w*sm(.6,1.3,y),y,z]},
 plataforma:(x,y,z)=>{const s=borda(x),k=1.95-.15*sm(0,1,x);const zz=z*(1+.07*(1-sm(.0,s*1.3,y)));return[x*(1+.025*(1-sm(0,s,y))),eng(y,x,k),zz]},
 corrida:(x,y,z)=>{const k=1.62-.42*sm(-.4,.8,x),h=sm(-.45,-1,x),b=1-sm(.06,.42,y);let X=x-.2*h*b,Y=eng(y,x,k);if(y>.35)Y-=(y-.35)*.13;Y+=.15*sm(.42,1.05,x)*(1-.35*sm(.1,.5,y));return[X,Y,z*(1+.12*h*b)]}
};
export function formas(){
 const a=atob(b64),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);const buf=u.buffer;
 const P=new Int16Array(buf,0,nv*3),U=new Uint16Array(buf,nv*6,nv*2),I=new Uint16Array(buf.slice(nv*10,nv*10+ni*2)),N=new Int8Array(buf,nv*10+ni*2,nv*3);
 const uv=new Float32Array(nv*2),ori=new Float32Array(nv*3);for(let i=0;i<nv*2;i++)uv[i]=U[i]/65535;for(let i=0;i<nv;i++){ori[i*3]=P[i*3]/32767;ori[i*3+1]=P[i*3+1]/32767+.514;ori[i*3+2]=P[i*3+2]/32767}
 const out={};for(const nome in F){const f=F[nome],p=new Float32Array(nv*3),n=new Float32Array(nv*3),e=.004;let mx=0;
  for(let i=0;i<nv;i++){const x=ori[i*3],y=ori[i*3+1],z=ori[i*3+2],o=f(x,y,z);p.set(o,i*3);mx=Math.max(mx,o[1]);
   const A=f(x+e,y,z),A2=f(x-e,y,z),B=f(x,y+e,z),B2=f(x,y-e,z),C=f(x,y,z+e),C2=f(x,y,z-e),a=[0,1,2].map(k=>A[k]-A2[k]),b=[0,1,2].map(k=>B[k]-B2[k]),c=[0,1,2].map(k=>C[k]-C2[k]);
   const cr=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],bc=cr(b,c),ca=cr(c,a),ab=cr(a,b),X=N[i*3],Y=N[i*3+1],Z=N[i*3+2];let r=[0,1,2].map(k=>bc[k]*X+ca[k]*Y+ab[k]*Z),l=Math.hypot(...r)||1;n[i*3]=r[0]/l;n[i*3+1]=r[1]/l;n[i*3+2]=r[2]/l}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('orig',new T.BufferAttribute(ori,3));g.setIndex(new T.BufferAttribute(I,1));g.userData.alt=mx;g.userData.f=f;out[nome]=g}
 return out}
