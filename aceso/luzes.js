// Shaders: tênis com luz na sola, parede que recebe a luz das prateleiras, calçada molhada, chuva e acabamento da imagem.
import * as T from 'three';
export const BRILHO=`uniform vec4 uG[10];uniform vec3 uGc[10];
vec3 brilho(vec2 p){vec3 s=vec3(0.);for(int i=0;i<10;i++){float k=uG[i].z;if(k<.002)continue;float dx=max(abs(p.x-uG[i].x)-.78,0.),dy=p.y-uG[i].y;float v=dy<0.?exp(dy*2.3)*1.05:exp(-dy*3.2)*.42;s+=uGc[i]*k*v*exp(-dx*dx*7.-dx*1.6);}return s;}`;
const BORDA=`float borda(float x){float s=.25;if(x<-.7)s=mix(.262,.212,(x+1.)/.3);else if(x<-.2)s=mix(.212,.205,(x+.7)/.5);else if(x<.2)s=mix(.205,.17,(x+.2)/.4);else if(x<.5)s=mix(.17,.142,(x-.2)/.3);else if(x<.75)s=mix(.142,.17,(x-.5)/.25);else s=mix(.17,.25,(x-.75)/.25);return s;}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
export const lant={p:{value:new T.Vector3},d:{value:new T.Vector3(0,0,-1)},i:{value:0}};
export function tenisMat(t,tex){
 const u={uA:{value:[0,1,2,3,4].map(()=>new T.Color)},uB:{value:[0,1,2,3,4].map(()=>new T.Color)},uLa:{value:new T.Color},uLb:{value:new T.Color},uS:{value:-2},uL:{value:.4},uEst:{value:t.estampa},uFac:{value:t.facho},uT:{value:0},uLed:{value:new T.Vector4(0,0,0,0)},uLc:{value:new T.Color},uD:{value:tex.det},uTp:lant.p,uTd:lant.d,uTi:lant.i,uCor:{value:t.brilho},uBr:{value:1}};
 const m=new T.MeshPhysicalMaterial({map:tex.masc,normalMap:tex.normal,roughnessMap:tex.orm,aoMap:tex.orm,roughness:1,metalness:0,clearcoat:t.brilho>.5?1:0,clearcoatRoughness:.18});m.normalScale.set(1.2,1.2);m.color.setScalar(.8);m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 orig;varying vec3 vO,vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=orig;vQ=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vO,vQ;uniform vec3 uA[5],uB[5],uLa,uLb,uLc,uTp,uTd;uniform float uS,uL,uT,uTi,uCor,uBr;uniform int uEst,uFac;uniform vec4 uLed;uniform sampler2D uD;float gSola,gK,gRef;
${BORDA}
float estampa(vec3 o){vec2 q=o.xy;if(uEst==1)return smoothstep(-.55,.75,o.x*.9-(o.y-.45)*.5+ru(q*26.)*.1);
if(uEst==2){float n=ru(q*3.2+4.)+ru(q*7.)*.35;float l=abs(fract(n*7.)-.5);return 1.-smoothstep(.05,.13,l);}
if(uEst==3){float l=fract((o.x*.9+o.y*.75)*3.4);return smoothstep(.0,.03,l)*(1.-smoothstep(.42,.45,l));}
if(uEst==4){vec2 g=q*19.,c=floor(g),f=fract(g)-.5;float r=h1(c);vec2 j=(vec2(h1(c+3.),h1(c+9.))-.5)*.5;return (1.-smoothstep(.05,.09,length(f-j)-r*.2))*step(.48,r);}
if(uEst==5){vec2 c=floor(q*21.);return step(.5+.42*(o.y-.45)*1.3,h1(c));}
return 0.;}`).replace('#include <map_fragment>',`{vec3 w=texture2D(map,vMapUv).rgb;float d=texture2D(uD,vMapUv).r*2.;w/=max(1.,w.r+w.g+w.b);gK=step(uS,vO.x);
vec3 a=mix(uB[0],uA[0],gK),b=mix(uB[1],uA[1],gK),c=mix(uB[2],uA[2],gK),e=mix(uB[3],uA[3],gK),g=mix(uB[4],uA[4],gK);
a=mix(a,g,estampa(vO));gRef=uEst==6?w.r*(.55+.45*step(.5,fract((vO.x*.7+vO.y)*9.))):w.b*.35;gSola=w.g;
diffuseColor.rgb*=(a*w.r+b*w.g+e*w.b+c*max(0.,1.-w.r-w.g-w.b))*mix(1.,d,.8);}`)
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness;metalnessFactor=max(metalnessFactor,uCor*(1.-gSola)*step(.5,uCor));')
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.16,uCor*(1.-gSola));')
  .replace('#include <emissivemap_fragment>',`{float t=vO.y/borda(vO.x),x=vO.x,b=0.;vec3 lc=mix(uLb,uLa,gK);
float faixa=smoothstep(.50,.56,t)*(1.-smoothstep(.70,.76,t));
if(uFac==0)b=faixa;else if(uFac==1){vec2 q=vec2(x*15.,(t-.56)*5.2);q.x=fract(q.x)-.5;float r=length(q);b=(1.-smoothstep(.2,.29,r))*(.55+.45*sin(uT*3.+floor(x*15.)*2.1));}
else if(uFac==2){b=faixa*step(.32,fract(x*7.5));b*=.75+.25*step(.5,fract(uT*.7+floor(x*7.5)*.37))*step(.2,fract(uT*9.));}
else if(uFac==3){float h=smoothstep(-.28,-.36,x)*smoothstep(.3,.36,t)*(1.-smoothstep(.78,.84,t));float s=step(.28,fract(x*13.));b=h*mix(.25,1.,s);}
else b=(.3+.7*smoothstep(1.,.05,t))*.62*(.65+.7*texture2D(uD,vMapUv).r);
float lado=smoothstep(.12,.3,1.-abs(normalize(vNormal).y*0.));b*=step(.5,gSola)*lado;
totalEmissiveRadiance+=lc*b*uL;diffuseColor.rgb*=1.-.6*b;
float v=exp(-abs(vO.x-uS)*34.);totalEmissiveRadiance+=uLc*v*3.5*step(-1.3,uS)*step(uS,1.3);
totalEmissiveRadiance+=diffuseColor.rgb*lc*uL*.22*exp(-max(t-.9,0.)*2.2)*(1.-gSola);}`)
  .replace('#include <opaque_fragment>',`{vec3 n=inverseTransformDirection(normal,viewMatrix);vec3 L=vec3(clamp(vQ.x,uLed.w-.8,uLed.w+.8)-vQ.x,uLed.x-vQ.y,uLed.y-vQ.z);float r=length(L)+.12;outgoingLight+=diffuseColor.rgb*uLc*uLed.z*max(0.,dot(n,L/r)*.75+.25)*.26/(r*r+.16);
vec3 v=normalize(vQ-uTp);float cone=smoothstep(.985,.9975,dot(v,uTd));outgoingLight+=vec3(1.,.97,.9)*cone*uTi*gRef*(.35+.65*pow(max(dot(n,-v),0.),2.))*1.5;outgoingLight*=uBr;}
#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'aceso-tenis';return m}
export function paredeMat(tex,u,piso){const m=new T.MeshStandardMaterial(piso?{color:'#1c1d20',roughness:.5}:{map:tex,color:'#868a90',roughness:.93});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;'+BRILHO).replace('#include <opaque_fragment>',piso?`{vec3 r=reflect(normalize(vQ-cameraPosition),vec3(0,1,0));if(r.z<-.001){float t=-vQ.z/r.z;vec3 g=vec3(0.);for(int i=0;i<4;i++)g+=brilho(vQ.xy+r.xy*t*(.8+.14*float(i)));outgoingLight+=g*.11+vec3(.012)*exp(-vQ.z*.2);}}
#include <opaque_fragment>`:`outgoingLight+=diffuseColor.rgb*brilho(vQ.xy)*1.9;
#include <opaque_fragment>`)};return m}
export const RUA={name:'rua',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uT:{value:0},uR:{value:[new T.Vector4(0,0,99,0),new T.Vector4(0,0,99,0)]},uLuz:{value:new T.Vector4(0,21,0,0)},uLc:{value:new T.Color},uChuva:{value:1},uJan:{value:0}},
vertexShader:`uniform mat4 textureMatrix;varying vec4 vP;varying vec3 vQ;void main(){vP=textureMatrix*vec4(position,1.);vQ=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform sampler2D tDiffuse;uniform float uT,uChuva,uJan;uniform vec4 uR[2],uLuz;uniform vec3 uLc;varying vec4 vP;varying vec3 vQ;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 gota(vec2 p,float e){p*=e;vec2 c=floor(p),f=fract(p)-.5;float r=h(c),t=fract(uT*(.7+r*.5)+r*7.);vec2 o=(vec2(h(c+1.7),h(c+5.1))-.5)*.5;vec2 d=f-o;float l=length(d)+1e-4;float a=sin((l-t*.42)*62.)*exp(-abs(l-t*.42)*26.)*(1.-t);return d/l*a;}
void main(){vec2 p=vQ.xz;float f=n(p*.42+3.)*.62+n(p*1.1)*.28+n(p*3.1)*.1;f+=.42*exp(-dot(p-vec2(0.,21.),p-vec2(0.,21.))*.085);float poca=smoothstep(.5,.6,f);
float g=n(p*34.)*.55+n(p*83.)*.45;vec2 d=vec2(0.);d+=(gota(p,2.4)+gota(p+9.3,3.7)*.7)*uChuva*poca;
for(int i=0;i<2;i++){vec2 q=p-uR[i].xy;float l=length(q)+1e-4,t=uR[i].z;float w=sin(l*15.-t*13.)*exp(-t*1.25)*exp(-l*.75)*smoothstep(t*3.+.15,t*3.-.25,l)*uR[i].w;d+=q/l*w*1.5;}
d+=(vec2(n(p*6.+uT*.3),n(p*6.+7.-uT*.26))-.5)*.08*poca;vec2 a=(vec2(g,n(p*41.+3.))-.5);
vec2 uv=vP.xy/vP.w;vec3 v=cameraPosition-vQ;float ds=length(v);v/=ds;float fr=.12+.88*pow(1.-max(v.y,0.),3.2);
vec3 r=vec3(0.);float ro=mix(.09,.006,poca);for(int i=0;i<9;i++){float k=(float(i)-3.)/5.+(h(p*61.+float(i))-.5)*.25;vec2 o=vec2((h(p*37.+float(i)*3.)-.5)*ro*.35,k*ro);r+=texture2D(tDiffuse,uv+o+d*.03+a*mix(.012,.0,poca)).rgb;}r/=9.;
vec3 base=mix(vec3(.052,.056,.064)*(.4+g*1.1),vec3(.006,.007,.009),poca);float jl=exp(-pow(abs(p.x)/6.5,4.))*exp(-(p.y-15.)*.3);base+=mix(vec3(.13,.12,.10)*(g+.15),vec3(.01),poca)*jl*uJan*1.9;
float s=length(p-uLuz.xy);base+=uLc*uLuz.z*(.05+.2*g*(1.-poca))*exp(-s*2.1);
float luz=0.;for(int i=0;i<2;i++){float l=length(p-uR[i].xy),t=uR[i].z;luz+=exp(-pow((l-t*2.7)*3.2,2.))*exp(-t*2.2)*uR[i].w;}
vec3 c=base+r*(fr+.12)*mix(.9,1.5,poca)+uLc*luz*.55*(.35+poca);c=mix(c,vec3(.006,.007,.010),smoothstep(12.,34.,ds));gl_FragColor=vec4(c,1.);}`};
export const fachadaMat=(map,ex)=>new T.ShaderMaterial({uniforms:{map:{value:map},uLet:{value:new T.Vector4(0,6.4,0,3)},uLc:{value:new T.Color('#fff')},uPos:{value:new T.Vector3(ex.px,ex.py,1)},uRep:{value:new T.Vector2(ex.rx||1,ex.ry||1)},uJan:{value:0},uBase:{value:new T.Color(ex.cor||'#23262b')}},vertexShader:'varying vec2 vU;varying vec3 vQ;uniform vec2 uRep;void main(){vU=uv*uRep;vQ=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vQ,1.);}',
fragmentShader:`uniform sampler2D map;uniform vec4 uLet;uniform vec3 uLc,uPos,uBase;uniform float uJan;varying vec2 vU;varying vec3 vQ;void main(){vec3 t=texture2D(map,vU).rgb;vec2 d=vec2(max(abs(vQ.x-uLet.x)-uLet.w,0.),vQ.y-uLet.y);vec3 l=vec3(.13,.15,.20)+uLc*uLet.z*(1.15*exp(-dot(d,d)*.9)+.35*exp(-length(d)*.55));vec2 q=vQ.xy-uPos.xy;l+=vec3(1.,.66,.36)*1.0*exp(-dot(q,q)*.05);l+=vec3(.5,.48,.42)*uJan*exp(-max(vQ.y,0.)*.0)*.10;gl_FragColor=vec4(uBase*t*l*1.8,1.);}`});
export function chuva(n,zi,zf){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const o=new Float32Array(n*4);for(let i=0;i<n;i++){o[i*4]=(Math.random()*2-1)*12;o[i*4+1]=Math.random()*10;o[i*4+2]=zi+Math.random()*(zf-zi);o[i*4+3]=Math.random()}g.setAttribute('o',new T.InstancedBufferAttribute(o,4));g.instanceCount=n;
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:{value:0},uA:{value:1},uPos:{value:new T.Vector2(-7,7)}},vertexShader:'attribute vec4 o;uniform float uT,uA;uniform vec2 uPos;varying float a;varying vec2 v;varying vec3 c;void main(){float s=11.+o.w*5.;vec3 p=vec3(o.x,mod(o.y-uT*s,10.),o.z);v=position.xy;vec4 q=viewMatrix*vec4(p+vec3(.02,position.y*(.42+o.w*.3),0.),1.);q.x+=position.x*.0055;float l=exp(-dot(p.xy-uPos,p.xy-uPos)*.09);c=mix(vec3(.62,.74,.95),vec3(1.,.72,.4),l);a=uA*(.10+.12*o.w+l*.5)*smoothstep(2.,5.,-q.z);gl_Position=projectionMatrix*q;}',fragmentShader:'varying float a;varying vec2 v;varying vec3 c;void main(){gl_FragColor=vec4(c*a*(1.-abs(v.x))*smoothstep(0.,.3,v.y)*smoothstep(1.,.6,v.y),1.);}'});
 const r=new T.Mesh(g,m);r.frustumCulled=false;return r}
const V='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';const FS=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:V,fragmentShader:f,depthTest:false,depthWrite:false});
export function acabamento(R){const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),S=new T.Scene();quad.frustumCulled=false;S.add(quad);let W=1,H=1;const op={type:T.HalfFloatType,depthBuffer:false};const A=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});const D1=new T.WebGLRenderTarget(4,4,op),D2=D1.clone(),B1=D1.clone(),B2=D1.clone(),C1=D1.clone(),C2=D1.clone();
 const LIN='uniform float uN,uF,uFo,uAp;float lin(float z){return uN*uF/(uF-z*(uF-uN));}float coc(float z){float d=lin(z);return clamp(abs(d-uFo)/d*uAp,0.,1.);}';const cu={uN:{value:.1},uF:{value:80},uFo:{value:10},uAp:{value:0}};
 const mD=FS({t:{value:A.texture},z:{value:A.depthTexture},px:{value:new T.Vector2},...cu},'varying vec2 vUv;uniform sampler2D t,z;uniform vec2 px;'+LIN+'void main(){vec4 s=vec4(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 u=vUv+vec2(i,j)*px;float c=coc(texture2D(z,u).r)+.004;s+=vec4(min(texture2D(t,u).rgb,vec3(14.))*c,c);}gl_FragColor=s/9.;}');
 const mB=FS({t:{value:null},d:{value:new T.Vector2}},'varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-7;i<8;i++){float k=exp(-float(i*i)*.032);s+=texture2D(t,vUv+d*float(i))*k;w+=k;}gl_FragColor=s/w;}');
 const mL=FS({t:{value:A.texture},px:{value:new T.Vector2}},'varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=min(texture2D(t,vUv+(vec2(mod(float(i),2.),floor(float(i)/2.))-.5)*px*2.).rgb,vec3(9.));float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(.95,2.2,l);}gl_FragColor=vec4(s/4.,1.);}');
 const mF=FS({t:{value:A.texture},z:{value:A.depthTexture},b:{value:D1.texture},l1:{value:B1.texture},l2:{value:C1.texture},uV:{value:new T.Vector3},uM:{value:new T.Vector2(.5,.5)},uT:{value:0},uE:{value:1},uAs:{value:1},...cu},'varying vec2 vUv;uniform sampler2D t,z,b,l1,l2;uniform vec3 uV;uniform vec2 uM;uniform float uT,uE,uAs;'+LIN+`
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
vec3 im(vec2 u){vec3 s=texture2D(t,u).rgb;float c=coc(texture2D(z,u).r);vec4 q=texture2D(b,u);return mix(s,q.rgb/max(q.a,.002),smoothstep(.06,.5,c));}
void main(){vec3 c;vec2 d=(vUv-uM)*uV.z+uV.xy;if(dot(d,d)>2e-6){c=vec3(0.);float j=h(vUv*917.);for(int i=0;i<12;i++)c+=min(im(vUv-d*((float(i)+j)/12.-.5)),vec3(9.));c/=12.;}else c=im(vUv);
c+=texture2D(l1,vUv).rgb*.42+texture2D(l2,vUv).rgb*.38;vec2 q=(vUv-.5)*vec2(min(uAs,1.6),1.);c*=1.-.5*smoothstep(.4,1.05,length(q));c*=uE;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(h(vUv*733.)-.5)*.018;}`);
 const go=(m,alvo)=>{quad.material=m;R.setRenderTarget(alvo);R.render(S,qc)};const bl=(X,Y,k)=>{mB.uniforms.t.value=X.texture;mB.uniforms.d.value.set(k/X.width,0);go(mB,Y);mB.uniforms.t.value=Y.texture;mB.uniforms.d.value.set(0,k/X.height);go(mB,X)};
 return{A,u:mF.uniforms,cu,tam(w,h){W=w;H=h;A.setSize(w,h);const s=(q,k)=>q.setSize(Math.max(2,w/k|0),Math.max(2,h/k|0));s(D1,3);s(D2,3);s(B1,4);s(B2,4);s(C1,12);s(C2,12);mD.uniforms.px.value.set(1/w,1/h);mL.uniforms.px.value.set(1/w,1/h);mF.uniforms.uAs.value=w/h},
  faz(cena,cam){R.setRenderTarget(A);R.render(cena,cam);cu.uN.value=cam.near;cu.uF.value=cam.far;if(cu.uAp.value>.001){go(mD,D1);bl(D1,D2,1.15)}go(mL,B1);bl(B1,B2,1);quad.material=mB;mB.uniforms.t.value=B1.texture;mB.uniforms.d.value.set(0,0);R.setRenderTarget(C1);R.render(S,qc);bl(C1,C2,1.1);go(mF,null)}}}
