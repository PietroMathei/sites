(()=>{var dn=i=>document.getElementById(i),Et=3;try{let i=Number(sessionStorage.getItem("potes"));i>=1&&i<=12&&i%1===0&&(Et=i)}catch{}function nc(i){let e=i*250;return e<1e3?e+" g":(e/1e3).toFixed(2).replace(/0$/,"").replace(/[.,]0$/,"").replace(".",",")+" kg"}function ho(){let i=Et+(Et>1?" potes":" pote"),e=dn("cidade").value.trim().slice(0,60);dn("qtd").textContent=Et,dn("soma").textContent=i+" de 250 g. Total: "+nc(Et)+".",dn("menos").disabled=Et<=1,dn("mais").disabled=Et>=12,document.querySelectorAll("#rapido button").forEach(t=>t.setAttribute("aria-pressed",Number(t.dataset.n)===Et)),dn("pedir").href="https://wa.me/?text="+encodeURIComponent("Oi! Quero reservar "+i+` do Doce de Leite ValeMoou 250 g.

Total: `+nc(Et)+(e?`
Cidade: `+e:"")+`

Qual \xE9 o valor e como recebo?`),window.__potes=Et;try{sessionStorage.setItem("potes",Et)}catch{}}var fo=i=>{Et=Math.max(1,Math.min(12,i)),ho()};dn("menos").onclick=()=>fo(Et-1);dn("mais").onclick=()=>fo(Et+1);document.querySelectorAll("#rapido button").forEach(i=>i.onclick=()=>fo(Number(i.dataset.n)));dn("cidade").oninput=ho;ho();var ic=document.documentElement,lo=[...document.querySelectorAll(".olho")],mf=ic.classList.contains("calmo"),oo=()=>/topo|fim/.test(ic.dataset.cena),co=(i,e)=>lo.forEach(t=>{let n=t.dataset.css?17:24;t.style.transform="translate("+(i*n-(t.dataset.css?0:3.4)).toFixed(1)+"%,"+(e*(e<0||t.dataset.css?n:17)).toFixed(1)+"%)"});co(0,.9);if(!mf){let i=-1e9,e=0,t=0;matchMedia("(hover:hover)").matches&&addEventListener("pointermove",n=>{i=performance.now(),!(e||!oo())&&(e=requestAnimationFrame(()=>{e=0;let s=(n.clientX/innerWidth-.5)*2,r=(n.clientY/innerHeight-.38)*2,a=Math.max(1,Math.hypot(s,r));co(s/a,r/a)}))},{passive:!0}),setInterval(()=>{document.hidden||!oo()||performance.now()-i<2600||co(...[[0,1],[-.8,.5],[.8,.4],[0,1],[.7,-.5],[-.6,.8]][t++%6])},1700),setInterval(()=>{document.hidden||!oo()||(lo.forEach(n=>n.classList.add("pisca")),setTimeout(()=>lo.forEach(n=>n.classList.remove("pisca")),130))},4300)}var rc=document.documentElement,Ai=document.getElementById("palco"),uo=document.getElementById("abre"),po=rc.classList.contains("calmo"),gf=rc.classList.contains("movel"),_i=i=>Math.max(0,Math.min(1,i)),Si=(i,e,t)=>i+(e-i)*t,xf=i=>i*i*(3-2*i),sc=(i,e)=>{let t=()=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(i,{timeout:1500}):i(),e);document.readyState=="complete"?t():addEventListener("load",t)};if(gf){let e=new Image;if(e.alt="",e.decoding="async",e.src="doce.jpg",po)Ai.append(e);else{let t=document.createElement("video");t.muted=t.defaultMuted=t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("muted",""),t.disableRemotePlayback=!0,t.preload="none";let n=!1,s=!1;Ai.append(t);let r=()=>{t.src||(t.src="doce.mp4",t.preload="auto",t.load())};sc(r,900);let a=()=>{r();let o=t.play();o&&o.then(()=>{s&&(s=!1,e.remove())},l=>{l.name=="NotAllowedError"&&!s&&(s=!0,Ai.append(e))})};t.addEventListener("ended",()=>{t.currentTime=5.334,n&&a()}),t.addEventListener("error",()=>Ai.append(e)),addEventListener("touchend",()=>{s&&n&&a()},{passive:!0}),new IntersectionObserver(o=>{let l=o[o.length-1].intersectionRatio;if(l>.4&&!n)n=!0,a();else if(l<=0&&n){n=!1,t.pause();try{t.currentTime=0}catch{}}},{threshold:[0,.4,.6]}).observe(Ai),document.addEventListener("visibilitychange",()=>{document.hidden?t.pause():n&&a()})}}else{let M=function(){if(f)return;f=1;let w=[113];for(let H of[16,8,4,2,1])for(let B=0;B<114;B++)B%H==0&&!w.includes(B)&&w.push(B);let y=0,A=async()=>{for(;y<w.length;){let H=w[y++];try{let B=await fetch("d"+String(H).padStart(3,"0")+".jpg");B.ok&&(o[H]=await B.blob(),(H%16==0||H==113)&&I(H))}catch{}}};for(let H=0;H<4;H++)A()},I=function(w){!o[w]||l.has(w)||c.has(w)||c.size>5||(c.add(w),createImageBitmap(o[w]).then(y=>{l.set(w,y),c.delete(w),Math.abs(w-p)<3&&(d=-9)},()=>c.delete(w)))},_=function(w){for(let y=0;y<=12;y++){let A=w+y*u;if(A>=0&&A<114&&I(A),y<5){let H=w-y*u;H>=0&&H<114&&I(H)}}for(let[y,A]of l)y%16&&y!=113&&Math.abs(y-w)>22&&(A.close(),l.delete(y))},C=function(w,y){if(w<-.5){a.fillStyle="#482b1b",a.fillRect(0,0,720,720);return}let A=T(Math.max(0,Math.round(w)));if(A&&(a.drawImage(A,0,0),g>.01)){for(let H=520;H<720;H+=3){let B=_i((H-520)/90)*g,Z=1+B*(.075*Math.sin(H*.034-y*4.6)+.04*Math.sin(H*.071-y*7.1)),G=B*3.4*Math.sin(H*.013-y*1.9),D=584-(H-520)*.02,W=Math.max(498,D-90),te=D+74;a.drawImage(A,W,H,te-W,3.4,D+(W-D)*Z+G,H,(te-W)*Z,3.4)}a.globalCompositeOperation="screen";for(let H=0;H<3;H++){let B=(y*.42+H/3)%1,Z=500+B*250,G=Math.sin(B*Math.PI)*.34*g,D=a.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,"rgba(255,214,150,"+G+")"),D.addColorStop(1,"rgba(255,190,110,0)"),a.save(),a.translate(577+H*4-(Z-520)*.02,Z),a.scale(7,30),a.fillStyle=D,a.fillRect(-1,-1,2,2),a.restore()}a.globalCompositeOperation="source-over"}},E=function(w){let y=Math.min(.05,(w-b)/1e3||.016),A=w/1e3;b=w;let H=uo.getBoundingClientRect(),B=innerHeight,Z=h(_i(-H.top/(H.height-B))),G=Si(p,Z,1-Math.exp(-y*(po?20:12)));Math.abs(G-p)>.02&&(u=G>p?1:-1),p=Math.abs(Z-G)<.05?Z:G,g=Si(g,!po&&p>102?1:0,1-Math.exp(-y*4));let D=Math.round(p);_(Math.max(0,D)),(D!=d||g>.01)&&(C(p,A),d=D),m&&!window.__parado&&requestAnimationFrame(E)};yf=M,vf=I,bf=_,Af=C,_f=E;let i=114,e=29,t=55,n=94,s=113,r=document.createElement("canvas"),a=r.getContext("2d",{alpha:!1}),o=[],l=new Map,c=new Set;Ai.append(r),r.width=r.height=720,a.fillStyle="#482b1b",a.fillRect(0,0,720,720);let h=w=>w<.2?Si(-2,28,1-(1-_i(w/.2))**1.6):w<.25?28:w<.45?Si(29,54,xf(_i((w-.25)/.2))):w<.76?Si(55,93,_i((w-.45)/.31)):Si(94,113,_i((w-.76)/.16)),f=0,d=-9,p=-2,g=0,b=0,m=!1,u=1,T=w=>{for(let y=0;y<114;y++){if(l.has(w-y))return l.get(w-y);if(l.has(w+y))return l.get(w+y)}};new IntersectionObserver(w=>{let y=w[w.length-1].isIntersecting;y&&!m?(m=!0,requestAnimationFrame(E)):y||(m=!1)}).observe(uo),new IntersectionObserver((w,y)=>{w.some(A=>A.isIntersecting)&&(M(),y.disconnect())},{rootMargin:"200% 0px"}).observe(uo),sc(M,1500),window.__doce=async()=>{M();for(let w=0;w<400&&o.filter(Boolean).length<114;w++)await new Promise(y=>setTimeout(y,50));for(let w=0;w<12;w++){for(let y=0;y<20;y++)E(b+16);await new Promise(y=>setTimeout(y,40))}}}var yf,vf,bf,Af,_f;var Cc=0,Uo=1,Mc=2;var jo=1,zr=2,on=3,An=0,wt=1,Kt=2,Cn=0,ai=1,Qo=2,$o=3,el=4,Hc=5,Fn=100,Xc=101,wc=102,Tc=103,Ec=104,Rc=200,qc=201,Lc=202,Bc=203,Ar=204,_r=205,Oc=206,Nc=207,Zc=208,Fc=209,Pc=210,Gc=211,Yc=212,Wc=213,Dc=214,Kr=0,Vr=1,Jr=2,oi=3,Ur=4,jr=5,Qr=6,$r=7,tl=0,kc=1,zc=2,Mn=0,Kc=1,Vc=2,Jc=3,Uc=4,jc=5,Qc=6,ea=7;var nl=300,fi=301,ui=302,Ui=303,ta=304,Ns=306,li=1e3,Zn=1001,Sr=1002,qt=1003,$c=1004;var Zs=1005;var Pt=1006,na=1007;var Dn=1008;var nn=1009,il=1010,sl=1011,ji=1012,ia=1013,kn=1014,ln=1015,zn=1016,sa=1017,ra=1018,Qi=1020,rl=35902,al=35899,ol=1021,ll=1022,Lt=1023,Zi=1026,$i=1027,cl=1028,aa=1029,hl=1030,oa=1031;var la=1033,Fs=33776,Ps=33777,Gs=33778,Ys=33779,ca=35840,ha=35841,fa=35842,ua=35843,da=36196,pa=37492,ma=37496,ga=37808,xa=37809,ya=37810,va=37811,ba=37812,Aa=37813,_a=37814,Sa=37815,Ia=37816,Ca=37817,Ma=37818,Ha=37819,Xa=37820,wa=37821,Ta=36492,Ea=36494,Ra=36495,qa=36283,La=36284,Ba=36285,Oa=36286;var ps=2300,Ir=2301,vr=2302,Yo=2400,Wo=2401,Do=2402;var eh=3200,th=3201;var fl=0,nh=1,Hn="",Mt="srgb",_n="srgb-linear",ms="linear",ze="srgb";var ri=7680;var ko=519,ih=512,sh=513,rh=514,ul=515,ah=516,oh=517,lh=518,ch=519,zo=35044;var dl="300 es",Qt=2e3,gs=2001;var Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mo=Math.PI/180,Cr=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function Oe(i,e,t){return Math.max(e,Math.min(t,i))}function Sf(i,e){return(i%e+e)%e}function go(i,e,t){return(1-t)*i+t*e}function cs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(f!==b||l!==d||c!==p||h!==g){let m=1-o,u=l*d+c*p+h*g+f*b,M=u>=0?1:-1,I=1-u*u;if(I>Number.EPSILON){let T=Math.sqrt(I),C=Math.atan2(T,u*M);m=Math.sin(m*C)/T,o=Math.sin(o*C)/T}let _=o*M;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,f=f*m+b*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-o*p,e[t+2]=c*g+h*p+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xo.copy(this).projectOnVector(e),this.sub(xo)}reflect(e){return this.sub(xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xo=new O,ac=new In,qe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],b=s[0],m=s[3],u=s[6],M=s[1],I=s[4],_=s[7],T=s[2],C=s[5],E=s[8];return r[0]=a*b+o*M+l*T,r[3]=a*m+o*I+l*C,r[6]=a*u+o*_+l*E,r[1]=c*b+h*M+f*T,r[4]=c*m+h*I+f*C,r[7]=c*u+h*_+f*E,r[2]=d*b+p*M+g*T,r[5]=d*m+p*I+g*C,r[8]=d*u+p*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yo.makeScale(e,t)),this}rotate(e){return this.premultiply(yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yo=new qe;function pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hh(){let i=Fi("canvas");return i.style.display="block",i}var oc={};function Pi(i){i in oc||(oc[i]=!0,console.warn(i))}function fh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:ms,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:ze,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var Ye=If();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Mr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=Fi("canvas")),Ii.width=e.width,Ii.height=e.height;let s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,Gi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mf=0,bo=new O,mt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Pt,a=Dn,o=Lt,l=nn,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Ws(),this.name="",this.source=new Gi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mt.DEFAULT_IMAGE=null;mt.DEFAULT_MAPPING=nl;mt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],b=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,_=(p+1)/2,T=(u+1)/2,C=(h+d)/4,E=(f+b)/4,w=(g+m)/4;return I>_&&I>T?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=C/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-b)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hr=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new mt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xs=class extends mt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xr=class extends mt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(r,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),tr.subVectors(this.max,hs),Ci.subVectors(e.a,hs),Mi.subVectors(e.b,hs),Hi.subVectors(e.c,hs),En.subVectors(Mi,Ci),Rn.subVectors(Hi,Mi),ti.subVectors(Ci,Hi);let t=[0,-En.z,En.y,0,-Rn.z,Rn.y,0,-ti.z,ti.y,En.z,0,-En.x,Rn.z,0,-Rn.x,ti.z,0,-ti.x,-En.y,En.x,0,-Rn.y,Rn.x,0,-ti.y,ti.x,0];return!Ao(t,Ci,Mi,Hi,tr)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,Ci,Mi,Hi,tr))?!1:(nr.crossVectors(En,Rn),t=[nr.x,nr.y,nr.z],Ao(t,Ci,Mi,Hi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new O,new O,new O,new O,new O,new O,new O,new O],Jt=new O,er=new Pn,Ci=new O,Mi=new O,Hi=new O,En=new O,Rn=new O,ti=new O,hs=new O,tr=new O,nr=new O,ni=new O;function Ao(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ni.fromArray(i,r);let o=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hf=new Pn,fs=new O,_o=new O,Yi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(_o)),this.expandByPoint(fs.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mn=new O,So=new O,ir=new O,qn=new O,Io=new O,sr=new O,Co=new O,wr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){So.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(So);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ir),o=qn.dot(this.direction),l=-qn.dot(ir),c=qn.lengthSq(),h=Math.abs(1-a*a),f,d,p,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let b=1/h;f*=b,d*=b,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(So).addScaledVector(ir,d),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,s,r){Io.subVectors(t,e),sr.subVectors(n,e),Co.crossVectors(Io,sr);let a=this.direction.dot(Co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);let l=o*this.direction.dot(sr.crossVectors(qn,sr));if(l<0)return null;let c=o*this.direction.dot(Io.cross(qn));if(c<0||l+c>a)return null;let h=-o*qn.dot(Co);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,d,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,p,g,b,m)}set(e,t,n,s,r,a,o,l,c,h,f,d,p,g,b,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=b,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,g=o*h,b=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,g=c*h,b=c*f;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,g=c*h,b=c*f;t[0]=d-b*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*f,g=o*h,b=o*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+b,t[1]=l*f,t[5]=b*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-d*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-b*f}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+b,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xf,e,wf)}lookAt(e,t,n){let s=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Ln.crossVectors(n,Nt),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Ln.crossVectors(n,Nt)),Ln.normalize(),rr.crossVectors(Nt,Ln),s[0]=Ln.x,s[4]=rr.x,s[8]=Nt.x,s[1]=Ln.y,s[5]=rr.y,s[9]=Nt.y,s[2]=Ln.z,s[6]=rr.z,s[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],b=n[6],m=n[10],u=n[14],M=n[3],I=n[7],_=n[11],T=n[15],C=s[0],E=s[4],w=s[8],y=s[12],A=s[1],H=s[5],B=s[9],Z=s[13],G=s[2],D=s[6],W=s[10],te=s[14],Y=s[3],re=s[7],ce=s[11],_e=s[15];return r[0]=a*C+o*A+l*G+c*Y,r[4]=a*E+o*H+l*D+c*re,r[8]=a*w+o*B+l*W+c*ce,r[12]=a*y+o*Z+l*te+c*_e,r[1]=h*C+f*A+d*G+p*Y,r[5]=h*E+f*H+d*D+p*re,r[9]=h*w+f*B+d*W+p*ce,r[13]=h*y+f*Z+d*te+p*_e,r[2]=g*C+b*A+m*G+u*Y,r[6]=g*E+b*H+m*D+u*re,r[10]=g*w+b*B+m*W+u*ce,r[14]=g*y+b*Z+m*te+u*_e,r[3]=M*C+I*A+_*G+T*Y,r[7]=M*E+I*H+_*D+T*re,r[11]=M*w+I*B+_*W+T*ce,r[15]=M*y+I*Z+_*te+T*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],u=e[15];return g*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*p-n*l*p)+b*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*f-t*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-t*l*f+t*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],u=e[15],M=f*m*c-b*d*c+b*l*p-o*m*p-f*l*u+o*d*u,I=g*d*c-h*m*c-g*l*p+a*m*p+h*l*u-a*d*u,_=h*b*c-g*f*c+g*o*p-a*b*p-h*o*u+a*f*u,T=g*f*l-h*b*l-g*o*d+a*b*d+h*o*m-a*f*m,C=t*M+n*I+s*_+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return e[0]=M*E,e[1]=(b*d*r-f*m*r-b*s*p+n*m*p+f*s*u-n*d*u)*E,e[2]=(o*m*r-b*l*r+b*s*c-n*m*c-o*s*u+n*l*u)*E,e[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*p-n*l*p)*E,e[4]=I*E,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*u+t*d*u)*E,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*E,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*E,e[8]=_*E,e[9]=(g*f*r-h*b*r-g*n*p+t*b*p+h*n*u-t*f*u)*E,e[10]=(a*b*r-g*o*r+g*n*c-t*b*c-a*n*u+t*o*u)*E,e[11]=(h*o*r-a*f*r-h*n*c+t*f*c+a*n*p-t*o*p)*E,e[12]=T*E,e[13]=(h*b*s-g*f*s+g*n*d-t*b*d-h*n*m+t*f*m)*E,e[14]=(g*o*s-a*b*s-g*n*l+t*b*l+a*n*m-t*o*m)*E,e[15]=(a*f*s-h*o*s+h*n*l-t*f*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,g=r*f,b=a*h,m=a*f,u=o*f,M=l*c,I=l*h,_=l*f,T=n.x,C=n.y,E=n.z;return s[0]=(1-(b+u))*T,s[1]=(p+_)*T,s[2]=(g-I)*T,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(d+u))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+I)*E,s[9]=(m-M)*E,s[10]=(1-(d+b))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ut.copy(this);let c=1/r,h=1/a,f=1/o;return Ut.elements[0]*=c,Ut.elements[1]*=c,Ut.elements[2]*=c,Ut.elements[4]*=h,Ut.elements[5]*=h,Ut.elements[6]*=h,Ut.elements[8]*=f,Ut.elements[9]*=f,Ut.elements[10]*=f,t.setFromRotationMatrix(Ut),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Qt,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===Qt)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===gs)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qt,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===Qt)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===gs)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new O,Ut=new at,Xf=new O(0,0,0),wf=new O(1,1,1),Ln=new O,rr=new O,Nt=new O,hc=new at,fc=new In,en=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fc.setFromEuler(this),this.setFromQuaternion(fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tf=0,uc=new O,wi=new In,gn=new at,ar=new O,us=new O,Ef=new O,Rf=new In,dc=new O(1,0,0),pc=new O(0,1,0),mc=new O(0,0,1),gc={type:"added"},qf={type:"removed"},Ti={type:"childadded",child:null},Mo={type:"childremoved",child:null},Ht=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new en,n=new In,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new qe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(us,ar,this.up):gn.lookAt(ar,us,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(gn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qf),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new O(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new O,xn=new O,Ho=new O,yn=new O,Ei=new O,Ri=new O,xc=new O,Xo=new O,wo=new O,To=new O,Eo=new st,Ro=new st,qo=new st,Nn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jt.subVectors(e,t),s.cross(jt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jt.subVectors(s,t),xn.subVectors(n,t),Ho.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(xn),l=jt.dot(Ho),c=xn.dot(xn),h=xn.dot(Ho),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Eo.setScalar(0),Ro.setScalar(0),qo.setScalar(0),Eo.fromBufferAttribute(e,t),Ro.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Eo,r.x),a.addScaledVector(Ro,r.y),a.addScaledVector(qo,r.z),a}static isFrontFacing(e,t,n,s){return jt.subVectors(n,t),xn.subVectors(e,t),jt.cross(xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),jt.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ei.subVectors(s,n),Ri.subVectors(r,n),Xo.subVectors(e,n);let l=Ei.dot(Xo),c=Ri.dot(Xo);if(l<=0&&c<=0)return t.copy(n);wo.subVectors(e,s);let h=Ei.dot(wo),f=Ri.dot(wo);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ei,a);To.subVectors(e,r);let p=Ei.dot(To),g=Ri.dot(To);if(g>=0&&p<=g)return t.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ri,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return xc.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(xc,o);let u=1/(m+b+d);return a=b*u,o=d*u,t.copy(n).addScaledVector(Ei,a).addScaledVector(Ri,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},or={h:0,s:0,l:0};function Lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Sf(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lo(a,r,e+1/3),this.g=Lo(a,r,e),this.b=Lo(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ye.workingToColorSpace(bt.copy(this),e),Math.round(Oe(bt.r*255,0,255))*65536+Math.round(Oe(bt.g*255,0,255))*256+Math.round(Oe(bt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(bt.copy(this),t);let n=bt.r,s=bt.g,r=bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Mt){Ye.workingToColorSpace(bt.copy(this),e);let t=bt.r,n=bt.g,s=bt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(or);let n=go(Bn.h,or.h,t),s=go(Bn.s,or.s,t),r=go(Bn.l,or.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new Fe;Fe.NAMES=uh;var Lf=0,Gn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=ai,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ar,this.blendDst=_r,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ar&&(n.blendSrc=this.blendSrc),this.blendDst!==_r&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ko&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vs=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vn=Bf();function Bf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Of(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Oe(i,-65504,65504),vn.floatView[0]=i;let e=vn.uint32View[0],t=e>>23&511;return vn.baseTable[t]+((e&8388607)>>vn.shiftTable[t])}function Nf(i){let e=i>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[e]+(i&1023)]+vn.exponentTable[e],vn.floatView[0]}var bs=class{static toHalfFloat(e){return Of(e)}static fromHalfFloat(e){return Nf(e)}},ht=new O,lr=new Re,Zf=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}};var As=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _s=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ff=0,zt=new at,Bo=new Ht,qi=new O,Zt=new Pn,ds=new Pn,pt=new O,tn=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?_s:As)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(Zt.min,ds.min),Zt.expandByPoint(pt),pt.addVectors(Zt.max,ds.max),Zt.expandByPoint(pt)):(Zt.expandByPoint(ds.min),Zt.expandByPoint(ds.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pt.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),pt.add(qi)),s=Math.max(s,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new O,l[w]=new O;let c=new O,h=new O,f=new O,d=new Re,p=new Re,g=new Re,b=new O,m=new O;function u(w,y,A){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,A),h.sub(c),f.sub(c),p.sub(d),g.sub(d);let H=1/(p.x*g.y-g.x*p.y);isFinite(H)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(H),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(H),o[w].add(b),o[y].add(b),o[A].add(b),l[w].add(m),l[y].add(m),l[A].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,y=M.length;w<y;++w){let A=M[w],H=A.start,B=A.count;for(let Z=H,G=H+B;Z<G;Z+=3)u(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let I=new O,_=new O,T=new O,C=new O;function E(w){T.fromBufferAttribute(s,w),C.copy(T);let y=o[w];I.copy(y),I.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(C,y);let H=_.dot(l[w])<0?-1:1;a.setXYZW(w,I.x,I.y,I.z,H)}for(let w=0,y=M.length;w<y;++w){let A=M[w],H=A.start,B=A.count;for(let Z=H,G=H+B;Z<G;Z+=3)E(e.getX(Z+0)),E(e.getX(Z+1)),E(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new Ft(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yc=new at,ii=new wr,cr=new Yi,vc=new O,hr=new O,fr=new O,ur=new O,Oo=new O,dr=new O,bc=new O,pr=new O,Xt=class extends Ht{constructor(e=new tn,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Oo.fromBufferAttribute(f,e),a?dr.addScaledVector(Oo,h):dr.addScaledVector(Oo.sub(t),h))}t.add(dr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),ii.copy(e.ray).recast(e.near),!(cr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(cr,vc)===null||ii.origin.distanceToSquared(vc)>(e.far-e.near)**2))&&(yc.copy(r).invert(),ii.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],u=a[m.materialIndex],M=Math.max(m.start,p.start),I=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,T=I;_<T;_+=3){let C=o.getX(_),E=o.getX(_+1),w=o.getX(_+2);s=mr(this,u,e,n,c,h,f,C,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,u=b;m<u;m+=3){let M=o.getX(m),I=o.getX(m+1),_=o.getX(m+2);s=mr(this,a,e,n,c,h,f,M,I,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],u=a[m.materialIndex],M=Math.max(m.start,p.start),I=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,T=I;_<T;_+=3){let C=_,E=_+1,w=_+2;s=mr(this,u,e,n,c,h,f,C,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,u=b;m<u;m+=3){let M=m,I=m+1,_=m+2;s=mr(this,a,e,n,c,h,f,M,I,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pf(i,e,t,n,s,r,a,o){let l;if(e.side===wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===An,o),l===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pr);return c<t.near||c>t.far?null:{distance:c,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,hr),i.getVertexPosition(l,fr),i.getVertexPosition(c,ur);let h=Pf(i,e,t,n,hr,fr,ur,bc);if(h){let f=new O;Nn.getBarycoord(bc,hr,fr,ur,f),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,l,c,f,new Re)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,f,new Re)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Nn.getNormal(hr,fr,ur,d.normal),h.face=d,h.barycoord=f}return h}var Wi=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function g(b,m,u,M,I,_,T,C,E,w,y){let A=_/E,H=T/w,B=_/2,Z=T/2,G=C/2,D=E+1,W=w+1,te=0,Y=0,re=new O;for(let ce=0;ce<W;ce++){let _e=ce*H-Z;for(let Ze=0;Ze<D;Ze++){let Je=Ze*A-B;re[b]=Je*M,re[m]=_e*I,re[u]=G,c.push(re.x,re.y,re.z),re[b]=0,re[m]=0,re[u]=C>0?1:-1,h.push(re.x,re.y,re.z),f.push(Ze/E),f.push(1-ce/w),te+=1}}for(let ce=0;ce<w;ce++)for(let _e=0;_e<E;_e++){let Ze=d+_e+D*ce,Je=d+_e+D*(ce+1),$e=d+(_e+1)+D*(ce+1),De=d+(_e+1)+D*ce;l.push(Ze,Je,De),l.push(Je,$e,De),Y+=6}o.addGroup(p,Y,y),p+=Y,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _t(i){let e={};for(let t=0;t<i.length;t++){let n=di(i[t]);for(let s in n)e[s]=n[s]}return e}function Gf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var dh={clone:di,merge:_t},Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=di(e.uniforms),this.uniformsGroups=Gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ss=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new O,Ac=new Re,_c=new Re,At=class extends Ss{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,_c),t.subVectors(_c,Ac)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Bi=1,Tr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Li,Bi,e,t);s.layers=this.layers,this.add(s);let r=new At(Li,Bi,e,t);r.layers=this.layers,this.add(r);let a=new At(Li,Bi,e,t);a.layers=this.layers,this.add(a);let o=new At(Li,Bi,e,t);o.layers=this.layers,this.add(o);let l=new At(Li,Bi,e,t);l.layers=this.layers,this.add(l);let c=new At(Li,Bi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Is=class extends mt{constructor(e=[],t=fi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Is(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Wi(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:Cn});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Pt),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$t=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),u=this._getHandJoint(c,b);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cs=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ms=class extends mt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,h=qt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var No=new O,kf=new O,zf=new qe,rn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=No.subVectors(n,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(No),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zf.getNormalMatrix(e),s=this.coplanarPoint(No).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new Yi,Kf=new Re(.5,.5),gr=new O,ki=class{constructor(e=new rn,t=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],b=r[9],m=r[10],u=r[11],M=r[12],I=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,u-g,T-M).normalize(),s[1].setComponents(c+a,p+h,u+g,T+M).normalize(),s[2].setComponents(c+o,p+f,u+b,T+I).normalize(),s[3].setComponents(c-o,p-f,u-b,T-I).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,p-d,u-m,T-_).normalize();else if(s[4].setComponents(c-l,p-d,u-m,T-_).normalize(),t===Qt)s[5].setComponents(c+l,p+d,u+m,T+_).normalize();else if(t===gs)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);let t=Kf.distanceTo(e.center);return si.radius=.7071067811865476+t,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gr.x=s.normal.x>0?e.max.x:e.min.x,gr.y=s.normal.y>0?e.max.y:e.min.y,gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends mt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xs=class extends mt{constructor(e,t,n=kn,s,r,a,o=qt,l=qt,c,h=Zi,f=1){if(h!==Zi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ws=class extends mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ts=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Es=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,b=[],m=n/2,u=0;M(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(p,2));function M(){let _=new O,T=new O,C=0,E=(t-e)/n;for(let w=0;w<=r;w++){let y=[],A=w/r,H=A*(t-e)+e;for(let B=0;B<=s;B++){let Z=B/s,G=Z*l+o,D=Math.sin(G),W=Math.cos(G);T.x=H*D,T.y=-A*n+m,T.z=H*W,f.push(T.x,T.y,T.z),_.set(D,E,W).normalize(),d.push(_.x,_.y,_.z),p.push(Z,1-A),y.push(g++)}b.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let A=b[y][w],H=b[y+1][w],B=b[y+1][w+1],Z=b[y][w+1];(e>0||y!==0)&&(h.push(A,H,Z),C+=3),(t>0||y!==r-1)&&(h.push(H,B,Z),C+=3)}c.addGroup(u,C,0),u+=C}function I(_){let T=g,C=new Re,E=new O,w=0,y=_===!0?e:t,A=_===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),g++;let H=g;for(let B=0;B<=s;B++){let G=B/s*l+o,D=Math.cos(G),W=Math.sin(G);E.x=y*W,E.y=m*A,E.z=y*D,f.push(E.x,E.y,E.z),d.push(0,A,0),C.x=D*.5+.5,C.y=W*.5*A+.5,p.push(C.x,C.y),g++}for(let B=0;B<s;B++){let Z=T+B,G=H+B;_===!0?h.push(G,G+1,Z):h.push(G+1,G,Z),w+=3}c.addGroup(u,w,_===!0?1:2),u+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new at;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Oe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xr=new O,Zo=new gl,Fo=new gl,Po=new gl,Rs=class extends Rr{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),c=xr);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Zo.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,b,m),Fo.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,b,m),Po.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Fo.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Po.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Zo.calc(l),Fo.calc(l),Po.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var zi=class i extends tn{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new O,d=new Re,p=new O,g=new O,b=new O,m=0,u=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,u=e[M+1].y-e[M].y,p.x=u*1,p.y=-m,p.z=u*0,b.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:m=e[M+1].x-e[M].x,u=e[M+1].y-e[M].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),l.push(p.x,p.y,p.z),b.copy(g)}for(let M=0;M<=t;M++){let I=n+M*h*s,_=Math.sin(I),T=Math.cos(I);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*_,f.y=e[C].y,f.z=e[C].x*T,a.push(f.x,f.y,f.z),d.x=M/t,d.y=C/(e.length-1),o.push(d.x,d.y);let E=l[3*C+0]*_,w=l[3*C+1],y=l[3*C+0]*T;c.push(E,w,y)}}for(let M=0;M<t;M++)for(let I=0;I<e.length-1;I++){let _=I+M*e.length,T=_,C=_+e.length,E=_+e.length+1,w=_+1;r.push(T,C,w),r.push(E,w,C)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ci=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,p=[],g=[],b=[],m=[];for(let u=0;u<h;u++){let M=u*d-a;for(let I=0;I<c;I++){let _=I*f-r;g.push(_,-M,0),b.push(0,0,1),m.push(I/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<o;M++){let I=M+c*u,_=M+c*(u+1),T=M+1+c*(u+1),C=M+1+c*u;p.push(I,_,C),p.push(_,T,C)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qs=class extends Ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qr=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lr=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Br=class extends hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=e,o=2*t-n;break;case Do:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wo:a=e,l=2*n-t;break;case Do:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,u=-d*m+2*d*b-d*g,M=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,I=(-1-p)*m+(1.5+p)*b+.5*g,_=p*m-p*b;for(let T=0;T!==o;++T)r[T]=u*a[h+T]+M*a[c+T]+I*a[l+T]+_*a[f+T];return r}},Or=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Nr=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Or(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Br(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case vr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return vr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[d+g]||b!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=Ir;var Yn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=ps;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};Zr.prototype.ValueTypeName="color";var Fr=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="number";var Pr=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ls=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=ps;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};Gr.prototype.ValueTypeName="vector";var br={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ph=new Yr,Vi=class{constructor(e){this.manager=e!==void 0?e:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi=new WeakMap,Wr=class extends Vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=br.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Oi.get(a);f===void 0&&(f=[],Oi.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Fi("img");function l(){h(),t&&t(this);let f=Oi.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Oi.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),br.remove(`image:${e}`);let d=Oi.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}Oi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),br.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Bs=class extends Vi{constructor(e){super(e)}load(e,t,n,s){let r=new mt,a=new Wr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Dr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Go=new at,Sc=new O,Ic=new O,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sc),Ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ic),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Os=class extends Ss{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vo=class extends Ko{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Vo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kr=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xl="\\[\\]\\.:\\/",Jf=new RegExp("["+xl+"]","g"),yl="[^"+xl+"]",Uf="[^"+xl.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",yl),Qf=/(WCOD+)?/.source.replace("WCOD",Uf),$f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),eu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),tu=new RegExp("^"+jf+Qf+$f+eu+"$"),nu=["material","materials","bones","map"],Jo=class{constructor(e,t,n){let s=n||Qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qe=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(e){let t=tu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Jo;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vg=new Float32Array(1);function vl(i,e,t,n){let s=iu(n);switch(t){case ol:return i*e;case cl:return i*e/s.components*s.byteLength;case aa:return i*e/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case oa:return i*e*2/s.components*s.byteLength;case ll:return i*e*3/s.components*s.byteLength;case Lt:return i*e*4/s.components*s.byteLength;case la:return i*e*4/s.components*s.byteLength;case Fs:case Ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:case ua:return Math.max(i,16)*Math.max(e,8)/4;case ca:case fa:return Math.max(i,8)*Math.max(e,8)/2;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ta:case Ea:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qa:case La:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iu(i){switch(i){case nn:case il:return{byteLength:1,components:1};case ji:case sl:case zn:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case kn:case ia:case ln:return{byteLength:4,components:1};case rl:case al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ru(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],b=f[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let b=f[p];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Eu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ku=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ju=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,id=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ld=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,md=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ep=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ap=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,up=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,pp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ip=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Op=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Np=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:au,alphahash_pars_fragment:ou,alphamap_fragment:lu,alphamap_pars_fragment:cu,alphatest_fragment:hu,alphatest_pars_fragment:fu,aomap_fragment:uu,aomap_pars_fragment:du,batching_pars_vertex:pu,batching_vertex:mu,begin_vertex:gu,beginnormal_vertex:xu,bsdfs:yu,iridescence_fragment:vu,bumpmap_pars_fragment:bu,clipping_planes_fragment:Au,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:Su,clipping_planes_vertex:Iu,color_fragment:Cu,color_pars_fragment:Mu,color_pars_vertex:Hu,color_vertex:Xu,common:wu,cube_uv_reflection_fragment:Tu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:Ru,displacementmap_vertex:qu,emissivemap_fragment:Lu,emissivemap_pars_fragment:Bu,colorspace_fragment:Ou,colorspace_pars_fragment:Nu,envmap_fragment:Zu,envmap_common_pars_fragment:Fu,envmap_pars_fragment:Pu,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:Qu,envmap_vertex:Yu,fog_vertex:Wu,fog_pars_vertex:Du,fog_fragment:ku,fog_pars_fragment:zu,gradientmap_pars_fragment:Ku,lightmap_pars_fragment:Vu,lights_lambert_fragment:Ju,lights_lambert_pars_fragment:Uu,lights_pars_begin:ju,lights_toon_fragment:$u,lights_toon_pars_fragment:ed,lights_phong_fragment:td,lights_phong_pars_fragment:nd,lights_physical_fragment:id,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:ad,lights_fragment_end:od,logdepthbuf_fragment:ld,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:hd,logdepthbuf_vertex:fd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:pd,map_particle_pars_fragment:md,metalnessmap_fragment:gd,metalnessmap_pars_fragment:xd,morphinstance_vertex:yd,morphcolor_vertex:vd,morphnormal_vertex:bd,morphtarget_pars_vertex:Ad,morphtarget_vertex:_d,normal_fragment_begin:Sd,normal_fragment_maps:Id,normal_pars_fragment:Cd,normal_pars_vertex:Md,normal_vertex:Hd,normalmap_pars_fragment:Xd,clearcoat_normal_fragment_begin:wd,clearcoat_normal_fragment_maps:Td,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:Rd,opaque_fragment:qd,packing:Ld,premultiplied_alpha_fragment:Bd,project_vertex:Od,dithering_fragment:Nd,dithering_pars_fragment:Zd,roughnessmap_fragment:Fd,roughnessmap_pars_fragment:Pd,shadowmap_pars_fragment:Gd,shadowmap_pars_vertex:Yd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Dd,skinbase_vertex:kd,skinning_pars_vertex:zd,skinning_vertex:Kd,skinnormal_vertex:Vd,specularmap_fragment:Jd,specularmap_pars_fragment:Ud,tonemapping_fragment:jd,tonemapping_pars_fragment:Qd,transmission_fragment:$d,transmission_pars_fragment:ep,uv_pars_fragment:tp,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:ap,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:fp,depth_frag:up,distanceRGBA_vert:dp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:xp,linedashed_frag:yp,meshbasic_vert:vp,meshbasic_frag:bp,meshlambert_vert:Ap,meshlambert_frag:_p,meshmatcap_vert:Sp,meshmatcap_frag:Ip,meshnormal_vert:Cp,meshnormal_frag:Mp,meshphong_vert:Hp,meshphong_frag:Xp,meshphysical_vert:wp,meshphysical_frag:Tp,meshtoon_vert:Ep,meshtoon_frag:Rp,points_vert:qp,points_frag:Lp,shadow_vert:Bp,shadow_frag:Op,sprite_vert:Np,sprite_frag:Zp},se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},cn={basic:{uniforms:_t([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:_t([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:_t([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:_t([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:_t([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:_t([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:_t([se.points,se.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:_t([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:_t([se.common,se.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:_t([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:_t([se.sprite,se.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:_t([se.common,se.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:_t([se.lights,se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};cn.physical={uniforms:_t([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Na={r:0,b:0,g:0},pi=new en,Fp=new at;function Pp(i,e,t,n,s,r,a){let o=new Fe(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(I){let _=I.isScene===!0?I.background:null;return _&&_.isTexture&&(_=(I.backgroundBlurriness>0?t:e).get(_)),_}function b(I){let _=!1,T=g(I);T===null?u(o,l):T&&T.isColor&&(u(T,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(I,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Ns)?(h===void 0&&(h=new Xt(new Wi(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:di(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(_.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(pi)),h.material.toneMapped=Ye.getTransfer(T.colorSpace)!==ze,(f!==T||d!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,p=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Xt(new ci(2,2),new Gt({name:"BackgroundMaterial",uniforms:di(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(T.colorSpace)!==ze,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,p=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function u(I,_){I.getRGB(Na,ml(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(I,_=1){o.set(I),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,u(o,l)},render:b,addToRenderList:m,dispose:M}}function Gp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,H,B,Z,G){let D=!1,W=f(Z,B,H);r!==W&&(r=W,c(r.object)),D=p(A,Z,B,G),D&&g(A,Z,B,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(A,H,B,Z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,H,B){let Z=B.wireframe===!0,G=n[A.id];G===void 0&&(G={},n[A.id]=G);let D=G[H.id];D===void 0&&(D={},G[H.id]=D);let W=D[Z];return W===void 0&&(W=d(l()),D[Z]=W),W}function d(A){let H=[],B=[],Z=[];for(let G=0;G<t;G++)H[G]=0,B[G]=0,Z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:Z,object:A,attributes:{},index:null}}function p(A,H,B,Z){let G=r.attributes,D=H.attributes,W=0,te=B.getAttributes();for(let Y in te)if(te[Y].location>=0){let ce=G[Y],_e=D[Y];if(_e===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(_e=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(_e=A.instanceColor)),ce===void 0||ce.attribute!==_e||_e&&ce.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==Z}function g(A,H,B,Z){let G={},D=H.attributes,W=0,te=B.getAttributes();for(let Y in te)if(te[Y].location>=0){let ce=D[Y];ce===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor));let _e={};_e.attribute=ce,ce&&ce.data&&(_e.data=ce.data),G[Y]=_e,W++}r.attributes=G,r.attributesNum=W,r.index=Z}function b(){let A=r.newAttributes;for(let H=0,B=A.length;H<B;H++)A[H]=0}function m(A){u(A,0)}function u(A,H){let B=r.newAttributes,Z=r.enabledAttributes,G=r.attributeDivisors;B[A]=1,Z[A]===0&&(i.enableVertexAttribArray(A),Z[A]=1),G[A]!==H&&(i.vertexAttribDivisor(A,H),G[A]=H)}function M(){let A=r.newAttributes,H=r.enabledAttributes;for(let B=0,Z=H.length;B<Z;B++)H[B]!==A[B]&&(i.disableVertexAttribArray(B),H[B]=0)}function I(A,H,B,Z,G,D,W){W===!0?i.vertexAttribIPointer(A,H,B,G,D):i.vertexAttribPointer(A,H,B,Z,G,D)}function _(A,H,B,Z){b();let G=Z.attributes,D=B.getAttributes(),W=H.defaultAttributeValues;for(let te in D){let Y=D[te];if(Y.location>=0){let re=G[te];if(re===void 0&&(te==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),te==="instanceColor"&&A.instanceColor&&(re=A.instanceColor)),re!==void 0){let ce=re.normalized,_e=re.itemSize,Ze=e.get(re);if(Ze===void 0)continue;let Je=Ze.buffer,$e=Ze.type,De=Ze.bytesPerElement,K=$e===i.INT||$e===i.UNSIGNED_INT||re.gpuType===ia;if(re.isInterleavedBufferAttribute){let U=re.data,ue=U.stride,we=re.offset;if(U.isInstancedInterleavedBuffer){for(let Ae=0;Ae<Y.locationSize;Ae++)u(Y.location+Ae,U.meshPerAttribute);A.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Ae=0;Ae<Y.locationSize;Ae++)m(Y.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Ae=0;Ae<Y.locationSize;Ae++)I(Y.location+Ae,_e/Y.locationSize,$e,ce,ue*De,(we+_e/Y.locationSize*Ae)*De,K)}else{if(re.isInstancedBufferAttribute){for(let U=0;U<Y.locationSize;U++)u(Y.location+U,re.meshPerAttribute);A.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let U=0;U<Y.locationSize;U++)m(Y.location+U);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let U=0;U<Y.locationSize;U++)I(Y.location+U,_e/Y.locationSize,$e,ce,_e*De,_e/Y.locationSize*U*De,K)}}else if(W!==void 0){let ce=W[te];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(Y.location,ce);break;case 3:i.vertexAttrib3fv(Y.location,ce);break;case 4:i.vertexAttrib4fv(Y.location,ce);break;default:i.vertexAttrib1fv(Y.location,ce)}}}}M()}function T(){w();for(let A in n){let H=n[A];for(let B in H){let Z=H[B];for(let G in Z)h(Z[G].object),delete Z[G];delete H[B]}delete n[A]}}function C(A){if(n[A.id]===void 0)return;let H=n[A.id];for(let B in H){let Z=H[B];for(let G in Z)h(Z[G].object),delete Z[G];delete H[B]}delete n[A.id]}function E(A){for(let H in n){let B=n[H];if(B[A.id]===void 0)continue;let Z=B[A.id];for(let G in Z)h(Z[G].object),delete Z[G];delete B[A.id]}}function w(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function Yp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Lt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let w=E===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ln&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:_,vertexTextures:T,maxSamples:C}}function Dp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new rn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,I=M*4,_=u.clippingState||null;l.value=_,_=h(g,d,I,p);for(let T=0;T!==I;++T)_[T]=t[T];u.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let u=p+b*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let I=0,_=p;I!==b;++I,_+=4)a.copy(f[I]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function kp(i){let e=new WeakMap;function t(a,o){return o===Ui?a.mapping=fi:o===ta&&(a.mapping=ui),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ui||o===ta)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Er(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ts=4,mh=[.125,.215,.35,.446,.526,.582],xi=20,bl=new Os,gh=new Fe,Al=null,_l=0,Sl=0,Il=!1,gi=(1+Math.sqrt(5))/2,es=1/gi,xh=[new O(-gi,es,0),new O(gi,es,0),new O(-es,0,gi),new O(es,0,gi),new O(0,gi,-es),new O(0,gi,es),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],zp=new O,is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zp}=r;Al=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,_l,Sl),this._renderer.xr.enabled=Il,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fi||e.mapping===ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:zn,format:Lt,colorSpace:_n,depthBuffer:!1},s=yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=Vp(r,e,t)}return s}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,bl)}_sceneToCubeUV(e,t,n,s,r){let l=new At(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(gh),f.toneMapping=Mn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let b=new vs({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),m=new Xt(new Wi,b),u=!1,M=e.background;M?M.isColor&&(b.color.copy(M),e.background=null,u=!0):(b.color.copy(gh),u=!0);for(let I=0;I<6;I++){let _=I%3;_===0?(l.up.set(0,c[I],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[I],r.y,r.z)):_===1?(l.up.set(0,0,c[I]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[I],r.z)):(l.up.set(0,c[I],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[I]));let T=this._cubeSize;Za(s,_*T,I>2?T:0,T,T),f.setRenderTarget(s),u&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fi||e.mapping===ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Za(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xh[(s-r-1)%xh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let u=[],M=0;for(let E=0;E<xi;++E){let w=E/b,y=Math.exp(-w*w/2);u.push(y),E===0?M+=y:E<m&&(M+=2*y)}for(let E=0;E<u.length;E++)u[E]=u[E]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:I}=this;d.dTheta.value=g,d.mipInt.value=I-n;let _=this._sizeLods[s],T=3*_*(s>I-ts?s-I+ts:0),C=4*(this._cubeSize-_);Za(t,T,C,3*_,2*_),l.setRenderTarget(t),l.render(f,bl)}};function Kp(i){let e=[],t=[],n=[],s=i,r=i-ts+1+mh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ts?l=mh[a-i+ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,b=3,m=2,u=1,M=new Float32Array(b*g*p),I=new Float32Array(m*g*p),_=new Float32Array(u*g*p);for(let C=0;C<p;C++){let E=C%3*2/3-1,w=C>2?0:-1,y=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];M.set(y,b*g*C),I.set(d,m*g*C);let A=[C,C,C,C,C,C];_.set(A,u*g*C)}let T=new tn;T.setAttribute("position",new Ft(M,b)),T.setAttribute("uv",new Ft(I,m)),T.setAttribute("faceIndex",new Ft(_,u)),e.push(T),s>ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yh(i,e,t){let n=new an(i,e,t);return n.texture.mapping=Ns,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vp(i,e,t){let n=new Float32Array(xi),s=new O(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function vh(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function bh(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ll(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ui||l===ta,h=l===fi||l===ui;if(c||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new is(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new is(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Up(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jp(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,g=f.attributes.position,b=0;if(p!==null){let M=p.array;b=p.version;for(let I=0,_=M.length;I<_;I+=3){let T=M[I+0],C=M[I+1],E=M[I+2];d.push(T,C,C,E,E,T)}}else if(g!==void 0){let M=g.array;b=g.version;for(let I=0,_=M.length/3-1;I<_;I+=3){let T=I+0,C=I+1,E=I+2;d.push(T,C,C,E,E,T)}}else return;let m=new(pl(d)?_s:As)(d,1);m.version=b;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Qp(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function f(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/a,p[u],b[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let u=0;for(let M=0;M<g;M++)u+=p[M]*b[M];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function $p(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function em(i,e,t){let n=new WeakMap,s=new st;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let y=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),b===!0&&(I=3);let _=o.attributes.position.count*I,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*T*4*f),E=new xs(C,_,T,f);E.type=ln,E.needsUpdate=!0;let w=I*4;for(let A=0;A<f;A++){let H=m[A],B=u[A],Z=M[A],G=_*T*4*A;for(let D=0;D<H.count;D++){let W=D*w;p===!0&&(s.fromBufferAttribute(H,D),C[G+W+0]=s.x,C[G+W+1]=s.y,C[G+W+2]=s.z,C[G+W+3]=0),g===!0&&(s.fromBufferAttribute(B,D),C[G+W+4]=s.x,C[G+W+5]=s.y,C[G+W+6]=s.z,C[G+W+7]=0),b===!0&&(s.fromBufferAttribute(Z,D),C[G+W+8]=s.x,C[G+W+9]=s.y,C[G+W+10]=s.z,C[G+W+11]=Z.itemSize===4?s.w:1)}}d={count:f,texture:E,size:new Re(_,T)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function tm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Fh=new mt,Ah=new Xs(1,1),Ph=new xs,Gh=new Xr,Yh=new Is,_h=[],Sh=[],Ih=new Float32Array(16),Ch=new Float32Array(9),Mh=new Float32Array(4);function ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2fv(this.addr,e),ut(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ft(t,e))return;i.uniform3fv(this.addr,e),ut(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4fv(this.addr,e),ut(t,e)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ut(t,e)}else{if(ft(t,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),ut(t,n)}}function om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ut(t,e)}else{if(ft(t,n))return;Ch.set(n),i.uniformMatrix3fv(this.addr,!1,Ch),ut(t,n)}}function lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ut(t,e)}else{if(ft(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),ut(t,n)}}function cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2iv(this.addr,e),ut(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3iv(this.addr,e),ut(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4iv(this.addr,e),ut(t,e)}}function dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2uiv(this.addr,e),ut(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3uiv(this.addr,e),ut(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4uiv(this.addr,e),ut(t,e)}}function xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=ul,r=Ah):r=Fh,t.setTexture2D(e||r,s)}function ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gh,s)}function vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yh,s)}function bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ph,s)}function Am(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return am;case 35675:return om;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return fm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return bm}}function _m(i,e){i.uniform1fv(this.addr,e)}function Sm(i,e){let t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Im(i,e){let t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Cm(i,e){let t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Mm(i,e){let t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hm(i,e){let t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xm(i,e){let t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wm(i,e){i.uniform1iv(this.addr,e)}function Tm(i,e){i.uniform2iv(this.addr,e)}function Em(i,e){i.uniform3iv(this.addr,e)}function Rm(i,e){i.uniform4iv(this.addr,e)}function qm(i,e){i.uniform1uiv(this.addr,e)}function Lm(i,e){i.uniform2uiv(this.addr,e)}function Bm(i,e){i.uniform3uiv(this.addr,e)}function Om(i,e){i.uniform4uiv(this.addr,e)}function Nm(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Fh,r[a])}function Zm(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gh,r[a])}function Fm(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Yh,r[a])}function Pm(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ph,r[a])}function Gm(i){switch(i){case 5126:return _m;case 35664:return Sm;case 35665:return Im;case 35666:return Cm;case 35674:return Mm;case 35675:return Hm;case 35676:return Xm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return Rm;case 5125:return qm;case 36294:return Lm;case 36295:return Bm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Pm}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Am(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gm(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function Ym(i,e,t){let n=i.name,s=n.length;for(Cl.lastIndex=0;;){let r=Cl.exec(n),a=Cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(t,c===void 0?new Ml(o,i,e):new Hl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Xl(o),Hh(t,f)),t=f}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ym(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wm=37297,Dm=0;function km(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wh=new qe;function zm(i){Ye._getMatrix(wh,Ye.workingColorSpace,i);let e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case ms:return[e,"LinearTransferOETF"];case ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Th(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+km(i.getShaderSource(e),o)}else return r}function Km(i,e){let t=zm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vm(i,e){let t;switch(e){case Kc:t="Linear";break;case Vc:t="Reinhard";break;case Jc:t="Cineon";break;case Uc:t="ACESFilmic";break;case Qc:t="AgX";break;case ea:t="Neutral";break;case jc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new O;function Jm(){Ye.getLuminanceCoefficients(Fa);let i=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ds(i){return i!==""}function Eh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace($m,tg)}var eg=new Map;function tg(i,e){let t=Ne[e];if(t===void 0){let n=eg.get(e);if(n!==void 0)t=Ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wl(t)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(ng,ig)}function ig(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===on&&(e="SHADOWMAP_TYPE_VSM"),e}function rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fi:case ui:e="ENVMAP_TYPE_CUBE";break;case Ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ag(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ui&&(e="ENVMAP_MODE_REFRACTION"),e}function og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tl:e="ENVMAP_BLENDING_MULTIPLY";break;case kc:e="ENVMAP_BLENDING_MIX";break;case zc:e="ENVMAP_BLENDING_ADD";break}return e}function lg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sg(t),c=rg(t),h=ag(t),f=og(t),d=lg(t),p=Um(t),g=jm(r),b=s.createProgram(),m,u,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),u.length>0&&(u+=`
`)):(m=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),u=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Mn?Vm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Km("linearToOutputTexel",t.outputColorSpace),Jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),a=wl(a),a=Eh(a,t),a=Rh(a,t),o=wl(o),o=Eh(o,t),o=Rh(o,t),a=qh(a),o=qh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let I=M+m+a,_=M+u+o,T=Xh(s,s.VERTEX_SHADER,I),C=Xh(s,s.FRAGMENT_SHADER,_);s.attachShader(b,T),s.attachShader(b,C),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function E(H){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(b)||"",Z=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(C)||"",D=B.trim(),W=Z.trim(),te=G.trim(),Y=!0,re=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,T,C);else{let ce=Th(s,T,"vertex"),_e=Th(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+D+`
`+ce+`
`+_e)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(W===""||te==="")&&(re=!1);re&&(H.diagnostics={runnable:Y,programLog:D,vertexShader:{log:W,prefix:m},fragmentShader:{log:te,prefix:u}})}s.deleteShader(T),s.deleteShader(C),w=new ns(s,b),y=Qm(s,b)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(b,Wm)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dm++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=C,this}var hg=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new El(e),t.set(e,n)),n}},El=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function fg(i,e,t,n,s,r,a){let o=new ys,l=new Tl,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,A,H,B,Z){let G=B.fog,D=Z.geometry,W=y.isMeshStandardMaterial?B.environment:null,te=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),Y=te&&te.mapping===Ns?te.image.height:null,re=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let ce=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,_e=ce!==void 0?ce.length:0,Ze=0;D.morphAttributes.position!==void 0&&(Ze=1),D.morphAttributes.normal!==void 0&&(Ze=2),D.morphAttributes.color!==void 0&&(Ze=3);let Je,$e,De,K;if(re){let ke=cn[re];Je=ke.vertexShader,$e=ke.fragmentShader}else Je=y.vertexShader,$e=y.fragmentShader,l.update(y),De=l.getVertexShaderID(y),K=l.getFragmentShaderID(y);let U=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),we=Z.isInstancedMesh===!0,Ae=Z.isBatchedMesh===!0,Ge=!!y.map,yt=!!y.matcap,X=!!te,et=!!y.aoMap,Ee=!!y.lightMap,He=!!y.bumpMap,me=!!y.normalMap,tt=!!y.displacementMap,ge=!!y.emissiveMap,Be=!!y.metalnessMap,dt=!!y.roughnessMap,lt=y.anisotropy>0,S=y.clearcoat>0,x=y.dispersion>0,N=y.iridescence>0,z=y.sheen>0,J=y.transmission>0,k=lt&&!!y.anisotropyMap,be=S&&!!y.clearcoatMap,ne=S&&!!y.clearcoatNormalMap,xe=S&&!!y.clearcoatRoughnessMap,ye=N&&!!y.iridescenceMap,$=N&&!!y.iridescenceThicknessMap,le=z&&!!y.sheenColorMap,Me=z&&!!y.sheenRoughnessMap,ve=!!y.specularMap,ae=!!y.specularColorMap,Le=!!y.specularIntensityMap,R=J&&!!y.transmissionMap,ee=J&&!!y.thicknessMap,ie=!!y.gradientMap,fe=!!y.alphaMap,j=y.alphaTest>0,V=!!y.alphaHash,pe=!!y.extensions,Te=Mn;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Te=i.toneMapping);let Ue={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:Je,fragmentShader:$e,defines:y.defines,customVertexShaderID:De,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&Z._colorsTexture!==null,instancing:we,instancingColor:we&&Z.instanceColor!==null,instancingMorph:we&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:_n,alphaToCoverage:!!y.alphaToCoverage,map:Ge,matcap:yt,envMap:X,envMapMode:X&&te.mapping,envMapCubeUVHeight:Y,aoMap:et,lightMap:Ee,bumpMap:He,normalMap:me,displacementMap:d&&tt,emissiveMap:ge,normalMapObjectSpace:me&&y.normalMapType===nh,normalMapTangentSpace:me&&y.normalMapType===fl,metalnessMap:Be,roughnessMap:dt,anisotropy:lt,anisotropyMap:k,clearcoat:S,clearcoatMap:be,clearcoatNormalMap:ne,clearcoatRoughnessMap:xe,dispersion:x,iridescence:N,iridescenceMap:ye,iridescenceThicknessMap:$,sheen:z,sheenColorMap:le,sheenRoughnessMap:Me,specularMap:ve,specularColorMap:ae,specularIntensityMap:Le,transmission:J,transmissionMap:R,thicknessMap:ee,gradientMap:ie,opaque:y.transparent===!1&&y.blending===ai&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:j,alphaHash:V,combine:y.combine,mapUv:Ge&&b(y.map.channel),aoMapUv:et&&b(y.aoMap.channel),lightMapUv:Ee&&b(y.lightMap.channel),bumpMapUv:He&&b(y.bumpMap.channel),normalMapUv:me&&b(y.normalMap.channel),displacementMapUv:tt&&b(y.displacementMap.channel),emissiveMapUv:ge&&b(y.emissiveMap.channel),metalnessMapUv:Be&&b(y.metalnessMap.channel),roughnessMapUv:dt&&b(y.roughnessMap.channel),anisotropyMapUv:k&&b(y.anisotropyMap.channel),clearcoatMapUv:be&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:$&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:le&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Me&&b(y.sheenRoughnessMap.channel),specularMapUv:ve&&b(y.specularMap.channel),specularColorMapUv:ae&&b(y.specularColorMap.channel),specularIntensityMapUv:Le&&b(y.specularIntensityMap.channel),transmissionMapUv:R&&b(y.transmissionMap.channel),thicknessMapUv:ee&&b(y.thicknessMap.channel),alphaMapUv:fe&&b(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(me||lt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!D.attributes.uv&&(Ge||fe),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:Z.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ze,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Ge&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===ze,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Kt,flipSided:y.side===wt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function u(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let H in y.defines)A.push(H),A.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(M(A,y),I(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function M(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function I(y,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),A.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let A=g[y.type],H;if(A){let B=cn[A];H=dh.clone(B.uniforms)}else H=y.uniforms;return H}function T(y,A){let H;for(let B=0,Z=h.length;B<Z;B++){let G=h[B];if(G.cacheKey===A){H=G,++H.usedTimes;break}}return H===void 0&&(H=new cg(i,A,y,r),h.push(H)),H}function C(y){if(--y.usedTimes===0){let A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:T,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:w}}function ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,p,g,b,m){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=b,u.group=m),e++,u}function o(f,d,p,g,b,m){let u=a(f,d,p,g,b,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(f,d,p,g,b,m){let u=a(f,d,p,g,b,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||dg),n.length>1&&n.sort(d||Bh),s.length>1&&s.sort(d||Bh)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function pg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Fe};break;case"SpotLight":t={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vg(i){let e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new at,a=new at;function o(c){let h=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,b=0,m=0,u=0,M=0,I=0,_=0,T=0,C=0,E=0;c.sort(yg);for(let y=0,A=c.length;y<A;y++){let H=c[y],B=H.color,Z=H.intensity,G=H.distance,D=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)h+=B.r*Z,f+=B.g*Z,d+=B.b*Z;else if(H.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(H.sh.coefficients[W],Z);E++}else if(H.isDirectionalLight){let W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let te=H.shadow,Y=t.get(H);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=H.shadow.matrix,M++}n.directional[p]=W,p++}else if(H.isSpotLight){let W=e.get(H);W.position.setFromMatrixPosition(H.matrixWorld),W.color.copy(B).multiplyScalar(Z),W.distance=G,W.coneCos=Math.cos(H.angle),W.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),W.decay=H.decay,n.spot[b]=W;let te=H.shadow;if(H.map&&(n.spotLightMap[T]=H.map,T++,te.updateMatrices(H),H.castShadow&&C++),n.spotLightMatrix[b]=te.matrix,H.castShadow){let Y=t.get(H);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=D,_++}b++}else if(H.isRectAreaLight){let W=e.get(H);W.color.copy(B).multiplyScalar(Z),W.halfWidth.set(H.width*.5,0,0),W.halfHeight.set(0,H.height*.5,0),n.rectArea[m]=W,m++}else if(H.isPointLight){let W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),W.distance=H.distance,W.decay=H.decay,H.castShadow){let te=H.shadow,Y=t.get(H);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,Y.shadowCameraNear=te.camera.near,Y.shadowCameraFar=te.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=H.shadow.matrix,I++}n.point[g]=W,g++}else if(H.isHemisphereLight){let W=e.get(H);W.skyColor.copy(H.color).multiplyScalar(Z),W.groundColor.copy(H.groundColor).multiplyScalar(Z),n.hemi[u]=W,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==b||w.rectAreaLength!==m||w.hemiLength!==u||w.numDirectionalShadows!==M||w.numPointShadows!==I||w.numSpotShadows!==_||w.numSpotMaps!==T||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=_+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,w.directionalLength=p,w.pointLength=g,w.spotLength=b,w.rectAreaLength=m,w.hemiLength=u,w.numDirectionalShadows=M,w.numPointShadows=I,w.numSpotShadows=_,w.numSpotMaps=T,w.numLightProbes=E,n.version=xg++)}function l(c,h){let f=0,d=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let u=0,M=c.length;u<M;u++){let I=c[u];if(I.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(I.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(I.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(I.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(I.width*.5,0,0),_.halfHeight.set(0,I.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(I.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(I.matrixWorld),_.position.applyMatrix4(m),d++}else if(I.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(I.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:n}}function Nh(i){let e=new vg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function bg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nh(i),e.set(s,[o])):r>=a.length?(o=new Nh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sg(i,e,t){let n=new ki,s=new Re,r=new Re,a=new st,o=new qr({depthPacking:th}),l=new Lr,c={},h=t.maxTextureSize,f={[An]:wt,[wt]:An,[Kt]:Kt},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Ag,fragmentShader:_g}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let u=this.type;this.render=function(C,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),A=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Cn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Z=u!==on&&this.type===on,G=u===on&&this.type!==on;for(let D=0,W=C.length;D<W;D++){let te=C[D],Y=te.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let re=Y.getFrameExtents();if(s.multiply(re),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,Y.mapSize.y=r.y)),Y.map===null||Z===!0||G===!0){let _e=this.type!==on?{minFilter:qt,magFilter:qt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new an(s.x,s.y,_e),Y.map.texture.name=te.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ce=Y.getViewportCount();for(let _e=0;_e<ce;_e++){let Ze=Y.getViewport(_e);a.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),B.viewport(a),Y.updateMatrices(te,_e),n=Y.getFrustum(),_(E,w,Y.camera,te,this.type)}Y.isPointLightShadow!==!0&&this.type===on&&M(Y,w),Y.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(y,A,H)};function M(C,E){let w=e.update(b);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,w,d,b,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,w,p,b,null)}function I(C,E,w,y){let A=null,H=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)A=H;else if(A=w.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=A.uuid,Z=E.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let D=G[Z];D===void 0&&(D=A.clone(),G[Z]=D,E.addEventListener("dispose",T)),A=D}if(A.visible=E.visible,A.wireframe=E.wireframe,y===on?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:f[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=w}return A}function _(C,E,w,y,A){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===on)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let Z=e.update(C),G=C.material;if(Array.isArray(G)){let D=Z.groups;for(let W=0,te=D.length;W<te;W++){let Y=D[W],re=G[Y.materialIndex];if(re&&re.visible){let ce=I(C,re,y,A);C.onBeforeShadow(i,C,E,w,Z,ce,Y),i.renderBufferDirect(w,null,Z,ce,C,Y),C.onAfterShadow(i,C,E,w,Z,ce,Y)}}}else if(G.visible){let D=I(C,G,y,A);C.onBeforeShadow(i,C,E,w,Z,D,null),i.renderBufferDirect(w,null,Z,D,C,null),C.onAfterShadow(i,C,E,w,Z,D,null)}}let B=C.children;for(let Z=0,G=B.length;Z<G;Z++)_(B[Z],E,w,y,A)}function T(C){C.target.removeEventListener("dispose",T);for(let w in c){let y=c[w],A=C.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}var Ig={[Kr]:Vr,[Jr]:Qr,[Ur]:$r,[oi]:jr,[Vr]:Kr,[Qr]:Jr,[$r]:Ur,[jr]:oi};function Cg(i,e){function t(){let R=!1,ee=new st,ie=null,fe=new st(0,0,0,0);return{setMask:function(j){ie!==j&&!R&&(i.colorMask(j,j,j,j),ie=j)},setLocked:function(j){R=j},setClear:function(j,V,pe,Te,Ue){Ue===!0&&(j*=Te,V*=Te,pe*=Te),ee.set(j,V,pe,Te),fe.equals(ee)===!1&&(i.clearColor(j,V,pe,Te),fe.copy(ee))},reset:function(){R=!1,ie=null,fe.set(-1,0,0,0)}}}function n(){let R=!1,ee=!1,ie=null,fe=null,j=null;return{setReversed:function(V){if(ee!==V){let pe=e.get("EXT_clip_control");V?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ee=V;let Te=j;j=null,this.setClear(Te)}},getReversed:function(){return ee},setTest:function(V){V?U(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(V){ie!==V&&!R&&(i.depthMask(V),ie=V)},setFunc:function(V){if(ee&&(V=Ig[V]),fe!==V){switch(V){case Kr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Jr:i.depthFunc(i.LESS);break;case oi:i.depthFunc(i.LEQUAL);break;case Ur:i.depthFunc(i.EQUAL);break;case jr:i.depthFunc(i.GEQUAL);break;case Qr:i.depthFunc(i.GREATER);break;case $r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=V}},setLocked:function(V){R=V},setClear:function(V){j!==V&&(ee&&(V=1-V),i.clearDepth(V),j=V)},reset:function(){R=!1,ie=null,fe=null,j=null,ee=!1}}}function s(){let R=!1,ee=null,ie=null,fe=null,j=null,V=null,pe=null,Te=null,Ue=null;return{setTest:function(ke){R||(ke?U(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!R&&(i.stencilMask(ke),ee=ke)},setFunc:function(ke,un,sn){(ie!==ke||fe!==un||j!==sn)&&(i.stencilFunc(ke,un,sn),ie=ke,fe=un,j=sn)},setOp:function(ke,un,sn){(V!==ke||pe!==un||Te!==sn)&&(i.stencilOp(ke,un,sn),V=ke,pe=un,Te=sn)},setLocked:function(ke){R=ke},setClear:function(ke){Ue!==ke&&(i.clearStencil(ke),Ue=ke)},reset:function(){R=!1,ee=null,ie=null,fe=null,j=null,V=null,pe=null,Te=null,Ue=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,b=!1,m=null,u=null,M=null,I=null,_=null,T=null,C=null,E=new Fe(0,0,0),w=0,y=!1,A=null,H=null,B=null,Z=null,G=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=te>=2);let re=null,ce={},_e=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),Je=new st().fromArray(_e),$e=new st().fromArray(Ze);function De(R,ee,ie,fe){let j=new Uint8Array(4),V=i.createTexture();i.bindTexture(R,V),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<ie;pe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(ee+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return V}let K={};K[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(oi),He(!1),me(Uo),U(i.CULL_FACE),et(Cn);function U(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function ue(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function we(R,ee){return f[R]!==ee?(i.bindFramebuffer(R,ee),f[R]=ee,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ae(R,ee){let ie=p,fe=!1;if(R){ie=d.get(ee),ie===void 0&&(ie=[],d.set(ee,ie));let j=R.textures;if(ie.length!==j.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let V=0,pe=j.length;V<pe;V++)ie[V]=i.COLOR_ATTACHMENT0+V;ie.length=j.length,fe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ie)}function Ge(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let yt={[Fn]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[wc]:i.FUNC_REVERSE_SUBTRACT};yt[Tc]=i.MIN,yt[Ec]=i.MAX;let X={[Rc]:i.ZERO,[qc]:i.ONE,[Lc]:i.SRC_COLOR,[Ar]:i.SRC_ALPHA,[Pc]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[Oc]:i.DST_ALPHA,[Bc]:i.ONE_MINUS_SRC_COLOR,[_r]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Nc]:i.ONE_MINUS_DST_ALPHA,[Gc]:i.CONSTANT_COLOR,[Yc]:i.ONE_MINUS_CONSTANT_COLOR,[Wc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function et(R,ee,ie,fe,j,V,pe,Te,Ue,ke){if(R===Cn){b===!0&&(ue(i.BLEND),b=!1);return}if(b===!1&&(U(i.BLEND),b=!0),R!==Hc){if(R!==m||ke!==y){if((u!==Fn||_!==Fn)&&(i.blendEquation(i.FUNC_ADD),u=Fn,_=Fn),ke)switch(R){case ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $o:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,I=null,T=null,C=null,E.set(0,0,0),w=0,m=R,y=ke}return}j=j||ee,V=V||ie,pe=pe||fe,(ee!==u||j!==_)&&(i.blendEquationSeparate(yt[ee],yt[j]),u=ee,_=j),(ie!==M||fe!==I||V!==T||pe!==C)&&(i.blendFuncSeparate(X[ie],X[fe],X[V],X[pe]),M=ie,I=fe,T=V,C=pe),(Te.equals(E)===!1||Ue!==w)&&(i.blendColor(Te.r,Te.g,Te.b,Ue),E.copy(Te),w=Ue),m=R,y=!1}function Ee(R,ee){R.side===Kt?ue(i.CULL_FACE):U(i.CULL_FACE);let ie=R.side===wt;ee&&(ie=!ie),He(ie),R.blending===ai&&R.transparent===!1?et(Cn):et(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let fe=R.stencilWrite;o.setTest(fe),fe&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ge(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(R){A!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),A=R)}function me(R){R!==Cc?(U(i.CULL_FACE),R!==H&&(R===Uo?i.cullFace(i.BACK):R===Mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),H=R}function tt(R){R!==B&&(W&&i.lineWidth(R),B=R)}function ge(R,ee,ie){R?(U(i.POLYGON_OFFSET_FILL),(Z!==ee||G!==ie)&&(i.polygonOffset(ee,ie),Z=ee,G=ie)):ue(i.POLYGON_OFFSET_FILL)}function Be(R){R?U(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function dt(R){R===void 0&&(R=i.TEXTURE0+D-1),re!==R&&(i.activeTexture(R),re=R)}function lt(R,ee,ie){ie===void 0&&(re===null?ie=i.TEXTURE0+D-1:ie=re);let fe=ce[ie];fe===void 0&&(fe={type:void 0,texture:void 0},ce[ie]=fe),(fe.type!==R||fe.texture!==ee)&&(re!==ie&&(i.activeTexture(ie),re=ie),i.bindTexture(R,ee||K[R]),fe.type=R,fe.texture=ee)}function S(){let R=ce[re];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function z(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ne(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ye(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function le(R){Je.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Je.copy(R))}function Me(R){$e.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),$e.copy(R))}function ve(R,ee){let ie=c.get(ee);ie===void 0&&(ie=new WeakMap,c.set(ee,ie));let fe=ie.get(R);fe===void 0&&(fe=i.getUniformBlockIndex(ee,R.name),ie.set(R,fe))}function ae(R,ee){let fe=c.get(ee).get(R);l.get(ee)!==fe&&(i.uniformBlockBinding(ee,fe,R.__bindingPointIndex),l.set(ee,fe))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ce={},f={},d=new WeakMap,p=[],g=null,b=!1,m=null,u=null,M=null,I=null,_=null,T=null,C=null,E=new Fe(0,0,0),w=0,y=!1,A=null,H=null,B=null,Z=null,G=null,Je.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:ue,bindFramebuffer:we,drawBuffers:Ae,useProgram:Ge,setBlending:et,setMaterial:Ee,setFlipSided:He,setCullFace:me,setLineWidth:tt,setPolygonOffset:ge,setScissorTest:Be,activeTexture:dt,bindTexture:lt,unbindTexture:S,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:ye,texImage3D:$,updateUBOMapping:ve,uniformBlockBinding:ae,texStorage2D:ne,texStorage3D:xe,texSubImage2D:z,texSubImage3D:J,compressedTexSubImage2D:k,compressedTexSubImage3D:be,scissor:le,viewport:Me,reset:Le}}function Mg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return p?new OffscreenCanvas(S,x):Fi("canvas")}function b(S,x,N){let z=1,J=lt(S);if((J.width>N||J.height>N)&&(z=N/Math.max(J.width,J.height)),z<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let k=Math.floor(z*J.width),be=Math.floor(z*J.height);f===void 0&&(f=g(k,be));let ne=x?g(k,be):f;return ne.width=k,ne.height=be,ne.getContext("2d").drawImage(S,0,0,k,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+k+"x"+be+")."),ne}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function m(S){return S.generateMipmaps}function u(S){i.generateMipmap(S)}function M(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(S,x,N,z,J=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let k=x;if(x===i.RED&&(N===i.FLOAT&&(k=i.R32F),N===i.HALF_FLOAT&&(k=i.R16F),N===i.UNSIGNED_BYTE&&(k=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(k=i.R8UI),N===i.UNSIGNED_SHORT&&(k=i.R16UI),N===i.UNSIGNED_INT&&(k=i.R32UI),N===i.BYTE&&(k=i.R8I),N===i.SHORT&&(k=i.R16I),N===i.INT&&(k=i.R32I)),x===i.RG&&(N===i.FLOAT&&(k=i.RG32F),N===i.HALF_FLOAT&&(k=i.RG16F),N===i.UNSIGNED_BYTE&&(k=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(k=i.RG8UI),N===i.UNSIGNED_SHORT&&(k=i.RG16UI),N===i.UNSIGNED_INT&&(k=i.RG32UI),N===i.BYTE&&(k=i.RG8I),N===i.SHORT&&(k=i.RG16I),N===i.INT&&(k=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(k=i.RGB8UI),N===i.UNSIGNED_SHORT&&(k=i.RGB16UI),N===i.UNSIGNED_INT&&(k=i.RGB32UI),N===i.BYTE&&(k=i.RGB8I),N===i.SHORT&&(k=i.RGB16I),N===i.INT&&(k=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),N===i.UNSIGNED_INT&&(k=i.RGBA32UI),N===i.BYTE&&(k=i.RGBA8I),N===i.SHORT&&(k=i.RGBA16I),N===i.INT&&(k=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),x===i.RGBA){let be=J?ms:Ye.getTransfer(z);N===i.FLOAT&&(k=i.RGBA32F),N===i.HALF_FLOAT&&(k=i.RGBA16F),N===i.UNSIGNED_BYTE&&(k=be===ze?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function _(S,x){let N;return S?x===null||x===kn||x===Qi?N=i.DEPTH24_STENCIL8:x===ln?N=i.DEPTH32F_STENCIL8:x===ji&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===Qi?N=i.DEPTH_COMPONENT24:x===ln?N=i.DEPTH_COMPONENT32F:x===ji&&(N=i.DEPTH_COMPONENT16),N}function T(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==qt&&S.minFilter!==Pt?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function C(S){let x=S.target;x.removeEventListener("dispose",C),w(x),x.isVideoTexture&&h.delete(x)}function E(S){let x=S.target;x.removeEventListener("dispose",E),A(x)}function w(S){let x=n.get(S);if(x.__webglInit===void 0)return;let N=S.source,z=d.get(N);if(z){let J=z[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(S),Object.keys(z).length===0&&d.delete(N)}n.remove(S)}function y(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let N=S.source,z=d.get(N);delete z[x.__cacheKey],a.memory.textures--}function A(S){let x=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let J=0;J<x.__webglFramebuffer[z].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[z][J]);else i.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)i.deleteFramebuffer(x.__webglFramebuffer[z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=S.textures;for(let z=0,J=N.length;z<J;z++){let k=n.get(N[z]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(N[z])}n.remove(S)}let H=0;function B(){H=0}function Z(){let S=H;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),H+=1,S}function G(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function D(S,x){let N=n.get(S);if(S.isVideoTexture&&Be(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&N.__version!==S.version){let z=S.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(N,S,x);return}}else S.isExternalTexture&&(N.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function W(S,x){let N=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){K(N,S,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function te(S,x){let N=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){K(N,S,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function Y(S,x){let N=n.get(S);if(S.version>0&&N.__version!==S.version){U(N,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let re={[li]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Sr]:i.MIRRORED_REPEAT},ce={[qt]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},_e={[ih]:i.NEVER,[ch]:i.ALWAYS,[sh]:i.LESS,[ul]:i.LEQUAL,[rh]:i.EQUAL,[lh]:i.GEQUAL,[ah]:i.GREATER,[oh]:i.NOTEQUAL};function Ze(S,x){if(x.type===ln&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Pt||x.magFilter===na||x.magFilter===Zs||x.magFilter===Dn||x.minFilter===Pt||x.minFilter===na||x.minFilter===Zs||x.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,re[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,re[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,re[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qt||x.minFilter!==Zs&&x.minFilter!==Dn||x.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(S,x){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",C));let z=x.source,J=d.get(z);J===void 0&&(J={},d.set(z,J));let k=G(x);if(k!==S.__cacheKey){J[k]===void 0&&(J[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),J[k].usedTimes++;let be=J[S.__cacheKey];be!==void 0&&(J[S.__cacheKey].usedTimes--,be.usedTimes===0&&y(x)),S.__cacheKey=k,S.__webglTexture=J[k].texture}return N}function $e(S,x,N){return Math.floor(Math.floor(S/N)/x)}function De(S,x,N,z){let k=S.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,z,x.data);else{k.sort(($,le)=>$.start-le.start);let be=0;for(let $=1;$<k.length;$++){let le=k[be],Me=k[$],ve=le.start+le.count,ae=$e(Me.start,x.width,4),Le=$e(le.start,x.width,4);Me.start<=ve+1&&ae===Le&&$e(Me.start+Me.count-1,x.width,4)===ae?le.count=Math.max(le.count,Me.start+Me.count-le.start):(++be,k[be]=Me)}k.length=be+1;let ne=i.getParameter(i.UNPACK_ROW_LENGTH),xe=i.getParameter(i.UNPACK_SKIP_PIXELS),ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let $=0,le=k.length;$<le;$++){let Me=k[$],ve=Math.floor(Me.start/4),ae=Math.ceil(Me.count/4),Le=ve%x.width,R=Math.floor(ve/x.width),ee=ae,ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,Le,R,ee,ie,N,z,x.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function K(S,x,N){let z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=i.TEXTURE_3D);let J=Je(S,x),k=x.source;t.bindTexture(z,S.__webglTexture,i.TEXTURE0+N);let be=n.get(k);if(k.version!==be.__version||J===!0){t.activeTexture(i.TEXTURE0+N);let ne=Ye.getPrimaries(Ye.workingColorSpace),xe=x.colorSpace===Hn?null:Ye.getPrimaries(x.colorSpace),ye=x.colorSpace===Hn||ne===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let $=b(x.image,!1,s.maxTextureSize);$=dt(x,$);let le=r.convert(x.format,x.colorSpace),Me=r.convert(x.type),ve=I(x.internalFormat,le,Me,x.colorSpace,x.isVideoTexture);Ze(z,x);let ae,Le=x.mipmaps,R=x.isVideoTexture!==!0,ee=be.__version===void 0||J===!0,ie=k.dataReady,fe=T(x,$);if(x.isDepthTexture)ve=_(x.format===$i,x.type),ee&&(R?t.texStorage2D(i.TEXTURE_2D,1,ve,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ve,$.width,$.height,0,le,Me,null));else if(x.isDataTexture)if(Le.length>0){R&&ee&&t.texStorage2D(i.TEXTURE_2D,fe,ve,Le[0].width,Le[0].height);for(let j=0,V=Le.length;j<V;j++)ae=Le[j],R?ie&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,le,Me,ae.data):t.texImage2D(i.TEXTURE_2D,j,ve,ae.width,ae.height,0,le,Me,ae.data);x.generateMipmaps=!1}else R?(ee&&t.texStorage2D(i.TEXTURE_2D,fe,ve,$.width,$.height),ie&&De(x,$,le,Me)):t.texImage2D(i.TEXTURE_2D,0,ve,$.width,$.height,0,le,Me,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){R&&ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ve,Le[0].width,Le[0].height,$.depth);for(let j=0,V=Le.length;j<V;j++)if(ae=Le[j],x.format!==Lt)if(le!==null)if(R){if(ie)if(x.layerUpdates.size>0){let pe=vl(ae.width,ae.height,x.format,x.type);for(let Te of x.layerUpdates){let Ue=ae.data.subarray(Te*pe/ae.data.BYTES_PER_ELEMENT,(Te+1)*pe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Te,ae.width,ae.height,1,le,Ue)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,$.depth,le,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ve,ae.width,ae.height,$.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,$.depth,le,Me,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,ve,ae.width,ae.height,$.depth,0,le,Me,ae.data)}else{R&&ee&&t.texStorage2D(i.TEXTURE_2D,fe,ve,Le[0].width,Le[0].height);for(let j=0,V=Le.length;j<V;j++)ae=Le[j],x.format!==Lt?le!==null?R?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,le,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,j,ve,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ie&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,le,Me,ae.data):t.texImage2D(i.TEXTURE_2D,j,ve,ae.width,ae.height,0,le,Me,ae.data)}else if(x.isDataArrayTexture)if(R){if(ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ve,$.width,$.height,$.depth),ie)if(x.layerUpdates.size>0){let j=vl($.width,$.height,x.format,x.type);for(let V of x.layerUpdates){let pe=$.data.subarray(V*j/$.data.BYTES_PER_ELEMENT,(V+1)*j/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,$.width,$.height,1,le,Me,pe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,le,Me,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,$.width,$.height,$.depth,0,le,Me,$.data);else if(x.isData3DTexture)R?(ee&&t.texStorage3D(i.TEXTURE_3D,fe,ve,$.width,$.height,$.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,le,Me,$.data)):t.texImage3D(i.TEXTURE_3D,0,ve,$.width,$.height,$.depth,0,le,Me,$.data);else if(x.isFramebufferTexture){if(ee)if(R)t.texStorage2D(i.TEXTURE_2D,fe,ve,$.width,$.height);else{let j=$.width,V=$.height;for(let pe=0;pe<fe;pe++)t.texImage2D(i.TEXTURE_2D,pe,ve,j,V,0,le,Me,null),j>>=1,V>>=1}}else if(Le.length>0){if(R&&ee){let j=lt(Le[0]);t.texStorage2D(i.TEXTURE_2D,fe,ve,j.width,j.height)}for(let j=0,V=Le.length;j<V;j++)ae=Le[j],R?ie&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,le,Me,ae):t.texImage2D(i.TEXTURE_2D,j,ve,le,Me,ae);x.generateMipmaps=!1}else if(R){if(ee){let j=lt($);t.texStorage2D(i.TEXTURE_2D,fe,ve,j.width,j.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Me,$)}else t.texImage2D(i.TEXTURE_2D,0,ve,le,Me,$);m(x)&&u(z),be.__version=k.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function U(S,x,N){if(x.image.length!==6)return;let z=Je(S,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+N);let k=n.get(J);if(J.version!==k.__version||z===!0){t.activeTexture(i.TEXTURE0+N);let be=Ye.getPrimaries(Ye.workingColorSpace),ne=x.colorSpace===Hn?null:Ye.getPrimaries(x.colorSpace),xe=x.colorSpace===Hn||be===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,$=x.image[0]&&x.image[0].isDataTexture,le=[];for(let V=0;V<6;V++)!ye&&!$?le[V]=b(x.image[V],!0,s.maxCubemapSize):le[V]=$?x.image[V].image:x.image[V],le[V]=dt(x,le[V]);let Me=le[0],ve=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),Le=I(x.internalFormat,ve,ae,x.colorSpace),R=x.isVideoTexture!==!0,ee=k.__version===void 0||z===!0,ie=J.dataReady,fe=T(x,Me);Ze(i.TEXTURE_CUBE_MAP,x);let j;if(ye){R&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Le,Me.width,Me.height);for(let V=0;V<6;V++){j=le[V].mipmaps;for(let pe=0;pe<j.length;pe++){let Te=j[pe];x.format!==Lt?ve!==null?R?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe,0,0,Te.width,Te.height,ve,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe,Le,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe,0,0,Te.width,Te.height,ve,ae,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe,Le,Te.width,Te.height,0,ve,ae,Te.data)}}}else{if(j=x.mipmaps,R&&ee){j.length>0&&fe++;let V=lt(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Le,V.width,V.height)}for(let V=0;V<6;V++)if($){R?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,le[V].width,le[V].height,ve,ae,le[V].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Le,le[V].width,le[V].height,0,ve,ae,le[V].data);for(let pe=0;pe<j.length;pe++){let Ue=j[pe].image[V].image;R?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe+1,0,0,Ue.width,Ue.height,ve,ae,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe+1,Le,Ue.width,Ue.height,0,ve,ae,Ue.data)}}else{R?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ve,ae,le[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Le,ve,ae,le[V]);for(let pe=0;pe<j.length;pe++){let Te=j[pe];R?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe+1,0,0,ve,ae,Te.image[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe+1,Le,ve,ae,Te.image[V])}}}m(x)&&u(i.TEXTURE_CUBE_MAP),k.__version=J.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ue(S,x,N,z,J,k){let be=r.convert(N.format,N.colorSpace),ne=r.convert(N.type),xe=I(N.internalFormat,be,ne,N.colorSpace),ye=n.get(x),$=n.get(N);if($.__renderTarget=x,!ye.__hasExternalTextures){let le=Math.max(1,x.width>>k),Me=Math.max(1,x.height>>k);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,k,xe,le,Me,x.depth,0,be,ne,null):t.texImage2D(J,k,xe,le,Me,0,be,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,J,$.__webglTexture,0,tt(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,J,$.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(S,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let z=x.depthTexture,J=z&&z.isDepthTexture?z.type:null,k=_(x.stencilBuffer,J),be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=tt(x);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,k,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,k,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,k,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,S)}else{let z=x.textures;for(let J=0;J<z.length;J++){let k=z[J],be=r.convert(k.format,k.colorSpace),ne=r.convert(k.type),xe=I(k.internalFormat,be,ne,k.colorSpace),ye=tt(x);N&&ge(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,xe,x.width,x.height):ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,xe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(x.depthTexture);z.__renderTarget=x,(!z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),D(x.depthTexture,0);let J=z.__webglTexture,k=tt(x);if(x.depthTexture.format===Zi)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===$i)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ge(S){let x=n.get(S),N=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let z=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",J)};z.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=z}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let z=S.texture.mipmaps;z&&z.length>0?Ae(x.__webglFramebuffer[0],S):Ae(x.__webglFramebuffer,S)}else if(N){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=i.createRenderbuffer(),we(x.__webglDepthbuffer[z],S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=x.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,k)}}else{let z=S.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),we(x.__webglDepthbuffer,S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(S,x,N){let z=n.get(S);x!==void 0&&ue(z.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ge(S)}function X(S){let x=S.texture,N=n.get(S),z=n.get(x);S.addEventListener("dispose",E);let J=S.textures,k=S.isWebGLCubeRenderTarget===!0,be=J.length>1;if(be||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=x.version,a.memory.textures++),k){N.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ne]=[];for(let xe=0;xe<x.mipmaps.length;xe++)N.__webglFramebuffer[ne][xe]=i.createFramebuffer()}else N.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ne=0;ne<x.mipmaps.length;ne++)N.__webglFramebuffer[ne]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(be)for(let ne=0,xe=J.length;ne<xe;ne++){let ye=n.get(J[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ge(S)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ne=0;ne<J.length;ne++){let xe=J[ne];N.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ne]);let ye=r.convert(xe.format,xe.colorSpace),$=r.convert(xe.type),le=I(xe.internalFormat,ye,$,xe.colorSpace,S.isXRRenderTarget===!0),Me=tt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,le,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,N.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),we(N.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x);for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)ue(N.__webglFramebuffer[ne][xe],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe);else ue(N.__webglFramebuffer[ne],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(x)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ne=0,xe=J.length;ne<xe;ne++){let ye=J[ne],$=n.get(ye),le=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(le=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,$.__webglTexture),Ze(le,ye),ue(N.__webglFramebuffer,S,ye,i.COLOR_ATTACHMENT0+ne,le,0),m(ye)&&u(le)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ne=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,z.__webglTexture),Ze(ne,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)ue(N.__webglFramebuffer[xe],S,x,i.COLOR_ATTACHMENT0,ne,xe);else ue(N.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,ne,0);m(x)&&u(ne),t.unbindTexture()}S.depthBuffer&&Ge(S)}function et(S){let x=S.textures;for(let N=0,z=x.length;N<z;N++){let J=x[N];if(m(J)){let k=M(S),be=n.get(J).__webglTexture;t.bindTexture(k,be),u(k),t.unbindTexture()}}}let Ee=[],He=[];function me(S){if(S.samples>0){if(ge(S)===!1){let x=S.textures,N=S.width,z=S.height,J=i.COLOR_BUFFER_BIT,k=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(S),ne=x.length>1;if(ne)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let xe=S.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let $=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,N,z,0,0,N,z,J,i.NEAREST),l===!0&&(Ee.length=0,He.length=0,Ee.push(i.COLOR_ATTACHMENT0+ye),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ee.push(k),He.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,He)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let $=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function tt(S){return Math.min(s.maxSamples,S.samples)}function ge(S){let x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function dt(S,x){let N=S.colorSpace,z=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==_n&&N!==Hn&&(Ye.getTransfer(N)===ze?(z!==Lt||J!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function lt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=B,this.setTexture2D=D,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=Y,this.rebindTextures=yt,this.setupRenderTarget=X,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge}function Hg(i,e){function t(n,s=Hn){let r,a=Ye.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===il)return i.BYTE;if(n===sl)return i.SHORT;if(n===ji)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===ol)return i.ALPHA;if(n===ll)return i.RGB;if(n===Lt)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===hl)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===Fs||n===Ps||n===Gs||n===Ys)if(a===ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===fa||n===ua)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===pa)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===xa||n===ya||n===va||n===ba||n===Aa||n===_a||n===Sa||n===Ia||n===Ca||n===Ma||n===Ha||n===Xa||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===Ea||n===Ra)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ta)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===La||n===Ba||n===Oa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:Xg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new Rl,u={},M=t.getContextAttributes(),I=null,_=null,T=[],C=[],E=new Re,w=null,y=new At;y.viewport=new st;let A=new At;A.viewport=new st;let H=[y,A],B=new kr,Z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let U=T[K];return U===void 0&&(U=new Di,T[K]=U),U.getTargetRaySpace()},this.getControllerGrip=function(K){let U=T[K];return U===void 0&&(U=new Di,T[K]=U),U.getGripSpace()},this.getHand=function(K){let U=T[K];return U===void 0&&(U=new Di,T[K]=U),U.getHandSpace()};function D(K){let U=C.indexOf(K.inputSource);if(U===-1)return;let ue=T[U];ue!==void 0&&(ue.update(K.inputSource,K.frame,c||a),ue.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",te);for(let K=0;K<T.length;K++){let U=C[K];U!==null&&(C[K]=null,T[K].disconnect(U))}Z=null,G=null,m.reset();for(let K in u)delete u[K];e.setRenderTarget(I),p=null,d=null,f=null,s=null,_=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",W),s.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,we=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?$i:Zi,we=M.stencil?Qi:kn);let Ge={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new an(d.textureWidth,d.textureHeight,{format:Lt,type:nn,depthTexture:new Xs(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new an(p.framebufferWidth,p.framebufferHeight,{format:Lt,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(K){for(let U=0;U<K.removed.length;U++){let ue=K.removed[U],we=C.indexOf(ue);we>=0&&(C[we]=null,T[we].disconnect(ue))}for(let U=0;U<K.added.length;U++){let ue=K.added[U],we=C.indexOf(ue);if(we===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=C.length){C.push(ue),we=Ge;break}else if(C[Ge]===null){C[Ge]=ue,we=Ge;break}if(we===-1)break}let Ae=T[we];Ae&&Ae.connect(ue)}}let Y=new O,re=new O;function ce(K,U,ue){Y.setFromMatrixPosition(U.matrixWorld),re.setFromMatrixPosition(ue.matrixWorld);let we=Y.distanceTo(re),Ae=U.projectionMatrix.elements,Ge=ue.projectionMatrix.elements,yt=Ae[14]/(Ae[10]-1),X=Ae[14]/(Ae[10]+1),et=(Ae[9]+1)/Ae[5],Ee=(Ae[9]-1)/Ae[5],He=(Ae[8]-1)/Ae[0],me=(Ge[8]+1)/Ge[0],tt=yt*He,ge=yt*me,Be=we/(-He+me),dt=Be*-He;if(U.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(dt),K.translateZ(Be),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ae[10]===-1)K.projectionMatrix.copy(U.projectionMatrix),K.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let lt=yt+Be,S=X+Be,x=tt-dt,N=ge+(we-dt),z=et*X/S*lt,J=Ee*X/S*lt;K.projectionMatrix.makePerspective(x,N,z,J,lt,S),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _e(K,U){U===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(U.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let U=K.near,ue=K.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),B.near=A.near=y.near=U,B.far=A.far=y.far=ue,(Z!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,G=B.far),B.layers.mask=K.layers.mask|6,y.layers.mask=B.layers.mask&3,A.layers.mask=B.layers.mask&5;let we=K.parent,Ae=B.cameras;_e(B,we);for(let Ge=0;Ge<Ae.length;Ge++)_e(Ae[Ge],we);Ae.length===2?ce(B,y,A):B.projectionMatrix.copy(y.projectionMatrix),Ze(K,B,we)};function Ze(K,U,ue){ue===null?K.matrix.copy(U.matrixWorld):(K.matrix.copy(ue.matrixWorld),K.matrix.invert(),K.matrix.multiply(U.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(U.projectionMatrix),K.projectionMatrixInverse.copy(U.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return u[K]};let Je=null;function $e(K,U){if(h=U.getViewerPose(c||a),g=U,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let we=!1;ue.length!==B.cameras.length&&(B.cameras.length=0,we=!0);for(let X=0;X<ue.length;X++){let et=ue[X],Ee=null;if(p!==null)Ee=p.getViewport(et);else{let me=f.getViewSubImage(d,et);Ee=me.viewport,X===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let He=H[X];He===void 0&&(He=new At,He.layers.enable(X),He.viewport=new st,H[X]=He),He.matrix.fromArray(et.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(et.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),X===0&&(B.matrix.copy(He.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),we===!0&&B.cameras.push(He)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let X=f.getDepthInformation(ue[0]);X&&X.isValid&&X.texture&&m.init(X,s.renderState)}if(Ae&&Ae.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let X=0;X<ue.length;X++){let et=ue[X].camera;if(et){let Ee=u[et];Ee||(Ee=new ws,u[et]=Ee);let He=f.getCameraImage(et);Ee.sourceTexture=He}}}}for(let ue=0;ue<T.length;ue++){let we=C[ue],Ae=T[ue];we!==null&&Ae!==void 0&&Ae.update(we,U,c||a)}Je&&Je(K,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let De=new Zh;De.setAnimationLoop($e),this.setAnimationLoop=function(K){Je=K},this.dispose=function(){}}},mi=new en,Tg=new at;function Eg(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,ml(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,I,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),b(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,M,I):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===wt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===wt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let M=e.get(u),I=M.envMap,_=M.envMapRotation;I&&(m.envMap.value=I,mi.copy(_),mi.x*=-1,mi.y*=-1,mi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(mi)),m.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,I){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=I*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,M){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===wt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function b(m,u){let M=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,I){let _=I.program;n.uniformBlockBinding(M,_)}function c(M,I){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let T=I.program;n.updateUBOMapping(M,T);let C=e.render.frame;r[M.id]!==C&&(d(M),r[M.id]=C)}function h(M){let I=f();M.__bindingPointIndex=I;let _=i.createBuffer(),T=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let I=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let C=0,E=_.length;C<E;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,A=w.length;y<A;y++){let H=w[y];if(p(H,C,y,T)===!0){let B=H.__offset,Z=Array.isArray(H.value)?H.value:[H.value],G=0;for(let D=0;D<Z.length;D++){let W=Z[D],te=b(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+G,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,G),G+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,I,_,T){let C=M.value,E=I+"_"+_;if(T[E]===void 0)return typeof C=="number"||typeof C=="boolean"?T[E]=C:T[E]=C.clone(),!0;{let w=T[E];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return T[E]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function g(M){let I=M.uniforms,_=0,T=16;for(let E=0,w=I.length;E<w;E++){let y=Array.isArray(I[E])?I[E]:[I[E]];for(let A=0,H=y.length;A<H;A++){let B=y[A],Z=Array.isArray(B.value)?B.value:[B.value];for(let G=0,D=Z.length;G<D;G++){let W=Z[G],te=b(W),Y=_%T,re=Y%te.boundary,ce=Y+re;_+=re,ce!==0&&T-ce<te.storage&&(_+=T-ce),B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=te.storage}}}let C=_%T;return C>0&&(_+=T-C),M.__size=_,M.__cache={},this}function b(M){let I={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(I.boundary=4,I.storage=4):M.isVector2?(I.boundary=8,I.storage=8):M.isVector3||M.isColor?(I.boundary=16,I.storage=12):M.isVector4?(I.boundary=16,I.storage=16):M.isMatrix3?(I.boundary=48,I.storage=48):M.isMatrix4?(I.boundary=64,I.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),I}function m(M){let I=M.target;I.removeEventListener("dispose",m);let _=a.indexOf(I.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Pa=class{constructor(e={}){let{canvas:t=hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,u=null,M=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Mt;let C=0,E=0,w=null,y=-1,A=null,H=new st,B=new st,Z=null,G=new Fe(0),D=0,W=t.width,te=t.height,Y=1,re=null,ce=null,_e=new st(0,0,W,te),Ze=new st(0,0,W,te),Je=!1,$e=new ki,De=!1,K=!1,U=new at,ue=new O,we=new st,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function yt(){return w===null?Y:1}let X=n;function et(v,q){return t.getContext(v,q)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",j,!1),X===null){let q="webgl2";if(X=et(q,v),X===null)throw et(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ee,He,me,tt,ge,Be,dt,lt,S,x,N,z,J,k,be,ne,xe,ye,$,le,Me,ve,ae,Le;function R(){Ee=new Up(X),Ee.init(),ve=new Hg(X,Ee),He=new Wp(X,Ee,e,ve),me=new Cg(X,Ee),He.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),tt=new $p(X),ge=new ug,Be=new Mg(X,Ee,me,ge,He,ve,tt),dt=new kp(_),lt=new Jp(_),S=new ru(X),ae=new Gp(X,S),x=new jp(X,S,tt,ae),N=new tm(X,x,S,tt),$=new em(X,He,Be),ne=new Dp(ge),z=new fg(_,dt,lt,Ee,He,ae,ne),J=new Eg(_,ge),k=new pg,be=new bg(Ee),ye=new Pp(_,dt,lt,me,N,p,l),xe=new Sg(_,N,He),Le=new Rg(X,tt,He,me),le=new Yp(X,Ee,tt),Me=new Qp(X,Ee,tt),tt.programs=z.programs,_.capabilities=He,_.extensions=Ee,_.properties=ge,_.renderLists=k,_.shadowMap=xe,_.state=me,_.info=tt}R();let ee=new ql(_,X);this.xr=ee,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let v=Ee.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ee.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(v){v!==void 0&&(Y=v,this.setSize(W,te,!1))},this.getSize=function(v){return v.set(W,te)},this.setSize=function(v,q,F=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,te=q,t.width=Math.floor(v*Y),t.height=Math.floor(q*Y),F===!0&&(t.style.width=v+"px",t.style.height=q+"px"),this.setViewport(0,0,v,q)},this.getDrawingBufferSize=function(v){return v.set(W*Y,te*Y).floor()},this.setDrawingBufferSize=function(v,q,F){W=v,te=q,Y=F,t.width=Math.floor(v*F),t.height=Math.floor(q*F),this.setViewport(0,0,v,q)},this.getCurrentViewport=function(v){return v.copy(H)},this.getViewport=function(v){return v.copy(_e)},this.setViewport=function(v,q,F,P){v.isVector4?_e.set(v.x,v.y,v.z,v.w):_e.set(v,q,F,P),me.viewport(H.copy(_e).multiplyScalar(Y).round())},this.getScissor=function(v){return v.copy(Ze)},this.setScissor=function(v,q,F,P){v.isVector4?Ze.set(v.x,v.y,v.z,v.w):Ze.set(v,q,F,P),me.scissor(B.copy(Ze).multiplyScalar(Y).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(v){me.setScissorTest(Je=v)},this.setOpaqueSort=function(v){re=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(v=!0,q=!0,F=!0){let P=0;if(v){let L=!1;if(w!==null){let Q=w.texture.format;L=Q===la||Q===oa||Q===aa}if(L){let Q=w.texture.type,oe=Q===nn||Q===kn||Q===ji||Q===Qi||Q===sa||Q===ra,de=ye.getClearColor(),he=ye.getClearAlpha(),Ce=de.r,Xe=de.g,Se=de.b;oe?(g[0]=Ce,g[1]=Xe,g[2]=Se,g[3]=he,X.clearBufferuiv(X.COLOR,0,g)):(b[0]=Ce,b[1]=Xe,b[2]=Se,b[3]=he,X.clearBufferiv(X.COLOR,0,b))}else P|=X.COLOR_BUFFER_BIT}q&&(P|=X.DEPTH_BUFFER_BIT),F&&(P|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),ye.dispose(),k.dispose(),be.dispose(),ge.dispose(),dt.dispose(),lt.dispose(),N.dispose(),ae.dispose(),Le.dispose(),z.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",sn),ee.removeEventListener("sessionend",Ul),$n.stop()};function ie(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=tt.autoReset,q=xe.enabled,F=xe.autoUpdate,P=xe.needsUpdate,L=xe.type;R(),tt.autoReset=v,xe.enabled=q,xe.autoUpdate=F,xe.needsUpdate=P,xe.type=L}function j(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function V(v){let q=v.target;q.removeEventListener("dispose",V),pe(q)}function pe(v){Te(v),ge.remove(v)}function Te(v){let q=ge.get(v).programs;q!==void 0&&(q.forEach(function(F){z.releaseProgram(F)}),v.isShaderMaterial&&z.releaseShaderCache(v))}this.renderBufferDirect=function(v,q,F,P,L,Q){q===null&&(q=Ae);let oe=L.isMesh&&L.matrixWorld.determinant()<0,de=cf(v,q,F,P,L);me.setMaterial(P,oe);let he=F.index,Ce=1;if(P.wireframe===!0){if(he=x.getWireframeAttribute(F),he===void 0)return;Ce=2}let Xe=F.drawRange,Se=F.attributes.position,Pe=Xe.start*Ce,Ke=(Xe.start+Xe.count)*Ce;Q!==null&&(Pe=Math.max(Pe,Q.start*Ce),Ke=Math.min(Ke,(Q.start+Q.count)*Ce)),he!==null?(Pe=Math.max(Pe,0),Ke=Math.min(Ke,he.count)):Se!=null&&(Pe=Math.max(Pe,0),Ke=Math.min(Ke,Se.count));let rt=Ke-Pe;if(rt<0||rt===1/0)return;ae.setup(L,P,de,F,he);let je,Ve=le;if(he!==null&&(je=S.get(he),Ve=Me,Ve.setIndex(je)),L.isMesh)P.wireframe===!0?(me.setLineWidth(P.wireframeLinewidth*yt()),Ve.setMode(X.LINES)):Ve.setMode(X.TRIANGLES);else if(L.isLine){let Ie=P.linewidth;Ie===void 0&&(Ie=1),me.setLineWidth(Ie*yt()),L.isLineSegments?Ve.setMode(X.LINES):L.isLineLoop?Ve.setMode(X.LINE_LOOP):Ve.setMode(X.LINE_STRIP)}else L.isPoints?Ve.setMode(X.POINTS):L.isSprite&&Ve.setMode(X.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Ve.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ie=L._multiDrawStarts,nt=L._multiDrawCounts,We=L._multiDrawCount,Bt=he?S.get(he).bytesPerElement:1,bi=ge.get(P).currentProgram.getUniforms();for(let Ot=0;Ot<We;Ot++)bi.setValue(X,"_gl_DrawID",Ot),Ve.render(Ie[Ot]/Bt,nt[Ot])}else if(L.isInstancedMesh)Ve.renderInstances(Pe,rt,L.count);else if(F.isInstancedBufferGeometry){let Ie=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,nt=Math.min(F.instanceCount,Ie);Ve.renderInstances(Pe,rt,nt)}else Ve.render(Pe,rt)};function Ue(v,q,F){v.transparent===!0&&v.side===Kt&&v.forceSinglePass===!1?(v.side=wt,v.needsUpdate=!0,$s(v,q,F),v.side=An,v.needsUpdate=!0,$s(v,q,F),v.side=Kt):$s(v,q,F)}this.compile=function(v,q,F=null){F===null&&(F=v),u=be.get(F),u.init(q),I.push(u),F.traverseVisible(function(L){L.isLight&&L.layers.test(q.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),v!==F&&v.traverseVisible(function(L){L.isLight&&L.layers.test(q.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();let P=new Set;return v.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let Q=L.material;if(Q)if(Array.isArray(Q))for(let oe=0;oe<Q.length;oe++){let de=Q[oe];Ue(de,F,L),P.add(de)}else Ue(Q,F,L),P.add(Q)}),u=I.pop(),P},this.compileAsync=function(v,q,F=null){let P=this.compile(v,q,F);return new Promise(L=>{function Q(){if(P.forEach(function(oe){ge.get(oe).currentProgram.isReady()&&P.delete(oe)}),P.size===0){L(v);return}setTimeout(Q,10)}Ee.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let ke=null;function un(v){ke&&ke(v)}function sn(){$n.stop()}function Ul(){$n.start()}let $n=new Zh;$n.setAnimationLoop(un),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(v){ke=v,ee.setAnimationLoop(v),v===null?$n.stop():$n.start()},ee.addEventListener("sessionstart",sn),ee.addEventListener("sessionend",Ul),this.render=function(v,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(q),q=ee.getCamera()),v.isScene===!0&&v.onBeforeRender(_,v,q,w),u=be.get(v,I.length),u.init(q),I.push(u),U.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$e.setFromProjectionMatrix(U,Qt,q.reversedDepth),K=this.localClippingEnabled,De=ne.init(this.clippingPlanes,K),m=k.get(v,M.length),m.init(),M.push(m),ee.enabled===!0&&ee.isPresenting===!0){let Q=_.xr.getDepthSensingMesh();Q!==null&&ro(Q,q,-1/0,_.sortObjects)}ro(v,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(re,ce),Ge=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ge&&ye.addToRenderList(m,v),this.info.render.frame++,De===!0&&ne.beginShadows();let F=u.state.shadowsArray;xe.render(F,v,q),De===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=m.opaque,L=m.transmissive;if(u.setupLights(),q.isArrayCamera){let Q=q.cameras;if(L.length>0)for(let oe=0,de=Q.length;oe<de;oe++){let he=Q[oe];Ql(P,L,v,he)}Ge&&ye.render(v);for(let oe=0,de=Q.length;oe<de;oe++){let he=Q[oe];jl(m,v,he,he.viewport)}}else L.length>0&&Ql(P,L,v,q),Ge&&ye.render(v),jl(m,v,q);w!==null&&E===0&&(Be.updateMultisampleRenderTarget(w),Be.updateRenderTargetMipmap(w)),v.isScene===!0&&v.onAfterRender(_,v,q),ae.resetDefaultState(),y=-1,A=null,I.pop(),I.length>0?(u=I[I.length-1],De===!0&&ne.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ro(v,q,F,P){if(v.visible===!1)return;if(v.layers.test(q.layers)){if(v.isGroup)F=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(q);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||$e.intersectsSprite(v)){P&&we.setFromMatrixPosition(v.matrixWorld).applyMatrix4(U);let oe=N.update(v),de=v.material;de.visible&&m.push(v,oe,de,F,we.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||$e.intersectsObject(v))){let oe=N.update(v),de=v.material;if(P&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),we.copy(v.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),we.copy(oe.boundingSphere.center)),we.applyMatrix4(v.matrixWorld).applyMatrix4(U)),Array.isArray(de)){let he=oe.groups;for(let Ce=0,Xe=he.length;Ce<Xe;Ce++){let Se=he[Ce],Pe=de[Se.materialIndex];Pe&&Pe.visible&&m.push(v,oe,Pe,F,we.z,Se)}}else de.visible&&m.push(v,oe,de,F,we.z,null)}}let Q=v.children;for(let oe=0,de=Q.length;oe<de;oe++)ro(Q[oe],q,F,P)}function jl(v,q,F,P){let L=v.opaque,Q=v.transmissive,oe=v.transparent;u.setupLightsView(F),De===!0&&ne.setGlobalState(_.clippingPlanes,F),P&&me.viewport(H.copy(P)),L.length>0&&Qs(L,q,F),Q.length>0&&Qs(Q,q,F),oe.length>0&&Qs(oe,q,F),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ql(v,q,F,P){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[P.id]===void 0&&(u.state.transmissionRenderTarget[P.id]=new an(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?zn:nn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Q=u.state.transmissionRenderTarget[P.id],oe=P.viewport||H;Q.setSize(oe.z*_.transmissionResolutionScale,oe.w*_.transmissionResolutionScale);let de=_.getRenderTarget(),he=_.getActiveCubeFace(),Ce=_.getActiveMipmapLevel();_.setRenderTarget(Q),_.getClearColor(G),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Ge&&ye.render(F);let Xe=_.toneMapping;_.toneMapping=Mn;let Se=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),u.setupLightsView(P),De===!0&&ne.setGlobalState(_.clippingPlanes,P),Qs(v,F,P),Be.updateMultisampleRenderTarget(Q),Be.updateRenderTargetMipmap(Q),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ke=0,rt=q.length;Ke<rt;Ke++){let je=q[Ke],Ve=je.object,Ie=je.geometry,nt=je.material,We=je.group;if(nt.side===Kt&&Ve.layers.test(P.layers)){let Bt=nt.side;nt.side=wt,nt.needsUpdate=!0,$l(Ve,F,P,Ie,nt,We),nt.side=Bt,nt.needsUpdate=!0,Pe=!0}}Pe===!0&&(Be.updateMultisampleRenderTarget(Q),Be.updateRenderTargetMipmap(Q))}_.setRenderTarget(de,he,Ce),_.setClearColor(G,D),Se!==void 0&&(P.viewport=Se),_.toneMapping=Xe}function Qs(v,q,F){let P=q.isScene===!0?q.overrideMaterial:null;for(let L=0,Q=v.length;L<Q;L++){let oe=v[L],de=oe.object,he=oe.geometry,Ce=oe.group,Xe=oe.material;Xe.allowOverride===!0&&P!==null&&(Xe=P),de.layers.test(F.layers)&&$l(de,q,F,he,Xe,Ce)}}function $l(v,q,F,P,L,Q){v.onBeforeRender(_,q,F,P,L,Q),v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),L.onBeforeRender(_,q,F,P,v,Q),L.transparent===!0&&L.side===Kt&&L.forceSinglePass===!1?(L.side=wt,L.needsUpdate=!0,_.renderBufferDirect(F,q,P,L,v,Q),L.side=An,L.needsUpdate=!0,_.renderBufferDirect(F,q,P,L,v,Q),L.side=Kt):_.renderBufferDirect(F,q,P,L,v,Q),v.onAfterRender(_,q,F,P,L,Q)}function $s(v,q,F){q.isScene!==!0&&(q=Ae);let P=ge.get(v),L=u.state.lights,Q=u.state.shadowsArray,oe=L.state.version,de=z.getParameters(v,L.state,Q,q,F),he=z.getProgramCacheKey(de),Ce=P.programs;P.environment=v.isMeshStandardMaterial?q.environment:null,P.fog=q.fog,P.envMap=(v.isMeshStandardMaterial?lt:dt).get(v.envMap||P.environment),P.envMapRotation=P.environment!==null&&v.envMap===null?q.environmentRotation:v.envMapRotation,Ce===void 0&&(v.addEventListener("dispose",V),Ce=new Map,P.programs=Ce);let Xe=Ce.get(he);if(Xe!==void 0){if(P.currentProgram===Xe&&P.lightsStateVersion===oe)return tc(v,de),Xe}else de.uniforms=z.getUniforms(v),v.onBeforeCompile(de,_),Xe=z.acquireProgram(de,he),Ce.set(he,Xe),P.uniforms=de.uniforms;let Se=P.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Se.clippingPlanes=ne.uniform),tc(v,de),P.needsLights=ff(v),P.lightsStateVersion=oe,P.needsLights&&(Se.ambientLightColor.value=L.state.ambient,Se.lightProbe.value=L.state.probe,Se.directionalLights.value=L.state.directional,Se.directionalLightShadows.value=L.state.directionalShadow,Se.spotLights.value=L.state.spot,Se.spotLightShadows.value=L.state.spotShadow,Se.rectAreaLights.value=L.state.rectArea,Se.ltc_1.value=L.state.rectAreaLTC1,Se.ltc_2.value=L.state.rectAreaLTC2,Se.pointLights.value=L.state.point,Se.pointLightShadows.value=L.state.pointShadow,Se.hemisphereLights.value=L.state.hemi,Se.directionalShadowMap.value=L.state.directionalShadowMap,Se.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Se.spotShadowMap.value=L.state.spotShadowMap,Se.spotLightMatrix.value=L.state.spotLightMatrix,Se.spotLightMap.value=L.state.spotLightMap,Se.pointShadowMap.value=L.state.pointShadowMap,Se.pointShadowMatrix.value=L.state.pointShadowMatrix),P.currentProgram=Xe,P.uniformsList=null,Xe}function ec(v){if(v.uniformsList===null){let q=v.currentProgram.getUniforms();v.uniformsList=ns.seqWithValue(q.seq,v.uniforms)}return v.uniformsList}function tc(v,q){let F=ge.get(v);F.outputColorSpace=q.outputColorSpace,F.batching=q.batching,F.batchingColor=q.batchingColor,F.instancing=q.instancing,F.instancingColor=q.instancingColor,F.instancingMorph=q.instancingMorph,F.skinning=q.skinning,F.morphTargets=q.morphTargets,F.morphNormals=q.morphNormals,F.morphColors=q.morphColors,F.morphTargetsCount=q.morphTargetsCount,F.numClippingPlanes=q.numClippingPlanes,F.numIntersection=q.numClipIntersection,F.vertexAlphas=q.vertexAlphas,F.vertexTangents=q.vertexTangents,F.toneMapping=q.toneMapping}function cf(v,q,F,P,L){q.isScene!==!0&&(q=Ae),Be.resetTextureUnits();let Q=q.fog,oe=P.isMeshStandardMaterial?q.environment:null,de=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:_n,he=(P.isMeshStandardMaterial?lt:dt).get(P.envMap||oe),Ce=P.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Xe=!!F.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Se=!!F.morphAttributes.position,Pe=!!F.morphAttributes.normal,Ke=!!F.morphAttributes.color,rt=Mn;P.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(rt=_.toneMapping);let je=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ve=je!==void 0?je.length:0,Ie=ge.get(P),nt=u.state.lights;if(De===!0&&(K===!0||v!==A)){let Ct=v===A&&P.id===y;ne.setState(P,v,Ct)}let We=!1;P.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==nt.state.version||Ie.outputColorSpace!==de||L.isBatchedMesh&&Ie.batching===!1||!L.isBatchedMesh&&Ie.batching===!0||L.isBatchedMesh&&Ie.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ie.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ie.instancing===!1||!L.isInstancedMesh&&Ie.instancing===!0||L.isSkinnedMesh&&Ie.skinning===!1||!L.isSkinnedMesh&&Ie.skinning===!0||L.isInstancedMesh&&Ie.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ie.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ie.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ie.instancingMorph===!1&&L.morphTexture!==null||Ie.envMap!==he||P.fog===!0&&Ie.fog!==Q||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ne.numPlanes||Ie.numIntersection!==ne.numIntersection)||Ie.vertexAlphas!==Ce||Ie.vertexTangents!==Xe||Ie.morphTargets!==Se||Ie.morphNormals!==Pe||Ie.morphColors!==Ke||Ie.toneMapping!==rt||Ie.morphTargetsCount!==Ve)&&(We=!0):(We=!0,Ie.__version=P.version);let Bt=Ie.currentProgram;We===!0&&(Bt=$s(P,q,L));let bi=!1,Ot=!1,ls=!1,it=Bt.getUniforms(),Dt=Ie.uniforms;if(me.useProgram(Bt.program)&&(bi=!0,Ot=!0,ls=!0),P.id!==y&&(y=P.id,Ot=!0),bi||A!==v){me.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(X,"projectionMatrix",v.projectionMatrix),it.setValue(X,"viewMatrix",v.matrixWorldInverse);let Tt=it.map.cameraPosition;Tt!==void 0&&Tt.setValue(X,ue.setFromMatrixPosition(v.matrixWorld)),He.logarithmicDepthBuffer&&it.setValue(X,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&it.setValue(X,"isOrthographic",v.isOrthographicCamera===!0),A!==v&&(A=v,Ot=!0,ls=!0)}if(L.isSkinnedMesh){it.setOptional(X,L,"bindMatrix"),it.setOptional(X,L,"bindMatrixInverse");let Ct=L.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),it.setValue(X,"boneTexture",Ct.boneTexture,Be))}L.isBatchedMesh&&(it.setOptional(X,L,"batchingTexture"),it.setValue(X,"batchingTexture",L._matricesTexture,Be),it.setOptional(X,L,"batchingIdTexture"),it.setValue(X,"batchingIdTexture",L._indirectTexture,Be),it.setOptional(X,L,"batchingColorTexture"),L._colorsTexture!==null&&it.setValue(X,"batchingColorTexture",L._colorsTexture,Be));let kt=F.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&$.update(L,F,Bt),(Ot||Ie.receiveShadow!==L.receiveShadow)&&(Ie.receiveShadow=L.receiveShadow,it.setValue(X,"receiveShadow",L.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(Dt.envMap.value=he,Dt.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&q.environment!==null&&(Dt.envMapIntensity.value=q.environmentIntensity),Ot&&(it.setValue(X,"toneMappingExposure",_.toneMappingExposure),Ie.needsLights&&hf(Dt,ls),Q&&P.fog===!0&&J.refreshFogUniforms(Dt,Q),J.refreshMaterialUniforms(Dt,P,Y,te,u.state.transmissionRenderTarget[v.id]),ns.upload(X,ec(Ie),Dt,Be)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(ns.upload(X,ec(Ie),Dt,Be),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&it.setValue(X,"center",L.center),it.setValue(X,"modelViewMatrix",L.modelViewMatrix),it.setValue(X,"normalMatrix",L.normalMatrix),it.setValue(X,"modelMatrix",L.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let Ct=P.uniformsGroups;for(let Tt=0,ao=Ct.length;Tt<ao;Tt++){let ei=Ct[Tt];Le.update(ei,Bt),Le.bind(ei,Bt)}}return Bt}function hf(v,q){v.ambientLightColor.needsUpdate=q,v.lightProbe.needsUpdate=q,v.directionalLights.needsUpdate=q,v.directionalLightShadows.needsUpdate=q,v.pointLights.needsUpdate=q,v.pointLightShadows.needsUpdate=q,v.spotLights.needsUpdate=q,v.spotLightShadows.needsUpdate=q,v.rectAreaLights.needsUpdate=q,v.hemisphereLights.needsUpdate=q}function ff(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(v,q,F){let P=ge.get(v);P.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),ge.get(v.texture).__webglTexture=q,ge.get(v.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:F,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,q){let F=ge.get(v);F.__webglFramebuffer=q,F.__useDefaultFramebuffer=q===void 0};let uf=X.createFramebuffer();this.setRenderTarget=function(v,q=0,F=0){w=v,C=q,E=F;let P=!0,L=null,Q=!1,oe=!1;if(v){let he=ge.get(v);if(he.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(X.FRAMEBUFFER,null),P=!1;else if(he.__webglFramebuffer===void 0)Be.setupRenderTarget(v);else if(he.__hasExternalTextures)Be.rebindTextures(v,ge.get(v.texture).__webglTexture,ge.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Se=v.depthTexture;if(he.__boundDepthTexture!==Se){if(Se!==null&&ge.has(Se)&&(v.width!==Se.image.width||v.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(v)}}let Ce=v.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(oe=!0);let Xe=ge.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?L=Xe[q][F]:L=Xe[q],Q=!0):v.samples>0&&Be.useMultisampledRTT(v)===!1?L=ge.get(v).__webglMultisampledFramebuffer:Array.isArray(Xe)?L=Xe[F]:L=Xe,H.copy(v.viewport),B.copy(v.scissor),Z=v.scissorTest}else H.copy(_e).multiplyScalar(Y).floor(),B.copy(Ze).multiplyScalar(Y).floor(),Z=Je;if(F!==0&&(L=uf),me.bindFramebuffer(X.FRAMEBUFFER,L)&&P&&me.drawBuffers(v,L),me.viewport(H),me.scissor(B),me.setScissorTest(Z),Q){let he=ge.get(v.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,he.__webglTexture,F)}else if(oe){let he=q;for(let Ce=0;Ce<v.textures.length;Ce++){let Xe=ge.get(v.textures[Ce]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,F,he)}}else if(v!==null&&F!==0){let he=ge.get(v.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,he.__webglTexture,F)}y=-1},this.readRenderTargetPixels=function(v,q,F,P,L,Q,oe,de=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&oe!==void 0&&(he=he[oe]),he){me.bindFramebuffer(X.FRAMEBUFFER,he);try{let Ce=v.textures[de],Xe=Ce.format,Se=Ce.type;if(!He.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=v.width-P&&F>=0&&F<=v.height-L&&(v.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+de),X.readPixels(q,F,P,L,ve.convert(Xe),ve.convert(Se),Q))}finally{let Ce=w!==null?ge.get(w).__webglFramebuffer:null;me.bindFramebuffer(X.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(v,q,F,P,L,Q,oe,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&oe!==void 0&&(he=he[oe]),he)if(q>=0&&q<=v.width-P&&F>=0&&F<=v.height-L){me.bindFramebuffer(X.FRAMEBUFFER,he);let Ce=v.textures[de],Xe=Ce.format,Se=Ce.type;if(!He.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Pe),X.bufferData(X.PIXEL_PACK_BUFFER,Q.byteLength,X.STREAM_READ),v.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+de),X.readPixels(q,F,P,L,ve.convert(Xe),ve.convert(Se),0);let Ke=w!==null?ge.get(w).__webglFramebuffer:null;me.bindFramebuffer(X.FRAMEBUFFER,Ke);let rt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await fh(X,rt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Pe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Q),X.deleteBuffer(Pe),X.deleteSync(rt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,q=null,F=0){let P=Math.pow(2,-F),L=Math.floor(v.image.width*P),Q=Math.floor(v.image.height*P),oe=q!==null?q.x:0,de=q!==null?q.y:0;Be.setTexture2D(v,0),X.copyTexSubImage2D(X.TEXTURE_2D,F,0,0,oe,de,L,Q),me.unbindTexture()};let df=X.createFramebuffer(),pf=X.createFramebuffer();this.copyTextureToTexture=function(v,q,F=null,P=null,L=0,Q=null){Q===null&&(L!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=L,L=0):Q=0);let oe,de,he,Ce,Xe,Se,Pe,Ke,rt,je=v.isCompressedTexture?v.mipmaps[Q]:v.image;if(F!==null)oe=F.max.x-F.min.x,de=F.max.y-F.min.y,he=F.isBox3?F.max.z-F.min.z:1,Ce=F.min.x,Xe=F.min.y,Se=F.isBox3?F.min.z:0;else{let kt=Math.pow(2,-L);oe=Math.floor(je.width*kt),de=Math.floor(je.height*kt),v.isDataArrayTexture?he=je.depth:v.isData3DTexture?he=Math.floor(je.depth*kt):he=1,Ce=0,Xe=0,Se=0}P!==null?(Pe=P.x,Ke=P.y,rt=P.z):(Pe=0,Ke=0,rt=0);let Ve=ve.convert(q.format),Ie=ve.convert(q.type),nt;q.isData3DTexture?(Be.setTexture3D(q,0),nt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Be.setTexture2DArray(q,0),nt=X.TEXTURE_2D_ARRAY):(Be.setTexture2D(q,0),nt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let We=X.getParameter(X.UNPACK_ROW_LENGTH),Bt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),bi=X.getParameter(X.UNPACK_SKIP_PIXELS),Ot=X.getParameter(X.UNPACK_SKIP_ROWS),ls=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,je.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,je.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ce),X.pixelStorei(X.UNPACK_SKIP_ROWS,Xe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Se);let it=v.isDataArrayTexture||v.isData3DTexture,Dt=q.isDataArrayTexture||q.isData3DTexture;if(v.isDepthTexture){let kt=ge.get(v),Ct=ge.get(q),Tt=ge.get(kt.__renderTarget),ao=ge.get(Ct.__renderTarget);me.bindFramebuffer(X.READ_FRAMEBUFFER,Tt.__webglFramebuffer),me.bindFramebuffer(X.DRAW_FRAMEBUFFER,ao.__webglFramebuffer);for(let ei=0;ei<he;ei++)it&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ge.get(v).__webglTexture,L,Se+ei),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ge.get(q).__webglTexture,Q,rt+ei)),X.blitFramebuffer(Ce,Xe,oe,de,Pe,Ke,oe,de,X.DEPTH_BUFFER_BIT,X.NEAREST);me.bindFramebuffer(X.READ_FRAMEBUFFER,null),me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(L!==0||v.isRenderTargetTexture||ge.has(v)){let kt=ge.get(v),Ct=ge.get(q);me.bindFramebuffer(X.READ_FRAMEBUFFER,df),me.bindFramebuffer(X.DRAW_FRAMEBUFFER,pf);for(let Tt=0;Tt<he;Tt++)it?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.__webglTexture,L,Se+Tt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,L),Dt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ct.__webglTexture,Q,rt+Tt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ct.__webglTexture,Q),L!==0?X.blitFramebuffer(Ce,Xe,oe,de,Pe,Ke,oe,de,X.COLOR_BUFFER_BIT,X.NEAREST):Dt?X.copyTexSubImage3D(nt,Q,Pe,Ke,rt+Tt,Ce,Xe,oe,de):X.copyTexSubImage2D(nt,Q,Pe,Ke,Ce,Xe,oe,de);me.bindFramebuffer(X.READ_FRAMEBUFFER,null),me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Dt?v.isDataTexture||v.isData3DTexture?X.texSubImage3D(nt,Q,Pe,Ke,rt,oe,de,he,Ve,Ie,je.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(nt,Q,Pe,Ke,rt,oe,de,he,Ve,je.data):X.texSubImage3D(nt,Q,Pe,Ke,rt,oe,de,he,Ve,Ie,je):v.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Q,Pe,Ke,oe,de,Ve,Ie,je.data):v.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Q,Pe,Ke,je.width,je.height,Ve,je.data):X.texSubImage2D(X.TEXTURE_2D,Q,Pe,Ke,oe,de,Ve,Ie,je);X.pixelStorei(X.UNPACK_ROW_LENGTH,We),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Bt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,bi),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ot),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ls),Q===0&&q.generateMipmaps&&X.generateMipmap(nt),me.unbindTexture()},this.initRenderTarget=function(v){ge.get(v).__webglFramebuffer===void 0&&Be.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Be.setTextureCube(v,0):v.isData3DTexture?Be.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Be.setTexture2DArray(v,0):Be.setTexture2D(v,0),me.unbindTexture()},this.resetState=function(){C=0,E=0,w=null,me.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Wh="hqGzgIahs4CGoLOAhqCzgIahs4CGobOAhqGzgIahs4CGobOAhqKzgIeis4CGorOAh6G0gIahs4CGobOAhqGzgIahtICGobSAhqG0gIahtICGobSAhqG0gIahtICHobSAh6K0gIeitICHobSAh6G0gIahtICHorSAh6K0gIeitICHorSAh6K0gIeitICHorSAhqG0gIahtICGobSAh6G0gIehtICHobSAh6G0gIehs4CGobOAhqGzgIehs4CHobOAh6GzgIeis4CHorOAh6KzgIais4CGobOAhqKzgIais4CGobOAhqGzgIeis4CHorOAh6KzgIeis4CHorOAh6GzgIeis4CHorOAh6KzgIiis4CIobOAiKKzgIiis4CIorOAiKKzgIiis4CIorSAiKK0gImitICJorWAiaK1gImjtYCJorWAiaK0gIiitICIorSAiKG0gIihtICIorWAiKK1gIiitYCJorWAiaO1gImitYCJo7WAiaO1gIijtYCIo7WAiKK1gIiitYCJo7aAiKK1gIiitYCIorWAiKK1gIiitYCHorWAh6K0gIeitYCIorWAiKK1gIiitYCIorWAiKK1gIijtYCJo7WAiaO2gImjtoCIo7WAiKO1gIijtYCIo7WAiKK1gIiitYCIo7WAiKO1gIijtYCIo7WAiKO1gImjtYCJo7aAiaO1gImjtYCJo7WAiaS2gImktoCJo7aAiaO2gImjtYCJo7WAiaO1gImktYCKpLaAiqS2gIqjtoCJo7aAiaS2gIqktoCJpLaAiqS2gImjtYCKpLaAiqS2gIqktoCKo7aAiqO2gIqktoCKpLaAiqS3gIqkt4CKpLeAiqS3gIqjt4CKo7eAi6S3gIukt4CLpLeAiqO3gIqjt4CKo7aAiaK2gImitoCJoraAiaK2gImit4CJoreAiaK3gImitoCJoraAiaK2gImitoCJoraAiaK2gImitoCJorWAiaK1gImitYCJorWAiaK1gIqitoCKoraAiqK2gIqitoCKoraAi6O3gIujtoCLo7aAi6K2gIqitoCKoraAiqO2gIqjtoCKorWAiqK2gImitYCJobWAiKG1gIihtYCIobWAiKG1gIihtICIobSAiKG0gIiitYCIorWAiKK1gIehtICHobSAh6G0gIegtICHobSAhqGzgIags4CGoLOAhqCzgIags4CGobOAh6GzgIehs4CHobSAh6K0gIeitICHorSAh6K0gIeitYCHorSAh6GzgIahs4CGobOAhqGzgIahsoCFoLKAhqGzgIahs4CGobOAhqGzgIahtICGobOAhqCzgIags4CGoLOAhqCzgIags4CGoLOAhqCygIWgsoCFoLKAhqCzgIWfsoCFn7KAhZ+ygIWesoCGn7KAhp+ygIafs4CGn7OAhp+zgIWesoCFnrKAhZ+zgIWfs4CGn7OAhp+zgIafs4CFn7SAhZ+0gIWfs4CFn7OAhaC0gIagtICGoLSAhqC0gIagtICGoLSAhaC0gIWfs4CFoLOAhZ+ygIWfsoCFn7KAhqCzgIagsoCGoLKAhZ+ygIWfsoCGoLOAhqCzgIagsoCGoLOAhaCzgIWgs4CFobOAhaGzgIWhs4CGobOAhaGzgIWhs4CFobOAhqGzgIahs4CHobSAh6G0gIehtICHorSAh6G0gIehtICHobSAh6G0gIehtICIobSAh6G0gIehs4CIorSAiKK0gIiitICHorSAiKK0gIiitICHobSAh6G0gIihtICIobSAiKG0gImhtYCJobSAiqK1gIqitYCKorSAiqK1gIqitYCKobWAiaG0gImhtICJobSAiqK1gIqitYCKorWAiqO1gIqitYCJorSAiaK1gImitICJorWAiqO2gIqjtYCKo7WAiqO2gImitYCJorWAiaK1gImitYCJo7WAiKO1gImjtYCJo7WAiKO1gImjtYCJo7WAiaO1gImjtYCJo7aAiaO2gImjtoCIorWAiaK1gImjtoCJo7aAiqO2gImjtoCIorWAiKK1gIiitoCIorWAiKK1gImitYCKoraAiaK2gImitoCKo7eAi6S3gIqkt4CKpLeAi6S3gIukuICKo7eAiqO3gIqjt4CKo7eAi6W3gIukt4CKpLeAiqS2gIqkt4CKpLeAiqS3gImkt4CJpLeAiaS3gImjtoCJo7eAiaS2gImktoCJpLeAiaS3gImjtoCJo7aAiaO2gImjtoCJo7WAiaO2gImjtoCJo7aAiqS2gIqktoCKo7aAiaO1gImjtYCJo7WAiaO1gImjtYCJpLaAiaO2gImjtYCJo7WAiaS2gImktoCKpLaAiqS2gIqkt4CKpLeAiqS3gIukuICLo7eAi6S3gIukt4CKo7eAiqO3gIqjt4CKo7eAiqO3gIqktoCKpLaAiqO1gImjtYCJo7aAiaO2gImjtoCJo7aAiKO1gIijtYCJo7aAiaO2gImjtYCIorWAiaK1gImjtYCIorSAiKK0gIihtICIobSAiKGzgIehs4CHobOAiKGzgIehs4CHobOAiKG0gIehs4CHobSAh6G0gIehtYCHobWAh6C0gIegtICGoLSAhqC0gIegtICGoLSAhp+zgIags4CGoLOAh6C0gIegs4CHoLOAhqCygIags4CGoLKAhqCygIagsoCFoLKAhaCxgIWfsICEna+Ag52vgIOer4CEnrCAhJ6wgISesICFn7GAhZ+xgIWfsYCFn7GAhZ+xgIWfsYCCnrCAgZ2wgIKesYCCnrGAgZ2xgIKdsYCBnbGAgZyxgIOdsoCDnLKAhJ2zgISds4CDnbKAhJ2ygISds4CEnbOAhJ2zgISds4CEnrSAhZ60gISetICEnrSAhZ60gIWetICFnrOAhZ60gIaftICFn7SAhp+0gIWfs4CGn7SAhp+0gIWfs4CGn7OAhp+zgIagtICHoLSAhp+0gIafs4CGoLOAhqC0gIagtICGoLWAhqG1gIehtYCGoLWAhqC1gIagtYCGoLSAhqC0gIaftICGn7SAhp+zgIafs4CGn7OAhqCzgIagtICGoLSAhqC0gIags4CFoLOAhaCzgIWgs4CFoLOAhqC0gIegtICHoLOAh6CzgIehsoCHobOAh6GzgIehs4CHorOAiKKzgIiis4CHobOAh6GzgIehs4CHobSAiKG0gIihtICJobSAiKG0gIegs4CIobOAh6GzgIags4CGobOAhqGygIWhsoCFobKAhqKzgIahs4CFoLKAhZ+ygIWgsoCGn7KAhp+ygIegs4CGn7OAhp+ygIaesoCGn7KAhp+zgIafsoCFn7KAhJ+xgISfsYCEn7KAhJ+ygISfsYCEn7GAg5+xgIOgsYCDn7GAg5+xgIOfsoCDn7KAg5+ygISfsoCEoLOAhaCzgIWgtICFoLSAhZ+zgIWfs4CFn7OAhZ+zgIafs4CGn7OAhp+zgIags4CFn7OAhZ+zgIagtICGn7OAhZ+0gIagtICGoLWAhaC0gIahtYCGobWAhaG0gIWhtICGobSAhqG0gIahs4CGobSAhqGzgIahs4CGobOAh6GzgIehsoCHobOAh6GzgIehs4CIobOAiKGzgIihsoCHoLKAiKCygIihs4CHobKAh6CygIehs4CGobKAhqGygIahsoCGobKAhqGygIWgsYCGobKAhqGzgIagsoCGoLKAhqGzgIahsoCGobOAh6GzgIehs4CFobOAhaK0gIWitICForSAhaK1gIWhtYCFobWAhKC0gISfs4CEn7OAhJ+0gIWgtICFobSAhqG0gIWhs4CGobSAhKG0gISgtICDoLOAg6CzgISgtICEoLOAhaC0gIWgtICFoLSAhZ+zgISes4CFnrOAhJ6zgIWftICFn7SAhZ+0gIOfs4CDnrKAg56zgIOes4CEnrOAhJ6zgIWetICFnrSAhJ2ygISdsoCEnbKAhJyygIOcsYCDnLGAgpyxgIKcsICCnLCAgpywgIKdsICDnbGAg52wgIOesYCDnrGAg52wgIOdr4CDna+Ag52wgISdsICDna+Ag52vgISesICEnrCAhJ6wgISesICDnrCAg56wgIOfsICDn7GAg5+wgIKesICCnq+AgZ2vgIGdr4CBnrCAgZyugIKcr4CBnK6AgZutgIKbr4CCm7CAgZqvgIGZr4CBmq+AgZqvgIGZsICAmbCAf5ivgICasICAmrCAgJqwgICbsYCBm7KAgpyzgIOdtICDnbSAhJ20gISdtICEnbSAhZ60gIWdtICFnbOAhJ2zgIWdtICFnbSAhZ20gIWdtICGnrSAhp60gIWdtICFnbSAhZ60gIWetICFnrSAhZ+zgIegs4CHoLSAh6C0gIegtICGn7OAhZ6ygIWesoCGn7OAhp6zgIaftICGn7SAhp+0gIaftICGn7SAhZ6ygIOcsICEnbGAhJyxgISdsYCEnbGAhJ6wgISfsYCDnq+Ag52vgISesICFnrCAhZ6xgISesYCEnrKAhJ6ygIOesoCDnrKAhJ+xgIOfsYCCn7GAgp+xgIKfsYCCoLGAg6CxgIOfsYCEn7CAg56wgIOesICEn7GAhZ6xgIWfsYCEnrGAhJ6xgISesICDnbCAg52vgIOdr4CDnK+Ag5yvgIOdsICDnbCAg5ywgIOdsICDnbCAg52wgIOdsICDnbGAhJ6ygIOesoCEnrOAhJ6zgISes4CDnrOAhJ6zgISdsoCEnrOAhJ6zgIWes4CFnrOAhZ+zgIWesoCFnrOAhp6zgIWes4CFnrKAhp6zgIaesoCFnbKAhp6ygIaesoCGnrOAhZ6zgIWes4CEn7OAhJ+zgISfs4CEn7KAg5+xgIOfsoCDnrKAhJ+ygISfsoCEn7KAhJ+ygISfsoCEoLKAhKCygISgsoCFoLKAhaCxgIWhsYCFobGAhqGygIWgsYCFoLGAhqCygIWgsoCFoLCAhKCwgIOfsICDn7CAg6CwgIOgsICDn7CAgp+wgIKer4CDn7CAg5+wgIOfsICEn7GAhJ+xgIWfsYCFoLKAhaCygIWgsYCFoLKAhaCygISgsoCFobOAhaCzgIWhs4CFoLKAhqCzgIegtICHoLSAiJ+0gIeftICHoLSAh6C0gIigtYCIoLWAiKG1gIihtICIobWAh6G1gIagtoCGobaAhqG2gIahtYCGobWAhqC1gIagtICGoLSAhqC0gIWgtICFoLOAhaCzgIWhs4CGobSAhqG0gIahtICHobSAhqG0gIeitYCHorWAhqK1gIaitYCGobSAhKCzgISfs4CFn7OAhJ+zgISfs4CFoLSAhZ+0gIWftYCFn7SAhJ6zgISesoCDnrKAhJ6ygISesYCEnrGAg56xgISfsYCEn7GAg5+wgISfsYCEn7GAhJ+xgISfsYCFn7KAhJ6xgIWesYCFnrGAhJ2ygIOdsYCDnbGAg52xgIOdsICCnbCAgp2vgIKcr4CDna+AhJ2wgISdsICDnK+Ag5yugIObroCCm66AgpuugIOcroCDna+Agp2vgIKdr4CCnbGAg52zgIOetICEnrSAhJ20gISdtICDnbOAgpyygIKcsoCBm7GAgJuxgIGcsYCCnbKAgpyygIKdsoCCnLKAgZuxgIGbsYCBmrGAgZqwgIGasICBma+AgJmvgIGar4CBmq+AgZqwgIKbsICDm7CAhJyygIScsoCEnLKAhZyygIads4CGnbGAhp6zgIWdsoCGnbOAhp2zgIWdsoCGnrGAhp2wgIadr4CGna+Ahp6xgImgtICJobWAiaC2gImftoCGnrKAhJyvgIObrICAmKeAf5WjgH6ToYB9kaCAfJCegHqQnoB7kJ6Ae5CcgHmPm4B4jZmAd4yYgHeMl4B2i5eAdouWgHaMl4B2jJaAdoyWgHaNl4B4jpqAepGdgHqSn4B7laKAfJWjgH+XpoB/mKaAgZqpgIGbqoCCnayAg5+vgIOfsICEoLGAhaCzgIWfsoCFn7KAhZ+ygIWfsYCFn7GAhZ6xgIWfsYCFn7GAh6CzgIefs4CHnrKAiJ+0gIefs4CIn7OAh5+zgIegtICHoLOAiKG1gIigtICIoLSAiKG0gIehtICHoLOAhqCzgIags4CGoLSAhaC0gIWgs4CEn7KAhJ+zgIWfs4CEn7OAhJ6ygIOesoCEn7KAhZ+zgIagtICFoLOAhZ+zgIWfs4CEn7OAhKCygIOfsYCEn7KAhKCygISgsoCEoLKAhKCxgISesICFoLGAhZ+xgIWfsoCFn7KAhJ+ygISesYCDnrGAhJ+ygIWfs4CFoLOAhaCzgIWgs4CFobOAhaGzgISgsoCEoLKAhKCxgISfsYCDnrCAg56wgISesICEn7CAhJ+wgIOfr4CCn6+Ag6CwgISgsYCEoLKAhKCygIWgsoCGobKAhqCygIafsYCGoLKAhqCxgIWhsYCFobKAhqGygIWhsoCEobGAhKCxgIWgsoCFoLKAhZ+ygIags4CGoLSAh6G0gIahs4CGobSAhqCzgIagtICGn7OAgpqsgIeitYCGorWAhaG0gIWhs4CHobOAh6K0gIeitICHorSAh6O1gIejtoCHo7aAh6O1gIejtYCHorWAhqK2gIahtoCHoraAh6O2gIiitoCIorWAiKK1gIiitYCIorWAiKK1gIihtYCHobWAhqG1gIahtYCFobWAhqG2gIWhtYCGoLWAhaC1gIWgtYCFn7WAhqC1gIagtYCGoLSAh6C0gIehtICHobSAh6GzgIahs4CGobKAhqGzgIahs4CGorOAh6K0gIagsoCGoLKAhqCzgIags4CFoLOAhaCzgISgs4CEn7OAhJ+zgISgsoCEoLKAg5+vgIOer4CCna2AgpysgIObrYCDnK6AhJyugIScroCDm7KAhJyzgISctYCFnbaAhZ21gISdtYCEnbWAhJ61gISetYCEnrWAg52zgIOds4CEnbKAhJ2zgISes4CFnrOAhJ6zgIOdsoCDnLKAg5yygIKcsoCCnLKAgpyygIGbsICAmrCAgZuxgIGbsYCCm7KAgpqxgIKasYCCmrGAgpmwgIKar4CDm7CAg5uwgIScsICDm7CAg5uxgIOcr4CEnLGAhJ2xgIeftYCIobeAhp6zgIGYqYB4jpuAc4aPgHCAiYBugIeAbYCIgG6BiIBwg4mAcoWPgHWJk4B1ipWAeI6agHqQnYB9k6GAf5WjgH6VpIB9k6OAfpWmgH+XqICAmKmAgZmrgIKaq4CDmauAg5msgIOarYCDmqyAgpqsgIGZqoCBmKmAgJeogH+WpoB+lKWAfpWlgHyTo4B8k6GAe5GfgHqQm4B3jJaAdIeRgHOFj4BzhoyAcYWKgG+Ch4BugYaAcYSJgHWHjYB1h4+AeIuUgHyToICBmKmAhZ2xgIeftICHoLaAiaK3gIihtICIobSAiKG1gIigtICHn7OAh560gIeftICHn7OAh5+zgIafs4CFnrKAhJ6ygISfsoCEn7KAg5+ygIOfsoCEoLKAhKCzgIWgs4CFobOAhaCygIWgsoCEoLKAg6CxgIShsoCForKAhaGygISfsYCFoLKAhaCygIags4CFn7KAhaCygIWgsoCFoLOAhaCzgIWgsoCFoLKAhqCygIWgsoCEoLKAhKCygIOgsYCDoLGAg6CxgISgsYCFoLGAhaCxgIWgsYCGobGAhaGygIahsoCGobKAhqCygIWfsYCGoLKAhZ+xgISfsICGn7CAh6CxgIegsoCIobKAh6GxgIehsoCIobKAh6CygIigsoCIobKAiaGygIihsoCIobOAh6KzgIaisoCGorKAh6OygIejsoCHorGAh6KxgIeisoCIorKAiaKzgIiis4CIorSAiaK0gImitYCJo7WAiaO1gImjtYCJo7WAiqK2gIukt4CJpLaAiaS2gImktoCKo7aAiqO1gIqktoCJpLWAiKS1gIijtYCIo7WAiKO1gIijtYCIo7WAiKO1gIiitYCJo7WAiaO1gIijtYCIo7SAh6K0gIeis4CHorOAh6KzgIeitICHorSAh6O1gIeitYCHorWAh6K1gIeitYCHoraAh6G2gIahtoCFobWAhaC1gIShtICDobSAg6GzgIOgsoCDoLOAhJ+zgISfsoCEnrGAgp2xgIGcr4CCna+Ag56wgIOdr4CDna+Ag52vgIOdr4CDnrCAg56wgISesYCDnbGAhJ6xgISesYCEnrCAg56wgIOesICDnrCAg56wgIOfsYCDn7KAgp2xgIKcsYCDnLKAgpqwgIKasYCCm7GAgpyzgIKctICCnLSAgpy0gIOdtICDnLSAg52zgISds4CEnbOAhp61gIaetYCFnrSAhZ2zgIScs4CEnLOAhJyzgISbs4CEm7KAhJqxgISbsoCEm7GAg5qwgIOasICDmrCAgpmvgIGYr4CBma+AgZmvgIKZsICCmbCAg5qwgIWcsoCEnLGAhZ2ygIWdsYCHn7SAgpqtgHaKl4BqeoGAy+fuf87v939vgYmAeY6dgICXqoCEnK+Ahp+0gIaftYCFnrSAhZ20gIWes4CFn7OAhZ+zgISdsYCEnbGAhZ2xgIScr4CDnK6Ag5yvgIOdsICCnbCAgZyvgICbr4CBnbCAgpyvgIKcr4CCm66AgZqugIGaroCBm66AgpuwgIObr4CCmq6AgpqugIKar4CDnLGAgZuugH+YqoCAl6mAgpmsgIScr4CEnrGAhJ6wgIWgsoCGoLOAhqCzgIags4CFnq+Ag5yrgH6YpoB7kp+Ad42XgHGGjoBugYiAbH6DgG2AhIBzh4+AfZKhgIedsYCIoLWAhJ2xgISdsYCDnrGAg52xgIOdsYCDnbGAg52wgIOdsICDnrCAg56wgISesYCFn7KAhZ+xgISesYCEnrCAhJ6wgISdr4CEna+Ag52vgIKdr4CCna+Ag5+wgIOfsICEn7CAhJ+wgIOfr4CDn66Ag5+vgISgsICEobCAg6CwgIOgsICEobGAhaGxgIWgsoCGoLKAhqCxgIWgsYCFobCAhqKxgIWisYCGo7GAhaKwgIWisICHpLGAh6OxgIejsoCHo7OAhqKygIais4CFobKAhKCxgIOfsYCEoLKAhaCxgIahsoCGorKAhqKygIejtYCIo7WAiKO1gIiitYCIorWAh6GzgIahsoCGorKAh6KzgIais4CGorOAhaGygIWhsoCFobKAhaKygIais4CHorOAh6KzgIeis4CGobKAhqGygIehtICHobOAiKK0gIijtICHorSAh6KzgIeis4CJpLSAiaS1gImktoCIorSAiqS3gIqkt4CKpLeAiKW3gImkt4CJpLaAiKO1gIejtICHpLWAh6O1gIeitICGobOAhqK0gIiitYCHobWAhqGzgIWesYCGn7GAhp+ygIafsoCGobOAhaGzgIahtICHobWAh6G1gIehtYCHobWAh6G2gIehtYCGobSAhqG0gIWgs4CGn7SAhp+zgIafs4CGn7OAhp+zgIWesoCEnrKAhJ6ygIOesoCCnbCAgp2vgIKdr4CCna+Ag52wgIOdr4CDnbCAg56xgIOdsICCnLCAgpuwgIKbsICBmrCAgZqvgIGZr4CCma+AgpqwgIKasICDm7GAhJyygIScsoCDm7KAg5qygIKas4CCmrKAgZqxgIGasYCBm7GAgZuygIGbs4CCnLSAgpyzgIOcsoCEnLOAhJ2zgISbsoCFnLOAhJ20gIOcs4CEnbSAhJy0gISbs4CDm7OAgpuygIObsoCDm7KAg5uxgIOasICCmbCAgpqxgIObsoCCnLKAgpuxgIKar4CDm7CAhJuygIWcs4CFnLOAhp60gIeftIBxg46AssvLf8fh4n91iJKAg5urgIehtoCHoLaAhZ2zgISasICDmq+AhJuxgISbsYCEnLKAg5uxgIObsoCCm7KAg5yygIScsoCEm7GAhJuygIWcsYCFnLGAg5uvgIObsICCm7CAgZqugIGaroCCma6AgpmugIKZroCBmq6AgZitgIGYrYCBmK2AgpmtgIObsICDnK+Ag5yvgIOcsICEm6+AgpmsgICYqoCCm6yAhJuvgIScr4CEnK+AhJuugIKcroCBm62AgpyugIKbroCDm6+AgpqugIKaroCCmq2AgZqtgIGarYCCm66AhJyxgIWdsYCEnK+AfpSigHKGj4DN8PZ/xePlf2t9goB6kqCAgp2xgIKcsICBmq6AgpuugIKbroCCm66AhJyvgIScr4CEna6AhJ2ugIOdr4CCna6AgpytgIKcrYCCna2Ag52ugIOer4CDnq+AhJ+wgISesICDnbCAg52wgISesICDnq+Ag56vgIWfsICGoLKAh6CygIWgsYCFoLCAhaCwgIWgsICGobGAhaCvgIWhr4CGo7CAhaKxgIWisYCGo7KAhqOygIejsoCHo7KAh6OxgIejsYCIorCAiKOxgIijsYCIo7GAh6KzgIeis4CHorOAh6KzgIajs4CGo7SAhqOzgIajtICGpLOAhqOzgIajsoCHo7OAh6KygIaisYCGorKAhqOzgIeis4CHorOAh6KzgIajs4CGo7OAh6KzgIehsoCGobKAhaCygIWgsoCFoLGAhKCwgIWgsYCFoLGAhqGygIais4CGorOAhqKzgIeitICHorSAiKK1gIiitYCHo7SAh6KzgIiis4CGobOAh6K0gIijtYCIorWAiKO0gIektICHpLOAh6OzgIejs4CIorOAiaG0gIegsoCHoLKAh6GzgIags4CEoLGAg5+ygIOfsYCCnrCAgZ2tgICeroCBnq+Ag56wgIOdsICDnbCAg52wgISdsYCEnrKAhZ+ygIWfsoCGoLOAhqCzgIags4CFn7KAhZ+xgIWgsICEn7CAhJ+wgISfsYCEoLKAhJ+ygIOfsoCDnrGAgp6xgIKdsICDnbCAgpuugIGbroCBmq2AgJqtgICZrYCAmq2AgJqugIGbr4CBm6+AgpuvgIKbr4CCnLCAgpywgIKcsICCnLCAg5uxgIKasYCDnLGAg5yxgIKbsYCCnLKAg5yygIOdsoCDnbKAhJ2zgIScs4CFnLKAhZyygIads4CGnLKAhZyygIWdsoCEnLKAhJyygIOcsoCDm7GAg5uxgIOcsYCDm7GAgpuxgIObsYCDm7GAhJuxgIWbsYCGmrKAhpuygIacsoCEm7CAhJuwgIacsYCGnLGAiJ2xgNTy/n+twrt/b4CIgIWbsICInrWAhJyygIOcsoCEnLKAg5yygIKasoCCm7GAgpuxgIObsYCEnLKAg5uygIOcsoCDnLOAg5yzgIOcs4CEnLKAhJyygIScsYCEm7GAhJuwgIOar4CCma6AgpmvgIGar4CBma6AgZmugIGZroCBma6AgZiugIKXrYCBl62AgJesgICYrICAmKyAgJmsgH+ZqoB/l6mAf5SmgIKXrICDmbCAgpqvgIGaroCCmq6AgpmugIOaroCDmq6AgpmugIKZrYCBmKyAgJmsgIGZrICCmayAgpmsgIGarYCCm62AgZusgICaq4B/maqAf5ipgICYqYCAmaqAgZqsgIGbrYB4j5yAz/L7f7zY1X/Q9P5/fJKggICZqoCAl6mAgJiqgIGYq4CBmK2AgpqugIGaroCAmq2AgZuugICbroCBm62AgZutgIGcrYCCnK6AgpyugIGcroCCna+Agp2vgIGdr4CBna+Agp6vgIKeroCDnq+Ag5+wgISfsICEn6+AhZ+vgIWgr4CFoLCAhaGwgIWgr4CGoa+Ah6GwgIiisoCIorKAiKOzgIiks4CJpLOAiaS0gIiis4CIorKAiKKygIiisYCJo7KAiKKygIeisoCGorKAhaKygIWisoCFobOAhqGzgIags4CFobOAhKCygISgsoCEoLGAhZ+wgISeroCFnq+AhaCxgISgsYCEoLGAhqCygIegs4CGn7CAhJ6tgIafroCGn66AhqCwgIWerYCFnq2AhJ2tgIOdrYCDna2Ag52ugISer4CEn7GAhaGygIWhsoCFobKAhqGzgIehs4CGoLSAhqG0gIais4CForOAhqO0gIais4CGo7SAh6O0gIais4CHo7SAiKOzgIiis4CGoLCAiaKzgImitICJorOAiKGygIeis4CGorKAhaGygIais4CFobOAg5+xgIKdr4CBna+Agp6wgISesYCFnrGAg52wgIOdsICCna+Agp2vgIKcr4CDnLCAg5yxgIOdsYCDnbCAhJ6xgISesYCEn7GAg56wgIOdsICCnK+AgZyvgIGcr4CBm6+AgZuwgH+aroB/ma6Af5itgICaroB/ma2AgJmtgICarICBm6yAgpytgIKcrYCDm62AgpuugIKarYCCm62Ag5yugIOcr4CEnLGAhJyxgIScsYCEnLGAgpuwgIKbsYCDnLKAg5yygIOcsoCDnbOAhJ2ygIWcsoCFnbKAhp2ygIWcsYCFnLKAhZ2ygIWdsoCFnLOAhZuzgIWbsoCEm7KAhJqygISasoCFmrKAhZqygISasoCEmrKAg5qxgIObsYCEmrGAhJmwgISasICDma+AhJqwgIScsYCFnLCAhJyvgJmspn+50NN/hp20gIObs4CBmrCAgpyxgIKasYCCmrKAgpmxgIGYsYCBmLCAgZivgICYroCBmK6AgZivgIKYr4CCmbCAgpmwgIGZsICAma+AgJiugICYrYCBma+AgZiugIGXrICBmKyAgZesgIGXrICAl6yAgJisgICYrICAmK2AgZitgIKXroCCl66AgJetgH+XrIB+lquAfpergH6WqYB9lqeAfZWogH+Xq4CAl6yAgJesgH+Xq4B/l6uAgJergIGXrICCmKyAgJirgH+Xq4CAmKuAf5ergH+Yq4CAmKuAgZirgICYq4B/l6iAf5apgICXqoB/l6qAfpaogH+WqYCAl6qAgJepgIGXqoB/laiAfpSpgH+VqYCAlquAdIiWgMDd5H+/29t/eY6agH+YqIB/mKmAf5ipgH6XqYB+mKmAfZepgH2XqYB+mKqAf5mpgICaqYCAm6qAgZyqgIGcq4CCna2AgpytgIKcrYCCna2AgZysgIKdrYCCna2AgpytgIKeroCDnq2Ag5+tgIOfroCEoK+AhaCvgIahsICGobGAh6KygIeisoCHo7GAh6OxgIejsYCIpLGAiaSygIijs4CHobGAhqCxgIehsoCHobOAh6G0gIiitYCIo7WAiaK0gImitICHobOAhaCxgIWhsYCFobCAhaKxgIeis4CHorKAh6GwgIihr4CGnquAhJypgIaerYCHn66AhaCvgIWfr4CFnq+Ag52sgIKdrICEna2AhZ6ugIWgr4CCnauAg52rgISerICCnKuAgZurgIGaqoCDnKyAg5ysgIOcrYCDnK2Ag52tgIOeroCDna6Ag52vgIOdr4CEnq+Agp6ugISer4CFn6+AhKCwgIagsYCGoLKAhqCwgIagsYCEn66AgZyqgIahsICIo7SAhqGxgISfr4CEoLCAhKCwgIWgsICEn7CAhJ+xgISfsYCFn7GAhJ6xgIOesICDnbCAhZ6wgIOdr4CDnq+Ag56wgISesICEna+AhJyvgIScsICGnrKAhZ2xgIKbr4CBnK+AgZyvgIGaroCBmq6AgJmtgICZrICBmq2AgpuugIOcr4CEnLCAg5yvgIOcr4CCnK+Ag5yvgIOcr4CCm66AhJyvgIScroCDm62Ag5uugIObroCCm66AgZutgIGarYCCmq2AgpuwgIKasICCm7CAgpuwgIGaroCBmq6AgpuvgIScsICDnbCAhJ2xgISdsoCFnLKAhZyygIWcs4CEnLKAhJyygISbsICEm7GAg5qwgIOasICCmbCAgZmvgIKasICCmrCAg5mvgIOZr4CEma+AhJqwgIOar4CDmq+Ag5qvgIOar4CDmbCAg5mwgIKZr4CCmrCAg5uwgLjU2n+svr1/gpmugIGYr4CBmLCAgJivgIGWroCAl6+AgJevgICXroCAlq6AgJaugICWrYB/layAfpSrgH6VrIB/la2AgJWtgICWr4B+lq6AfZWsgHyUqoB9lauAf5WsgIGWrICBl6yAgZisgIGYrYCAl62AgJasgH+WrIB/lqyAgJetgICWrYCBla2AgJWsgH6UqoB8k6mAepOogH2UqYB7kKSAeZCjgHyVqYB7k6mAfJKpgH2TqoB8kqmAe5OngHyTqIB+lKmAf5WqgH6Vq4B+laqAfpWqgH6VqYB+lKmAfpSpgH+TqYB+k6mAf5WpgH+VqoB+lKmAfZSpgH2TpoB9k6aAfZOlgHySo4B8k6SAfpSngH6UqYB+lamAfZWngHyUpoB/l6eAeI+dgLbW1n/O8fh/gJepgICYqYB/l6eAgJiogIGYqYCAl6iAgJingICaqICAm6iAgJupgICcqoCBm6uAgpysgIGbrICCm66AgpyvgIKcr4CCnLCAgpyvgIKcroCCna+Agp2tgIKdrYCDnq2AhJ6ugIWfsICHobGAh6GxgIehsYCHobGAhaKwgIaisoCGorKAhqGxgIeitICHorOAhqCygIagsoCGoLKAh6K0gIijs4CIo7OAh6OzgIejtICIo7SAiaO0gImjs4CJo7OAiKSzgIajsoCHo7KAhqKxgIahr4CGoa6Ah6GugIWeq4CEnaqAhZ6rgIegrYCHn66Ahp+tgIaerICDm6mAgpqpgICaqICAm6iAf5qogICYp4CBmaiAgJmogH+YqICAmKeAgZiogIGYqICCmKiAgZengICXp4CAmKeAf5iogH+Xp4B/l6eAf5eogH+YqIB/mKiAgJingICYpoCAmamAgpqqgIKaqoCBmqmAg5yqgIOcqoCEnq2AhZ6ugISfrYCFoK6AhJ6ugIOdroCEnrCAhJ2wgISesYCEnrCAhJ6xgIOdsICDnLCAhJywgIOdr4CDnK6AgpyugIGbrYCBm6yAgZusgIKbrICCnK6Ag5utgIKarYCCmayAgZqsgIGYq4CAl6qAgJeqgICXqoCAmauAgZmsgIKZrICDmq2AgpmrgIKbrICDm6yAhJutgIKarICCmqyAgZmrgIKarICAmKyAgJisgICZrYCBma6AgZitgICXrIB/lqqAfpWpgH6VqoB+layAf5etgICYroB/l62AgZmugIOar4CCma6AgpmugIOZr4CEmbCAg5ivgIKZr4CBl66AgJetgIGXrYCBmK2AgZiugIGYrYCBl62AgZevgICXroCBmK6AgZmugIKar4CAl6yAgJasgIGWrICBlqyAgJasgICWrICAlqyAf5WrgH+UqoB/lKuAf5SqgHaJmoB/jH1/gJSsgH6Uq4B9k6qAfZSrgH2SqoB9kquAfZKqgH2TqoB9lKqAfJOqgH2Tq4B9k6uAfZOrgH2Uq4B8k6uAfJOrgH2UrYB9lK2Af5WwgH+Wr4B/l6+AgJevgH+WroCAmLCAgZiwgIKYsICBmK6AgZivgIGWroCBla2Af5WtgH6VrIB9lKuAfJKpgHuSp4B9kqiAe5KngHmRp4B7kqiAd4yggHuTp4B5k6iAe5KogHuRqIB7kamAfJOpgHySqIB7kqiAfJOpgHyTqYB9lKqAfZOpgHySp4B7kKSAe5ClgH2Sp4B+kqeAfZKmgH2Tp4B9k6iAfZSpgH2UqYB9lKmAfZWpgH2WqYB9lqiAfZapgH+XqoB/l6qAf5eqgH+XqYB+lqiAf5eqgH6VqICBl6uAbYCKgLnc4H99lqOAf5iogH6Xp4B+mKeAgJmogICaq4CBm6yAgJqsgIGarICBnKyAgpytgIKcrYCDnK6AgpyugIGcrYCAnK2AgJyugIGcroCBm66AgpyvgIKcroCCnK2AhJ2tgIWer4CFnbCAhZ+xgIagsYCGoLGAhqCwgISer4CEnq+Ahp+wgIefsICFn66AhqCvgIehsICIorGAh6OygIaisYCHorKAiqW1gIqktYCKpbaAi6W1gIultYCLpbaAi6a2gIqltYCJpLWAiaSygImjsoCIo7GAiKKvgIiir4CIoq6AiaKugImirYCKoauAip+rgIieqYCGnqiAhZ6pgIOcqIB/l6OAfpWigICUooB/laKAf5WjgH6Uo4B+laKAfZOggHySn4B8k6CAfJKfgHySn4B7kp+Ae5GegHqRn4B6kZ+AepGfgHqQn4B7kaCAepCggHyRoIB7kZ+AepGfgHqSoIB8lKKAfpalgICXpoCDm6uAgZurgIKcrICDna2Ag5ysgIObrICAmauAf5isgICZrICDm66Ag5qtgIOcr4CCnLCAgZyvgIKdsICDnK+AgJqrgICaq4CBmqyAgZmsgIGYrICBmKuAgpqrgIGZqYCDnK2AgZmqgH2Wp4B+lqiAfZSmgH2UpoB+laeAfpamgH+Wp4B/lqiAf5apgH+WqoCAmKuAgJeqgICXq4CAlqmAgJapgICWqYCAl6mAfpangH2Up4B8k6aAfJOngH2UqYB8k6eAfJOngHuRpoB7k6iAepKogHqTqYB8lauAepCmgICYroCEnLOAh562gImft4CEmrGAg5mxgIOZsYCBmK6Af5argIGXrYB/layAfpWqgH6VqoB/lqyAf5WtgH+VrYB+lKuAfZOrgH2TrIB8kqqAe5GogHuRp4B7kaiAe5CngHyRqIB7kqiAfJOqgH2SqIB8kqeAe5KngHqQpYBoeoaAma6uf3uSqYB3jqSAd42lgHiNpYB6jaeAeo+ogHuQqIB7kaiAfZKpgH6TqYB9lKqAfZOqgH6SqoB+kqqAf5KrgH6Sq4B/k6uAf5SrgH6UrIB/lK6Af5WvgH+Vr4CAlq+AgZevgIGXroCAlq2AgJWtgH+UrIB+lKyAf5SrgH6Uq4B7kqiAfJOogHyTqIB8kqeAe5KngHmRpoB6kKWAfJGmgH2Sp4B8kaeAe5KngHqSpoB5kqaAeZKmgHqRp4B6kaiAepGngHuRqIB6kqiAepOogHuSqIB7kaeAe5GmgHuRp4B7kqiAfJOngH2Up4B9k6eAfZOmgH2SpoB8kaaAe5KngHyUqICAl6uAgJergIGXq4CAl6uAgZmrgICZqoCAmKqAgJirgH+WqoB/lamAgZergIGZrYB5j52AuNHMf3qPnoCAmKyAgJqsgH6aqoCAnKyAgJurgIGbq4CBmauAgpqsgIGZqoCAmKmAgZmrgIGarICBm6yAgJytgICcroCBnK6AgputgIOcroCDna+AhJ6vgIOdr4CEnrCAhZ+xgIWfsoCGoLKAhZ+wgIOer4CBnq+Ag5+xgIWfsYCGoLCAiKCxgIqhsoCKorKAi6OzgIqltYCLpreAjKa3gI2mt4CMp7eAjKa3gI6nt4COp7eAjqe2gI6nt4CNpraAjaW0gI2ms4CLpLKAiqKvgImhroCJoq2AiaKsgImiqoCJoKeAiqCngIqhqICJoKeAhp2lgIWepICDnqOAgpuhgIGZoICBmKGAf5WfgHuRnIB6j5uAeY+agHuPmoB5jpmAeY6ZgHiOmIB5jpmAeY2ZgHeMmIB2i5eAdYmVgHaLl4B1ipeAc4mWgHKIl4B1i5qAeI+dgHePnYB4kJ+AeZKhgHuUo4B8lKSAfJOkgIGYqYCCmauAg5qqgISbq4CCm6yAg5ysgISer4CFna6AhJytgIWdroCGn7CAhZ6wgIWdsYCHnrKAhJuwgICZrICCm62Ag5qtgIObrYCDm62AgZmsgIGZrICAmKqAgJiqgH6UpoB8kaKAfJKhgHySo4B7kaSAepGkgHuRpIB7kKKAfJGjgHuRpIB7kqSAepKkgHuTpYB7k6WAfZSlgH+Vp4B+lKaAfJSlgHqRo4B6kaOAeY+igHmPo4B4j6OAeI+igHiPo4B4kKSAeo+kgHyRqIB8k6qAeZCngH2UqoCDmrCAhJyzgIuku4CPpr6AkKi/gIqhuICGnbSAh5+2gIScsoCFnLKAhJqxgIGWrYB+lKuAfZOqgHuRqYB5kKeAeY+mgHiOpYB4jqaAeI2mgHeMpIB3i6KAd4yhgHeMo4B4jqSAd46jgHeNo4B5jaKAeI2igHeNoYB3jKCAeIufgICOin94ip6AdouhgHWLoIB1i6CAdYmigHaKooB4jaSAe4+mgHuQp4B7kaeAe5GogHuRp4B7kaeAfJGogHySqIB9kqiAfZKogH2Sp4B9kqiAfpKpgH6TqoB9k6qAfZSrgH6Uq4B/lKqAf5OqgH6Tq4B9kqqAfJKqgHySqYB9kaeAfJGmgHmRpYB4kKSAeI+kgHiNo4B2jaKAdoyigHaNooB2jKKAd4yhgHuQpYB7kaWAeZGlgHiQpIB4j6SAeY+lgHqQp4B8kaiAe5KogHuSp4B7kKiAepCngHqPp4B5jqaAeY+ngHqQp4B6kKaAepClgHqQpIB7j6KAfZGlgHySpoB8k6aAfpSogICWqoCBlqqAgJergH+Xq4B/mKuAf5iqgICYqoCBmKmAgZeogH+Wp4B/lqiAf5WngH6To4C3z85/douXgH6YqYB/l6mAf5epgICZqoCAmauAgpqsgIKZq4CCmqqAgZmpgIGYqICCmamAgZmrgH+YqoB/maqAf5qsgICbrYCCnK6Ag5yvgIOdr4CDnq+Ag56vgIWfsICFoLCAhqCxgIagsYCFn7GAhJ+xgIOdr4CEnrCAh6GxgIihsICKorCAiaGwgImjsYCLo7GAjKS0gIyktYCNpbaAjaW4gI6muICPprmAjqa4gI6nuICOpreAjaa1gIyjsoCLoa+Ai6KvgIyjr4CMo66AjaSugIykrYCKpKqAiKKngImhpoCKn6WAip+lgIecooCHnaOAhZuhgISYn4CDlp6Af5ScgH2SmoB8kZmAe4+YgHiNloB3ipSAdYmSgHKIkIBzh5CAcIWPgHGFkIByhpGAcoWQgHKFkYByhpKAcoaSgG+FkoBug5KAc4iWgHaLmYB7kaCAgpingISbqYCGn6yAiKCugIujsYCJoK+AiaCugJCot4CNo7KAj6i2gI6ntYCTrruAmK++gJeuv4CYsMGAkau5gI2mtICLorGAkae4gJSru4COpbSAjqW2gIyktYCNpbeAh52vgIWbroCCmKuAfZSlgHySpIB8k6SAd42egHSJmYB3jJ6Ad42fgHaMnoB3jJ+AdoudgHiNnoB4jp+Ad42fgHeNnoBxh5aAdo2egHeNn4B3jJ+AeY+igHqRo4B7kqSAepCjgHmOooB4jaKAd42hgHeNoYB2jKCAdoyhgHaMoYB3jaOAeI6jgHyRp4B7kKSAfZKngH2Tp4CBl6yAiJ+0gIujt4CNpLmAkqm+gJWswoCOpruAh5+0gIaetYCFnLKAgJetgHmPpIB4jaOAdYuggHOInoByh5yAcYacgHGFnIBwhJuAcYWbgHKHnIByh5yAc4iegHOJnoB0ip+AdYmggHSInoBziJ2Ac4ebgHOHnIBneYmAhZmff3GGmIB0iJ+Ac4mfgHSInoBziJ+AdImfgHaKoIB3iqGAeIuigHmNpIB5jqSAeY+kgHmPpYB6j6aAepCmgHyPpoB7j6aAeY+lgHqPpoB7kKeAe4+mgHqPpYB6jqWAeo2mgHmNpoB4jKWAeIulgHeLo4B2i6KAdoqigHaKoYB1i6GAdIuhgHaMo4B4jKOAeIyjgHeNooB3jaKAd42igHiNooB5jaGAeY6igHiOooB5j6OAepCjgHqPpYB5jqaAeY2lgHmOpYB5jqWAeY6kgHiOpIB5j6SAeZClgHmPpYB4jqSAeI6jgHiQpIB6kaWAe5KlgHuSpoB7kqSAfJOmgHyTpoB9k6eAfpOmgH6UqIB+lamAfpaqgH6WqYB+lqiAf5angH+VpoB/laiAfZSngHyUpoB7kqSAe5GlgLzc3n9who6AfpWmgH6Wp4B+l6eAgJmogIKaqYCDm6mAhJmngIOYpoCEm6iAhJyrgIOaqYCBl6mAgpirgICZqoB/mKqAgJiqgICXqoCAmKqAgJmqgIGaqoCBmqqAg52sgISerYCGn6+Ahp6ugIafr4CGn7CAhp+vgIegsYCHoLCAhZ+vgISdrYCHnq+AiJ+xgIihs4CIobKAiKKygImjtYCKo7WAjKS2gIyktYCLpLSAi6OygIqisICJoK2AiJ+pgImhq4CLo6yAjKSsgIyjq4CMoqqAjKKrgIuhqoCKn6aAip6lgImepoCHnKSAhZmigIOYoICCmZ+AgJeegICTnYB9kZqAeo+WgHmNlYB5i5SAdomSgHKHj4BwhIyAcIKLgGx+h4BrfYaAbH6HgGx9hoBtfoeAbH2HgGx+iIBugYyAcoWTgHeLmoCAlaOAh52sgIuisICKoa6AjqWygI6ls4CRp7SAlqy3gJWtuICctsCAp73JgLDH0YCsxc6AqcTLgLLJ0IC4ztaAts7TgLbP04C50tmAr8XOgLHH0IChuMOAn7bCgJmwvoCTq7qAiqOygIacrYCDmquAfZSmgHyRpIB5jqCAd4ydgHSKmoB0ipuAc4iZgHSJmoBziJqAdIiagHaMnIB4jZ2AeI6dgHeNnIB4jZ2Ad4ycgHeNnoB2jZ+AdoyfgHeMn4B4jaCAeI6hgHiOoIB3jKCAd4yggHiMoIB3i6CAdYqfgHWKn4B0ip+AdYqfgHaLoIB4jaKAdImegHaLoIB3jKGAeo+kgHuQooB9kqSAfpSngIGWqoCDmayAgpiqgISbroB/lquAeY+kgHeMoIB2i5+AdYmdgHOHm4Bvg5eAboKXgG2BlYBugpaAbICVgG6Cl4Bvg5mAb4OZgG+EmoBuhJmAboOZgG6Dl4BugpeAboKXgG6Cl4BugpaAb4OZgGyAk4CZsr9/tdLkf3WHm4B0h5uAdIabgHOHnIBzh5yAdIicgHWInIB2h52AdYicgHSInIB0iJ2AdIiegHSJn4B2iZ+AdomggHaKoIB3iqGAd4qggHeJn4B1h56AdIadgHKFm4BwhJmAcoSbgHKDnIBxhJyAcIWcgHCGm4B0hp2AdIedgHOInYByiJ2AdIiegHSKnoB0ip2Ad4qfgHaKn4B0iZ6AdoqfgHaKnoB3iqCAeIuggHeLoIB4jKGAd4yigHaKooB2iqGAd4yjgHeMooB3jaKAd46jgHiNooB5jqSAeY6kgHiOpIB5jqOAeI6igHiOoYB6kKKAeY+jgHqPo4B6j6OAe4+jgHyPo4B8kKSAe5GlgHuRpYB6kaSAepGjgHuRo4B7kaOAe5GjgHuRooB7kqOAepGjgHmPooB5j6CAxubvf219g4B/laSAgJalgHKFkYDN7fh/wt/kf83s8n/T8/l/xeTof7/c339ufoKAgZaggIqiroCIoa+AhJ2rgIGZqIB/lqaAfpSmgH2UpYB8lKWAfZamgICYqICAl6eAgJengH+WpYCBmamAgpqqgIOaq4CEm6yAgpqrgIKbrICBmqyAgpmrgISbrYCEnK6AhJ2ugISeroCGn7CAh6CxgIegsICGoK6AhqGugIihroCKoq6AiaGsgIigqICKoamAiKCpgIafqICHnqmAiJ+pgIifqYCIn6mAhp6ogIWcpoCFnKeAgpqlgH+Wo4B/laGAfpSfgHmOmIB2iZSAcYSOgHGFjYByho6AcoaOgHOGjoBugYmAaXuCgMnq+H/B4O1/w+Pwf8Pi8X/C4vB/wuDwf8Ph8n/M6/5/bH2JgHaJloB/lKKAhpyqgIedq4CJoK6Ai6KwgI2ksoCLorCAjqWygI+ls4CRqLWAmbK+gKK4xICsw8uArMTMgK/Hz4CswsuAs8jRgK3AyYCmu8WAn7a/gKC2wICasLuAk6m2gJCntYCPprSAiJ+ugISaqoB+lKOAfZOjgHmOn4B3jJ6AdYqbgHOImYBxhZeAcIWWgHCFlYBxhZWAcoaXgHOIl4BziZiAdImZgHSJmYB0iZmAdImZgHSImIBziJiAc4magHOImoBziZuAdImcgHSJnIBziJuAdImcgHSKnYB0iZyAdIicgHSInIB0iZ2AdIidgHSInYBziJ2AcoedgHGGm4Bzh5yAdIidgHSInIB1ipyAdYmbgHOImoBxhpiAcoaYgHOHmYBziJqAc4eagHSInIB0iJyAdIicgHOInIBvg5iAbYCWgG6BlYBsgJOAbIGTgGqAkoBsgZWAbICUgGyAlIBrgJSAa4CUgG2AlYBrf5OAan6TgGt+lIBqfpOAa36UgG2AlYBtgJSAcIOYgGh7ioCmv8x/t87ff3OEloByhZiAb4SXgG6BloBtgZWAb4GWgG+CloBwhJiAcYWZgHCEmoBvg5mAb4OYgG+DmIBugpiAboKZgG+CmYBvgpiAb4KXgG2AloBugJWAbX+UgGt/lIBtgJaAboGXgG6Cl4Bvg5iAcYWZgHGFmYBwg5mAcIWagHGFm4BxhpuAcYebgHOHnIBziJyAc4icgHOHnIBzh5yAdIicgHWInYBziJyAc4ecgHSInoBziJ2AcoidgHSJnoB0iZ6Ac4idgHSJnoB1iZ+AdoqegHaKnoB2i56AdIqegHWKnoB1ip6AdYufgHaLn4B3jKCAd4yfgHaLn4B3i56AeIyfgHiNn4B3jZ+Ad4yegHaMnIB2jJuAeI2dgHiOnoB5j6CAeZCggHmQoIB6kKCAeo+ggHuQoIBugIqAxOPpf22BioCnvb5/yObrf3uSnoB9k6GAfJOigG1/i4CTpbB/i5Jvf5Wacn+mrYN/t8i1f32RmYCBmKaAgJWlgH6To4B9k6SAfZSlgH+Xp4CAmKiAgJengIGXqIB/laaAfpWngICXp4CBmKeAgZmpgIGZqoCAmKiAgZmpgICXqICBmKmAgZmqgIGZqoCBmqqAhJysgIScrICEnayAhJ2qgIWcqYCEnKeAhZ2ngIadp4CGnKWAhJulgISbpoCDmaSAgpmkgIWcqYCFnKmAhpypgIadqoCFnKmAhJqogIKZp4B9lKOAfpWkgIGYpoB6kZ2AcYWQgGx+hoDK7fp/w+Xwf8Xn9H/I6fZ/vdzpf7bT4H+uytZ/qsTRf6zG0n+tyNV/r8rXf7PO3X+82ut/ZHWAgG6Bj4B5jZ2AfpSkgIOaqICDmqiAhZupgISbqYCFmqmAhJqpgIOaqICFnKmAiJ+sgIuhsICKoK6AiqCugIqgrYCMoq+Ai6KvgIqgroCOpLKAjKGwgImerICFm6mAf5WkgH6TooB9k6GAe5CfgHmOnYB4jZyAeIuagHiLmoB2ipmAdYqZgHSIl4ByhpWAcYSUgHGEk4Bvg5KAboOSgG2CkYBugpKAb4OTgHGFlYBxhpWAcIaVgHGGlYBxhZWAcoaWgHOHmIBzh5iAcYWXgHCFl4BwhZeAcISXgHGFl4ByhpiAc4eagHOIm4BziJuAc4ebgHOGm4ByhpuAcYWbgHGFm4Bwg5WAcYSXgHGEloBwg5WAb4KUgHCDlYBvgpSAb4KUgG6Bk4BtgJKAbYCSgG6Bk4BxhJaAcYSWgHGEl4BugpWAbICUgGuAk4BrgJKAa3+RgGt+kYBqfZCAboKWgGx/k4Bsf5OAbICUgGt/k4Bsf5SAa36SgGl7kIBoeo+AaHqPgGh5jYBmeIuAZ3mMgGh6jYBoe42AbYCRgGR1g4Ccs7x/wN7zf2t/kYBqfZCAanyQgGp9kIBrfZGAan2RgGp9koBqfJGAa32SgGt9koBrfZKAan2RgGp9koBrfZGAanyQgGp8kIBqfJCAanyRgGp8kYBpfI+AanyQgGt+koBsf5KAbX+TgG6Ak4BugJSAboGVgG+CloBvg5eAb4OWgHCEl4Bwg5eAcIKXgG+CloBwg5eAcISXgHCEl4Bwg5iAcIOYgG+Dl4BugpWAbYKVgG2ClYBtgpeAboKXgG6Cl4Bvg5iAcYSZgHGFmYByhZmAcoaZgHOHm4Bzh5qAcoaYgHGFl4BxhZiAcYWXgHGGmIBzh5mAc4iagHSIm4B0iJuAcoeZgHOHmYBziJiAdIiYgHSJmYB1ipqAdoubgHeMnYB2jJ2Ad4uagHiMnYB3jJqAeIybgHmNnoBtf4mAl6mnf7fOzX95j5uAeZCdgHeOnIBjdYKAkqW5f4GOg3+svrF/pbGRf5WZbX+mt6Z/gJWkgH+UooB+lKSAfZSkgHySo4B9k6OAf5algICWpYB/lqWAfpSjgICWpYB/laWAfpWlgH+WpoB/lqaAf5amgH6VpYB+laWAfpWjgH6Vo4B9laOAfpakgH+WpICAl6SAf5aigH6Vn4B/laCAf5WfgIGYo4CBmKSAgZekgH+Xo4B+laGAfZOfgHySn4B9k6GAgpemgIKYpoCAlqSAf5SigIGXpYCCmaeAgZimgH+XpYCAl6WAfpSigHWJloBugYuAaHmBgMHg7n+xzdl/qMLNf6S9x3+jvMV/oLnBf6C4wn+fuMJ/obrGf6rF0n+21OR/x+j9f22AjYB0iZeAeY+egHmPnoB6j52Ae5CdgHqPnIB6jpuAeo6bgHuPnIB7kJ2AepCdgHuPnoB8kaCAfZOhgH2TooB9k6GAfJGggHuQnoB8kaGAeo+egHeMmoB2i5qAdoqZgHWJmYB1ipmAdouagHWKmYB0iJeAc4eVgHWIloBzhpSAcoaUgHKFk4BxhJKAcIORgG+BkIBvgY+AboGPgG6Bj4BtgI+AbICPgG2AkIBtgJCAbICPgG2BkIBtgZGAbYGRgG6CkoBvgpKAb4OTgG6Ck4BugpSAbIGTgG2Bk4BugZSAboKUgG+DlIBvg5WAb4OUgG+DlIBvg5WAb4OVgG6ClYBugpaAa32OgGt9j4Brfo+AbH+RgG2AkIBugJCAbX+PgG1/kIBsfpCAan2OgGp9j4BrfpCAbH6QgGt+kIBqfY+AZ3qMgGZ4ioBmeYuAZ3qMgGd5jIBneYyAaHqMgGp8joBqfY+AaXyPgGp9kIBqfZGAan2RgGp9kYBpfJCAZ3mOgGV3i4BjdIiAYXKFgGFyhYBic4WAY3SFgGR2hoBkdoiAZXiKgKzI2n++3fJ/ZniKgGV2iIBjdYeAZHaIgGV2iYBld4qAZneKgGZ4i4BneYuAZ3mLgGZ4i4Bmd4qAZXeKgGV2iYBldoqAZneLgGh5jIBoeo2AZniMgGZ4jIBneY2AaHmNgGh7joBqfZCAa36QgGx+koBtgJOAbYCTgG2Bk4BtgJOAbYCTgG2Ak4BtgJOAbYCTgG2AkoBsgJOAbH+TgGt+koBrfpGAa36RgGp+koBqfZKAaX2RgGh7kIBpfZKAa36UgG2AlIBvgpWAcIOWgHCDloBwhJaAb4OUgG+Dk4BvgpSAboGTgG6BkoBugZKAb4KUgHCDlYBwhJaAcIWWgHGGmIByhpiAcYWWgHGFloBwhZWAcYSVgHGFlYBxhZWAcYWVgHGFlYBxhJKAcYWVgHKFl4Bzh5eAdIeXgHOGlYCku7x/vdbPf2x+g4BtfoSAbYGIgGV2gIC31+d/udXbf6vDxH/L6fN/coeUgHaLmYB1ipmAdoybgHeNnYB4jp6AepCfgH2Sn4B9k5+AfpOggHuQnYB7kJ2AfJGggHuRoYB7kaCAfJKigH6Uo4B9k6KAfZOhgHySoIB8kqCAe5GfgHuQnoB6kJyAeY6ZgHaMloB1ipWAeI2ZgHmOmYB5j5qAeI+agHeNm4B3jpuAeI+bgHqQm4B6kZyAepCcgHmPnIB6kJ2AfJKfgH6ToIB9k6CAf5WigH2UoIB9k6KAe5KhgHyRoIB5jpyAdYqXgHCDjoBoeYOAwN/uf7DM2X+hucR/mK+4f5eut3+Zr7l/mK+4f5qyvX+nwtB/udfqf2N1gIBqfImAb4SRgHGFk4BxhZOAcoaTgHKFkoBxhZGAcoaTgHOIlIB1iZeAdYqYgHWJmIB1iZeAdYmYgHSJmIB0iJeAdIiXgHSJl4B1iZeAdIiXgHOHloBziJaAcoaVgHGFk4BwhJKAcISTgG+DkoBvg5GAboKRgG2AjYBsf42AbX+OgG2AjoBugZCAbYCPgGyAj4Bsf46Aa36OgGt+jYBrfYyAa32MgGt9jIBrfYuAaXyLgGl7ioBoe4qAZ3qKgGh7i4BofIyAaHyMgGl9jYBqfo6Aan6OgGp9j4BrfpCAa36QgGt+kIBrfo+Aan2NgGl8jIBoe4yAZ3mKgGl7jIBpe42AanyOgGR3iYBmeIqAZ3iLgGd5i4BpfI2AanyMgGp8jIBoeouAZ3mKgGd5i4BmeYuAZXiKgGV4ioBmeIuAZnmLgGZ5i4BleIqAZXiKgGV3iYBjdomAY3WIgGN2h4Bkd4iAZXiKgGd5i4Boeo2AZ3mMgGZ5jIBneYyAZ3qMgGV4i4BjdIeAYHGEgF9vgoBeboCAu9z/f15vgIBfcICAYHGCgGJzhYBjdYaAp8HVf8Ti/H9ic4WAYnOEgGFyg4Bic4SAYnSFgGFzhIBhcoSAYXKEgGFzhYBhc4WAYXKEgGBxg4BgcIOAYHKEgGNzhYBkdIeAZHWIgGJ0h4BjdIeAZHWIgGV2iIBmeIqAZ3mLgGd5i4BoeoyAaXuMgGl7jYBpfI2AaXuNgGl7jYBpfI2AaX2OgGl8joBpfI6AaHyOgGh7joBoeo6AZ3qNgGZ5i4BmeoyAZXiLgGV4jIBkd4uAZnmNgGh7j4Bqe46Aa32PgGx/kIBtf5GAbH6PgGt+joBrfo6Aa36PgGt9joBrfY2Aan2NgGp9j4BrfpCAa36QgGp9j4BpfI2AaXyNgGp9joBqfo+Aan6OgGt+joBrfo6Aa36OgGp9jYBqfYyAan6OgGyAkIBtgZGAbYGSgG6Ck4BugpKAb4OTgGR1gIDB3eN/bYCJgG+DkIBrfoiAbH6JgG6BjYBxhpWAcYWVgHCEk4Bug5GAb4STgHCElIBzh5eAdImZgHaLmoB5jpqAeo+bgHiMmIB2iZeAdouZgHeMm4B3jJuAeI2cgHiNnIB5jZuAeIyZgHiMmIB6jpqAeo+bgHqPm4B5jpuAd4yZgHWJk4Bwg4uAcoWOgHOGkIBzh5KAcoaSgHCFkYByh5OAdImVgHWJloB1ipaAdoqVgHaLl4B1ipaAdImWgHSIlYB1iJaAdYmWgHSHlYB0iZaAdYqYgHaLmoB2i5mAdYqXgHOJloBxhZKAboGMgGZ4g4C92+9/qsLSf5uxvX+UqrJ/k6mxf5astH+ft8J/rcjXf7nY63/E5vx/ZniEgGh7hoBoe4aAZ3mFgGd4hIBoeYWAaXqGgGt9iYBsf4uAbYGOgG+DkYBvg5GAb4KQgG6BkIBtgI+AboKQgG2BkIBugpCAb4KQgG+CkYBvgpCAbYGOgG2AjoBtgI+AbYCOgGt+jIBqfYuAan2LgGl8ioBoe4mAaXuKgGl8i4BoeoqAaXqKgGd5iYBneYmAZ3iIgGZ4h4Bld4aAZXeGgGZ4h4BneYeAZ3mHgGd5iIBleIeAZHaGgGN1hYBidISAYnSEgGFzg4BjdYSAZHaGgGV2hoBmd4iAZneIgGV3iIBld4iAZXaHgGV2h4BkdoeAY3WGgGFyg4BjdIaAY3WGgGV3iIBic4WAYnOFgGJzhYBkdoaAZneHgGZ3h4Bld4eAY3WHgGN0hoBjdIeAY3SHgGFzhoBecIOAX3GDgGByg4Bhc4SAY3SGgGN1h4BjdYiAY3SGgGJzhYBgcoWAYHKFgGByhYBhc4aAYnSGgGN0hoBidIWAYnOFgGJzhYBhcoWAYXKEgF9wgoBdboCAt9j8f7TV+H+01PZ/ttb5f7jY+3+83f9/Xm6BgLvb+n+ivMl/vd39f7ra+n+72/t/vNv8f77e/n9fb4CAX2+AgF9vgYC83f9/Xm6BgLva/3+52f1/udn9f7ra/X9fb4CAYHCBgGBxgoBhcYOAYXGEgGJyhIBicoSAYnOEgGN1hoBjdIaAYnSGgGR1hYBkdYWAZHWFgGR2hoBkdoeAZHaHgGR2h4BkdoeAZHWHgGR1hoBjdYaAY3WHgGN2iYBjdYeAYnSGgGN1iIBjdYeAZHaHgGR2hoBld4eAZXiIgGZ5iYBoeYqAZ3mJgGd5iYBneYiAZ3mJgGd5iIBmeIiAZniHgGV3h4Bmd4iAZXeIgGV3h4BjdYWAY3WGgGN1h4BkdoiAZXeIgGR2h4Bkd4eAZniJgGh6ioBoeoqAZ3qKgGl8jIBpfIuAaXuKgGl7ioBpe4uAaHqKgGh6i4BmeYiAa32LgMXj8n+71dp/aHiBgG+CkYBugZCAbICOgG6BkYBugZGAboGRgG2AkIBsgJCAbYGQgG2BkYBugpCAcoaSgHSIlYByh5SAcoaUgHSIlYB1iZWAdIiVgHOIk4B0iJOAdYiUgHSIk4B0iJKAdIiSgHOHkYB0iJGAdImTgHSIk4Byh5KAcYSOgHKFj4BxhY6Ab4KMgG2Ai4Bsf4uAbH6KgGx/ioBugo2AcISOgHGFkYBxhZGAcYSRgHCDkIBvg4+AboKOgG2AjIBvgo6Ab4OQgHCDkYBwg5GAcISRgG6Dj4BugY6AboGNgGx+iYBoeoWAw+T3f6/L23+fuMR/lau0f5Glrn+XrLZ/oLjEf63I2H+62ep/wODyf73b7H+72u1/vd3wf7zc7n+62ux/vNztf8Dg83/E5vt/ZHWBgGZ3hIBoeomAaXyLgGl9i4BqfYuAan2MgGt9jIBrfoyAbH6MgGt+i4BpfIqAaHqJgGd6iIBneYiAZniGgGd5hoBneYaAZneEgGR1g4BjdYKAYnOCgGJzgoBidIOAZHWDgGN0g4BjdIKAY3SCgGJ0goBic4KAYXKBgGFygYBic4GAYnOCgGFzgoBhc4GAYHKBgMDi/X+/4Pl/weL/f8Lk/3/B4/5/weP+f8Hi/3+/4P9/vt/+f77f/n9fcICAYXGBgGJygoBhc4OAYnOEgGJzhIBhcoSAYHGCgGBxg4BhcoSAX3CCgGBwgoBgcICAYXGAgGJzgYBic4KAYXKCgGBygoBgcYKAYHGCgF9wgYBfcIGAXm6AgLrb/3+73P9/X3CAgGBxgYBfcIGAX3CBgGBxgoBfcIGAXm6BgLjY/39bbICAXW2BgF9vg4Bfb4KAXm6AgLzc/3+73P5/XW6AgLrb/n+52Px/t9b5f7TT9n+xz/J/rszvf6zK7X+tzO5/sdHyf7LR8n+huc5/p8Paf7LP7n+xz+1/ss/uf7PP7n+00PB/tNDvf7HP73+wzu5/sM7uf7DN7n+wzu9/sc7wf7LR8X+00vJ/ttT1f7fV9n+41vh/u9r8f7vb/X+72/1/Xm6AgF9vgIBgcIGAYHCBgGBwgYBgcYGAYHGBgGBxgYBhcYGAYHGCgGBxgoBfcIGAX3CBgF9wgYBfcIGAYHCCgF9wgoBgcIKAYXKCgGFyg4BhcoKAYXKBgGFxgYBhcYGAYXGAgGFygoBic4KAYnOCgGJ0g4BjdYSAY3WDgGN0g4BhcoGAYHGBgGBxgIC+4P9/X2+AgGBxgYBhcoKAYXKCgGBygoBhc4OAYnOEgGN1hYBjdYWAYnSEgGN0hYBkdYaAZXaGgGZ4iIBmeIiAZnmHgGd5h4Bmd4aAZneGgGd4h4BneIeAZXeHgGV3hIBneIaAZ3mHgL7b7X+40th/xuTzf2l7iYBoeomAZneGgGZ5hoBneYiAZ3mHgGh6iYBoe4iAan2JgG6Ai4BvgYyAboCLgG+BjIBxg46AcYSOgHCDjYBvgoyAboGLgG+BjIBvgoyAb4KLgG6AioBugImAbYCJgG2AioBugYyAboKNgG6BjIBugYuAbYCJgGx+iIBqfYeAaHuFgGd5hIBpe4aAan2HgGx/ioBtgIyAbYCLgGx/ioBsfYmAa32IgGt8hoBpeoWAaXuHgGl7h4Boe4eAaHuIgGh7iIBoeoeAaHqGgGZ4g4BldoCAxeb4f7fU5H+mwM1/l664f4ueqH+FmqJ/i6Cpf5SqtX+etsN/psHPf6rE1H+qxdR/qsXWf6vH2X+tydp/r8vdf7PQ4X+41ul/vNzwf8Hi+H9ic4CAZHWDgGV3hoBmeYeAZnmHgGZ4hoBneYaAZniFgGZ4hoBld4WAZHaDgGR1goBjdIKAYnOCgGFzgYBgcoCAYXKAgGFygIBgcYCAvuH+f77e/X+/3v5/v9/+f2BwgIBhcYCAwOH8f8Dg/H/C4/9/weL+f8Lj/3/A4f5/wOH9f77f/X+/4P5/vt/8f73f/H+83vp/vd33f7vb9X+62fJ/u9v1f7zc93+62vd/t9f1f7XU8X+01PF/t9b0f7jY9n+72vl/vd39f19vgIBgb4CAX2+AgF9vgYBeboCAXm+AgLfX+H+52fl/u9r5f7vZ93+72fd/utn3f7jY+X+42Pp/uNj8f7rb/n+72/5/vNz/f15ugIC72/9/u9v+f7zb/X+42vt/t9j6f7XW+X+22Pp/t9j5f7fX+n+72v9/XG2AgF1sgIBdbYCAutn9f7fV+X+00/d/stL0f7PT93+z0/d/sdDyf67M7n+syut/qMbnf6bE5n+nxOd/p8Xof6nG6H+kvtl/jqW1f6zK53+oxeN/p8Thf6fE4X+nw+B/qMTif6rE5X+nw+J/pcHgf6XA33+mweF/p8Tjf6jG5X+qyOd/rMnnf63L6n+vzex/sc7uf7LQ8H+00vF/ttP0f7TS9H+10/R/ttX1f7fW9n+31/Z/uNj4f7nZ+X+62fl/utn4f7nZ+H+42Pd/udj5f7jY+H+32Pd/t9f4f7fW93+51/h/udr5f7jZ+H+52vp/utv5f77f/X+/3vt/vd37f7nX93+52PZ/u9r5f73c+X+/4P1/v+D+f77f/H+93fx/vN37f7vc+3+73ft/u9z7f7vd/X++4P5/v+D/f7/g/39gcYCAv+L/f77h/3+/4f9/YHGBgGFxgYBgcYGAYnKCgGJzg4Bjc4OAYnKBgGFygIBhc4GAY3OCgGJzgYBjdIKAY3SDgGN1g4BjdIOAY3WDgGN0g4BjdYOAZneGgL/e9X+vytJ/tdHdf2FzgIBhcoKAYXKAgGN0g4BkdYOAZXeEgGV4g4BneYSAaHmEgGh5hIBoeYWAaXqGgGp7hoBqfIaAaXuFgGp8hoBpe4WAaXqEgGp8hIBrfYaAbH2GgGp7hIBneIGAZXaAgGV3gYBld4GAZXiBgGd4gYBneICAZ3mBgGd5gYBmeICAaHmDgGh5g4BmeIOAaHqEgGh5hIBneIOAZXWAgMXn/X/G5/x/yOn/f2V3goBkdoKAY3WBgGN0gYBjdIGAY3SAgMbo/n/B4vZ/t9bnf6vF03+ft8J/kaevf4eZoX91hYt/1fX+fW9/hH+AlJx/i5+rf5KntH+VrLp/mbLBf5y1xX+et8h/orvMf6fB03+uyd1/s8/lf7jV7H+92/R/wOD7f2FygIBic4GAYXOAgMHj/3/C4/5/w+T+f8Hj/X/B4v1/wOL8f7/h+n/A4fp/v+D7f7/f+3+93vp/u9z4f7na9X+32PR/t9j1f7nZ93+62fZ/utn2f7ra93+72vh/u9r3f7vb93+82/d/vdv4f7rZ83+41/J/t9fzf7fX9H+42PR/u9r1f7nY83+21e9/tNPtf7TT7n+11PB/tNPvf7XV8X+11fF/tNTxf7PR73+w0Ox/sdDtf7PS8H+01PJ/ttXzf7fW9X+41vZ/t9X1f7bW9n+41vd/ttX3f7bW9n+wzel/sM7rf7LQ7n+y0O5/sc/uf7DP73+vzvF/r8/yf7LR9H+y0fR/s9L1f7XU93+00/Z/tNP2f7XU9n+00/V/sdLzf6/P8H+uzO5/rszvf67N7n+x0PB/stDvf7LQ8H+y0fJ/stDxf7LQ8H+xzu9/rsvsf6rI53+qx+h/p8Xlf6fF5X+lwuJ/pMDgf6K+3n+gvNt/oLraf5+62n+PqL1/ip6xf6G92X+fu9l/nrrXf6C41H+fuNR/nrfTf5651H+futZ/nrnWf5+51X+euNV/n7nXf6C72H+ivdp/o77cf6O/3X+lwd9/p8Tif6nG43+sx+V/rMfmf6vH5n+ryOd/q8fnf6vI53+syuh/rcvpf6/M63+vzet/r83qf6/N6n+wzep/r8zqf6/N6n+vzep/sM3qf6/M6n+uy+l/r83pf7HQ7X+wz+9/sc/vf6zJ5H+61ud+tc7rfn+TqH+HnbJ/obzWf7bT8X+10u5/tNPvf7bV8X+31fF/tdTxf7XT8X+00/F/t9Xyf7jX83+62fV/utr1f7nZ9n+62vh/udn3f7jY9X+42PZ/uNj2f7fW9X+41vV/udj4f7vb+X+93Pl/vt/7f7/f/H++3vt/u935f7rb+H+72/d/utv3f7vc+X+73Ph/utv3f77f+3/A4P5/wOD/f2FygYDA4f1/YXGAgL/f+X+wydV/rcnTf8Lk/n+/4f5/v+H+f8Hk/3/D5v5/Y3SAgGR1gYBjdIGAxOf/f2NzgIBic4CAY3SAgMbo/n/I6fx/xub5f8bm93/H6Pd/yOj3f8jn9n/H5vV/x+f2f8fo+X/E5/h/xef4f8Tm93/F5/l/xef5f8Tm93/F6Pd/xuj4f8Xm93/F5vd/wuP2f8Tl+X/F5fp/xeb9f8Lh+n+83PN/utrvf7/g9X/G5v5/xeb+f8Pk+3/B4/p/v+H4f77e9H+83PJ/tdPlf6jC03+Zsb1/i5+of3eIjn+XrbZ+aHyDfJGorn5yg4l/dYWMf3qLkn9/kpp/hJiif4qfq3+No7B/k6i2f5atu3+assF/oLjKf6a/0n+rxtt/sc3kf7TT63+52PJ/utr1f7nZ9X+42PN/udnyf7ra8n+52PF/uNnxf7nb83+73PV/udryf7bX8X+21fB/tdPtf7XR6n+z0Op/stHrf7TT7n+00u1/s9Ltf7TT7H+00+x/tNPuf7TS7X+11O5/tNPtf7LQ6n+vzOd/sM3pf7DP6n+uz+l/r83of7DN53+xzud/sM3mf63K5X+qyON/qcfhf6zJ5H+syud/rcvof7DN6n+xzel/sM3pf7HN63+xzet/r8zqf63L6X+tyul/rsnqf63J6n+uy+t/r8zsf7DO7n+vzOt/qsbkf6rG5X+syOZ/q8flf6rG53+oxul/qMfpf6nH6n+pxeZ/qMTmf6jF53+oxed/p8Xmf6nG6H+rxuh/q8bnf6vG6X+oxOd/qMXnf6vH6H+syet/rMrqf6zJ6H+dt9V/kKfBf5axzH+oxON/qcbmf6bB4H+kv99/oLvbf5y213+cttZ/nbfWf5221n+atNV/mLLOf4ujuX+Alqd/jqa/f5WvzX+Trsp/lK/Kf5WuyX+Vrch/lazHf5asx3+Xrch/l67If5auyX+Vrcl/lazKf5avzH+Zs9B/m7XRf5q0z3+as9F/m7XSf5y41H+eudZ/nrnXf6C62H+hvNl/n7vYf6C92n+jv9t/o8Dbf6TA3H+kv91/pcHdf6XB3H+lwdt/pMDcf6S+23+kvtt/o7/cf6PA23+lwt5/psLff6bC33+lwN9/pb/hf6jC43+pw99/pcDaf63J5X+wzOh/qMTef42kvH94jaF/lrDHf63L5X+syeR/rsvkf63K5H+ty+d/sM7rf6/O6H+wz+h/ss7of7HO6X+yz+t/ss/sf7PQ7X+z0e1/stDsf7LO7H+xzex/sc/uf7LR73+z0u9/s9Lwf7bV8n+41fJ/udfzf7fV8H+21vJ/ttbxf7XU73+41vJ/sM7pf6bC3H+fudN/m7XOf5u2z3+atc9/m7bOf5SuxX+Npbl/k6zAf52yxH99jI1/i6Gzf5OswX+ivNN/psPZf6S/1X+jvtV/or3Uf6zJ4H+83fZ/u9v1f7zd9X++3fV/vt31f7zb83+62vJ/u9vyf73c8X+72+9/u9rtf7rY63+52Oh/utnqf7zb7H+73Ot/vNzrf7rY6X+31eV/tdPjf7fV5X+31uV/ttXkf7fW5n+52et/u9nvf7za83+62vF/ttXsf7PR53+21Ot/udjvf7rZ8H+41u5/t9Xtf7bU63+10+l/sc/lf6nF2X+dtcZ/jKCrf83t/n5pe4R+aHmDfK/J0X5sfIF/a3uBf218g39tfoN/cIGHf3KDin91h5B/eo2Wf32Qmn9/lZ9/g5ijf4qgrX+Rp7Z/mLDCf6K8z3+pxNx/sMzlf7TS7H+00+1/s9Dqf7PQ6X+z0Ol/tNPqf7TS6n+z0eh/s9Hpf7LP5n+xzud/r8zmf6/L5H+vyuJ/rsrif67K4n+uyeJ/rcngf6zJ4X+syOF/q8jgf6rI4H+tyOR/q8jif6nF33+nxN1/qMTef6K91n+oxN5/qMTef6jE3n+ow91/p8Ldf6fE3X+mxN1/pcLcf6bC3X+nw91/p8Pdf6nF4X+qxuJ/qsfif6vH4n+qxuF/qcXhf6nF4X+ow95/psHdf6bB3n+mwN1/pL3af6W/3H+mw95/qcXif6K92n+kvt1/pb/ef6S+3H+kv99/or7ff6K/4H+jwOB/o8Dgf6O/33+ivd1/ob3cf6O/3n+mwuF/pcHhf6XB4X+nw+N/pcLjf6TA33+lwd1/nLbSf5GqxH+Opb9/l6/Lf6K83H+ZsMp/fI6Zf36Uon+SqL9/nLPMf5myzX+Ysc1/lKzGf5Cnvn+Jn7J/gpiof36UpX+In7d/j6bDf4ykwX+Ko79/iqK9f4qivX+Lorx/iqG8f4yivX+Mobx/jKG8f4uhu3+KoLt/iaC6f4qhvH+Mo79/j6fCf5GpxH+QqMR/kanGf5OsyH+Urcl/lq/Lf5evzH+Zsc1/mbLOf5myz3+Zs89/mbPOf5q0z3+atNB/m7PPf5u1z3+cts9/nbfPf5u2z3+Zss1/mrPNf5qyzn+bs85/nrbRf56303+euNN/n7jVf6C51n+hu9d/or3Yf6K81n+ivNZ/o7zXf6K81n+hvNd/p8Lcf4yjuX95j6J/or3Uf6G81n+iv9p/pcHcf6XA2n+kwNh/psLZf6jD2n+oxN9/qcXff6rF4X+rxeJ/qsXif6zI5X+sx+V/qcXjf6jD4X+owt9/qcPgf6vH5X+syeZ/sMzof7HO6H+xzed/s9Dqf6zI4X+atMp/la3Df56503+qyOJ/sdDqf7bV8X+41vF/uNbxf7XT7n+21O9/ttPwf7HN6X+owtl/nrbMf4ycoH+mv9J/tNPsf7TT7n+10+x/s9Dpf7XR63+tyOJ/iZ+zf6fC1n+51u1/ttPtf7PR6X+yz+d/ss/of7PQ6X+y0Oh/ss/nf7LP5n+yzuV/sc7kf7HO5H+xzuJ/sc3gf7DN3X+wzN5/sMzef63I2n+sydt/rsrcf67J23+tydt/rcndf7HL4X+vyuF/rMnff6rH3n+qxt1/rMjff6zI3n+uyuB/sMzjf7HO5X+xz+V/rsvhf6vI3X+kv9N/jKCzf219jH+Dma1+h52rfLjV337R8Pp+0e/4ftPw+n7W8/5+bHyCf25/hn9vgId/b4GIf3KDi39zg4x/c4WNf3WIkX94ipV/fZCdf4acq3+UrL9/nbfNf6S+1X+qxt5/qcXdf6nF3n+oxd5/qMXdf6nF3H+oxNt/qMPbf6jC2X+mwdd/pb7Uf6XA1n+lwdd/psDXf6bB13+nwdl/p8HYf6XA1n+lv9d/pb/Xf6S+1n+kvtZ/o77Xf6K91X+hu9J/n7nRf5+50X+fudJ/nrnRf5640X+gudN/oLrUf6C71X+fu9R/or3Uf6G803+gu9F/or3Tf6O91X+jvNZ/pb/Zf6fB2n+kvth/o73Xf6K92H+ivdd/o7zWf6K713+hu9h/n7nXf6C613+jvdp/o7/bf6O92n+dttN/nrjUf5641H+gudV/nrjWf5y21X+bttR/nbfUf56413+euNZ/nLbTf5u10n+as9J/nLfVf5652H+futp/nbfXf5u21n+YstB/g5mzf4yjv3+YstF/mbPSf5qz0X+bs89/mbPQf4SYpH+Oo8B/jKO+f4qguX+KoLd/h5yxf4OYrX+FmrF/hpy2f4qgu3+In7p/hp24f4Wbt3+DmrR/gpm0f4GXsn9/la9/gJWuf3+VrX+Blq5/g5ewf4OXsH+CmLF/g5mzf4SZtH+Fm7R/iJ23f4mfuX+KoLp/iqC7f4mgu3+Nor1/jqO/f4+lwH+Pp8J/kKjCf5Cown+PpsJ/kajDf5OqxX+TqsV/k6vFf5KrxX+Sq8R/lKzFf5asxX+UrMZ/k6vGf5Orxn+TqcZ/k6vGf5WtyH+Wrsl/l7DLf5qxy3+YsMl/mLHKf5ewyn+ZsMt/mbHLf5myzH+Ysct/mLHMf5mxyn+assp/lKzBf2Z5in+SqL9/mrLKf5qyyn+as8t/mrTLf5u1zH+dtcx/nbbOf5220X+euNR/oLrVf6G61X+gudV/n7jUf5+51H+hvNZ/o77Yf6O+2H+ivdd/pL/af6fB23+nwNp/l7DHf42kun+YsMd/qcXef6/M53+syuR/qsjif6rI4X+qx+F/rMjhf6vJ4X+nxN5/pcHdf6nE33+rx+B/rMbgf6S91H+dts9/lqirf6C6zn+xzuh/rsvlf6zI4X+uyeJ/q8bff6vE4H+Uq8F/i6K0f5auw3+Zssl/orzTf63J33+rx91/qsXbf6jD2H+oxNl/p8PYf6bC13+lwtZ/pcLVf6XB1X+mwdR/p8PWf6fD13+mwtZ/pMDTf6bB03+mv9N/pL/Tf6S+1H+lvtR/pL3Uf6W/1X+kv9d/or3Vf6O+13+lwNh/pL7Vf6fB2H+pxNp/qMPZf6PA1H+btMt/jKK3f25/j3+Dmal+gJmjfG1+iX99kJp/eImTf3WFjn91hY5/doaQf3mKlH98jph/eoyXf3WHkX9zhI1/cICJf25/iH9yhY9/eo2af4OXpn+No7V/lKzBf5myyn+fuNB/obrSf6G603+hu9N/oLvSf5+50X+euM9/nbfOf563zX+ft81/nrfMf522y3+ctst/nLXLf521zH+ctsx/nLXLf521y3+dtsx/m7PKf5uzyn+ctMx/nLXMf5uzyn+assl/mrHIf5iwx3+VrsZ/k6vEf5Wux3+YsMl/mbDKf5ewyH+XsMp/l7HKf5ixyH+Yssp/mbPKf5y1zH+dts1/m7PLf5y0zX+ft9B/nrjRf56503+fudR/nrnUf5+403+fuNR/nrjVf5231H+dttJ/nLbSf5y10n+ctNF/l6/Nf5eyzH+Xsst/mbDLf5Wvyn+UrMl/k6zIf5auy3+Xrsx/lq3Kf5StyH+Urcl/la7Lf5awzX+Wr81/mbDPf5iwzX+XsMx/hZu0f4Was3+Trcp/lK3Kf5SsyX+UrMh/lavIf5WqyX+Dlp9/iZ67f4ieun+LoLx/iZ+6f4idt3+Fm7R/gpmyf3+Vr39+k6x/fpOuf32UrX99k6t/fJGrf3mPp395jqh/eI2mf3iNpn94jKV/eIylf3qOp395jqZ/eY2mf3qOqH98kKp/fpOsf3+UrX9/lK1/gZWuf4OXsX+DmbR/hZq1f4actn+Inrh/iJ64f4meuH+Jnrh/h564f4mguX+Lorx/jKO+f4ykvn+MpL5/jKS9f42kvX+OpL1/jqO8f4uhu3+Kort/iqG6f4uivH+OpL5/jqW+f42lvX+No7p/jKK6f46kvX+Opb5/j6a+f5Cnv3+Qp79/j6a/f4+nv3+Ppr1/kae/f5KpwH+UqsB/cIGTf3iLnX+Sqb9/kqrAf5KrwX+TrMJ/lKzCf5Wtwn+VrcR/lq3Gf5Wtxn+Wr8p/kanCf4yiuX+HnrN/g5muf4Warn+InbJ/iZ+0f4War3+AlKh/g5itf5auxX+hvNR/obvTf6G703+gutJ/n7rTf6C603+gutN/oLvUf6C60n+gu9J/nrrSf5650n+gu9Z/or3Zf6K913+bs8x/lbDHf522yX+ZrLd/kqvAf6XB2X+lwNh/psLZf6TB2H+ivdN/o7zTf6W903+dtst/nbbNf5SswH96kJ9/nbbIf5+5zn+dt8x/nbfMf523zH+ctcl/m7XIf5u2yH+ctsl/nLbIf5y1yH+ctcl/m7XIf5qzx3+ascV/m7PHf5u0yH+bs8p/mrHHf5iwxX+Zscd/m7PJf5qzyX+as8p/m7TLf5u1yn+btcl/nbbKf5evw3+Fm65/ZnaDf3SGlH6FnKl9d46ffGx8h3+PpLR/i6Ctf4eap3+DlqN/gpSif4OVo3+Gmqh/iJyrf4WYqH9/kqN/e4+df3mNmn9/kqB/h5ysf4qgsn+Qprp/lKzAf5auw3+Ysch/mbHIf5iwx3+Yr8V/la3Df5Wtw3+VrcN/lK3Cf5Otwn+TrMF/k6vAf5OrwH+Wq8F/lazAf5WswH+UrMF/k6zCf5SswX+WrcN/lKzCf5KqwH+Tq8F/lazCf5SrwH+SqsB/kqnAf5KpwH+QqL9/jqe/f4+nv3+Npbx/kKW8f5CmvX+Pprx/j6e+f5CqwX+SqcF/j6jAf46owH+Pp8B/k6vDf5Wtxn+Wrsd/l67Hf5Wvx3+Wr8h/l6/Kf5iyzH+Zs81/mbLMf5qyzX+bs89/mrLNf5avy3+Vrsp/lq/Lf5Cnwn+RqMF/kajCf4+nwn+PpsF/j6bBf4+mwn+PpcJ/jaTBf42jwH+No79/jKO/f4ujvn+NpMB/jaTAf46lwX+Ala1/sdDufpKsxH6x0O1+gZevf4yivn+Mo79/i6O+f4uivn+Kn7d/g5emf4abtn+AlK5/gpewf4KXr39/lax/f5Orf32SqX97j6h/d4ukf3SIoX90iKB/doqif3WJoX9yhp5/cIScf2+DnH9vg51/cIOcf3CDnH9vg5t/cISbf3GFnX9xhZ5/c4eff3WJoH93i6N/eY2lf3qOp398kap/fpOtf3+Vrn+BlrB/g5iyf4OYsn+Cl7F/gpixf4KYsX+DmbB/hJuzf4Sbs3+EmrJ/hJuzf4edtX+Fm7N/hJuzf4abs3+EmrJ/g5mxf4Sasn+Fm7J/hZuyf4SasX+FmrJ/hJuxf4SasX+GmrF/hpqwf4WbsX+Fm7J/hZuyf4Wbsn+GnLN/hZqyf4Wbsn+GnLJ/iJ2wf4mes395jKB/YnOCf4edsX+InbJ/iqC1f4yitn+LoLR/jKO4f4mes397j6N/dIiaf32Rp3+HnLR/iqG4f4ykun+Lobh/jKK5f46lvX+Uq8F/mK/Gf5atxH+UrMN/kKi9f5Cpvn+Sq8F/kqrCf5Ssw3+Xr8d/mK/Gf5ivxn+XsMZ/mK/Hf5iux3+Xr8Z/mLDIf5mxyX+YsMd/kKe8f4+lvH+Zscp/iZygf5SswH+Lo7Z/nbXMf521zH+etct/m7PJf5qyx3+Xr8N/l6/Df5etxX+VrMJ/mbDCf2l6h3+Xr8J/lKu/f5WrwX+Tqr9/kam8f5KpvX+SqLx/kqm8f5GovH+RqLx/kqm9f5OqvX+Sqb1/kqi+f5Cnu3+Sqb1/jqW7f4qgtH+LoLV/iZ6zf4mfsH+HnbF/iJ6zf4eesn+Dl6t/domaf7TT83621/V9tdX0fGJ1gn6vy+h+anuMfabB0X6Hm6x/g5emf4KUpX98jZt/eoyZf3mLmH95iph/eYybf3mNnH94i5p/eo2cf32RoX9/k6J/hpuqf46kt3+SqL1/lKvCf5ivx3+Zssl/mbLIf5ewxn+VrcN/kqq/f4+mu3+No7d/i6G2f4uhtn+MorZ/jKK2f4yhtX+LobZ/jaG3f46iuH+Mord/i6G3f4uht3+Oo7h/i6K2f4uhtX+MobZ/i6G1f4yjtn+No7d/jaK3f4yht3+KoLZ/iaC2f4mftn+HnbV/h5y0f4qgt3+Lobh/i6C1f4ugtn+Oorp/jKO5f4uiun+KoLl/jKO7f46jvH+OpLx/j6e+f5Cov3+Pp79/jqa/f42lvX+Op75/kKjBf5Gown+RqcN/kqrDf5Sqxn+SqcR/kanEf5CnxH+Inbh/iJ22f4ietn+HnbV/iJy2f4ectn+HnbZ/h522f4edt3+Fm7Z/hJq1f4SZtX+DmLR/hZq1f4Sas3+EmbF/udr5fn2TpH5yhpV+nrvSfnqPpn+DmbJ/hJq0f4SZtH+DmLF/fpCdf4KXrn9/lKx/eo6lf3iMo394jKN/d4ujf3WJoH90h55/cYScf2+Dmn9tgZh/an2Uf2p+lX9sf5d/a36Vf2t+lH9qfZN/aHuRf2d6kX9pfJN/aX2Tf2p9k39rfpR/bICWf22Aln9vgph/coabf3SInn92iqB/d4uif3iMpH95jaV/e5Cnf32SqX99kap/fJCpf3ySqn9+k6p/fpOrf3+UrX9/lK1/f5Stf36UrH9+lKx/fZKqf3yRqn9+k6p/fZKpf32SqX98kad/fJGnf32SqH9+k6l/fZKpf3ySqH99kqh/fZKof32Rp399kaZ/fpKnf32Rp398kaZ/fZKmf3+Tp3+AlKd/f5Olf36Tp39+k6l/gJWqf3mMoH+62fp+c4aZf3+TqH9/k6h/gJSnf25/kn9zhZl/fJCmf4OZr3+Cl65/g5ivf4WasX+Gm7N/h520f4ietX+KoLd/jKK4f4yiuH+Morh/iqG3f4mgt3+Kobh/jqS7f5Kov3+UrMJ/lq7Ef5evxX+VrsN/k6vBf5SqwH+Tqb5/kKe6f5Kqv3+Sqr9/kKa6f4qgtH+KoLd/jqW8f4ugtH+JnKp/hJerf4ebs3+Ppbl/j6a7f4+mun+Pprp/kKa8f5ClvH+Ppbl/j6W4f46jtX+EmKl/bX+Of4CUpn+Gm69/iJ2yf4qgsn+JnrB/iJ2wf4ecsH+Fm65/h5yvf4mfsn+LobN/iZ+yf4qfsn9tfox/Y3WHfmFyh36fudd+bX+Qf3KFl39rfI9/sc/wfoSasH7E4f59lqzCfaK813201fp9tNDtfGmAlXyyz/J+q8blfbze7X1wgZF/bH6Mf2h6h39nd4N/yen/fsHh9n6+3fJ+vtzxfsPk/X5kdYJ/ZXaBf2t8iX9zhZN/domYf3+Son+Gm61/ip6yf4ugtX+Lobd/jaS7f4+ovn+RqcB/kam/f5Govn+NpLp/iZ+0f4ecsX+Gmq9/hpquf4WZrX+El6t/g5etf4WasH+Ema5/g5msf4OYrH+DmKx/gperf4OXqX+Emax/hJmtf4OYrH+DmKt/hJmsf4WYrX+DmKx/g5mtf4WbsH+HnLN/h5yzf4absn+Fm7J/hZuxf4WbsX+Gm7F/h5uyf4acsn+Fm7F/hpuzf4adtH+Jn7Z/iqG3f4qht3+Kobh/jKG5f4ietn+GnbZ/hp63f4mft3+Jn7h/iqC6f4qguX+Hnbh/h523f4edt3+Hnbd/eY6if3iMnn97j6F/f5Wof4GXrX+DmK9/hpu0f4WbtH+CmbJ/fpSuf3uQq396jql/eY6of3uQqn98k6t/eo+lf2JzhX+pxeJ+rsrnfmx+kX94jaR/eI2lf3mNpn95jKV/eIymf3SFjH95jKV/d4qhf3OGm39vgpd/boGXf26CmH9ugZh/bH+Vf2l8k39oe5F/aHuQf2Z4jX9kdox/ZHeNf2N1in9idIl/YXOIf2F0iH9idIp/YnSKf2J0in9jdot/ZXeMf2d5jn9oe49/aXyRf2t/k39ugZV/cIOYf3CEmX9yhpx/c4edf3WJnn92i59/eIyif3iMon95jqN/fJClf3yQpX97kKZ/e5Cmf3uPpn95jqZ/eY6lf3qOpX95jaV/eY2kf3iNo393jKJ/eI2if3eLoX93i6B/eIyhf3iMoX93i6B/eIyhf3eJnn91iJ1/dYidf3SHnH92iZ1/doqef3WIm391iJt/dYibf3SIm39zh5t/dIicf3OGmn9zhph/dIeaf2Fyg3+ryul+aHmLf7XU8n5uf5J/dYidf3aKn395jKJ/e4+kf3yRpn99kqh/f5Spf32TqH9+lKl/f5Opf4CWrH+Cl65/gZatf36Tqn91iZ5/aXuNf7na+H6gvtd+kajDfoOYsX5yhZx+an6TfmJ1in5db4R+W22AfqzP8H2szvJ9s9X6fbjZ/n252P59Y3WHfm+DlX6Al61+qby3fqvG4H6rxuB+dYeaf4KUqX+Gm7J/h520f4ees3+JnbF/ip+xf4idr3+Fmqx/gpeqf4KWqX92ipt/coWWf3OGln90hZZ/d4qaf3+SpH9/kaV/f5Omf4CUpn+BlKZ/gJSlf36So399kqN/f5Wkf4KYp396jJx/ttPufm+ClX6ivNB9sMzbfJ22xn2guc9+ZnaFf3SFl390hph/boCSf5q00H262/18rM3wfanC1nyvy+J+udbtfq7M4X6lw9h+nrnNfpWwwX6Qqrt+kau7fpm0xH6kv9J+qsbafq3K3H662Ox+xef/fmd4hn9wg5J/eo2ef36SpH+Blal/gpesf4KYrn+Cmq9/g5qvf4Sar3+GnLB/hZuxf4OZsH+FmrF/h5qxf4SYr3+Dl6x/gZSof3+Up399kqV/e4+gf3qOoH96jqB/fJGlf32SpH96jqB/fJCjf3yPo399kKR/fpGlf4CTpn99kaR/fJCjf32SpX9/lKd/f5Kmf36Spn+AlKd/gJWof3+UqX9/lKl/gJSqf4CTqn9/k6h/gJWqf4GVq39/lKp/gZarf4War3+HnLF/hJitf4CXrH+Al6x/gpmwf4Sas3+GmrJ/gpauf4GVrH+Blax/eo+lf3qPpH99kaV/fZGlf46w2X2UtuB9m7znfaHH831Ya4J+YnaMfm6CmX5/lax+kKnAfqvI5H5ldYZ/coOWf3mNon95jqV/d4yjf26Cl39oe45/boKYf3GFnH9xhZt/cIWaf3CEmX9wg5l/b4KZf22Al39re4Z/bX+Vf2t+lH9pe5F/ZniNf2d5jn9meY5/Z3mOf2h6j39ld4x/YnSJf2Jzh39hcod/Xm+Ef11ugn9cbYF/XG2Cf1ttgX9bbYF/XW6Cf1xugn9bboJ/W2+Df15xhH9idId/ZHaJf2V4in9neo1/aHuPf2p9kX9rf5N/boGUf3CDln9yhph/c4eZf3OHm390iJx/dYicf3iLnn94i59/eIugf3iMoX93jKB/eIugf3iLoH92ip5/dYicf3OHm39zhpt/cYWaf3CFmX9xhZl/cYWZf3CEmH9xhZh/c4aaf3SGmn9zhZl/cISXf26BlX9ugZR/cIOWf2+Ck39vgpR/bH6Qf2R1hn+93f5+uNj4fmJzg39pe41/a3yPf2t7jn+y0O9+ttXxfqG+2X53i6B+vd77fqzM635jdIV/boCSf2+ClH9xhJd/coWZf3GFmX9yhZp/cIKVf2V1hn+dt9J+dYmhfqPB6n2BnL99fZzBfYyv2X2iyvp9V2yFfmJ3lX5ecY1+WGqDfqjN+n2fw/B9lbbgfY6u1X2CocV9f5u7fXyYuX2AnL19fpm7fX+cv32HqMh9kLLVfcfj6H2y1Ol9nr/hfZOzzn2kw+d9ttj7fW+Bln6Opbx+udfxfnGDk399kaN/fJGjf3mNoH93ipx/d4qcf3eJm391iJp/d4iaf3CBkn/A4P5+bX6Qf3CBk39vgZJ/b4GRf3CCkn9xg5J/cIOSf3CCkn9xg5J/b4KQf26AkH9xhJR/boOSf7PS7n5oeYl+lKu9fYebq35jc4B/aHqKf2h6in+MpL19qMTWfGR0iXybts99l6/EfpGpvH6Hna1+e5CefneKln50iJR+c4eSfnGFkH52i5d+gZqnfoigr36NpbR+nbfKfq7L4H662fJ+Z3eGf25/kH9xg5R/c4aXf3SGmH92iJt/d4qdf3eKnX94ip1/eIudf3eLnn94jKF/eo6jf3yPpX98kKZ/fZGmf3yPpH94jJ9/dYeZf3GDlH9vg5N/bYCQf3yPoH7G5/t9uNz8fnGFln9zhpl/dYmcf3eKnX94i51/doqcf3WIm390h5p/dIaYf3SGmX90hpp/domcf3iLnn94i55/eYuff3iKnn93ip5/eYyhf3mNon94i6B/eIyhf3mNo396j6R/fJGlf3aJm39ldoN/rsvhfpWuxH52jKF+YHOGfqvQ832bveF9jq7SfYqpzn2KqM19iqnQfYqr1H1shKN9b4ilfXeSsX2AncF9j67UfaPD731cb4h+YneTfmN4ln5bb4x+ocX5fZS25H2Xtt19tdb9fXuQpX6VrMN+uNr7fml7jn9sf5Z/anyTf2l8kX9oe49/ZnmMf2V2i39idYh/Y3SAf2R0gn9hcoV/X2+Df11ugn9ecIN/X3CDf2BxhX9gcYV/X3CEf11ugX+32P1+ttf8frHR936v0PV+sND1fq/P9H6v0PZ+rtL4frDT+H6w0/V+rtHzfq/S9X601vt+udv/fl9wgX9hcYJ/YXOFf2J1h39leIp/Z3qNf2l7j39sfpF/b4GUf2+Dln9vhJZ/cISXf3CEmX9xhZp/c4SZf3KEmX9yhZl/c4aZf3SHmn90h5p/c4aZf3OGmn9zhZl/cYWYf2+Eln9vg5V/boKVf2yAk39rfpB/bH6Qf2p9jX9qfY5/anyOf2p9j39pfI1/anyOf2l7jX9oeot/Y3SDf6bE4H5icoN/YXGBf7rb+36qxud+nLbUfqzJ536nxeJ+Z3eKf2Z4iH9mdoh/s8/vfpm20X6w0e5+YnSFf2V4iX9leIp/ZXeJf2JygX+Qprl+lbTUfWR7lX1abop9Y3uafW6IqH1wiap9aICffVlthX2Sstd8dpCsfG+HoHyOqst7jajEe63I53tqfZR7jqjFepavznprfo97hJ+7eouoyXqBnLx6YHOHe5u40XtedYp7nr7je6XG73tieZB8oK2afYikxnyMrMx8boWffYOhvX2QstF9krLTfX+evX1xi6l9g568fV5ugH6QqL9+wd/7fmx8i39vf5F/bH6Pf2x+jn9rfIx/bH2Nf7TR736z0vJ+aHmJf2l7iX9oeoZ/ZniGf2Z4hn9md4V/ZXeFf2V2hX9mdoZ/ZneGf2V2hX9jdIR/ZXaGf2FygX+JoLZ+e5SpfY+muH1kdoR+lrLKe7bL43tsfIl9qMbhfazK6X1neIZ+Z3mDfr3e7n2/3u99wN/yfb3c7n272+x9w+X1fWd6g35sf4l+dIqXfoOdrn6SrL5+oLzRfrLR635hcYB/ZHaFf2d5iH9peol/aXuMf2p8jH9qfIx/a32Of2x9j39uf5F/boCSf26Ak39ugZV/b4KWf3KFmH9zhpl/cYSYf3CBl39vgJJ/bH6Pf2V3h3+Xr8N8cIKWe3iPoX5db4B/aXyNf2x+kH9sfpB/bH6Qf2x9kH9rfY5/bX+Qf22AkH9sfpB/a32Qf2t9kH9vgZJ/cIKTf2+BlH9vgZV/cYOYf3CDmX9sfpF/YXGBf5+60357kaZ+rtHzfYmmyX2Wttx9pMv0fV5yiX5keY9+YXeMfllsgH6ixOl9jq7RfX6cvH12kq99cIqmfW2FoX1qg599kajHenmSsHlpeY96anuZem2Bm3p2i6l6la/VemN0i3t4krJ7o8nze3SPr3yjx/N8aYKhfXqWuX1xjrB9YXyefWZ+nX10jKd93fz+faC4x3652vh+Xm+Df1tsgn+01v9+tNT7frXU9H7Q8/5+stP3frLT+X6uzvR+r9D0fq/Q9H6wz/R+sdL2frHS9n6x0PV+r8/0fq3N8n6qyu9+p8fsfqbG536mxed+pcbofqXH6X6kx+l+pMTlfqPD5H6kxud+qsvsfq/Q8n601fd+uNr8fl5vgX9gcYN/YnSFf2R2iH9meIp/Z3mLf2l7j39rfZF/bH+Uf3CDmH9zhpt/c4abf3SGm39xhJh/cIOWf3GDlX9wg5V/cIOUf3GDlH9wgpR/b4KUf26Bkn9sf5B/a36Pf2t9j39qfY5/an2Of2t9jn9oeop/ZniIf2V3iH9kdoZ/Y3WGf2N0hn9idIV/YXOEf5Wxy35hcYF/vuD/fr3f/X673Pl+u9r7frva+36WsMt+jqa/fqzM6n6syON+psTffqPD3n693v1+u9z+frLW8X6gvc9+gJajfpKpsX2Zrq58lK/Be1dogH2cwfB8d5K0fK/S/ntnf5x7qc71epa20XqfudJ6jaCxepSsv3qUrsF7ZniMepuxynqDl616X3CEemR3jHpgcYZ6coecepOy1Hlca4N6nbfgeafB53mvzvJ5Y3OKeomkvnp8kal6b4WreoSLbH10g5F6hZetepKpuHuBnLt7pMTgfLja+3yz2f58YHWOfWd7ln1me5d9Wm6JfaHI/Hxof5h9Y3SGfqW72H5fb4F/X2+Bf7jX+X5icoJ/utn1fqnH4H6nxd9+t9b0fr3g/H684Px+vd/9fr3f/H673Px+utv4frnb93631/d+tdX1frXW9n641/d+uNj3fr7e/H6fu9Z+X2+EfW18j3u72PV6h5iofXiNoX1pfI59q8rsfKzH3X2jwNJ9ob3MfZ65x32dt8Z9n7rIfaK9yn2ow9F9sNDffb/k+H1pfYp+dIqZfoqjtX6duM9+qcbhfrXU8X6/3/1+YHCAf7zc/n672/p+v9/9fr/e/X6/3v9+YnKCf2N0hH9ic4R/YnOEf2Z2h39neIl/Z3iKf2Z4i39peox/aHyOf2t9jX+ImaV9r87Ze5y3035ic4V/Y3SDf2R1hX9kdYV/ZHWGf2Z3iH9oeIp/aHmKf2h5i39meIp/ZXaHf2NzhH9jdIR/YnOEf2V1iH9jc4V/qsXlfniOpn6duNt9cIilfWN8mH12krR9hKLGfYmnyH1+mLV9YXeNfZGvy3xgd418q8/2e2+HpHt8mLZ7W2+Ee7PU/npyjat6qMXzeW5/mnqBlrV6c4elel9yjXqQqdJ5qsbyeZi04Xlcbop6XnCKepGw3HmXtN55W2yEeqXC8XmgueB5hpq4eZeo0HmryPl5rNX/epm633uAoMV8coiZfLTE+3q2ztF7eod5fczm3H2Cl59+mbPJfqC83n6hv+h+a36Af5y84n6dvN9+n73gfqLA436hwOJ+osDifqXE5n6mxOd+pcPmfqXD6H6kwuZ+osHkfp++4H6evN5+m7vcfpq5236ZuNt+mrnafpq52H6cu9p+nb7efqHA4X6mxud+psfofqvM7n611/h+u93+fl9wgX9idIV/ZniKf2h6jX9sfpF/boGUf3GFmH91iJx/d4qef3WIm39yhJl/b4KXf2+BlX9ugJN/bH6Rf2x/kX9ugJJ/bH6Rf2l8jX9pe4x/aHuLf2d7i39oeop/aHmJf2d4iH9meId/ZHWEf2R1hH9ic4N/YXODf2Fzgn9gcoF/YHGAf19wgH+UsMx+ttbzfrPU8n6z1PB+sdDsfqPB3n6VsM1+kKrGfl9wgn6YtM5+p8PifqrI5n6mxeF+mbTFfm+Agn7Q6uZ8iqOye2t+lXtebYR7qMXhem+AkHqLp716t9z+eWt1iXpjc4Z6bH2RerTW/HmSq8Z6mbPSeneJnHp9lKV6XnOBe1xvgnqmwNh6b4SWemV5jHpeb4N6stP3eb/b/XmFnbd5p8jseYOevHl+lrB5nbTRea3K5nledIZ6jKnDeZCsv3mzybp7p7aRfGx+i3qTsrx6d4mfeqC/3HpmeIl7f5ete32UpXx9k6R8oLrSfK3L6nxgcoN9qMv6fJa663yCo818YHSJfWByhX6XsM1+sNDufqvJ5X6uzep+sdHufqjG4H6bt9N+rszpfrDQ7X6x0O5+rs7ufq3P736vz+9+rs7xfq7O7n6syut+rMvqfqzL636ry+l+rcnqfrDT9H5+kql9eIyffGt8jH51iJx+YXKBfp+60n2cts19l67DfZSpun2Mo7F9iZ+tfYieq32Moq99j6a1fZSvwX2kxNl9vN/2fWp+jX59lKZ+i6S6fpaxyn6jwNp+q8nlfqvJ536ryeh+rszqfq7M6X6uzOl+r83rfrDN636qxuZ+rcvqfrnY9n6+3Pl+vNz5frra+X673f9+X3CBf2Nyg3+00OJ9u83Ee6TD335gcIF/vN3/frna+3673Pt+vN37frvb+n673P1+X3CAf19wgH9fcIF/X3CCf19wg39ic4Z/X26Af5avy35eb4J+Z3+bfVRpg31ieJV9Z4GffVxxin2Nqs18Y3aQfJOu0HtccIR7XnKFe4GevnqXt916bIOae46qxHuozPV6boSfe5Kz1nqCn8F6b46remN6lnpmfJl6d5Cwel52kXqRqs95hJe2eZCmxnmEnr15YnSNeqTE73mHoMN5eIineZCky3mOptF5gZvBeXqUs3mIqMl5boiqeZ/B53mlvel5nbPaeW+Ao3lzhpR6r9L9erzd+Hp9jKV7nq7Be77VxnvL4tl8bH6HftT3+36attR+lLDSfo+szn6Sr9B+k6/QfpWx0n6YtdZ+m7jafpq32X6atdh+mrbXfpq21n6XtNN+l7PTfpSy0X6UsdF+lLLTfpWz0n6Rr85+k7HPfpi2036buNd+osHffqbF5H6py+l+r8/ufrnZ+X5eb4B/YnSEf2d5iX9rfY9/bX+Sf3GDln91iZx/dYmdf3aKn396jaR/dYidf3SFm39yhZl/coWZf3GEln9vgpV/b4KUf2x/kX9tf5B/a32Nf2d6in9leYh/ZHeFf2R1hH9jdYN/Y3SDf2FzgX9hcoB/v+D+fr3e/H653fl+udz3frbX83601PF+r87qfoqjuH6TrsR+la/GfpGqwn6Ursp+nbnWfqTB3n6QqsV+cISafpu30H6EmKd+e4yFfbjRzHuFnsh6rs7yeoGXsXpdbIN6sMzqebja9nm+1v15rMjnebfZ9nlxiKF6udf6eWRyhHquyel5aHmPenuTq3pzhpt6g5iuenmRqXqs0vd5eI6jeq7P7Xmkwt15q873eWBzhnqfutd5hqC4eV1wgnqPtNF5iKrHeZCtzXmxz/d5W3CDenuVtXl4lq55Q1mIevD4tXxYfdV5coKTeq/P8HmOq8x5aXiKeoyqwXpfc4h7nLvcepu61HptgZB7xN3ve5esunyWscZ8ob3hfJi65Xx+n8h8dJK7fHGIo311i6B+mLTUfpq32n6cuNl+obzcfnuSrn6kweF+ob7ffp+83n6iwOB+boCSfq3I3n2MpL5+o8HifqTD436nxON+psPhfqPC4X6lw+R+dIiefaK81nxwhJl+fpStfmt/kn6wzel9oLjTfZuxyn2SqL19i6CxfYedrX2Gm6t9i6CwfZKpv32hu9R9vd35fWt+jX5ziJp+gZitfo+owH6ZtM1+n7vXfqG+3H6evNp+ob7cfqLA3X6hvtp+oL3YfqG+2n6jv91+obvcfqC82n6jwNp+o7/ZfqXC3H6lw95+psXifqnH4n5neop+wdXweo6qxX6w0vF+s9T2frPT9n6tzu1+qMflfqrJ5X6uzel+sM/tfrLR8H611fR+uNj3fr7d/n6oxOB+bH6SfmuBnH2fwvZ8Wm+LfVdpgn2OqtB8gJa0fJ641ntgc4Z7a36Se3KGnnuBl657hJq2enqPq3pxhJt6gJy3emyGn3qgvtt6boGZen+ev3pxiaJ6ZHeQemqBmnpqf5t6XnCLemh6lXqhwex5iqnOeXuWvHmFn8J5hZ/HeWJ2knqWrt55jKTOeWl9nXl3iq95iaLMeX6XvHl6kK95iJ7HeW+Dpnl/mrt5ZXSOeYacwnlwgaF5j6jJeYmewnmAmLB5fI+qeW+BnHmrxul5do2deqvFtHrk9rd+lqeSfn+Wqn6Enrx+g6C+foOfvH6Ho8F+iKK+foqkw36MpsZ+kavIfpGryn6Pqch+jajGfoqlxX6Kpsd+j6vKfpGuyn6Qrct+ka3Lfpazz36XtdJ+n73afqXF4n6oyeZ+r9DufrbZ9n694P5+YXODf2R2hn9peot/bX+Pf3CDlH9zhph/dYmcf3SInH93ip9/eIyhf3iKoH95jKF/fZClf36SpX96jJ9/eo2gf3KEln9ugZJ/bH+Pf2t9jX9qfIx/Z3qJf2d4iH9kd4Z/Y3WDf2FygH++3/x+vN35frna9n641/R+tNXwfrTU736vz+l+rMrkfqnI4n6oxuB+or/ZfqC8136hu9R+mrXOfpaxy36XsMt+eo6gfpClsX282/Z8oavLel5xh3pgcYR6mrLOeZ610HmUrsp5pMLheajJ6Xmw0fZ5sdr4eZm713mfweB5c4acerHT83mbvdp5lLPUeWBviHpkd416ttL4eWuBlnpXaYB6l7zfebHS+HmZrtF5laXIeanP93ms0fh5jajIeXCLpXlgeI56iKnHeYajxXmBoMB5nbzheaXF7Hlwiah5haPFeW+ElXqsuZB8m62Ve7XX+3mUttt5g53EeZiw2nmmxu55WWqCen6Zs3p3jaF6f5u6emyAmnqwx996kKjDen6Uq3t2iZx8fJOvfIqlyXx8mMJ8Z4KrfFVngH1whZ1+i6bHfo+qy36Iob1+hp65foulwH6CmLN+osPofXOKn36Sr8x+kazJfomivX6OqcV+kazLfp+83X6mxed+rc31fnWIon1sf5Z9fpSufpm0036Lor9+b4KZfmBvgH630vF9rsvofafE3H2fudF9l7HIfZayyX2hvdh9ttb0fWl9jn55j6N+g5qvfo2mvX6Urcd+lrDLfpizzn6Wsc1+kq3KfpOuyn6Wr8l+kqzHfo6pxX6Rq8h+lK7KfpKryH6Pp8N+jqbBfpSsxH6Uq8V+kKrFfpCrxn5ziZ1+dX6WenWMon6Zt9N+nb3XfqG/3X6iweF+osHhfqC+3H6eu9l+oL7cfqTB3X6mxOF+sMzmfoyku36Ur8p9krPhfKPG9Xyev+l8hKDAfKXI63uTr8p7eI2ke26DmnuPqcV6fZWveoWevHp3kq56fpWveq3Q/nmrzf55ZHiUeoOfwHpbcYp6e5Gteltqg3pthKF6e5azeldpgHpfc4t6ZHeReqfJ93mu0v55h6bLeYaexHmIocl5g5y+eZWz3Hlme5d6i6bSeZu65XlqgaF5cYOmeYCXv3lzia15boKheYKYvHlxhqh5fJe6eWl4l3lsf6B5ZXWSeW2BnXlzhaR5boCZeWd3jnlicYd5YXGFeZGp63igqXl+xtGOftvmn312gGx9kae5fXaMoH59lrF+e5Wvfn2Wsn6AmbR+hp66foihvX6LpMF+i6TBfoqkwH6Gob5+haC/foumxH6Oqsd+j6zJfpCsyX6Ws9B+m7rWfqLC3X6ox+N+r87qfrXW8n673fp+YHGAf2R1hX9oeYl/a3yMf25/j39xg5N/dYeYf3qNn39/k6Z/fpKlf4KWqX+BlKl/ip6yf4aarH+EmKl/iJytf4CUpX99kaN/eIudf3CCkn9sfo5/an2Mf2l6in9md4d/ZHeFf2N1gn/B5P5+v+L8frze+H621/F+sNDrfq7P6X6sy+V+qcfgfqfE3X6jwNd+nrrRfpq1zX6Ys8t+kq3DfpOrw36Npr1+c4aUfo6jpHySoMd5aXqPeoOgsHlvgZh5hp62eYOZsnmJnrp5iKO/eZ7A3Xmu1PV5q8/zea/V9nmOrct5mLfYeWFzh3qiveJ5kq/OeYyryXldcIR6sNL7eaG733lqgJR6oL/peZCsz3mqxux5gJSzeZSqy3mcwuV5o8fseY+nyXltgp15XXGHenaOq3miu+B5dIuqeY+sz3mmx+15epSzeY2rzXlfcoN6eYl5e8DIm3yuy+d5haXLeYKexXmLps95ocfxeZq15Xltgp56ZXmQenuQqnt1iqZ6sszvenCFn3pecYF6sdLtel9yhHt0iqB7kqrHe2F2jHxqg6d8YXymfIur2XytzPR9hJ6+foCZuH5baYB9ZHeUfLDP9X13kKp+l7PUfqbE6X5cbIF/XW6Ef19wh3+fu+J+YnSLf2V2j3+AlLF9nLjefZ243X5fcIZ/W2qAf5y43H57kax+cIScfneMpn6Al7N+fJKtfnWKpH50iqJ+eI+ofn+WsH6Gn7l+jqjCfpGqw36QqsN+jabAfoujvn6NpL9+jKXAfomivX6HoLp+h6C5foihu36Iobt+hZ22foSctX6FnLd+hZ23foefuH6Gn7h+fJCjfqjD3Hyju9N8rMfderHY/X2dvN19ZnaIfo2lvn6Lpr9+jajBfpKuzH6Sr89+mLPTfp231X6Ysct+aXuKfmB0iH18nMR8kbHcfIKeu3xhdop8f5mye36RqXtfdYl7ut//erDR73pecIF7fJCkemN1iHpneo96pcjweWd8lHqev+t5psf3eWN3knqGo8R6p8//eXKHoXpdb4l6mLzreWF3kHqrzf15YneReldqg3qgwe55j6rTeYmhyHmTqtN5mrHdeXmPsXmQrNR5X2+Ien6XvXmewOt5bISneWl7nHl7krl5gpvBeYCWuXmPqM95epG3eXWQsnlmdpV5a32beV9uiXlug555cIKeeW1/nHljc4t5Xm2BebLQ8Xg5PJN4lZ9tfqaxmXthe6V6cI6+eWN2iXptfYB8wdrnfHGDk354jqd+fpevfoaduH6Job1+iaG9foegvH6Gn7t+hZ+7foWgvX6JpMB+jKfDfpCtyX6UsMx+mLXRfp69136iwtx+qsnkfrHP6n631/F+u934fsHj/n5kdYR/aXqJf2x+jX9vgZF/cYOTf3WHl397jp5/e4+gf3+TpX+LnrF/j6S0f5SquX+Zr71/oLXCf5yxv3+Rp7Z/hpyqf4KWpX9zhZV/b4GQf21/jn9sfo1/aXuJf2l7iX9md4N/Y3SBf8Lk/n6/4Pl+udnyfrPS7H6uzuZ+qcjffqXC2H6hvdN+nrrOfpu3y36Zs8h+lK7DfpCovX6Ko7x+gJOifpKiqHymt995d46meWyCl3l4iKB5c4GXeXyRqXl6kat5fpOueYShvHmVttN5n8LieZm63Xmuz/R5iaTEeZKwz3mwz/N5mbPYeYuiw3mGnrx5sNL5eanM9HmfvOB5X3SGeqC/53mJocR5sMvyeWx/nHmRqMp5jq7QeZGx1HmSq815boGeeaPF7Hl5j6t5eIyseW6EoXmCnr95p8jueXeSsXmQrtB5lrrfeTlmp3mEjW19N1SUeWBzinqEocl5YHWNeneUrXpziKx6aoChepa04Hlje516d4+yeZSnx3prgJx6tdT6eYKbu3qRr856coifeqO96Xl5ibZ5aoCWenqVuHthd598Z4GsfIWi0Hxgcoh+mrbafoqmyn6rzfl+WGmAf1prgn9Za4F/WWuCf1tthH+at+B+XG2Df11whn+Ys9V+mK7FfImixX2PqMt+XG2Df7TS/n6nxOt+iqLBfnKHoX5zh6R+fZS3foKbvH59lrV+gJm4foahw36Tr9J+nrzgfqjG636pyOp+pMLifp262H6Tr81+i6XAfoSduH5/mLN+fpexfn+Xsn5+la5+fZSsfn2Tq358kqt+epCpfnqPqH54jaR+eI2mfmd4jn6Xs9d9hZ/Ae3iOqX11iqR+e5KsfmNvgn7O0vF9fZewfoKYtX6En7t+iqXBfo2mwH6x0vh9j7HbfHSPs3yFn758g521fKXG3nuescp7e5Cie6XN7Hqu2P96h6O6enOInXp6kKZ6o8DberPQ8Hmdutt5pMTqeaLB6nlecop6nL3oeabI9HlgdI16iabJeqLH93lugpx6XXKMeqjM/Hmmzf15XG6Jemh+nHpXaoN6osPveYmjynmUrNV5nr3peaXB8Hl7kbR5k6zWeZOlznl4jK95mrnjeXCGrHlne5p5e5S6eYahyHmDnL95mLHgeXaMtHlsh6Z5bX+beW+Cn3ldbYd5YnePeWB0jHl2i615YHGNeVttg3mmyu94FSmHeJGadH6wwJl9gY59fICYg3pgdoB5dYmceZuxyHlsgIF8d4qefn+WsH6Fnbd+jqXAfo+nwn6MpsF+iKK/foeiv36Gor9+iqbBfouown6Qrcd+lLHLfpi10H6fvtV+pMPdfqrK5H6x0ep+u9v0fsHj/X5hc4F/Y3WEf2d5iH9rfYx/bn+Qf3CCk390h5h/eYucf3mMnn97jqB/gZSmf4qbrn+KnrB/hpqrf4aaqn+Dl6Z/gZWlf3+Ton95jJt/coWTf3CCkH9ugI5/an2Kf2h7h39oeoZ/ZHWBf2JzgH9hc4B/wOL6frra836y0ux+rs3kfqvJ336mw9d+nbnNfpq2yH6XscR+kqy/foukt36DmrF+domRfsTb3XyqxON5Y3qMeWh6kXlyfo95boGXeW6AmHl7la95coymeXKEnXl9l7N5iabDeYyoyHmUrtJ5tNP8eYmjxHmPq8l5lbLOeYelwnl5j6x5e46ueaO/6Xmv0ft5oL3ieanQ9Hmeu+B5hJ2/eZ2223lneJR5c4SieYaewXmKp8p5jKXGeXeOq3mdwOV5cIiieXmRr3log595cIqoeZ6+43mCnsB5jarPeZa84HktP5N5iJFvfQw15nhba4N6lrbheWF6knqYtcl7cIame36axXqDmcR5ZHWUen6Zv3l+kbV5nbroeYufynl7lLR6c5CwelluhXpsf6V5ZHGReW1/qXmKqNt5bYOfenWPsntyi7l8iaztfGuBrX2FnsR+iqXMfqTF736kxO5+m7njfpm23X6at91+nbngfrDR/H6v0v1+jabJfl9ug31dbYJ+iaPFflprgH+y0Pt+qcjwfpOu0H5+lbR+d4ytfnmPtH5/l7x+fpe7foGavX6Jo8V+kq7Qfpq53H6kxOl+qMjufqjH636oxul+pMLkfpq3136Oqch+hZ67fnyTr353jqh+eI2mfnaKon5yhp5+b4Obfm2BmX5tgJh+a36Vfmp9kn5oe5B+aXqHfXCBi3xleI5+ZXmOfmd7kH5nfJJ+a4KafnGHn355kql+fpeufq3M7n2Cosl8cIuvfGB2kHySsMZ7hJqqe4mitnupzep6l7TNepGvzXpuhqB6mLLKeqnJ7XlebYJ6qMnzeWmBmHqEmrp5fZi5eZq85XmlyfZ5qM7/eZm65Xmev+d5o8nxeXSPr3qfwfF5XW+IelVrhHqqzPx5nsPxeVxwinpqgqF6ZHeReqbH9HmHpMp5nLvkeZSv1XmmyPh5iaPJeYaezHmFmsF5dYqweZSs2Xl7kLp5a3iZeX+TunmIo8l5gJm6eZ236nl0iq15dIqreX6Wu3l4iq15X22LeWJykHlmepl5cYeoeVtqhXlvfp55pcPzeJ+763gAAAAAAAC/dlBelHl3jLp4nr/neJa21Xift9l4aXqLepqwvXx9lKt+g5qyfomgun6LpL5+iqXAfoeivH6Ior5+i6bAfoynwX6NqcR+j6vGfpCuyn6Us89+nb3XfqXF3n6szOZ+tNPvfrra9n6+4f5+YnSCf2V4hn9peol/bH6Nf26AkH9wg5N/c4eXf3eJmn93ipx/eYudf3mMnn96jZ9/fI+gf36Ron97j55/e42df3mMnH92iJh/coWUf3CCkX9vgY9/bYCOf2l8in9qfYp/aHqHf2Z3hH9jdIJ/w+X/fr7g+H642vF+stLqfq3M5X6uzOJ+qMbbfqPA1X6dus1+lrLCfpGqvH6GnrB+eIuUfpGjnHxvf456a3qPeb7S9XhjcIJ5Z3iLeWZ7jnlkd415do+meXSLoXlndYx5dYugeXmTq3mCnrl5lbHOeZGpy3mAnLp5eZSweYeevXlyiKB5eJCreXKGo3mPqs15nLjfeZe23XmpxfB5ka3WeYCcwXmgv+h5aYGbeXKKp3l/lrV5h6fIeZaw1Hl0iqp5m8LieXCKpHmDoMJ5bIOheXKHo3mTsdl5krHceYeixnmJp8l5Q1+heYiTc31Qdd94oMn0eY+v23l4k7l5dJW+eWF3mXqZuOV5dIyxeaXG/Xl4i7F5e4+3eaG76nl1irR5o77reWZ3lHpXaoV6do60eWF0knlvhKd5ZHeaeYujzXlgdI56iaDOep68/HuCoeN8iqr5fIKdz32DnL9+lLHZfp696n6du+V+nrzjfqPC6H6jwut+psXufqrI8359kbJ9ZHWNfn6VtH6uzfZ+rsz1fqjG7H6at9t+jKbJfoWdv36EncB+iKHJfo2nzX6Qq89+k7DRfpSx1H6attt+nbrefpq43H6at9l+mbXXfpm12X6VsdR+lK/Rfo2mx36DnLt+fZWxfnSLpX5sgpp+aHuTfmZ4j35meJB+ZniPfmV2jH5idIt+XnCDfmd3jH1ecYR+XnGFfl5xhX5cboJ+XW+Efl5whX5idYh+nrvcfYupznxVb418gJyzfISjuHt/nbp6Y3mMemN7i3pyjaJ6d4qfeo6mxHmWsdt5mbrieV9zjHqLpcZ5mLrdeZi64Xlba4J6h52/eYmmzHmYved5ocXweZ644nmdueN5mLfgeZW13nl6lLp6o8r5eVpshHpabYp6VW2Dep/G83lofJV6c4qqemR3knpZboV6iqXHeaTK+XmUtd15p8v+eYegxnmAl8N5fJG2eWx/o3mPptF5fpO9eWZ1k3l+krh5gprBeXqRtHmhu+55boOneXSKrHmHosh5gZa9eWNykHlfbol5ZXmYeXGHqXmszP94cIGgeaPA7XiZtOV4nb7oeKvS/3iYsd55fpW/eJq44HiQrM54mLDUeGx8kHl7jpp6c4aVfoCWrH6Gnrd+i6W+fo6owX6Np79+iaW+foynv36PqsJ+lK/IfpazzH6Yt9B+nLzWfqPF3H6pyuJ+rs/pfrbX8n683vp+YXKBf2R2hX9pe4l/bH6Mf2+Aj39xgpF/c4WUf3WImH93ipp/dombf3iLnH94i5x/d4qcf3iLnH93iZp/doqZf3aJmH90h5d/c4aVf3KFlH9wg5F/cIKPf2x/jH9pfIl/aXuIf2d5hn9kd4N/YnSAf8Pl/X693/Z+t9nvfrDQ536ryuF+q8ndfqXD1n6hvtF+nbnLfpq1xn6UrL1+i6KxfqC2r32InKh6utfveKvC2nijt9l4YW6BeWZ2inltgZV5YXKHeXKKn3lzi6F5Xm2BeXSJn3l4kah5d5KreYOgvHl8lLJ5cYmleWyCnnl8ka55ZniSeXOKpXlofJd5iqXFeZu23Xmaud95n7nieYumzXmLpcl5nLjfeXOLp3mHoMN5fYureY+nyXmVqs55eo2ueaDH63lsf5t5lKvReXGJqXlwhqJ5q8/9eVhrhHp+l7p5gJy/eZ3E5Hnb6rx8tM28epvA5Xl+nMR5gp3GeXSRu3mjxf55jabReW6DqXmjw/t5bH+jeXWIr3mKoc15aHykeY2j0XmTp9x5k63keYGcy3lcbI15boCmeWd8onlofqV5fJnGeZWt4nmRp9p6jKbbe0lbiHyBoOd8j7b9fGV5lX6Xtd1+lrXefpi4336eveN+oL/lfqLA5H6kweh+dYinfWJ1i352i6Z+n7vgfp+94n6hvuR+nrvhfpOv0n6MqMp+jabIfpCqzH6SrtB+kq7RfpKuzn6TsNB+lrPUfpaz036TsNR+kazMfo6pyH6LpcR+iKPBfoagv36DnLt+gZm3fn+WtX53j6p+cYegfmd7kX5idIl+YXGFfl5vg36y1Pl9fI6nfXCDknyqv9V8udv7fJCpyH2wz/V9rMz4fa7P+H2Nqch9b4ekfIKk1nt7l618eI2bfKW/0nuJqMd5lbHVeXiMqnl6kq95i6zPeZey1nmcvuJ5oL/neZSv1XmivOd5i6bIeZm43nmLqdB5WGh/eoOYunmRrNV5nsDseZ3B6nmevOZ5o8PveZq65XmfwOx5hKDHelluiHpZbIV6aX+del52j3pfdY96Zn6XenuWuHpnfJp6aYCbeoukyHljdpF6n8HteZ/A8nmHncB5fZK6eXSIqXlkdZZ5ip7HeX2Tu3ljdY95gpa6eYidxnl8krd5o73weWh8n3l3jrB5lrPaeYugy3lmdJB5X22GeWp/nnltgqJ5osb1eG+DoHmsyfV4obXzeKHC5Xhhdot5eIuzeX2VuXiivOd4kKjQeIylyHiwy+14cYKbeYmfrX1+lKl+g5uxfomjun6Lpb1+i6W9foyowX6QrMV+lbLKfpe1zn6ZuNB+m7rSfpy81n6ixNx+qcvjfq7Q6X601/J+utz4fmBygH9kd4R/aXuIf2x+jH9vgY9/cYOSf3SGlX92iZh/eIuaf3eKm395jZ1/e46ef3iLnX92iZp/eYycf3eMm393i5t/doqZf3eKmH93iph/dYiUf3OFkn9vgpB/a36Mf2p9in9oe4d/ZXiEf2R3gn9jdIB/wOP4frvd8n6y0el+rs7lfq/P4n6nxNh+pMDTfp25y36btcZ+lq6+foyirX7K3tN8rLrmeIuhtXiQocR4o7fZeLjQ9nhoeIx5aXyQeWNxhXluhJh5b4ebeajH7Hhsf5V5b4WbeWyEm3l0j6p5cYqleWuBnHljd5F5boKdebHO/3hpfZd5YHONeYeiwXmMpcl5kq/UeZu03XmLpcx5hp+/eZGr0Hl7lLJ5k67VeXuOrXmJo8R5jabJeYOdvnmmzvZ5cIKheaW953l1jKx5eZKueVxyi3pqgJ16eZGxeXyZtHm+3fh5s72MfOH+zXqixOZ5eZW+eX+axXlwibF5jqjYeYqgy3lhdZp5U2SAemp8oXl2ibF5hJrGeW+CrHl0hrJ5i53ReYmj2HmCoNF5XGyReXCAqnlyi7d5d428eXSIuXl/ks55T16FenSPzXpvjN16aYDDe110pXyCod58dY20fYafwn6NqM1+iJ/AfpGs036Wsth+nLvhfm1/mn1idIt+coahfpiz1n6du99+n7vefpy43H6VsdR+jqnKfo2oyn6Qqst+lK/PfpSw0H6TsNF+j6zMfo2py36Ipcd+h6G/foSevX5+l7d+do6rfnuUsX56k7F+eZKwfnWNqn53jqp+dYyofnCFon5sgJt+aHuTfl5xiH6w0fl9v9nxe36Jk3u60Od6qrqye4yaknt+in16do6lfZy73H1cbYN9co22e5K32XtshZp7dIqbe526zHpecYN6lbLVeYajw3l8lbN5haDCeZq+4nlfcYh6X3OMepi43XmWsNV5lKvReZa333mVstt5iaPMeWBxiXqKn8J5lKvUeaPC7nmhxe15an+bemZ6lXpidpB6XG+HemJ9lXqVvuZ5jrTZeVZsgHpedI96U2mCemd/mXqCmr56d5K2eneTs3qRsNN5YXaRerDN/Xmcted5g5S2eYKUunlpfZl5YnGPeYmbwnmBl755YHWMeYCTt3mIm8R5c4iueZ+46nlidJZ5doyveZi23XmUq9l5ZXSQeV5uhXlqgaB5ZHeUeZzC7nhsgZ15Xm2FeaK/53hWZYB5dIWueXaGpHlzjKt4qsHveJCkz3iFnr94nrbReGZ0jHl/kpt8eI2ffn6Vqn6Hn7Z+iqW9fomjvX6NqMB+kq7Gfpm2zX6buNF+lrXOfp281H6dvNZ+oMHafqbJ4X6sz+h+sdTufrfZ9H5gcoB/ZnmGf2t9in9ugI5/cYSSf3OGlX93iZl/eYybf3qOnX99kaB/fpKgf32Qnn98jp9/eIydf3qOnX97j51/e5Cdf3qOm395jZp/eIuZf3aJln90h5N/cIOQf2+Bj39sgIx/aX2If2V4g39kdoB/wuX7frve8n652u9+stHnfq/O436wz+F+rMjafqfD1X6gvM1+mbPEfpeuvn6HnaZ+0+7wesDR6Hh1jaZ4hZi0eKS32Himvd94ZHOGeWByhXm0yvB4X3KEeWR5jHmWs9R4Z3mQeWp8knlugZl5doyoeWuEnnlrgZt5YXWOeWZ9lXmhvOd4a4CZeVxuiHl/mLp5iKTIeZa23Xmmw+55hKDHeYCauXmDnsB5eZSzeZu64nlwgJ55gpu8eZOw03mKqst5pMv0eW+JpnmlxOx5fJW1eXuVrXmaxPF5b4ekenWLqHl9kbF5o8TeeZGWb3y5xJd7rc7weZOz4nmFoc95bYOqeZCq1nmDmcN5VWiMeZu78HlufqV5e4+5eYSZx3lpe6Z5cYKseXyTwHltjLd5fp7LeVdoj3l0g7B5fpjJeX+UyXl5k8d5h57deZGp8XlVZJN6XXSwek5fiHtMXoJ7ka/ne36az3xPYIF9doaifYCDknxmdot+kKzQfpe03H5oeZN9W2yDfmZ4kX6CmbZ+b4GYfmV0i35tgJl+dIijfmFzi36rx/B9iqC/fYebuH1sfpd9Y3KJfbPS/XxoeZB9aXqUfXOIqX2Blal9cYCOfVtlg3yInsd8l67YfKG44XyzzvZ8YG2DfXSHon2cueJ9mLbffWx+l32BmLV9qMj2fWd4kX2To8V7oLC6e6e6uXzG29N6rcPje2d5kX2hyfV7b4ane3SPp3uWuMt6aH6Teo+synmguNF5do6qeYWhwnl9l7d5j7HRea7O+nmmyvF5bH+aem2An3qKp8l5lrPZeaXF7XlccIl6WGeAeo6m0Hmoxe95kajHeZSoz3mkwOx5W2+Dem+HpHprgp56aH2Yem2BnXpwjax6dZGzepaz2nqIpsd6dpa0eneXtnqOrc16nbffepWy3HqXtNp6fpa2eWp8mXqpyvp5hqTNeX2RtXl+lbl5YnWReWJ1lHl+lLl5fZW8eWN4l3l+lr95iKLLeWZ+nnmTst15WW2LeXSQtXmGpsl5j67aeWJ4lXlZbIV5b4SieWF1knmWtOJ4aXuWeWN3lXmixfh4nLjkeGqBpHlpfJx5e5K6eKDA7niNrNZ4fZa8eJCt03iuz+l4obDBemJzf353jaF+gJmtfoWetH6FnrZ+haC4foikvH6Uscd+nLrRfpy7036fv9Z+osLafqbH4H6t0Od+s9bvfrve+H7B5f9+Y3eDf2h7iX9tf4x/b4KPf3OFkn91h5R/doiWf3aJmH95jJt/e46cf3uPnX97j55/e4+df3yQnn97jp5/eo2cf3qNnH95jJp/eIqZf3aIl39yhZF/cYWQf26CjX9sgYx/a36Jf2h7h39leIR/Y3aCf2R2gn/C5f1+vd/3frTV63601OZ+sc/hfqzI2n6mwtJ+oLrKfpixv36QqLh+d4iOftPx3XiOpMR4eYiieHWMrXietNh4rMfseF9ugnm92P94n7fceK7W/Xhle5B5lKzPeGh/lnlidIx5aHuVeWF3kHlofph5aHyZeWJzkHloepZ5kq3XeG2CnHlecIh5gJi4eYWhxnmfvup5qsn1eX2UtXl9l7p5d5CueXGNqnmavuZ5ZnqVeZ233XmDm755jqbIeZTC5XlshaJ5obrjeYOfwHl0iaZ5jazTeWeAmHpwj695dJGteYWnvHmsu457kplsfL7f+3lyjLF5dZCteW+Eq3mSsN95gZ3FeVdtkHmevO55Y3SYeYum13mUrud5bn6seXaMtXl7jbp5f5bHeYWe1HlebZZ5c4e7eYKi3Hl5mM55fpvWeZmy+HmGnuV5jq77eUxdiHpfcKJ6hZ3XeldpintgcZV7VGKEfHB+nHx0fZN8xtX6e7jK73y5zvp8jJ7He2BpgXx4hZ58p7fUfJekw3yNmbV8oK3NfJmmxXyXpMJ8hpa0fIuZuXyQn8F8pLfcfJyv1HyVpct8labKfJKkx3x9i6x8mqKnfImSpnxeaYV8YG2IfF5phHxfaIJ8bHWNfF9ogHxjbIF8eYeqe5ir1HuPncN7cHyde32Lsntjb4d8bX6WfHeGoXtxh5p8mJ69er7S+HqZueF6Wm6Ee5+2z3q82vF5Y3iNeXqOpnl2iJt5iqbGeHmVsnmCnMB5dIqpeZS21nmYweJ5h6LIeWh+mnpieJF6fJa6eYur0nmq0P55XHCJel9zjXqEo8Z5kK/VeYmmynldcol6bIajenuWt3pxi6d6Z3yYemyDoHpqh6R6l73neavR/nmhwet5qsXxeWB1jXpccYd6V2qAeqnJ9XlWaoB6X3SKemBxh3lqf556rMv9eYmn0HmCl7p5fZW4eWFwjXlidJN5eZG0eXiUuXlrf595g5vEeY6q03lkfJp5lbXheVZohnl7lbt5fpq8eZOz4HlnfJt5XW+IeXGHpXlfco15ka/beGl8l3lrgqJ5p8f8eJu14XhqgKN5aHubeXuSvHijw/J4nb3oeIGawHiQq9d4nLjUeFt1p3ibtMd9fJGlfoObsH6Iord+iaO4foiiuX6NqcF+mLXLfqHA1n6jxNp+o8TafqPE236oyuF+r9Hpfrba83694fp+w+f/fmR2g39oeod/a32Kf26AjX9xgpF/dIaUf3aJl393i5l/eIuaf3qMm396jZx/eo6df3mNm395jZx/eo6df3mMnH96jpx/e46cf3qNmn94i5h/dYmVf3WJk39xhI9/boGMf2yAin9qfYh/aHuGf2V4g39kd4J/xOj+fsHj+X652u9+utrrfrfW5n6xzt1+qsbUfqO8zH6YsL5+j6ayfrjQ0300a753gZe0eH6Oo3huhpd4lK3OeKnG6nhdbIB5sc30eJm12Hiky/B4Y3qOeYuoyXhrf5V5aHqSeW6Bm3lmepJ5ZXiSeWl8mHlneZZ5aXyYeY2p0nhvhJ55WmuDeXmQrnl/mb15nr3oeaPA63lyhqd5epK0eXSLqHl1j655ncLseW6CnnmOp8x5gp3AeZm22XmVveF5b4emeZmz3Hl9mbp5cIOeeYaiynlrgpx6d5OzeXyWtHmBmLJ5d4Zxe7fEknxldId6bIWmeXCLs3lyiKl5mrTmeYOcxnlkeZ55l7HheVtqi3l1jLl5mLPseW5+rHl0irl5e5DBeYem2XmLr+R5YXOheX2Ty3mPsO55gqHceXyb2HlUY4h6kaz0eYWj63lRY416UWKOem+EuHqGoNl6VmWDe3aJrntibpB8gY6qfHeAl3x+h518hpGtfL/T/3upveN7hJKsfMDS83zE1fl8xdj9fGNsgH29zvV8scHlfJqszHyTosN8n6/TfKm74nyXqM18nKzSfJqqz3yTpMZ8hJCsfISKjXxyeo58aHORfGp2knxjbop8YmuHfGVthnytwPB7ssTve4qZwXu1yfl7n6/Ze5Kiy3uKmcR7hpW8e2dwi3uiwOl6b3+ZfGNtgHq2yfR6c4SeeqrK7Xm20/N4aXuNeZ6943iuzfN4oLnZeK/L93h0hZl6la7QeWZ8lXl2iqV5dY+seZy43nlZbYN6X3CIenuQsXmSrdJ5nr7leVhrgXqt0f95fpm7eZGu1Hmhv/B5WWmAeoSfxXmAmL15gJm3eWJ0kHmEm7x5mbnceZu64HmZueJ5rND8eZm55nmIp855j7HYeZa433mauOF5l7nieY+w1HltfZZ5Z3qYeldngHp7l755e4+xeYCYvHlicY95ZneXeXaOsXl5lLl5b4GieYSbxHmUsNp5YniWeZe35HlXaId5f5e9eXmRsnmXt+Z5bYCheWBwi3l0iah5YXSPeZOu23hoeZV5bYOjearI/XiZs954a4GkeX2Ttnl7k794oMHweKbH83iIocV4lLPYeJKzzniuxvZ4jaOzfYKZrH6IobV+jKa6fo+rvn6Pqb5+jKi/fpOxxn6bus5+oMHWfqPE2X6lx91+p8rgfq3P5n6z1+9+ut72fsDk+35idIB/ZniEf2h6hn9rfYp/boCPf3GDkX90hpR/doiWf3iKmX94i5l/eYyaf3qMnH95jZt/eYybf3qMm394i5l/eIuZf3iLmH93ipZ/domVf3aJlH91iJN/coWRf26CjX9tgIt/a32Hf2h7hX9ld4J/ZHaBf8Pn/H7A4vd+vN3xfrzb7H641ud+tNHgfq7K2H6kvsx+mbG/fpOqt359i5F9n7fceHqQp3iCkqx4c4qqeImhwHimw+Z4XW2AebXR+niWsdF4o8PneF9yhXmEob54bH+VeWN3jnlsgZp5Z3mReWBxinlqfJh5aXuXeWl7l3mNqNJ4an+ZeaC97Hh0iaZ5eJG0eZSz3HmVsdp5Z3mXeXCGp3lofJh5d46veZm55Xlkd5N5jqbNeYWhx3mXuN55nb7leXWNrXmhvuh5fJi6eXCFnXmCnsd5aYCbenWRrnl/m7x5fZivebTGrHrGz5V8ocXleXGMsnl1jrF5bIKleaTA83mLpdB5boaseaXC9HlUYoF5aH2neZ6583lyg7J5d4/AeXqPw3mMreZ5kLjyeXCHuHmGoNl5mLz7eYio5Hl6nN55UGCHepSw+nmOqfN5V2iUel5xoHpjd6t6b4S8eoui23pjdZl7VmKEfJOjyXyQnb98kJu2fI6buXyyxfR7oa/LfJuqyXxkbIB9vs72fLrK8Xy7y/V8vs33fLC+5XycrNB8na3SfKCw13yrveZ8marQfJus03ydr9V8na7SfIKNq3yOlJl8fYabfG15l3xtepZ8Y2+LfGNsiXxhaYV8XWiCfLbK+HuWp9N7s8b5e6m76XupvOp7kqHPe2Jsi3t+kbN7ysn4e6jQ6H1rdJN6j57DenJ+mnmpweZ4b3+feI+lxXisyPB4rMjveJqz0nh9kbJ4fJe5eJey2niMrdV4XGyEeW6Dn3mYs9d5hqTFeanH8Xl5i6t5gZe4eYymyXmqzPN5nr3neXyUt3mRq9R5j6fPeVdpgnlyhp95eI6qeXeNqnlvg6B5d46teYOfv3mPqc15kbDWeZO13HmJqtJ5g53AeZGy2HmbveR5ka/TeZW24HmQsNJ5coOdeWJ0kXqrzP55c4+zeXyQsnmAl7x5YnSSeWV5mHlyiKp5eI+zeXCDpHmFncd5nLfkeWd6m3mVs+B5U2OBeX6Vu3lyiKh5l7noeW6Co3lgcYx5comoeWF1kXmTsN14ZHaQeWh8m3lWZYB5m7XheGF4mHmQqs95g5zLeKLC83ilxfB4jKXIeJmw3XiQrMl4ZG+GeYKVn32Em6x+i6S4fo6ovH6TrcB+kq3Bfo6swn6Ussd+nb3RfqDB1H6kxdl+psfcfqnL4H6tz+V+sdTrfrbZ8X673/d+v+P8fmR3g39oeoZ/a32Jf25/i39wgo5/c4WRf3SGk390hpR/eoyaf36Rn397jZx/eo2cf3uMnH97jJx/eo2bf3iLmX93iZh/dIeWf3OGlH9yhJF/cYOPf2+Cjn9ugYx/bH+Kf2t+iH9pe4V/ZneCf2N1gH/A4/l+u93yfrvb8H672ut+t9TkfrTQ336tyNZ+orzLfpqxv36Uqrh+jp6qfHKAknl2iqh4iJi0eHiPqniEmLZ4pL7geF9tgXlhboR5ma7ReKG43nhhb4R5gZm5eGyBmHlacYZ5Z4CYeWN3j3lcbIR5a32ZeWd4lHlneJN5iaXOeGd6lXmOqdZ4bYGbeXKLrHmHpcx5i6nPeWBzkHltgqF5Y3SQeX2UtnmWtuN5ZHWTeYifx3mFocp5l7rjeZ264nl2jq55osLseXyZu3l2jKN5coy0eWB1kHpshZ95h6bBeYGdxHmBpMp54vGrfFl7wHltiK95coareWuCqHlXaIF6jKrUeYakznmkxfh5Xm2NeWN4oHlUY4B6kKTYeW2GsXltgLJ5jarpeU1egXqGn+F5lLD3eUteg3qOsfl5R1qAelRlj3pRX4d6TVqBellpl3pid6p6a4O9enSMy3qFnt56XnKie5ex8Hugsd58prTZfJ2qzXyKl7l8pbTbe5ijw3yVosV8Y2qAfbrH8Xy7yPV8t8XzfLbG83ywv+t8obDZfJys1nybq9V8pbXhfJmq03yituF8nK7XfJenzXx8h6x8hIuVfIGLonxzgJ58coCdfGt2lXxocpB8YWqGfGVxjXxpdI18qbrre15ng3y0x/h7orLie4yax3t+jK97lqnQe4abs3ubuMt8mrDSep2r13qrv/N4eJCxeH2UuHiEkrN4lKnQeH2StXiAlLJ4b4WeeH6Ys3ixyvV4epCveWF2kHlthKF5o8HleYSeu3mTsth5eIuqeYScvXmNp8x5ob/keY+q0nmIoMV5la3ZeY2iy3ljdI95b4WheXeVuXmRqs15jqnMeZm43XmSr9R5nbzneaDD7HmKq855gJ6+eYCWtnl8mLp5p8vyeXiUs3mYu+h5fZu6eX+Tr3lYaoN6XG6IemuBoXl8kbR5g53EeWt+nnlofJt5cYaoeXOIrHlwg6F5g57HeZu65Hlth6h5k7DceaO+9nh7krp5bYGgeZu77XlxhaV5YXONeW2GpnlccIp5k7TheGV5lHlnfZt5VmuEeZ676Xhbaoh5gZe/eYqlzXinxfF4qMbyeI6q03iSsNx4mazPeG+InXlreoJ7gpipfoujt36Mpbl+ka3AfpGtwn6OrMF+lLLGfp28zn6fv9F+oMDTfqPE2H6mxtt+q83jfrLV6n663PR+veD6fsHm/35meIR/aXuIf21/jH9xg5B/c4aSf3SGlH9zhpV/dYeWf3aIl394ipl/eo2bf3uOm398kJ1/fI+df3yOnH97jZt/eIqZf3OGlX9zhpV/c4aTf3GFkX9xhY9/b4OMf2yAin9qfYd/aXyFf2V5gX9jdX9/xuj8fsHk9X6+4PF+vt7ufrza6H641eJ+rsnWfqG8yX6Xr8B+j6OtfqK2u3tjc4F5bIKaeI6nxHiBmrN4gpWxeJ2z1Xi41f14X26DeZKnxniet9h4YW+CeYKTsnhtgJd5rM3zeGp/lHlZbIF5W2uEeWJ0j3loe5d5XW6GeYylznhjdY95h6DGeGZ4knl1iq15hZzBeZCsz3lYaYJ5bIKgeWN1kXmCmb95nrvreV9vjnmIn8R5fZe6eZa233mcuuN5g53BeZ+/5nmAncN5fZKzeXGLrXlYboR6b4SfeYOiyHmMp8x5AAC1d4iQaX0nQpB5b4yueXCHrnllgKB5oL7ueXyYwnmEoMt5k63beVxqinlhd555UmOAeoCUyHlpeaR5ZnekeYqj5HlTZpF6mbL+eVJji3pTZpB6UGSPelFok3pbcqJ6WmyZelRmk3pkea16Z32zeneQz3p6ltl6g5zlemh8rXt1i8Z7gI64fIyZvnyCj618bHaVfISOt3tqco58c32cfImVunyZpM58q7bkfJ+r2Hysuuh8o7LdfKW04XybqdV8m6rXfJ6v23ycqtZ8qbnofKO033yOn8d8fYitfIySnXx/iqB8e4mpfHiFpHxqdZN8a3WUfGVui3xrdpJ8X2qEfK6/73tfaYN8s8b4e52t3HuTodF7hJS9e4GRt3ucq956qMzifHiBp3qcrdh6jKPQeHOGn3h0hqp4bnuPeJu23HdhdIt4doymeJ2+4nikye94bYSdeXeQrnlld5R5eJGyeYacv3l9lLR5jKnNeXWKq3l0jah5gZW1eaG643l6krB5fZa1eZiz3HmJncR5ZHGMeXmNqHl7kbN5karOeY6pzXmivuV5jqjLeaPJ9HmTtNt5jKjOeYihxXl+lbJ5eY2seanL9Xl0h6Z5kbLYeXOMqHl3jat5o8DteVtthnpjd5V5e46xeYOcwXlrfZx5ZXmWeWuAoHlwh6l5boGgeYCaxHmYuOF5coyueZCq13mivPN4gJnAeWd8mnmVsuB5cYSjeWF0jXlrhaN5X3CJeZ+66Hhmd5F5an6ZeWF0j3mtyPl4YHKQeZKu13mLpc14o77qeKrH83iPqdN4lrPfeJuw0nhyhZp5zuTzeoWaq36Mo7Z+jKO3fo+pvH6Pqr5+jam9fo+sv36Wtcd+nLzOfqDA036mx9t+q8zhfq/R5n6z1ut+t9ryfr7h+35hc4B/ZXeDf2h7h39sfot/b4KPf3KEkX90h5V/dYiXf3eJmH94iph/eoyaf3yPnX9+kZ5/fpGef32Qnn99kJ5/fJCcf3mNmn92iZd/dIeVf3KGk39xhZF/c4WQf3KFjn9vgot/bH6If2p8hn9neYN/ZXeBf8jr/n7C5fZ+vd/vfrna6X631eN+s9DcfqrG0n6fucd+mLDAfoqepH6DmJp6qcLeeG+CnHiSqcd4gJWveICTrniOocF4sMrxeLbS+niOoL94nLTVeL3Z/niBkrF4aHqQeabG7HhmeY55rdH5eFxshXldcIl5ZHiSeVxuhnmPqtN4Y3WQeYScwnhmdpB5d4+xeYOcwHmOqs15pML1eGqAnHlrf5p5g5q+eZe04Xleb415iKDFeXeRtHmau+R5n73oeYOew3mjw+x5hKPIeYWdv3lrhKZ5XHKJenCHoXmMqst5jKbLeQAA6XeHkWp9CTXxeHaRrnl2jbR5a4KjeZ2563mJpdN5haDMeY+n1nlbaId5ZHifeaDA+HlldqJ5bH6qeWJ0onmYt/x5XnWjek1fh3pVZ5N6Wm+eelZunnpcc6N6Zn6yemV5q3pheKt6b4rDenWRzHqIput6g6Hpeoih53pSZY17UWaVe2Ftjnxte5x8aHWTfGBqiHx+iLR7aHCMfHF5mHx4gaF8d36ffIuUvHyZo858oa3afKSy3nymteF8m6nVfJ6t2nyer9p8nKvXfJem03ycrNZ8lKLLfHuHrHyIj5p8gYuifIKPsXx6h6Z8bXiXfG13lnxncI18aHGNfF5ogXyuvu97XmaBfLrO/XuZqdR7pbTke4qZwnuDk7p7k57RenOLmH1tdp56majWen6Rv3hzgZp4prvvd6W87Hd+kK94lKzQeJaw1niz0fx4q8r3eHGFonmDmbt5kanNeZay1nlidJB5douoeYujx3mHm755epOueXqNrHmgt955c4ekeYKau3mbuON5jKDGeWh2kHlmeZF5e5GyeZGqzXmOqMx5mLLYeYWdv3ms0f55krLZeZKu03mHn8F5hZ26eXuQsHlcboR6b4GfeY6s0nl3j6t5gJa0eZav2nldb4p6YnWTeYCUt3l/mLx5anyaeWd6l3lkeZh5dIuveXGFpnmHos15ka/ZeXqTt3mPqdV5pcD2eIGawnleco55iaXQeXGEo3lld5J5bYameWFwi3mnwfF4YHGKeWd6lHlpfJl5q8f5eFlqiHmMp9B5iqTMeJ255Hiwzft4kKvUeJe03Xicutp4ZXSKeWRzgXqBlqZ+i6K1foykuH6Qqb1+kq3AfpKvw36UssZ+mbnLfp2+0X6gwdR+o8TYfqbI236pyt9+rtHmfrPW7X652vR+wOP7fmR2gn9meIR/anyJf26AjX9xg49/c4WTf3SGlX95i5l/e42bf32Qnn9+kZ9/gJOhf4GUoX9/kqB/f5Gff32Rn397jp1/eIuaf3aJl390iJV/c4eTf3OHkX9yhpB/cIWOf2+Ci39sf4l/aX2Hf2h7hH9ld4F/xOf6fr3g8n642ep+s9Ljfq7L3H6nw9J+nbfGfpevvn5+kJZ+hZmjeaC30nhrfpd4k6rIeHyQqnh9kap4gpWyeK3H7Hioxup4ipu5eJmw0nioxOd4cYSheGF0iXmhweh4ZHeNebHW/Hivz/54W26HeWV5k3ldb4d5mrfieGN1j3mEnMJ4Y3SOeXaNrHmDm755nbvheV9wjXl0i6h5c4mleYKZvXmVst55Xm+PeZGp0Xl4krh5pcfzeZ++6XmDnsR5osTueYmpz3mHpMZ5a4OleVpvhnp4j6t5lbLTeZi05HkAHql4jpl3fQAAj3h1jrh5fZbBeW6FrHmatud5W2yGeoSgzHmTrNt5ZnWWeWV7o3mTtOl5YHKbeX2TxHlthLd5W3CYel54qHpKYox6X3mqemJ9sHpZdqh6YnqtenaQy3p1jsd6dZPPeoOm5XqIq+56S12De4Kg6nqQr/h6SmCHe1t0pXtkcpR8c4KifHaAoXxtdZB8lKTQe3N6m3x4f6F8e4WmfHZ+n3x6gaV8eoKnfJahzHyptuN8qbbkfJ+t2nygsN18orLffJqr13yer918m6vVfJmo03yCjrV8lpymfImUqXyDkLJ8eYalfGx3lXxrdZR8Zm+MfGVuinxfaYN8sMDxe1xlgHxdaIB8jJvGe5CcyXuAi7J7eomse3Z+qHpziZd9ZmyVepao0nppf6Z4psTqd15viXhoeJZ4oLndeIyozHioyPV4Y3KMeVhngHl+krJ5hJq+eYukx3lvhqZ5YXOPeYCYtXmQpcp5fpCxeW6Gn3l6kK55mLDSeW+AnHl9krR5qsr6eYebwXmxyvp4ZnqSeXeNrnmEm715hJ7AeZax1XmCmrt5V2uCeoioz3mTr9V5iaHEeYGatnl6kK95YHSLemV3lHmNq9F5fZazeZCoyXmZtN95XnGNemZ5mHmMosd5hJ/EeXCDo3lxhaV5a4CheXOKr3l6kbR5mLbleYekzHl8lLd5jqrVeZ+773h9lLt5YHKOeYKeyXlxhKV5Z3mXeW2EqHlgco55pcX4eFhqg3lhdI55ZX2beVdngXlhcpN5psDveYmjy3iatuF4W2uCeZGs1niSqtF4mL3ceGJxinl8ipt6hZqqfo6luH6Npbl+kqy/fpOwwn6RsMJ+lbTHfpq6zH6dv9J+ocLVfqTF2X6oyt1+q8zifq/S6H612e9+v+H6fmJ0gH9ld4N/aHmGf2x+i39wgo5/c4WRf3WHk390hpV/d4mYf3qMm398j51/fZCff36RoH+Ak6F/f5Ggf3+SoH99kaB/fI+ef3uPnX96jpt/eY2af3iMmH92ipV/coaSf3GFkH9xhI1/bYCKf2t+h39pe4R/ZHaAf8Pm+X6+4fN+utvufrTS5n6tytx+p8PTfp65yH6Wrrx+doaLfl5x43eRqMJ4coiieJu003h4jaZ4e5CoeICTr3ixzvF4n77geIOUsXiWrc54osDheHGGo3hecIR5nLrieF1uhHmqy/B4mrfieFhpgnlnepR5W2yDeaK96Xhgcox5h6DHeGJ0jXl2iqd5hJq8eanJ8XltgaJ5f5i4eYWdvXmEnMF5nbrpeWR2mHmfueZ5gJvEeVlrg3qkxvB5iqjPeajL9nmVtt95iKrMeXCJrHmmy/h5epCteZe23XmYuOV5RFOIeXiBX312ibx5fZu+eY2s13lzjrZ5lrHfeYqo0nmDn8h5iaDLeVdpinmUtOd5iq/keWV8pnmRrOF5iabheWN6pXpmg7Z6VHGdem+Sx3p1mNB6ZYO6emyHvXqHped6haTieoy0+HpNZYl7TGOIe0pghntJXIR7UmeRe1hyoHt8m9h7fZG5fKGy3XyaqtB8eIKxfFtWk3tzdpV8iI2wfH+Iqnx/h6p8gYmsfHd+onx7hKt8iZS8fKez4nyisd98o7TjfKS043ybrtl8mKvWfJ2v2HyZqtN8iZW8fKOpsXyKlah8hpS0fH2JqnxteJd8bXeWfGlxj3xjbYh8Ym2HfLHD9Huyxvp7XmmBfIqYwXuAirF7kZ/OeoKTtnqyv/R5nbvMfGhulXleaYJ6ZHWSeHF/mHhsfKF4Z3mUeImivniNqsp4W2yCeWJ0jnlecYt5do6teXOLrXl3jq15cIaleWp9nHmGocJ5fI+xeXiKqnlqg5x5gZq4eY2ox3lxgp55e46xeVpqhHqRps95WmeAeXaLpnl7kbN5f5e4eXWPr3mRrdF5gJi4eVZrgXqHqdB5l7XdeY2nzXl+lrN5epKxeVpuhHpmeJV5ja3UeYCauHmTrM95mrbjeV9xjnpsgqF5gp7CeY+u2Hl0iax5f5W6eWh8nnl3jLB5fZW9eZa35nl+krh5gpnAeYmo1Hmdt+t4eZG1eVxyjHmGoMZ5coiseWyBo3l0iax5YXOOeavK+niyzv14ZHKPeWl/mnmnyP14XHGMeZuz4nmCn8Z4lbTfeFxthHmSsdl4kbDUeKe65HhcaYB5bHOGeYGUon6Pp7l+j6a7fpSvwn6Ws8Z+lbPGfpe2yX6dvdB+osPWfqTH2X6nyt1+q83hfrDS53601+5+t9zzfr7k+X5jdYF/Z3iEf2t8iH9vgI1/coSQf3SGk390h5V/dYeVf3WIl395i5p/eo2cf3yPn3+BlKF/gJOhf3+ToX9/kqJ/fpGgf3qOnX97jp1/eIubf3aJmX92iph/dYmWf3GFkn9wg49/bYCMf2t+iX9oe4Z/ZHaCf8Pn/H7D5vl+v+Dzfrra636x0ON+q8nbfqfD1H6gu8p+mLC/fm59gn4AAAAAlarGeHuQq3ikvN14eouoeHqQqHiHnbp4uNP3eJu21XiCk7J4lbTVeK3N8Xh9iap4YXOGeZi84Hiv1f14osDmeI6s1HhZa4J5ZXqTeaXL+HilxPR4W2iBeZix3nhpe5R5cYeleYelyHlhdIp6boKjeYGZvHmLosR5hKDDeZ3F83lofp95q8f2eYSex3lec416VmeAepW13HmgxfJ5o838eZ7G9Hl3kbh5osz4eXaPrXmevd55jK3XeaXD2Hm7xpV84fvWeoely3mKqdZ5epS9eY6u2Xl+m8R5hKHNeYyp1XlldpZ5aHuheZm17nlpgax5nr35eZW5/nlmgLJ6f6DfenCQzXqMtPh6g6zrenOZ0Xp5nN56lLD5epK3/XpUaZR7aYKwe3GLunt6ls97Z4C4eztKg3sWN5x6VmyRfKW70X2uxtd+oLrLf36TpYCpyOmAor7YgLDN336Kkrh8kZvAfJCYwHyBg6p8gYmwfHiAo3yHkrh8l6TQfKe153ysu+18oK7efKGw4Hyjs+B8oLHdfI6awXyqtb18i5WpfIuavHyEkrR8c36ffHN8nXxueJZ8aXKNfGpzjXy4yfx7XGWBfGRuiHyLmsR7eoaqe5qq1nmFlr15jZe9eZmm0Hhue5d5fYaoeIyn33doe5h4cH6ieG1/m3iClbZ4la7VeGN1jnlld5J5aoSfeXCJqHl8lrx5aoCgeXiPsHluhaV5mrbeeX6VuXmbt995eIyreYmcvnmTr9d5b4KfeXmQsXlbbol6n7fieV1riHmBkrR5fpW7eXeNq3lwhqZ5l7HZeX2UtHlWaIB6kLDbeZy75XmKpcp5gJq6eW+GpXms0fx5YHSPeY6y13mBnLx5k6zReaC87XlecI16dYyseYmnzHmbvOh5dYqueYObwHlnfJ55douveYKbxHmjxvZ5dYmteYCXvXmLq9d5nbjqeHiQtHlbb4p5fJW6eXaMsXlxhqp5dImseV9yjnmszv14rM/8eF5wjHlpgJt5WmyIeWV7mHmIoM15e5S7eI6q1HhaaYB5kq3VeJax4Hiivul4rcjyeJKdxnd8j5t+kaq7fpKsv36Xs8Z+mrbJfp27zX6gv9F+pMXXfqrL3H6uz+F+rc/hfqvO4H6y1eh+ttnvfrnc9H6+4/t+YnSAf2Z4hH9qfIh/boCMf3GDkH9yhJJ/dIaVf3WHln93iZl/e42df32Pnn9+kaB/gJOhf4CToX9/kqF/f5Khf36RoH98j55/e46df3mMm393ipl/dYiWf3GFkn9tgo9/boGOf2t+in9qfYh/aHuGf2N2gX/F6v9+wuX5fr3f8X622Ot+sNDkfqrH2n6nw9R+obzLfpqxwX7F4Od9AACLdqG203h6kKt4qMDheH+QrXiBl7B4hpq4eLnS9niVrMp4h5OxeJ211niqyOl4eoypeF1sgHmgwed4q8z0eKbB6XiRq9R4W2uDeWl9l3moy/l4rc7+eFlngHmow/J4cYSeeXyTs3mYud95bIGZenaNrnmIosd5k6vQeYOcwXmdwO55a4KleVhnf3qLp9N5ZXuXel1uinqWtt95qcz8eaDF9Hmbvut5doyzeVlthXp8lLV5ocjyeZO33Hmfu955hY5wfMrZsHuryu55m7nseYSi0HmUteJ5haPNeYqp1XmWtOJ5bIGieXWMtHmevvl5c4++eV1ymXpdd6N6TWCCe09ljHuEqfB6TmWLe1Fpj3uOuv56krj5eldrlHtVbZt7Y3uve6DI2HyYwNR9pdLmfp3A1H9/ma2Aw+H7gIuhsIHD4/6BfpOmgp+71IKry+2CjKvQgmN4k4J+lbGBsMvif46VtnyptuJ8jZG+fIyUu3yAh618goqufHqDqHyTn8x8ssH0fK297Xyquup8rb7qfKGx3HyQm8N8srvDfI6Yq3yKmbx8gY+wfHB7mnxye5t8b3iWfGx1knxqc498YGiDfF9ohHxncIx8kZ/Le4aSvXtoco97bHWQenaHpnhvfJh4aniZeLbA93hZZYZ4YnOSeGx+pHhzhKJ4gpa3eJav1nhdboZ5bH+ceW2Go3lziqt5hJ/IeX6XvHl0i615fpW6eaXC7XmHpMt5Y3WMeoKbvXmFnsF5lLDZeXGFo3l6kLJ5XnGNerPP/XlrfZt5fpCweXySt3lrgp95do6weY2mzHl6kK95Wm6Hepi653mfwOx5jqvTeYafwnlqgJ15q8/6eWN4lXmKrNJ5dY+veZKs0XmbuOd5XXCMeneOr3mNqtB5qcv5eXiOtHmHocl5aoCjeXGGqXmHocx5V2mCenGFqXmDnMJ5j67ceaG77nh6krV5XHKNeXWNsnl5kLV5dYyweXiPs3lkd5N5WGmBeazO+3hcb4p5a4CceV1ui3luhaV5g5rIeX+Xv3iPrNZ4WWmAeZGr03iSqdp4nsDreJ286HgAAAAAd4iUfpCpu36UrsB+l7PFfpq2yX6gvtF+pcTXfqbH2X6rzd9+r9Difq/R436u0uR+tNfqfrjb8H673vV+wub9fmJ0gH9meIN/anyHf26AjH9xg49/c4WSf3WHlX93iZd/eYuaf3uMm399j55/gZSif4KUon+BlKJ/gJOif4CTon9+kaB/fI+ef3uOnH96jZt/eIyaf3WJln90h5N/b4OQf2+Cjn9tgIt/bH+Jf2p9h39ld4F/ZXeAf8fq/H7D5vd+u97ufrTV5H6wzt1+rcnXfqS/zX6ZsL9+rcbIfUJXtHeovN14epCseLLM7niMnLl4iJy2eIaYtXi5zvF4jqG9eI2cuHiitdR4n7fVeHWJoniwy/F4oL/ieK/Q9nipxOx4kajSeF1thXlpfJZ5rM78eFpqgXmtyPd4tM//eHaJpHmBmLl5mr3keW6Dm3p6k7V5kbDYeaK+5nl/l715mrvpeXGKsHldboh6jKvYeWiAnXpeco56k7bfeVVogHpWaIF6pMf3eXSKs3lheJJ6haPGeVhvhXqhx/J5j6zTeZGhhHudqH58wev/eaTE9XmIqth5oMLxeY2t2XmNrdt5nbzseXKKrnmCnsl5nL/7eY6y6XmAn9R6eJvUenKOuntgfKh7UGiRe2SBsHtnhbR7VnCYe153oXtlgrV7h5vVe6LI435fdIaBfJaxgZu94YFid5CCf5q3gqzJ4oJ3ipmDoLfJg77Z84NkdIGEkq7Pg4KZuINjd5KDjKrRgltuhYKty+aAiJaufa237HybodF8jZG/fI2TunyAiK58jZnEfLTD9ny0xfV8rLzsfLLB73yqueZ8mabPfMDJ0XyTnbB8laTKfImXuXx1f6F8c32efHN9nXxveZd8b3iVfF9og3xeZ4N8Z3GNfJOizHuBjbh7fImve6+/9Xp9kLt6kqnbeo+i03pbZoN6VGaJeFVlhHhleJ14dIWjeHuOrniWsNd4W2uEeXKIqHl2j615comqeY6t2nmKqdR5iaXOeZu443mRrtl5krHaeWV4kHqDncB5iaTIeZi03Hl0iKZ5fZS3eV9yj3pdbYZ6coWmeX+SsnlziKp5cIakeYOcwHmKpMl5eZCueV5zjnqavux5mrzoeZa44nmSrNR5aH2ZeaTH73lyiat5iqnQeXiRsnmhv+V5mLjmeVptiXp2ja15haLGeZy96Xl4kLd5iqXOeXGIrXltgKN5iKPQeVdrhXpyh6t5h6HIeZOv3nmmv/J4fJW5eV94k3l1jrN5eZK3eXaOs3l+mL55aX+beVpshHmsy/h4Xm+LeWh8mHlaaoh5ZXqZeYSbyXmBnMN4jazWeK7R/niOq9J4kqXSeKjI8XidvO14AAAAAHGCjX6Sq71+la/Afpm1x36ct8t+oLzQfqTC1n6nyNt+qMzffqvO4X6u0eR+sNPnfrTX7H663vJ+v+P3fsfq/35md4J/aHqEf2t8hn9ugIt/c4WPf3aIk392iJR/eouZf3yOnH98j51/gJOhf4SXpX+Fl6V/hZilf4SXpX+DlqR/gZSjf4CToX+Ak59/fZCcf3mOm395jZl/eIuWf3OGkX9xhY9/b4KMf22AiX9sfod/anyEf2d4gX/I6/t+xOX1fr7f73631uV+stDefqvH1n6ivcx+l66/fpyzvH1TY5R4rsLmeH2UsXi40/N4jJ23eIyfuniJmbd4ssTmeImatHiOqL94pbjVeKCz0HiBk6x4p8LleKDB4Hiu0fN4qsfseI+izHhebYZ5ZXeRea/O/Xhfb4Z5rcb0eGBthXl4iqZ5iJ3BeZGw2XlugZx6fJO3eZq65HlfbYR6hp7FeZq653l6lb55ZHeTeo2t3Xlqg6J6Y3yXeqPP+HlVa4N6WW6HelZpgnpwiLF5YnyWeouw0nlheJN6VWaDepa433nZ/NN6rLuIfGB9hHpXaol6mMHqearO/3mYuuh5lrjoeazM/3mGosp5f5/KeVZri3pYbo56T2GCe5G5/npmga17bIq7e1lzoHtxkcZ7aom8e2iGtHt5mtJ7VGSGfFtwgX6Rss+Bd5Otgpq94IJcb4SDdIykg5iyz4NldICEg5ekhJ62woSlvsyEboOZhGt+mIRecIaEqcbtg42mxoNrf5WDjqzIgp6604F5iJJ/mqPefJ6l1HyWn8t8iJG6fI+axnyzwfZ8uMr8fK2+8HyxwfF8ssHxfJyp0XzR2uF8lZ6yfJinznyNnMB8fIerfHqEqHx0fqB8dX+ffHWAnnxhaoZ8X2aDfGVwjHyOnsV7fYmye3mFq3tqeJl6Xm+Qe2V6n3tdcJB7i6XSepS26Hhgb5B4aXWZeH6Prnh/lLR4m7beeLDQ/3h+mLl5dY+seWyConlVaIB6n8PzeZe45XmPrNh5mbjmeYahyXmnxfJ5gpi7eY6my3meuuR5d4uqeYKavnlgdJF6XW6Jen+Wu3mBmbh5epOzeXSKqXmDm795hqHFeXSMqXlcc4x6ncPveZe643mbv+h5ka3WeWd9mHmZu+F5eZC1eYaiyHl2j695qMnxeZW35nlba4p6hp7AeX6VvXmZrt15gJW9eYmcxnl9ksB5cICjeYip2Hldc456a4aleYuoz3mVrtt5rMT7eH6RtnlofaB5dIyyeXyRuXl1jLJ5f5nAeW+BnXldbIR5qsf0eGBxinlofJl5XW6LeVdmgnl+lrx5e5e7eJCt2Hisyvl4k67XeJGw2niuzP54qMr1eAAAsnbD4e59lazAfpevwn6atch+nLjKfp26zn6hwNN+qMjafqzO4X6w0uR+sdTmfrLV6X642+5+vuD1fsbo/H5ldoB/Z3iCf2d4gX9neIJ/bX+Kf3OEjn92iJJ/eYuWf3qMmX9+kJ1/f5Gff4GToX+Fl6V/hpimf4ibqH+Hmqd/hpmmf4SXpX+BlKJ/fpGff3yPnX96jpp/eYyYf3eJlH90h5J/coWPf3GDjH9ugYl/bH6Hf2h7gn9neIB/x+j3frzd6n683ut+tNXkfqzL2n6mw9N+nrnIfpmwwH6Spap9gpzGeLDJ6HiAlK94vNT0eI+lwXiJnLl4kKC/eKa723iInLd4mqbKeJ621nibsM54iJm1eKG223iswup4rMXseKnD6HiRqtB4YG+FeWN0jHmx0v94Ym2JeajC9Hhhcox5eY2peYCXt3mTstp5Z36Wen6bvnmhwOx5bYOdeoan0Hmjwe95gqDMeWZ5k3qYu+15dIyuemp8nnqbvO55Wm6IeltwinpedJB6fpbDeWR8l3qZwOZ5aH+beldrhnqix+h5hqWjetHfpnyWxv55WG2HelRrg3qszv95ocT2eZ/F+XlccY56nLzweZGv33lYbY16d5bGel91nntcdZ57e5vRe4as6XtjgK57dpvRe3iX0Ht2mdR7VmyNfHaWrH2DnLOBXXGDg3OKnYORr8+Dqsrwg2h9loSHn7WEvdjqhG59ioV6i5eFqsXZhJu75ISRrc6Eh6G/hHiPpoRtgJKEYXCAhKC2zINxgpGDi6O4grHP5oCQlsR8tcb3fJKcyXyOmcV8rb7xfLvL/3yxwPV8s8T2fLHE83yfrdZ8x9DffJehs3yaqtJ8jprBfH6JrHx/i698eIOmfHqFpnx1gZ98YWqGfF5mhHxqdJF8k6PQe32Isnt3gqh7hp3Jel1wkHtgdJl7YnaXe5Wv5HqZseB5eIm0eHN/qXiLmr94f5e5eKTF7Xiw0P14fJCyeXOIp3lpfZt5lK3YeZi543mq0f95ja/ceY+s03l3ja55kq3TeXOIpnl6jqx5qcj3eYGUu3mEncN5Y3qXel5wi3qPp815i6PEeX2Ttnl3jK55f5O5eYyixXl3h6p5Y3iUeqrK+XmgvOh5osLyeYukynlrgKB5k7HXeZCn0HmAnMB5d4yneVlogXqWst95WWqJeoKavXmMpdB5iJ3HeYafyXmMos15hZzKeXOEp3mRr+B5YHOPemuBonmPqtN5lLDdeVhohHmBmb95bYWpeXiQuHl+k7t5d42yeYCZv3ltf5t5W2qCeazJ9nhfcIl5aXybeWByjnlXZoJ5mbTjeX+bvniVstx4rcv5eJWx2niTtN14WWmBeaXI9XhIV753ss3bfZSrwH6Wr8N+mbTHfpq3yn6dus9+ob/TfqfF2X6rzN5+rs/gfrPV5n622Ot+u93xfr7f9H7F5vt+ZXaAf2d4gn9peoV/anuGf26Ai390hpB/d4iUf3mLln97jZl/fpCdf4GToH+ElqR/h5inf4eZqH+Im6l/jJ+sf4qdqX+Im6h/hZilf4KWo39+kp9/fI6bf3mLmH92iZR/c4aRf3KFj39xhI1/b4KKf21/h39qfIJ/aHqAf8zu+37E5fF+v9/sfrfW436wzdp+qsbSfp24xn6Yr79+iZqhfZCo0Xi2y+t4fpexeGRzhHmYqMZ4i6K9eJGkwXikuNh4gpWweJyqyXidtdF4h5u0eH2PqHilud14rsbqeLLP83igv+B4nLTceF5sg3lldY15XG2EeWd1kHmsyfl4ZHeQeXySrXl8kK95kKzSeWF2jnqIpct5l7XdeW+EnnqTteF5qsn6eZi053ljdZB6ocj8eXCLrHpkeZh6VWmDel1zjXpedJB6aYCdeoOgzHlvjKh6pMj0eXOKp3pecot6WnSUeklmo3l5gV59aJvjeV5zjnpbcY56WGqDelRmgHqew/V5XHCMelVohHqgw/x5cIiyepS383pyjbx7aoe2e05hgXxNYoR8faTde5e6+XtNYIF8VGeKfIqoy3xvgpGBnLvTgqTA3IPA4v+DbIOchIWgwIStzfWEc4SQhZuuu4WitsmFjaGyhavO9YRneo+FY3SFhbrZ+YSsx+CEn7jKhJOquoSClaSEcoOQhLHL3YNpeoqDrMvmgYmcrX6rt+58k6HHfLG/8nxgZ4J9tcT6fLnL/ny1xvd8oa/afMPN3HyXobF8n7DUfJilzHyBjLB8go6yfHuGqHx+iqt8d4KgfGRtiXxgaYZ8anOQfJmp1nt3gat7eoaue6G58Hpuf6J7YnSWe1tti3uEmsN6gJW4eYmcxnh5h7F4lqjQeJKq0Hi00v14qcHueHyPsXltgZ55Y3WSeYmcxnmTsdx5mbzmeZS14nmNqM95cIWmeYWew3lsf5x5boCdea3N/XmGm8N5h6DGeWV8mXpfcYx6mK/YeZWt0XmCmbx5fI+xeYKWu3mSrM55dIqreWh+m3pXaIF6psXzeajJ+nmMqM55c4yseZKw1XmTsNp5gZ3BeXOIonlfb4d6lbHeeVpsinqAmb15kKrWeYKXv3mJptF5iqPNeYii0XlyhKd5mrnseWByjnptg6V5kK3YeZGu2nlbbYl5hJ7EeXGJrnl2kLV5e5G3eXKIq3l6k7V5boCdeVppgXmtyvZ4W2yDeWV4lnldb4l5psX6eF5ui3p/mbp4kK3UeKXE8HiUr9d4kLHbeFlpgHmiyvZ4a4r3d6jBzn2Qprt+kqvAfpWww36YtMh+m7jNfp+80X6jwdV+psXYfqjI2n6v0OF+tNXnfrfZ7H693/N+xOX6fsrq/35neIJ/aXmEf2p7h39ugIt/cYOPf3SFkn93iJV/eYuZf3yOm39/kp9/hJakf4mbq3+NoK9/jaCtf46hrn+Qo69/jqKuf4ueq3+FmaZ/gZWif36RnX95jJh/domUf3SIkn9yhY9/cYOMf2+BiX9sfoZ/anyDf87x/37G6Pd+wuLyfrzc6n641+N+sM7bfqvH0n6gvMl+lq28foqcon2Mo8x4t8vseIKctnhqeot5prbWeJGrxHiWrsp4orXTeISSrHiluNJ4lK7FeIedtHiCmLB4rcLmeKrC43i51/l4lrXUeKnD7Hi10f14Z3eQeWBwiHluf5p5Xm+IeXOJpHl/mrZ5gJe2eabD7HllepN6nr3oeZu64nlnepN6pcj3eVxth3pYZ4R6WGmEelhtiHp0j7F6ZXyaemV8mHpmfZl6Z32aem2Ho3qYvOh5gqLAellshXp5l7Z6YXiVem6MqXoEI4x5fYNffW2j+nlbeJJ6YHSOellthnpgdI96l7rseVhrhnpcb4x6WGyNeomp3XpRZol7kLTse4Wp43tthq58XXOYfFFjhnxYb5F8aX+jfFxxknyqxtKAmLTFgpiyxoN/laiEkarAhIqpx4Rhdo2Fg5q1hbvT44V2ho6GcH6IhniMn4WCmreFiaC7hYOZq4V+j5yFeYmShXKBjIVod4CFxeHthLbP14SUqbSEbH2IhICWqoN3kKmCZHeFgG1um3y6x/18ZGuHfVxkgH1dZoB9XWaAfam343zY5PJ8maW0fKO01nyXpMp8fYisfIGNsnx5hKV8fIiofHWAnnxia4Z8XWWCfGZwi3ybrNh7fYize3+NuHtpdZh7prj3eqGz7nqOo9Z6fI60eoCbxXigt994g5S7eKS55HiUrdN4o7zkeKS44Xh/lLV5b4OgeWR1knl5jLJ5lLLdeYOiynmTs+B5h6HFeXOJq3mKo8p5cYSieXOFo3mry/p5jKDJeYylzHlpgJ56XW6Jepev2Xmct915hJ7AeYCVt3mDmb95ka7PeXqSs3lrgqF6WWuEeqzO/Xmqzv95kqzTeXyTtXmKoMZ5pMLxeYekyXlvg555YXGJepSw23labIp6h6HGeY2o1HmFm8N5jKrVeYmjzXmLp9d5cYWpeZq873lbbop6cIqteY+y3XmOqNN5Xm2KeYadw3lxh6t5aoOjeXOIqnltgqJ5d4+weXGDn3laaYB5q8nyeKzM9nhgcY55WWuEeXWOuHhdaYB7YXeSeI6s0Xihwet4lLDYeJSz4Hhaa4J5VGqAeTdOhnimvcp9j6W5fpCpvn6UrsJ+mLLHfpq2yn6dus5+ob/SfqHB1H6jw9V+qcncfq/Q4n6z1ed+udvufsPk+X7J6v9+ZneBf2h5hH9peoZ/bH6Kf3GEj390hpJ/d4iVf3mLmX9+kJ5/gJOgf4ibqX+KnKx/jqKvf5CksX+TprR/lqm2f5Kns3+Ooq9/iJypf4SYpH+AlaB/fZCbf3eKlH90h5F/c4aPf3GDjH9ugIh/a32Ff2p7gn9neYB/xur4fr/g8X632Oh+tNXjfqnH136kwc9+n7rGfpatu36Nn6N9f5nFeLHJ6XiTqsd4ZnOEebPJ6XiXsMp4m7XQeJyuyniFjqd4ornQeI6qvniGn7V4kKrDeKe+4Xiet9Z4vdn8eJy213iowut4p8HreGZ0jHlgbYZ5dIileWN2kXmBmrl5iabGeZSz1HmhxOx5a4KcellshHpgdIl6dIqkel9zjHpidI96ZnqZelpsh3pnfJp6couselx0knpviqh6a4OfemyDnnpnhJ56pMjzeXWSr3pieZV6epW3emR/mHp5jrR6DzCPeYmTdH00UIB6aIGeemuFo3pfdY56aH6aepm773lXaIV6aXqbemZ8o3pZbo97a4eze1xylHxbcJV8gJzJfGN6oHxWa418boq0fHOKuXx7kJuAcYSRgn2QnIN1iJGEvdrvhG+BjoWjxd6EiqPAhb7c+YWImp+Gr8bNhoWVn4aYtNaFsc3shbnT7oW70+WFtcrUhaS4xIWQoayFjJ2jhYaWmIV0goSFvNXchImfrIS21fWDcoigg26IooJfdIWBkJ+4fWpzkH1faIR9Y2yHfWJth32wv+t8eH6FfaOvvnyfrdF8mqbMfHqFqnyAi7F8eYSlfHuGpnxzfpt8X2eCfLbG/3tibIZ8mqvXe36LtnuBkb17doase2x5nXtvfJ57X2+Me56v33qUr+F4p8DqeIyfwniowOt4k6zQeJ+43HiesdZ4cYWieWp/m3lrf5x5fJG2eZGv2XmAoMh5kLHdeYehxHlxiKl5jqnQeW+DoXl3iah5rM36eY+kzHmLpcx5aYCfel1uiHqSq9Z5ob7meYWhw3mCncB5hZ7FeY2oynmInsJ5boaleltviHpZbIN6WGyDepy/5nmCnsB5f5W6eVpthnqSsdh5aHuVeWNyi3qVst15Wm2Keoyt3HmMos55i6XOeZGu3XmLosx5l7LheXWJrnmgwfJ5W2yJen+Wv3mYtOF5kavgeV9tiXmDnMN5bYKleWx/nnltgp95bIGieXeNrnlxhKB5XGyEeaC/6HikxOp4YXGMeaXS+XhTYIJ4mbXOe0tdi3iMqdN4o8DweJq04Xias+t4XG+DeVNlhnlflPl3qsLLfY+mun6PqLt+k6zAfpWvw36Ys8Z+mbXIfp27zn6hwNN+pMPXfqnK236v0eF+tNXnfrfY7X6/4fV+xuj8fmV3gH9oeIN/anqFf2x+iX9yhI9/dYeSf3iKln97jZp/gJOgf4OXpH+Hm6l/jaGvf5OmtH+TprR/lqq4f5eruH+dsr1/l6u3f46hrX+Hm6d/gpahf32Rm394jJZ/dYmTf3SHj39wgop/bn+If2p8hH9oeYF/zvH+fsjq936+4O5+tdblfrHR4H6pxtV+o7/Pfp67xn6Xrbt+lKarfXWHtHiuyOd4mcHYeKu913i3xOh4lKvEeKK62HiZqsd4e4GaeJ62zHiElqt4iJmueJywxniZrMJ4lKvEeLLN63ilvdp4rsbpeKK733hicYZ5Y3OJeXSKo3llepF5j6vGeYuoxHmWsdN5o8XreWR5j3pkd5B6XnOLeneMq3pxiqt6cYuremR5lXpdcY96coqseoCdwHpkfZh6haLFenCNrnp8nLt6eJm4emN5l3qHpMh6dZKzen6fxnpzja16ZH+bejdSs3mJlHR9TYHheWmGpnpuja16ZX2ZemR5lnqhxPt5WGyHenCHrHqQsut6ZH2oe5Cv6ntshq58Z3ykfH+ezXxXaYx8Z3+mfHOKuny+4ux/sNPhgbDQ4YKcsr+DgZajhGt8iIWPoq6FgZOehZ252oV1hpGGudHYhnWChYd3ipWGcYSahnuNmYaNnaaGhpWahnB+g4a2zNyFrsHLhbTGxYWYp6aF1u/yhJGos4RsgZOErM/3g4+t1INjepiDY3qXgrfR6n51gKF9ZG6KfWdxjH1nc419tcf2fHN5hH2fqrl8nKrTfJWkyXx6gqR8foiqfHqDpHx7haV8eoShfF9ngHy1wvp7Y2yHfKGx4XuAj7t7hpbDe3yJsntzf6d7coGne2Jwj3uhsdx6m7npeJ+67XiVrtx4q77yeJao1XiUp814kKPEeHKGo3lpfJh5coeneYSexXmPsNt5epW5eZKz3nmHpct5boeseZKu3HlthaV5fpe5eVlrg3qPrNV5jqvVeWyAnXpgcYx6osPyea/O+3mRp815kavVeY2pz3mbt9p5lrjheXaTsnpheZR6Y3eSemR1lHqszvt5lLLceXyXuXlld5R6or3veb3S/niwyvZ5j7XieVpuinqPtON5jKXUeYajzXmUs+N5iKHLeZm25nlyh6x5o8L4eVlph3qAmMN5lLPjeY6p3HlcaoZ5gpvBeWyAonlpfJt5bYOgeWqAoXl4jq95cYOfeV5thnmpxPB4q8jzeGFxjXmzz/t4bYqteLbV8ntOY5Z4i6zbeKLE+HiWteF4mLTleF1viXlXbIB5WHrJeJivuH2Mo7Z+jqe6fpCpvn6Sq8B+lbDDfpezxX6buMt+n77RfqPC1n6pydt+rtDhfrLT5n622O1+v+D1fsTn+35ldoF/ZneCf2l6hX9tf4p/b4GNf3OFkX93iZZ/e42af4KUon+ElqR/jJ+tf5OntX+esr9/m6+7f5+0v3+rwct/qLzFf56zu3+YrLZ/jaGrf4icp3+AlJ5/eY2Wf3aKk390ho9/cIKJf26AiH9rfYV/aXuCf83v/X7D5fR+u9zsfrPS5H6rydl+qMXUfqTAzn6gusV+la67fqK2wX1yjcZ4wtP1eJa7y3ift9x4cHmPeaO52Himwd14orvTeJGjt3icrsF4laO3eIaSpXiZqLx4mKi9eKS70Xi00Od4pL3TeJ+31Xi41PR4cICTeXCAknlmdo15boCYeYactnmQqMR5sc71eZm22nmx0/h5YHKFel1vhHpzhqF6eJCueoCauXpqfpp6aH2aem+GpHqDnr16fJm1eoWiwnqQrtB6hqLDeoSnxXpzjap6jazNepu94HqQs9d6jKzOenqctXpljcR6hZJwfVuR5HmWueV6dJKweo+t0npof556YneWelxxkXp8lsV6boWqe36bzHtabI18VWyOfGZ7oHxuhax8ZX+hfHSRvXx5j5l/oLzLgY2puIJugYyDpr/Pg4KXo4RrfIWFm6+7hcDZ44WSq8CFhJimhnJ/g4d+i42HhZyxhqW9y4bE3eGGzeTmhqK0u4ZygImGzebzhcDV1YV3hIaFqcjkhKLC6ISau+CEhaHChG2EoIRXaYCEfZq7g4SjzYKNp8R/e4uufWVvjn1ncIx9aXWQfbbH93xwdoF9oqu7fJimznyToMR8eoGjfH6Hqnx3gKF8e4WlfHmCoHy5yfl7sb/0e7zM/3ugr997fIm2e4ORwXt8i7R7c4Coe3OCqHtjb497mavWepe36HikwvZ4ob3veKXA6XiWsth4iqXLeJKv2Hhpe5Z5aHmWeXSJrHmKo815lrnmeYCbwnmYueZ5kK7WeXGOs3mNqdh5c4qseYSZvnlcb4p6j63beZe353lsgaF6Y3eVeltuiHpcbYZ6jKTMeZy45Xmdvep5sdH9eaTI+Hl0jq16XnaQelpvh3pgc496ZniUeqXE8nmDn8d5cIWkeqS+63mpu+B4mK3ReY+w2nmdv/B5lrrqeYqi0nmIpdJ5nLvweYuk0Xmeu+15cYaseVZlg3pWZoR6iKLQeZe36nmOqdp5XGqFeX+XvXlmeZl5ZXeWeWyBnnlsgaN5d42teXCBnXlgbod5r8n3eK7M93hfbIl5qNH9eI6d0XhlfJN7a4OneKC863iqx/x4orv0eJ+7+nhicY95VmuGeYWq6niHm6V9jKK1foukt36Nprp+jqe9fpKswH6UrsJ+lrLGfpq4yn6evdB+pcXXfqvM3n6x0uV+tdfsfr3f9H7B5Pp+xuj/fmV2gn9oeoZ/bH6Kf3GDjn91h5J/eYuYf36QnX+BlKF/hpimf5CjsH+Zrbt/qb3Kf6m9yH+0y9N/tczSf7DFzH+nvMR/n7S9f5OnsH+Knql/gJOef3qNl393i5V/dIaOf2+BiX9tf4d/anyDf2h5gH/J6/p+vd7vfrfX6H6xz+F+qMXXfqTB0X6ivsx+m7fFfpWru37D4O59rczMetDh8nhE8f55i5myeIJRXXlseJF4Y3CEeGx1hniprcp3pKrFd5meuHeps853vM/qd9LV9Xexwdt3wNbwd56txndocYV4bnmOeGl2i3hwfZN4d4OgeJyrzXiGl7d4o7jbeKC75niYsdt4l7LceGJ0jHlpe5R5ZXWSeXqTtnl1jLB5f5e8eXqSt3l0i655cIapeWJ2knl6kLB5cIaneYObw3l+mcJ5mrPgeZe04XmKpdB5lcHreX2exnmDoMl5R2y0eX2IZ30AAON3W22Kepaz4HmCn8t5eJC3eYefy3mBms95epLFenWTynpKXoJ7Ynqoe3iWynt/ndR7l7Xye46r7nudv9B+eJGfgXSMm4Ktz+KCeY+Zg63K2YOCmaKEx+byhJCjr4VzgYmGtc/ShZGntoaAjpGH4Pf6hm9/h4eBjo6HjJuZh+L8/oaRo6uGts7ZhX+Tn4Vrf5OFbH+XhW6BlYVidIiFrc7zhJWz1IR7lLGEZHiPhJi33INVaYODe5izgHWEqX1kb459aHKOfWl0kH21xPR8y9TsfJ6ltXyWost8lJ/FfHmAo3x7hKd8dHydfHeBoXx1f518ssLxe6278HtfZ4F8qLfoe32Kt3uFksF7fImxe3WBqXt0g6h7aHWVe5an0nqYuel4p8T5eKjD93iivON4lrHUeIehxXiZteJ4X26GeWh5lXlwg6V5hpzFeZ2/8XmFoMp5mrvseZKx3Hl5l715h6LQeXiQs3mHncJ5XnGNepKw33mfvvF5bIGhemh9nnpofZt6Z3uWepGq03mox/Z5V2mEemN1j3pYbIV6c4yremV9mHpfdY56ZHiUemV4l3qpyfh5ka3ceV9zj3p7kLN5laTBeHmIo3mBm715couyeaXG93mPo9V5iaLReaXC/XmTqtx5or3zeXOHsHlXaId6osX9eY6o13mVsud5jKjZeV1riHmCmsF5aHuceWR2lXlpfpt5bYOleXaMrXlvf595Ym+LeVpngHmw0f14XWmHea/L/nhWaIZ5Y3WNe4Wg0Hidu+94VmaDeafF/3hUYYN5X3OWeVpuknlVZoJ5dYiTfYyitn6Ko7V+i6S4fo2mun6Qqr1+kqy/fpOuwn6YtcZ+nLrNfqPD1n6rzN9+sNHlfrPV63673fJ+v+P5fsbm/35md4R/aXuHf25/i39xg49/dYeTf3mLmH99j5x/gpWif4icqX+PorB/may6f67Cz3+twcx/r8bOf7nR13+vxsx/o7nAf5qvuH+SprB/h5ymf32Qm396jZh/dYiTf3OFjn9vgop/bH6Gf2l6gn9nd4B/xef4frzd7n631+d+sM/ffqbE1X6iv9B+m7jIfpewwX6Np7l+i6GvfpKlrX0VJ/56Dcq8el7E3XiCFCB7dnmReGpyg3jL2vh3n6TDd7692nebnLZ3yNDsd213hXh8fot4zuDzd8Xa7Hdtc4B4bHeIeH6NoHhwfZF4gIyjeJ+xzXi2yul4m7HNeLHL6niVss54ZnSIeWBwhnmOqMd5cIKZeWt9l3mWtNZ5hJ3AeX+YuHmFn795c4qpeXqOrnl5ja15iaLAeXqXtnmXuuV5iqTLeaS/6XmRr9d5j6jPeanS/3mfwud5VGiBejZKjHl2gmZ9AAD/d5Wx3HmcvP55eY29eXWGsXmWqt15kKfmeYej33pzkct6X3Wee2R7qntmfat7kLXwe1ZqjHxebbN7haC3gGR7kYKXuNaCp8npgm+Fm4OoyeeDg5ywhMLl+oSFmqaFzeb0hYWWmoaBk5yGgpCSh4COkIemtrSHwNDOh5WjnoeVpqmGaXiBhnGBkIa41O6Fj6W8hYacs4V6jqKFboGUhWFyg4Wox+WEi6XAhHGHnoSx0fWDbIOeg2iAmYFncZR9aHKTfWhyj31nc499t8X1fMXN5Xygprd8kZzFfJSfxnx8g6d8foerfHV8nnx1f558dH2bfLHA8Xuwv/Z7YGiDfKe253t5ha57go64e3qDqnt1gKd7dYWpe2Z1lHuSosx6l7XjeKnD9nitxfl4qLzreJmt0niPosR4pLnjeGBuhXlnd5F5bX+eeXqMsHmXt+p5hqDMeZ2/8nmUtOF5gpzEeYefzHl8l7l5iKPHeWB0j3qQr9p5pcf2eWl+nXpofp96a4KgemJ2kHqfuuR5WmqDel1xjnpnepZ6W3CJemR6l3pec416YHaPemV7mXpthKV6WGuCellrhXpec456fZO0eZOiu3hmc4d5YXSMeY6u3HlUZ4l6j7LheYmk1HlSY4J6kq7ieZ7B/Hl2jbl5WWyPep6+9nmXtOd5k67jeYyo2Xlbao55gZS7eWmBpXlidJh5X3OWeW6HrHl1jbR5dISleWFvjXlaa4d5WGuGeV9riHlZaIt5c4qweYCWvnqgvf94UWKFeVhqkHlUZIp5V2SJeWZ2nXlgcpZ5ZnqieWd3gn2KobV+h560fouitn6NpLh+kam8fpOsv36WsMJ+m7bHfp+8zn6jwtV+q8refq/P5X6z1Ot+u931fsLj+35jdIF/Z3eFf2p7iH9ugIx/c4OQf3aHlX94iZd/e46bf4OVo3+ElqV/lKe3f5mtu3+vwc1/s8bRf7DFz3+zyNF/p7zFf5ywun+Ro65/kKOtf4mcp39+kZx/eo2Yf3WIk39wg41/b4GJf2t8hX9neYF/y+39fsHj9n662+1+s9Plfq7M3X6nxNZ+n7vOfpm0x36Wr8F+jqe5fomgs36Oo7t9BxbAew/m0no3f4d5jhspe4aBlnh6e414c4STeLvR8XfP2P53qrzTd3F+jnh4gph4gYuYeHaCjXi+1ex3eoaWeGl5jXh+kKZ4e4adeIeWrXiZtdN4u9j6eJix0ni31vx4i6DDeGd5j3lba4J5iqTCeXCDnnlugZ95lrLYeYugyHmPo8x5nbPbeXiKrnmAnMV5hqHCeYqgwnmPqtR5WGuBeoeozXms0f55i6vOeYmozXmjy/p5osP7eWN6lHpEYqN52O2+fEximnmPseh5UGKPen6Y6Xl0jcJ5VmiFelRliXqFod56e5vaemR7qXtieaV7YXqne5G29XtZbpJ8iKTve3ePpoBmfJGCpMXlgmh9loN5krCDXXCIhIWgu4SvzOWEdYmYha/J2IWDlp6GcYCBhs3l54aqurSHxNfRh5WhnIfX7fOGdIGGh8jg6oacr7iGeIiShsvl+oWuyN2FmK3AhYaYqoVzhJWFZHSChaS/1oSFnbKEZneIhISeuoOqzPSBq7LnfGt2l31pdZJ9aXSRfb3K+3y6wtx8mqO5fJWizXyWoMh8f4esfIOMsXx3gKJ8eIKkfHaAoHy3x/t7tcX9e2Jsh3yvv/Z7fIm4e4WSwHt6hKt7d4Kqe3aGr3tndpZ7kZ7EepCt4XhYaoZ5XW+Oea3E9HiVq9F4obneeJ+233hqeZN5an+ceXSMrnl+kbd5kLHfeYOiz3mev/F5l7fpeYalz3mEocp5f5i+eY6kynlidZF6kK7eeaXI/nlmfJ16ZnqZellohHqduOZ5l7LbeZq76XlYaoJ6lrzoeVRrgnpacIh6Wm+JemB0jHqoyv15ZnuZeqXI+HmjyPp5lbPfeWJzinl+k6x4YnKGeXGGpHmAl755U2WGepK253mOp9x5nr/8eYql2HlUZoV6doy5eV9yl3pTZIJ6o8P4eZe26nmLp9l5WWeMeX2PtnlpgaV5YHOXeWJ2m3lyirJ5c4uzeXSHrHlhcJJ5X22NeWBvj3lod5p5Y3SdeWqAqXlabJJ6VWSJeVhnj3lebpl5WWeSeVtplHlneKR5Z3mieXiNuHm40+p8iqCzfoScsH6JoLV+jaS4fo+nu36Sq75+lrHEfpy3yn6gvdB+pcPXfqvJ336x0Oh+tNTtfrvb9n7C4/5+Y3SCf2Z3hX9peoh/bn6Mf3KCkX93h5Z/doeWf3uNnH9+kJ9/hZeof46hsX+br75/qr7Kf6q9yH+rv8l/rMHJf6S4wX+YqrV/lKezf4+irn+DlaF/fpGcf3iKln9zhZB/cIKMf29/iH9re4R/aHiBf8rr/H6+3vJ+udnsfrLR436uy9x+qMTWfp+7zX6Zs8V+la7Afo6muX6InrJ+jaG8fQsZwHsO69l6QY6feY8cKnuOhKB4e3mReICSqHhtfZJ4w8fsd7TG43d5h5l4dICVeI2TpXiBjJx4Z3SCeH6Nn3hxf5R4e4yheHeEmXiHm7F4nLXReLDI53iPpMN4ttT6eIiewXhicol5XGmCeXmOq3lrgJh5ZnqVeYikx3mEmL15hZzDeZGpz3ltgaN5ianUeYakyHmJo8Z5nLzreVRpgHqDosd5rM/9eYOgxXmGo8t5mb3reZGv1XlXbId6WXGnebrLmnyRruV5jqzqeU5fiHpJV4N6eZHMeVdpi3pecp56c43Gen6e33plfKp7YXike2yIuHuLsO97V22RfElbgHxvhZeAY3mQgqXH7IJsgJWDmLPQg2V2hYS62euElqu2hb/V24XD3NyFzefohdLq54V2gHSGgo2Ih6u3s4fD09KHjJmYh+P9/IbP5umGvdHRhqi7vYaJmJuGdoOFhtLl6YW5ysyFo7K3hYmZnIXa9f6Eo7zGhH2QmoSmwNKDg5qwgpCDz3tweJp9bHaTfWRxj322w/V8ucDdfJWet3ycqdh8lJ7KfIKLs3yDjbJ8d4CifHeCpHx2f6B8tMb5e7LD+ntfaIR8rb7ze3qItHuDkL17dX+me3J8pHt5iLF7ZXKSe4eVt3qau+t4pMb4eFZng3mpvO14jqDGeKi943ikueN4tcv6eGV2kXl3ja55h5zCeY6r13mGos95nLzteZq663mIptJ5g5/LeX6YwHmOpM15X3OQeo+u4XlabIt6aX+iemR3lHpgcox6Y3ONelpqgXpfco16Y3WRel1uiXpdcIp6XHCHel5yjHpYaoJ6WmuEelpxinpfc496VmiCen+UsnlrepN5Z3SHeYSWsHlqe5h5kqvVeKHC+3mUuep5i6TbeZu8+nmPq995UWKAenSJt3lgcZd6UmKAelRlgXqYuO15i6bZeVdliXl4irF5aICleV9ymHlecJZ5b4WueXKJtHlxhrB5YXKYeWBwlXlkc5p5bX+peWh8rXl1jb95dIe3el1tmnlgb555ZXSmeV1snXlhbpt5c4K2eXODuHmZrOh5r8bmfIacs36Fm7B+iKC0fo6luX6Rqb1+lK3Bfpm0x36fuMx+or7TfqnG236wzuR+tdLtfrjW8X693Ph+weH9fmJygX9mdoV/anmIf29+jX9zg5F/eIiXf3iImH98jZ1/fI2df4KTpH+Mnq5/lae3f6S4xn+gs79/oLO/f6S4w3+cr7p/lae0f46grn+Imqd/g5Shf32Om392iJR/coOQf3CBjH9ufoh/a3qEf2d3gH/I5/l+vdvwfrjW6n6yz+J+rcncfqfD1X6gusx+mrPFfpStv36NpLh+hZyxfomdu30KGsB7D+LUekOZq3mIGih7iX2ceGtngnh6iqV4aXmReMPJ7Xeww+Z3doOZeHF9j3iHjaJ4fombeGVygnh2hJh4cYOWeHCFmHhsfZB4fZapeJ230Xinu9l4h5i2eK7K73h7ja54rsnzeLbO/XhjdI55XXCFeV9zi3l+mLh5gpa5eXyRs3mDl7p5Y3OSeY6s1nl/nL95gJm8eZy863mUu+Z5haPJea3O/XmAnMB5h6LLeZO34HmIpcl5nb39eV5wpHm9zaF8rc34eYaj33mLq/d5jqj5eXmOx3lWaIx6Z4CzenCIvnqOr/V6XnSfe3iSxXuBoNZ7j7Pze1dskXxXbZF8aHqKgGZ6jYK31fKCfI+ig7jV74OBlqeEvdrthIaXoYWvxc2F2/X/hYCOkIbF2tSF5/3zhNny84Z/ioqHdoKCh9Dn7YbQ6eqGeIaJh3yKjYfP5euGnq+xhoiVlYZ2gICG0ePjhbHExIWXpKSFeoiJhb7X3oSLoKiEw93tg8Pi/4K4xOx8cYCjfWtzkn1nb459sr7xfMHH5Xybo758oa7ffJij0XyJk758hY+2fHmBpHx/iKx8dX+ffLXH+3taY4B8YWmGfLDC93t9jLd7g467e3V/pntveaB7fIqze298nHuAjKx6pcDxeJy05Xiku/N4mrLheHeLrnhwg6J4gpa5eIucw3ifuOV4YHKNeZWr0XmCnMZ5iKTSeZq67Hmau+15iqXUeYSfzXl+mMN5jaXReWF0kXqOrN55YHORemqBo3pqfZ16bYCgemyAn3pzh6d6gp/CenmVt3p+mrx6dpKxem+Jp3p8mL56b4ipemd+nHpyjrR6h6XQenmTuXqYstd5a3iMeWd0hnmGl7B5pbjkeIGTsHiZuex5lr7weYeg2HmVtfN5gJrMeWJ1lnprf6x5XG2Repaz73mgv/h5kK7keYWg0nlSYIN5cIKoeWN6nnlabJJ5WWmQeWl+qHlrg655coKxeWBwmXlhcZp5ZXageWyBsHlrgbd5epPLeYCUynphc6N5ZHSneWl5sHlgcad5aHSteXiHxXl+kMt5f4ige7TL53yKnrN+iJ60foyit36RqLx+lKu/fpiww36ft8p+o7zQfqfC136tyt9+tNDmfrjV73692vV+w+D8fmJxgH9jc4J/ZnaFf2l5iH9ufYx/d4WUf3eHln93h5d/eoqbf3qKm399jp9/hJSlf4mYqX+So7R/lKW1f4+gr3+PoK5/jqCtf4eZqH+FlqZ/gpOif3+PnX96ipd/dYWSf3CAjX9ufop/bXyHf2l4g3/G5vx+wd/0frnW7n600Od+r8rgfqnF2H6lwNJ+n7nKfpqxw36Rqbx+iaC0foGXrX6BlLN9BxOyexDg0HpFjZ95/jFOeoN5l3jDu/F3eoikeGt5kni+y+13s8Xud3N/l3hocIF4eoOYeHaBlHjB2Pl3b3qNeHB7j3hwfZB4a3OGeH2Kn3iTrMN4na7KeIGNq3ikut94eompeKW+5Xi2zPp4qcf2eKXF6nhabYN5b4ekeXSIp3lxgZ95dIOgeVplgXmHn8Z5d4+weXWLq3mPqtZ5gJ/HeX6Zvnmpx/R5c4yseX6Xu3mAnsN5haHQeYav0XlAVol5usmhfG+Gunl5lb55e5vUeYui5Xlvf655UWGDeneVzHpofK16VGOKe1psmHuIoNp7iajfe5S28ntXa498V2yPfGh6h4BsfYqCvtrsgnWIlIOctMiDboCPhKS+0oRygpGFh5qshXuLmYWVqriFwNTWhX+QmoV9jpSGgZOchoKSl4aAj5KGj5+lhsHX3obL4+uGl6mwhm97goa+0d+Fo7XChZSjrYV+jpaFbnuBhbnU44SZscKEfJGfhLnX8INsfpGDaXqNf4KPs31sdZR9ZXGOfbPA8nzBx+R8mqG8fJqn1nySnMh8ipO+fIOMtHx1faJ8hY60fHV+n3y1xvt7tcX+e15mg3yrvfF7fYu3e4GKuHtzf6Z7bXiee3iFrXt0gKF7eYemeqbH+Xiryv54YXCQeWBzjXmVtNp4hqDAeJiy13ijueB4rsjzeFtrhXlzhaZ5iqbSeZOx4nmgwvh5UmSAeo+n13mKpNR5gZzIeY2p1Xlgc456jqzZeWByjXpid5V6anyaemJ1knprgZ96c4moen2XvnqIo8x6iajPen+hwnp8mLd6hKHKenKKrnpqf556d460emqDpHpmf5t6fpaxecDV8Xirwtp4c4KVeZuoynh0gqN4j6jSeZS26nl/mMd5kK3jeV5tnHljeIh8kqrmeFxsjnqHodd5qsn/eYqj1Hl6kL15l7DzeGBuk3lba5J5VmWIeVRih3lrfKl5an+seW6ArnldbZd5ZnekeWd5p3lzhsJ5cIXAeW2BuXmPpN16X3GneWh6tHlvgLx5aHiweWp3r3l8jdB5f5PVeYqXv3rD3fl8jaK3foqgtX6Ppbl+lKq/fpiuwn6ctMV+oLnLfqa/0n6qw9l+sMrhfrTO53641e5+v931fsTi/H5icoB/ZHSCf2d3hn9qeYl/bXyLf3KCkH90hJN/dISUf3aGl393h5h/e4ucf36Nn3+Ek6V/gpGif4OTpH+DlKR/hZWlf4aXpH+FlqR/gZKhf32Nm395iZZ/d4eTf3SEkX9ufYp/bHyHf2p5hX9odoF/xeT4frvb8H6z0eh+sM3jfqzH3X6mwdV+orzOfp63yH6Wr8B+jqa4fomfs35/lKp+e46ufQkVrnsP19B6Qo6ZefsrSXp5b4t4tb/wd3WJpXhzd5V4wNH6d77U/3dufJJ4rsvsd2x4i3hxgJR4sMfrd2lwg3hteo94bXiOeLzQ/Hd6hp94iJ68eJSlw3h6iqN4k6zIeHWConiWrdN4s8/7eJOr1HiXrdt4WWaAeXKConlygaV5ZXaSeWl6mHmgufB4gZe7eW16mnlsfaB5iqDKeXyRtXl5kbV5mbbfeW6DpXl6lLd5d5C0eXyXv3l+m8l5U22Yeaa2kXzT9v95dYqyeXeNxXmIodt5coKxeZ66/XmEpON6Z3mrepCu9npTZpB7lbXve4Se1Xt+nNh7Tl+CfFVnjHzF5Ph/ZnaCgq/L4YJpe46Df5ayg7XV/IN+la+EhZ64hImivIRpe46FoLK8hXSDh4WInayFgJCdhbDG3oXJ4fWFhJGbho2dpIbX7/qFp7vEhZepsIWUo62FjJmehYCOl4VufISFwtvshKnB0YSPpbeEdouchGFxgoSYstGDYnaOg3+WtICQo8p9a3SSfWdxkH2zv/J8ub3YfI6Sr3yToM98jJXAfIaPuHyBirF8dX2hfH2Hq3x0fp18tMf6e1tkgHy1x/x7sMDye4GNt3uDjrl7doGne255nHt6h6x7eIWhe3aCnHqfwfR4n7/ueFdnhHlca4h5n7bjeJWt03iiw+t4ssr3eF1thXlkeZZ5b4eqeYWhzXmOqNd5lbbpeVZnhHqOrdt5jKXReYmjzXmWrth5YHSOeoim1HlkepZ6XnOQel1xjnpdcY56YnaUemR4lnpkd5Z6eJa4eneUtnprhqN6bYWkenKMr3pkeph6aIGhem+MrHpYcI16WWyFenWMqHm60/d4mavLeGt5i3mQpMB4eYioeImhx3mPrt95eZC8eYmh2XkAAAAAZ3yFf2Z+wXhecJV6gJrReVhohXp8lsZ5anyleYKV0Xijuft4UV6CeZ25/Xidt/94ZneieWh7p3lsga55XnCbeWp7qnlrfK15e47IeW2BvHlnerZ5eYzJemh3tHlvfr95dYTFeW58uXlwe7l5gY/XeYCP2Hl/i895aXaFfYqetH6Jn7V+kKa8fpaswH6bscV+nrbJfqO8zn6nwNR+q8TbfrDL4n6zz+d+udXvfr/b9n6/3Ph+wt/8fmJxgH9ldIR/aHeHf2x7in9vfo5/cYCQf3KCkn9zg5N/doWWf3mImH95iZp/fYydf32NnX97jJx/e4ycf3yMnH9+jZx/fIyaf3eHln92hpV/dISSf3GBjn9ufot/anqGf2l5hH9ndoF/zOr/fsPh9X662Ox+tNHmfq7K336sx9t+o77SfqC5zH6btMV+lKy9fo6ltn6HnLB+eo6lfneJrH0FFKB7Dci8ekSIkHnuLkd6d2yKeLGx5Hd2haJ4bnWSeMLQ93fC1P13bnmOeKvA4HdrcoZ4cHmOeK294ndpbIB4bHSJeG11ini7yfF3dHqReISYsXiPnbh4eYWfeIqcuXhreJR4kajKeKjB6XiInMJ4k6fMeKS75XhrepV5bHqYeVppg3lico55mbDkeHeKq3llc5B5YXGReYSawHlvhKN5bIWleYmlyXlkdZR5dIipeW6EpHlthKZ5c4uteXePr3mQn398nbOqem2FqXlrhLB5jqjheWx8qnmatvt5lrj8enaNwnp7mNt6TmCIe4Gd03t0jMF7dZLMe4+w83tMXoJ8t9bsf2J0hYKhwN6CXG6Cg22En4OFoL6Dka7Mg2uBnoSRrtGEweH4hIKRmIWUrb+EYnKBhW19jIWGma2ForfOhbrR4oXT6fmF1+3/hcbb7oW0yNmFl6iwhdbt9oSdra2EmKuyhJqvvISMo7GEeIybhGZ4iISqyemDh6G/g1twiINxiaeBZnKRfWhwj31lcIx9rbrsfLO403yGjKl8lKLQfImUvXyDjbV8f4iufHJ7n3x9hql8bniWfLTF+HtcZIB8r8P3e6y973uDj7h7iJS+e3mDqXtwep17fIire3+LpXt9g5Z6n7/yeKTC83hYZoN5YG+LeaG143iVp854o7zkeKa853iuyvl4X3CMeW2Bo3mBlb15jKHMeZKx33moyv95lLTjeYqiznmMpM55m7DbeWFxi3qJos95XnCMelZmgnqpx/h5p8f5eVxviXple5V6XW6Jem6GpXpmeph6Y3eSemR6mHpkfJx6WGuGemJ4lXpogJ56WnGNelhqgXp+lK95w9v4eJOhvXjJ3P54nKrIeH2Lq3h0iKt5h6PReXWLtnmGm9F5YHCWeXOFj31keJd7nbTiem6EtHmtx/55b4izeWJwl3l3hLx4k6HfeJis8HiQpeZ4kafreGFvmHlmdaF5anupeWFvnHlvfK95bXqweX+QzHl2icl5bH7BeXaHyXpxfsJ5dYHIeXmFzXlzf8N5dX3CeYiU4nl8hdJ5gobSeXiHlX2MobV+iqC1fpGnvH6Zr8J+nrTIfqC3y36mvtF+qcLXfqvE236wy+J+tM/nfrfT7X6+2/Z+v935fsHf/H5icYB/ZHODf2d2hX9qeoh/bXyLf25+jX9xgJB/coKSf3WElH93hZZ/eYiZf3iHmH93hph/dYWWf3WFlX91hJV/doWVf3ODkn9xgpF/cYKRf3CAjn9tfYp/a3qHf2h4hH9od4J/ZXWAf8jm+n7B3/J+udfpfrHO4n6rx9t+p8PVfqG7zn6dt8l+mbHCfpOqu36NpLN+hpqtfniLon52iKt9BxSdexPAuXpKfZF54SxEenZpinixseh3doakeG10kHjI0vp3ws75d2x0iXisuNp3ZmyAeG13iniqut13aGuAeGdwhHhrc4d4t8Xqd2twhHiCkql4g46oeHV/mHiFk654a3eReIqfvnikveF4h5q8eIiauniXqtB4YW2GeWJth3mivOx4XG2GeZet3HhtfZp5X2yHeVtriHl9k7Z5Y3eSeWN5l3mDnL95Xm2KeWZ3lXlofp15Y3maeWl+mnmAlap5g5F3fLnQvXptfqp5an6teYWc03ltf6x5T1+Cepe4/HqRrOl6ianvek9hiXtthbV7com9e3GNx3uKqux7j7L4e6zL5H+x0/qBkK/OgqHF7IKLqsqCXnKMg4yoz4NecIqEf5exhK7I1oSkv8uEgpq1hIylvoRoeYyFrsbZhIebsYWNoLOFjp+uhY+fr4WSpLaFj6KyhZeotoWtv8aFpbe/hXSEkIWPp7uEbH6MhLzb84Ox0OmDmrbRg3uUr4NaboWDpMr3ga2g2ntjbol9Y2yKfaCs23yzt9J8iI6tfJWk0nyJlb98hI+3fICLsnxzfaB8foirfG94l3xeZ4F8XmeDfLDE93uvwfF7hJG4e42aw3t5hKl7b3uce3mHqHt+iqN7i4qTeqXF+niVruB4YW6NeWBvjHmjt+l4lajSeKC543invul4W2mBeWBvi3lqeZp5fI+1eYieyHmLqdZ5n7/xeZCw3nmAl8J5hJ3GeZmv2nlebod6iaDNeVtqhXqjvvN5n7nreZez5HlYaoR6Y3iUeldrg3plfpl6p83/eVlrgnphdpF6XHGOeqTG+HlUZoB6YnWTeqHI/Hmfwex5f5SwecDX9HiNmrd4aHKGebPG7niBlLd4b4WneYOhz3lzird5gJnJeZWq9HmHm7l8l7b6e5Cq5HlhcJd5lKfVeVltkXlSXYF5YGmceHR9tXh9i8l4f4zKeH+Qz3hXY4l5X2uWeWpzonliapl5cHiueW12rnl8icx5dYXKeW19w3l2hsl6eobOeXuG0nl/idd5eoPOeXZ7xXmIkeJ5h4zeeWxrnHqCkqB9ip+yfoqftX6Sp7x+ma/Cfp61yH6ft8t+pb3RfqrC2H6sxt1+s87kfrjT6n671u9+vtr1fsLe+37G4/9+Y3KAf2V0g39ndoV/anqJf2x7in9sfIt/bn2Nf3B/j39xgZB/cYCQf3GAkH9zg5N/coKTf3GCkn9wgJF/cICQf3GCkX9wgY9/bX6Lf219i39sfIl/anqGf2h4hH9mdoJ/zOr/fsbl+X7D4fR+vdrtfrXT5X6tyd1+qMTYfqO/0n6gusx+nLbGfpewv36SqLh+jKKxfoWZq354i6F+dIanfQgUnXsOtq16QYSWed8qQ3pvYoR4qrTsd26DoHhqbop4x9X+d7fG8XdmboR4qrbad7vN83dmcoV4m7LRd7zM8ndgboF4ZXCDeK7A43e/0vV3b3qTeHB6lHhqdI14c3+WeLzP/nd6jah4l67OeI2hwnh+ja94lqbReLfM/3ixxfp4l67beLHR/3iSq9d4ZHSOeVpmgHlbaoZ5doqreVxuh3licpF5gJW4eVhmgnlZa4h5YHaVeV93mXlieJZ5doqheb3VtXuSpJJ7bYCdeWB1nXmAlMp5bYGueU5egnqGo+J6fJTPeoem7XpKW4F7YHeje2yBs3tlfrN7fJrYe32d3XunxOF/qMvsgX+cuYKKqcWCVWqEg26GqYOTsd6DX3GJhIOZp4SZsbyEbICNhHGJo4R2jqiEkavHhKrE2YRkdIKFcoWXhW1+kIVsfI2FcYGShXuLm4WClKKFi52phZmpsYWMm6GFaXiEhZezzoRyiJ+EqMnqg4CasoNsg5mDWm6Dg2qDnoKLlK59Y2+MfWFrh32bptR8pajDfH6EpHyXptN8h5S9fIKPt3yBjLN8c36hfH+KrHxud5Z8X2iCfF5og3ysvu97qrroe4KNtHuMl8B7doOme3F/n3t4iKh7coCae66orHqfvvJ4jqbYeFpmhXlba4d5obnqeJSu13iau+J4oLnkeLHN/Hhda4Z5aHaWeXaQuHmEn8t5hqXVeZm263mIpdJ5eY+5eX2WvnmUrtd5WGqBeoafynlYaYJ6n7vueZSw2nmGoMh5pMPveVlpgXqlxvZ5YXiTepe453mqyfZ5ZnqVelNmgnqdu+x5m7rteV1vjXqVuOt5nb3qeXaLp3m91fZ4h5a5eG57lXlpeZR5f5OzeGp9nXmAm8d5boiyeXiLvXllfJt5lqzFfHiNmX261/16b3mheKi+73h1isB4fIfBeE1VgnhYYZV4WGOZeGlzrXhsdK94nqn1eFRdiHleaZR5X2STeWl2q3lrdKt5eYrOeXiAx3l0fcd5fZPdenqAynl+itp5f4vbeXyEznl8f895jJLreYSI3HmBgbN6xOL0fICVqn6InLR+kKa7fpmuwn6dtMh+nLTLfqS70H6owNd+rsbdfrbO5X661ep+vNbwfr3Z83692/Z+w+H9fsLi/X5jc4F/ZXWDf2l5hn9peYd/anmJf2p6in9reop/bn2Nf29+jn9ufo1/b3+Pf25/jn9vgI9/cYGQf3KCkH9xgY9/b3+Nf2t7iX9qeod/aXmFf2d3g39ldIB/xeT9fsLh+H6+3vN+vNvvfrjW6H6z0eF+qsfZfqbC1X6jvtF+nrfIfpuzxH6VrLx+j6W0foidrX6ClaZ+eImefmx9nX0LF5R7DrOtekKFlHnZKkN6Y2OBeLS593dzg6R4Z2+NeGdsg3iqv+V3sMrvd6e43He4xvB3xtX/d5ajyXe2w/B3XmiAeGRwhXirvuB3tL3fd2dyiXi+zfp3aG2FeGtwiHizv/h3bXeYeImXu3iLnL14cn+geI6jyHilveZ4l6rTeI6jyXiXr9l4lqzaeLPK/Hipvu54XGqEeWx+nHmqyv14X2+NeXOIqHmkxPt4V2qGeV1xj3ldcJF5WG6LeW2CoHmOnYl7r8afe26CnXlccJh5cYWweXKEtHlPXoR6gZjWemJ4p3qKq/N6hqnyeldqkXtmfax7XHGie3OLwXtzjMZ7r8ndf6bI6YF4k6uCo8jyglVog4NgdpeDgJvAg7TV9oN/lJ+EeIuYhLLV84NidYyEa3+YhHiOo4Ssx+WEfZGbhF1tgIWwz/KEs9L1hLrX+YRicYGFaXmIhW5+i4V1hI+FeoiPhW57gYWpwtOEeY+khF5whYScvOKDdI6sg6HG7YJthZ2CnLfUf2p2kn1faYV9lKLOfKCkvHx/h6V8m6zafIqYv3yCjrJ8go60fHWAoXx9iKt8c36bfF1ngXxha4h8rsXye6vA7nuAjLN7ipa9e3aApXtzf597dIGhe2x6lXtyd4J7jaLPeJWo3XinxPp4W2mBeZmv2niUqNF4nLDZeJ2z3Xihveh4WGiBeWd5mHl6krt5f5O6eX2ZwnmRsON5haHLeXWPtXmAm8R5j6jSeavI93mDl8N5V2eAepi26HmPqNB5eZW9eZy65nlZaoZ6lrLheV1th3qYtd95mbbdeVlth3qSs+F5jKnVeZWw4HlUZ4B6hqXQeZi45XlwgZ15vNDveJSlvnhkcIN5Xm+IeXmKqnhdb4x5dI20eWuDqHmJqcd5xtXtemh6j3yivsV7k6K1e6vK53mqqu93e4zed1xjjnhxf813hJT1d3yJ73dPWI54U1uUeIGN2HiVp/14W2KReVZcjHltd695aXGqeXeEyXl1fcR5b3jDeZSr/np4fsh5g4zfeYWL4XmAg9V5fX/UeY2R73mFieJ5UVKAeqW0ynyDlat+hJiufpClu36ZrsJ+m7HFfpmwxn6huc9+qMDVfq3F2360zON+t9LpfrrU7H682PF+vNr0fr/e+H7A4Pp+YnKAf2R0gX9mdoN/aHiGf2h4h39od4Z/anmIf218in9tfYt/a3uJf2x7in9re4p/bH2Lf25+jH9tfYt/a3yJf2p7iH9nd4V/ZXWCf2Z1gn/I6P9+xeX7fsTi+H7B3/R+utntfrbW536y0eJ+rsvcfqfD1X6jvtF+n7nMfp22x36ZscF+kqi3foyisX6Fmah+fpGhfnGClX5gcI59CxaRewuuqHpDh5p5zCdAemlpiHixt/V3coKkeGZwjnhpbod4pLbgd5+023exwep3tMDrd8DS/HeTo8h3tsPvd7a56HfH1P93pbHVd7G33Xe/2P53q77jd7fH7ne3xet3o7Lkd19qh3h9jK14eouoeGdvjniJl7t4nK7VeImVvHiLmr94kaLLeJao1XijtOR4objleFpngHlldZF5m7jneKvJ/XhugqB5lrLjeFVmgHlaa4h5V2aFeVNmgnloe5h54f3tesvjwntxhaB5W2+MeWZ5onlsf695k7H4eV5xonpVaJR6fpzfen+g5XpNXoR7XnOhe1dqmntleqt7ZXque7LT63+OrcuBcIusgpS344Kix/aCV2uFg2+Gn4Orx92Da3uGhL/e84Onye2Dr9L8g2ByiIRwhZqEfZKshI2jtYSBmrGEkq/QhJez1YSauN6EnrzdhKO/2YSqxuGEsc3lhLfT5YS30d2Eq8PQhIacqoRhcYGEkazLg3GJpIOfxfGCYHaMgmh5hH9mb499YW2KfZKgznytssZ8i5StfJmq13yRos58gY61fHyHq3xye5p8dn+bfG94k3y6yv17uMj8e6+/7nunt+J7hI+xe5WiwXuMlK17ho+pe4iPoXt6gZR7gIukeoyk1HiOnsx4p7vweLDK+3iPpdB4jJ/JeJKmz3iZrNZ4l6/ZeKLB8XhhdJJ5cISqeXeKrnl5kbh5i6jZeX+Zwnlvh6x5f5nCeYukzXmgvul5fJG5eZ276XmTsd95iZ/JeXuWwHmTr9l5pcj6eYyq0Hmtzvx5i6jSeY+s1nmtzf95javWeYGdxnmRr9x5mLrpeYKgy3mUs+B5cIGeebjN8XikttV4vNL6eFtrhnmGlLd4WWmEeYulyXmhvOF5obbgeajQ1Xqxv8J6YXKBfI2btnupwtB7o77oek9YiXiNivB3Y2W4d3d46nd+e913j5X+d05SjnhsdL14fojZeFJUgXlQVYN5YmSZeWVqoXl0e8J5c3nCeWdxunmPpPh6e4LReYeL5HmMiud5iIXeeYF/13mUlvl5hYjneVhXjHqotst8gZSnfoWYrX6No7d+l6u/fpmuwX52iZp+o7jOfqW9036qw9l+scngfrPN5X630Ol+utPtfrnU73672PJ+utn1fr/e+37A3/t+xOT/fmV0gn9ndoV/aHeFf2l5h39reoh/anqIf2d3hn9nd4Z/Z3eGf2l5iH9oeId/aHeGf2h3hn9ndoR/ZXWCf2R0gX9ldIB/xOX7fsHh936/3vJ+vdrufrfV536z0eN+ss7ffqvI2X6oxNV+obzNfpy3yH6YscJ+k6u6fo2jsX6Inax+gZajfnqOnX5uf5F+Xm2JfQsYkHsMo596SIKQebsiOXptb5B4sLf2d21+oHhmc5J4Z26HeJ+y3XeLn8V3t8f0d6+55ne60/53kKXKd7XA7HefptN3uMfxd6Kv1HeyuN93v9j9d63A5HevvuJ3n6zOd5el0Xemuet3doOgeGx9lnhdZ4F4fI2reIqewHhygKF4jJq9eIaVu3iUpdB4kKDLeJeu13iyzPt4WWeAeYejzXicuul4bICbeYyl0niRr9t4oL/xeKa++XievPR4XGyHeZOpmXq/1Kp7cISaeVZnj3lfcJd5ZHeneZS1+3lRYYt6VmiUenCLx3p5l9h6krD6el50oXtQY5F7W3Che0tejnuAnbF/coqqgVdtiIJ4lbuCkLHYgpy95oJneYiDnLPFg7/b84OjvsyDmLfdg6DB6YOx0vyDZHeLhHWLpISBlqyEwOD5g4GatYSCmreEhZ29hIWfvYSDnLmEhZ22hIWdtYSGnrOEi6GyhI2hr4R/kp6EZXWBhJSsxoNdcouDd5Szgpewx39qa4J8eXOCfIOFl3zDxtZ8mZCTfN7Q13uYmaZ8mZelfIF9iXz48f17ysDEe+bZ2HvLv797693ee56TlXudk5B7x764e7eupXucmI98mJWHfNfRxHv79dp7qqSXe5Kct3qCmMV4fo+4eJuz43imvu54iJzHeImcxniMoMl4kqTMeJWp0nifued4XG2JeWt/oXlrfp95cIWqeYim03l6kbh5ZXudeXiQtnl+lLp5lK/WeXSHq3mOqtR5hqLMeX+Tunl3j7Z5gJm+eZy76nmHpsp5o8XweYShyHmJps55n7vpeYGaw3l4kbh5iaXOeY6u2HmBnsZ5mrrmeW5/m3m0y/N4rcDjeLTI8nhmdZR5go+yeKW/8nhvhKN5ZXWHeqfH8Hl5g516gpGhen+VtHxziJ98cniTeZ2/4np2jqR6fZOWfL/f4nttir55R1iReFphmniOm+R4Vl+LeW14qXmkoNZ5mp7UeZGM4XhRUYF5bW+2eXF1v3leZ655XWiXe3uC13mMi+t5k4vteYyF4HmHgtt5lJP3eYWG53lZWI96p7PHfHyPpH6Cl6p+jKG0foCRon5qc498YWeleo6itn6iutF+pr/Wfq7G3X6yzeN+tM7mfrfQ6X62z+l+t9LrfrfU7X672fJ+wN/3fsXk/H7G4/9+Y3KAf2V0gX9mdoN/aXiFf2l5hn9ldoR/YnOBf2JygX9jc4J/ZHSDf2RzgX9kdIJ/Y3OAf8Tk/n7F5v1+xeT5fsHg9X6/3/R+u9rvfrjW6X6z0eR+r8zffqzI2n6kwdN+ob3Ofp24yX6YssN+kam5foyjsX6Jn61+gZakfrrb8H12iJZ+bHyNfqW663wHFYh7DJyZemOBjXmzITV6cnKUeLa6+3doeJl4aHSUeGZthnigsNt3gpK3d7zK93eut+d3t9T/d42my3e1v+t3jpzJd6a75HefsNR3rLTZd2NqgHi3v+l3sbXfd5qdw3eSoMd3mKjUd3F9mHhjc4l4uMPzd3R/mnh+i6h4ZW2JeImavHh3iat4iJ3FeHuPtXiMoch4rsb1eJu35Xh2krl4l7LfeGZ3kXmClsB4fZO8eJSz4Higtu54lrDneKvG/Xh7kIl6qr2ee2x/lHmiw/94WWiKeVxvm3mOsfJ5k7H6eVxtmnplfbR6cIvHeoqm7HpWaZN7Tl6Je46u/XpfcqN7fJiwfZq75ICIpMuBXHKNgnSOrYKEnbaCvdzxgomdrYO60+aDhJuvg4qozYOZt+CDp8bxg11ugIRrf5eEfJKqhGBxgYRmeIiEc4ehhHKGnYRwhZ2EboOchGuAmoRqfZGEZ3mKhGd4iIRoeIaEZnWAhLLL4YOFma2Do8PngoWgtIBwcYd8r6XIe7eryHvh0Oh7fnaBfIWJmHu9wtB769PPe4+HiXzf0dt7j4mNfJONknzMxs57mpWYe4R/gXvY0Nd60crQeqelrXp6eYF70NbkepektHqElpV6i5+ret3393qUprd6kKfDeZap2HiEl8J4mK/beIGUvHiHm8J4h5zCeIyew3iNn8R4mKzXeFpngnlmd5d5ZniYeWx9oHl/m8V5doyweV5xkXlyhqp5coSmeYacwXlnd5l5gpvDeXGKsHl4i6t5cIepeXGGp3mZteN5gJvDeZa04Hl/mb15gpy9eZW03nl3kbZ5eY+1eYWawXmOrNF5fZm8eZGx2HlneZF5u9P9eMLX/nijtd54XmuIeY+jzHiVqt54ZnaXeWBugXqgtuR5ZnWFeoKUtHmVo8R6bX2Ye4GNtHious15lKq7eqnHz3zT9vp9bIGcfE9ijXt6kc95WWaDeltpgHteb4V7aHiTe3aDnHtcZYJ6UVGIeWRrsHlwdL55Z2vAeVRej3t+f995jo/2eYqH6XmOheV5iYjkeZqS8XmRh+p5S0iEeqKztn2Gl6R+hpmrfoecr36Ck6N+dn+ve19fknqFmq59n7rSfXqOoX6guM5+sMvhfq/J4X6wyOF+rsfhfq7J5H6uy+V+t9TtfrvZ8X6+3fV+vt34fsDf+n7F4/9+ZHOBf2R1gX9kdYF/Y3SBf8Hj/37A4v5+ZHOBf2V0gX9jc4B/xOT9fr/f+X693fd+vt31frzc9H642O5+uNntfrTT5n6w0ON+rszgfqvH2X6oxNZ+n7rOfpKuxH6TrsB+jaa5foqis35yhpJ+mLPGfZ671nt3grt5ZXeEftLu/31sfbx7Ey3+egqNjnplept5qx41enNvoXiyuPV3a3SeeFxsiXi/x/F3qqzWd3SRtndjZIJ4uMX3d7DO+neSo813tL/wd4iZxHehq9V3qLHWd6e21Xe9zvt3orHZd5+p0neOk7x3kpbAd42Zwndlcop4ssz4d7zG93dlbIV4dH2ZeK+77neGl7l4e4ipeJWiyHhvfJx4g4+0eK7C7XiYrdR4eouueI+m1Xhibod5fIy0eHuGtHiLpc14k6zceIyj1Hiftud4dYJ0eq/Co3tlcYd5lLPqeFNjhXlYZ455iKHgeZCm7HlQYop6XXajemiCtnp4j8l6Tl2De42t9Xp7ltZ6lLX/emJzoHtkd4x+YHSLgZe024FbboKCbH+MgpSuvYJzhpSDm7LBg3WNqIOFoMWDkK3Tg5274YOwzvKDZXiQhHqQqISAl62Epb7Hg2V2iIRjdYmEX3GFhF5whYRbbIGEsM/5g6zI7IOmwNmDn7fTg5auyIOHm7CDY3SEg4+pv4GKpbJ+kKy6foWfq357lJ9+f5mlfoSfqn6Bm6N+fZSefqG+0X5peIN9rMfPe3qPsHtgcYx7gJSye3CEn3uFlqt7uc35eWt8iXuHnZ17gZiSe3iPlHtleY57g5qfe6fF93qVsOB6Y3aeeoSc0XlaZYR5a2+WeIOXwnhyhax4g5nEeHqPtnh5krJ4fJO4eIqgy3ikv+54XXCLeWB0kXlsfZ55douveXKLr3lXZ4R5b4KkeWl4mXl2iql5XW2HeX2StXlygal5cISieXKJq3lmeJh5lK/ceX2XvXmHpc55e5K5eXiRtXmNp8p5cYaoeW6EpXl0iql5gqDIeXOLr3mLosx5bH+deWZ0inmvyOx4obbeeGl9m3l6iq14f5O+eFpog3mSqMN5fIyueWVzgnqtvOB5kqXPeZuvx3mToK97ZHufe2t/pHttfZJ8web5e52873uFrO97g5/leoSb1XmDnMl6h5TDemR9s3phb5F7bnvYeFVVkXlqbbp5cnfGeXB0z3lSXI17e3/keY2R+3mJiOx5h3/geZOG6HmSiPh5sLrfe5qqv3y40Np81fD+fHyLmH1/j6F9nbLIfXWEqXtfaKV6Z2qqemtztXpsfsd6aoChfJu6031vgZV+e4+kfpmyyn6kwdt+p8PffqzH436vzOh+ss7sfrjU8n7A3fl+xOH6fsrn/n5ldYB/ZXSAf2NzgX/C4v5+v+D8fsLi/X7F5P5+wOH7frzb9n642PN+uNfxfrrZ8X662u5+tdbsfq/Q536ry+B+p8TcfqDA036buM9+j6rBfo2mtn6Tq7F+aXmDfn6WrX1xiaB8bn3BeXx653h2hrt5X22fea/K4nyiusd8uM/6eiIxkHsLh4N6b3eTeZ4gNXp4c6B4qbL5d2FxoHiHlrN4cXSReLK78XeGlsZ3o8Pwd6Sz4nemv+p3ipa/d6Wx4HeEmcF3navUd6Kw1neuwuZ3ucf0d5ukzHefpM93jI+6d4KGrHeGj7Z3t8Xyd5yo0Xezve13vMr6d2tzjniirNx3eIWleHmEpXiJlLh4Y26MeG56mHiitdx4hJS6eGt3nHiAlcF4rsbzeG2ApHhneKB4gJrAeISezHh8k8J4jKbUeHeKl3nG27N7eJK8eIun7niWsPB4VmSJeXyTznmJn+F5S1qAellsmHpgdaV6ZXireo6p7nqGouV6YneteoOd3nqIoOB6U2mYe2BzhH91i6iBn7zXgbHO34F0h5eCo8PdgnaKl4N0jKyDfpe5g4ikyIOSr9ODob7eg1xsgYRugZWEf5WqhJ60wISXrr6DsMzxg6fF5oOiwOKDnbrfg5iz2IORq86DiqG8g36SqoNsfpKDq8vugmBwgYKJpsl9ZXuRfmN3i3602P99XnCDfmN1iH5whpt+bIKWfrXZ+32ixeZ9XG2CfWqAn3x7lcp7Wm6We1RliXthdZ97XW6Se2d3nHp/k795bn6vemx/tnpgdaR6o7j4eWNxmXmLnc14X26PeLPE9nehtOR3dYKheIqg0XeVseV3m7ftd2d2l3hhcI94aXiXeHOEp3iElcB4larZeFdmg3lcb415ZneZeYKYwHl5kbd5VWOBeWh5mnllcZJ5cH6ceavD9Hh1iqx5dIiweWl9mnl1i6x5XW2KeYifyHl5kbZ5h6PKeXqPtHl0i615e5KweWV5mHlme5p5an2aeXaRuHlpgaJ5fZS6eV9yjXm0z/14t8/3eI+dxHhXZoF5eYaneIqdxniuyPJ4lKW5eW99mHlmcoF6kqDBeZClyHmhr8d5oLDEfFFpjnt0irx7eoabfGN0i3tvfol9VG6me1ptpHpufrR5UWSOel1klXqLmIJ9zd/1e1ZfjHljaLJ5cHDFeXR4znl2fN15eYneen2D7HlIS4J6gYHleYiA5XmBb9l5nKrQe4WVoX2Bj5t8xq75enBinnpwb7F6gHvIenV8xHp2hdJ6Z3G4emx0unppc7x6a33Jem+H1npke617lrb5e05ggnxUbJF8psr7fJSw0H2vz/R9Z3qPfnyQqH6UrcZ+pb/afrXQ7H7D3vt+ZHKAf8jk/37G4/9+w+D/fsDf+37D4Px+w9/7fr/c93682PN+u9jzfrnW8H641Ox+uNTqfrfT536z0OB+ss7bfrDJ1H6nws5+p8LFfpmwsH7S8PR9tc7LfJyz1Hp6ie15UV2JeomY3Xl2lcl5f5XYeXFnvnlaQpB5TTSGebF3+XhZcsB6furQeqK1v3mcITR6bW2aeJ6g8XeWps53iJ2ke8X593kAAAAAnbTjd7vJ8ne7yfh3prfhd4WOtHeVps93kJzKd56i0Xenqdd3usPwd7nH9neWnsd3oqfTd4eKs3d9gKN3hIqvd6Co0HeSlr13qrXid6286Xe/zv93lZ7Ld2tykHh1fp54foiqeLXE/ne1x/13nKzSeG9+oHhbaIl4cYSqeJit1Xhkc5R4XGiMeG+Dpnh7kLx4coazeHqPvHg8S5J4z+W1ezZDg3iGodx4iJzYeFNfgnl7ksp5eZHMeY+q8XlOXYR6VGWQelNjkHqPrPB6eJPQelxvoXp1ish6do/Yek1dg3tSaqN6lrHOf3SJmIGlwM+BttjugX+asoKgwNqCZ32cg3CJp4N5k7GDgpy8g5Cpx4OfutuDuNb4g22AkISJnauE1fT/g4uhuYORqciDiqLBg4egwIOBmbqDeY+vg3GFoYNgc4yDmbjegmV4jIKJprN9WGyIfHiVy3togrV7cIe+e2h8rXtUZ457g6DZenWRx3pziLp6a36mepas53l4hrh5Y3SgeVxli3mYqtV4qML9eFxninmGj7N4ZG6HeZKfunh1ep93urPjd7/K9He+yPB3ZGeFeKWx0XeNobh3kpy8d4WFp3eBfp93cYGgd299nXdwfaB3larhdqex7HZsd5t3orPmd3J+oHiWr914VWeBeV1vjXmBmb55eIuvearC+3hebIp5W2WDeWZzj3mYrdt4boKjeXqQuXl5ja95doqteVpog3mBlbt5doyveYCavXl3iqx5dIqqeXCEoHlidZN5ZHeWeWRzj3lvgqZ5ZniXeXmLrnlrepd5Y3KMea/G7niCjbF4sMj6eG52lnh+jbJ4nrPYeJimt3lxgpp5rsPgeYqdvXmNocJ5g4+qepSnvHyTuPp6VmeKe2Fvg3y00vZ6Wni4elBilnp4e8Z4eYaweXWIr3p3irF6fouUe5yt53leY6t5aW60eXFwynl2e9d5c3nceXmH3Xp4gOV5g4nweYSE6XlcWJF6in+XfKQzRX2eKTl9q4djfECmTnw6vFR8H4AxfC6cQXxX6H57ft7Pem1yxXp8ed16SVaGe1Zqn3tRZpt7SFuQe1hzqXttha58c4y5fE5kjnxGWYV8faH6e3KX7HtvkuN7cpnme0phjHxsiLR8q836fHqQqX2kwNh9aXuIfnOGlX5+k6F+kae1fqC1w36mvcp+p77OfqK5yX6cssF+ma68fpyyvX6FmaB+fI+XfnSFjn7C3ux9nbjAfb7d7nxJWoF7TF6aenOMxXpacZl6TFeNenRu33mHh+l5Z8SaejfnV3snwzx8NeVLfELpWHweuC18c8yPe46ohnvCqLN6s3p9e3pulHidrOR3AADFdf7NvH1+koh+o762fbLC7HenuvR3usr9d6Gu3HeNkbx3jJzId5yt4neXntB3nqXVd6m143etvO53k6DLd7C65neNkrp3enued32DpXeJkrZ3jZW5d6Gt2Hefrth3rrzqd4qSvHdgZYF4anKQeHJ7mnieqd53maXdd5imy3hgb4x4m7zzd2VzlXiJl7p4X2eEeKq19XdncpR4cHyneGZzn3htfKd4AACcd9HnwHsuTc53gJnKeIGUzXiQpeV4epLIeWuEunmDn+J5iabueUlYgHpPYYp6TV6Ce4up7Hpidat6bIC9en+V2Xp+m956epreeipGgHq52+t/doiVgZavv4FofpKCepWtglVogoNfdZCDaH6ag3GHooN6kquDhp66g5mx0IOwzeqDbX2KhHeHlISFmaWDfpOtg3aMp4Nxh6ODa4Gdg2R4k4NZbIODkK7Ygmh+m4JqfId/gabOe3uhzHpwirV6c4q8enGDs3pndp96V2SFepan3HmUodB5hI68eX+KsHl2gKR5bHSXeWVuinnJyvh4uL7peKSw13ijr9J4jJK3eGNyjXils+R4bXOReZWeuXfExfJ3wsP0d7G03HemsNx3maTEd6ChyHePiqx3ioihd5KWsneEiaJ3d3yVd6St0HannMF2jpC1dpKdzXZaY4R3eYKtd1tphnhtfaB4XWuDeV1rhXl1hq14pL3qeJ6y33hhcYx5iZ7JeGBwjnlpep55a3uceWp8nXmowfF4c4WleWd6mHl+lrd5cIKieXCEpXlhcYt5WWqHeV1ujHmyy/14X3OSeV1xjHlqfZ15ZneUeV1rhXmdr9Z4bnaVeJao0nhaZYF4fI+2eH6MsXh+ipt5b32VeZysx3mPn715jaHBedTe+Xivws58dpTSepq3+Xqct9p7sMbuemRynnlzaOF3g5j5d2p8pXl2h715PEGJeIiM53hLTIJ5WlygeWFksnlub8V5d3jZeXJ34nlueMh6f4HreXx/43mDg+J5Z2SbephRdXuiNkd9yTtOfdU7TH3OOEl9hDczfZeiTXxj6VB8H5gsfSOkNH0nnTl9KoE6fUrBcXw9imh8YLa5e1mEtXtecr97b4LXe1ltn3xbcqJ8TmWUfEdiknxPapl8V3SefFp1oXxPaJR8TWSRfFJolXxJXYh8ia7/e3WT43tifcl7TWSre0hgoHtJY517Tmqde01omns9UoF7ZJbrej1Uh3tKYph7ZobvelFox3pTX716TUiqen6a5nqI/u56ZrnBemCBo3p66MZ6YuyPe0fRYnw871d8I5ozfReWKX0Nght9Ls8rfGSzM3xWpSh8sa81e60bGnyIDxR9+ikxfJpzaHuGiIp5ppvYdwC16XiGVEp+utvSfbLNvn15nLt4orH7d5av1neMnc93dYOzd3WKsnebrNN3io+zd3J4n3dvepx4Y26AeZmfzHeWlLl3nqXNd3Bzj3eIjbV3dH2id4qYt3eRocV3j57Cd6Wy23eHkbd3r7rmd2Vthnhka4Z4nZ3Md3mItXeMnb94r8j+d5an3XdXZYV4fY2yeFZjgniNotx3X2mLeGVxmHhmdp54XG+XeAAAhnfM4r57W3L1d3+TyHiEl814i6LfeG1/rHlidKJ5jKTmeYSc33l/mNt5UmGHeoOj43qRsPN6haHoeomn9XqFoOV6cI7Len6g4nqCo9t6U3ireneMl4B1iJmBka3IgV1ziIKBoMuCm8HvgldrhINgdIuDaHyTg3CFmYOAlrCDkqnCg6/I3YO/2e2DudPrg7/e+YJme5ODX3KKg1hqgoOcv+6ChqLJgml9moJjdoSAV3KRe4aw2Xp6ncZ6doi0enOFsHpzgKx6bHafelxmh3qru/d5oazjeZqi1HmMlcF5goyxeXiBpHlxeZh5aXCMeWRpgXmzxu94prfdeJ6nzHiIl7V4cn+ZeJOixnhlbYh5kZbEd6ev1He0wuV3orPdd5GZu3eambt3mqnGd5aux3efr9N3ipe5d3N6l3eoq9l2q6POdpurv3akrsx2b2eMd4+Y0HdpcJR4YmyLeKy96ndfaoZ4gHahd6G45Xeqwvh3VmaAeXuPtXheaYB5X2yJebXH+3hjboh5qcLyeG19mHlcbIZ5dompeWp7m3lpepl5q8HteKS+8Xipxfd4l6/XeFlngXlcbId5WWmDeVlognmtv+14lavReG93lXiNn794ssj8d3uMrXhxfZt4nqu8eWV2i3mDkqt5lKXEeYacuXnCz/x5dIOZfIur5npOYYB7lq7Qe3qLvnlvdtN3UFGxd3tx2nd6i7V5U2KNeUZLkHhfab94fIf0eE9Vm3lTWql5Y2nBeXR53Hl2e+R5U1iZenh85Xl4fOF5hIXpeYuH6nmAeuF5rYznec5Wc3v2V2h8wTxFfdw8TH3wQVV940BTfdpBU32/Qkl9iVI9fafkcXw0kzp9JLlDfSjJTX0uxVV9MrlWfTenXn05k2F9bv++fGjfunxWsKJ8XrCwfF6mqnxmnK98Yo+wfF9+qnxUbJp8Tl+OfE1Yi3xIUYZ8fpLye2RzyntqeM57Y3XDe1ZkqHtUaqF7Um+be12apntx4b97QJ5pfEHDaXxQ8Xh8KIs/fS2gRH05zVR9LtRKfR+4N30TnCd9FZMmfRSVJn0KhR59OrM1fLCVS3ygNzV9xzU/fcwmMn26KDJ9tCoyfcUdJn2sFx996TdDfJs+SHuTjK94U1yAeLa7+3dxhbN3jHuEerXDvXu60cp8AAAAAH6TvneJjL53e3Wqd15gkHebme12o5vgdn52uXZ8f6V3y9n8eMHX5nmDjtJ3k5a8d5iewndjZ4N3lpzCd3l+n3eNlLN3jZa7d4mQtnedosx3hYeud6Cr03e2xPJ3tcTzd5Gaw3d8fqp3gImoeKy973eLlsd3nrTsd2x5mHics+h3hJbJd1ZhgHhdaIx4YnCWeGR3n3gAAMR2vdG8ezNOv3d1h7l4doa3eH2RyXhaapJ5VGONeXOIuXmAmNF5hJ3feVJgh3pmf7F6Y3Wne4Gb43tOYIl8cIu+e1ltlHqaufd5VGuTenqax3pjeYl7iaOzgHGIm4F1jaeBjq3YgZ7C8YFdc46Cb4ajgnuUsYKCm7aCnbvbgmBvg4OBlaqDnbPGg5yyx4OCl6+DnLrUgqHD7oKOrNOCdpG0gmB1koKeuteAOEmleYew2np4n8R6dJC3emyBrXppd6J6Z3GaemFrkHpbZIR6XGeHequ++Hmjs+h5mafWeZKexnmIk7l5gIqteXaAn3lueJR5Z3GKeWJqgXm6x+94sL3geJ+pyHiGj654xND+eK/B8niFj7B4h4yvd73B43e7z/Z3mKHCd5Kjv3ebrMZ3qbjYd4eOq3dsbIZ3trfidtzR83bLyuJ21dv5dnZ7lHd9eZd3WGSEeGt/pnmVsOd5iZ3HebbF/neClq94aHqdeKG55nh8g6p4qr7teKm763icq9h4orLfeKu+7HhhbIR5m7bheGh5lHlfb4p5XWuFeZCix3hea4N5lq/beImdw3imve54r8n6eKbB73ikvet4qrjneKe54nh7gJ94foyoeK/E+3dlcpB4anOUeIGQtHhgcIV5jp65ecDT93mDmLV5lqS+eWd2gHyRrfF6gqDWenKGoXtiao55laf/d3mK73d0d9N3ZXGHerPP3nkxP4N4UmK0eGp843hDTI15S1WfeVVcr3ljacZ5bHDSeX6E8Xlwddh5dn3geXyB5XmHh+15gYPneYaA2nmIgOJ5SnPOeXZehnrsfYd7izQ7fbY6Rn3rRll99EJUfYYjLn6KJjN+kik6fvZVbX27Y2V99O61fFuFWH03mFZ9KqNWfS6mW300rWF9O7hpfT7Ibn1A3XF9RfF1fSKBPH4jhT1+JIQ7fkX6cH0+9m19POxpfTnpZn075WR9OOFffTneXH042ll9ON1VfTDeTn0u4kx9LOBJfSfbQ30i1j99Gsw1fRvGNH0cwjV9G8EyfRW4LH0Rpyh9EJAjfS/0QHyvo098mC4vffMvP33+N0d9zTRAfdpJUn2cOUB9y0xXfJU6QXytNEF7+LXreBddi3h8eJh4cHCXeFxsh3hsa5F4UmOAeNPG9He3p+52GACQdYKLsXdrb5V3tKHrdouKx3Z9cK12cmipdqmn8HZkZoJ4lZq6eIOMoXi/0Od4YmWXd62u13enp853Y2WGd4uOsHfHy/92aWqGd4WLsHd2faF3j5S9d4mKs3eaps53lZ3Gd6m24neKmb93hoSud3F5kniquOV3iI+6d5Ch03ddZoF4mazdd4qay3efsux3YG2QeGV0mnh+kb14V2qZesvs4HtfbZB6hprCeWl2pHh6jMJ4T12BeU9ehXlvg7R5cIW8eY2m63mYs/95nLf3elpnhXuPrfB6lbX7e3ePy3yEoN18YXagfF9ynHtSaI56hKXSeoijtHygv9KAX3KEgWmAnIFthJ+Bc4ulgXySrYGBl62Bh52ygZKqwYGoxd+Bc4WZgoyiuIKSqMSCjKTBgoeiw4J0jaWCboajglpsgoJnepGBaJi/elVuhnt6oct6dZC5enGFrHpsfKN6anedemNxk3paZoV6WGSDelhlhHqow/x5mbDieZ2u3XmZqdR5jp7GeYaVunl9i615d4SmeXF8mXlrdI15Y22CebnH8Xi0vuJ4oKnJeIiRs3h3g555iJKueZWbvHh0cYp3sbjcd6ux0XeTobh3en+Sd9XM+3bRwOt2c3CEd3+LnXePkJ930dr8domZuXdeaIB5mbTheVdmgXpebo56g5zUeWVynnh/jLV3fYWceI2au3iNocZ4kaPCeWJ1j3mCmbp4fIyyeHeIrXiswu94qsHteIadwXivy/h4WmiAeavE8Xh6h6p4gpW+eI2jznh9jbJ4nbLeeKK34niRpcx4iqDFeJmkzXibq9B4bXCLeHB7knipvuh3tcz0d7TC83dwfp94aXmReWx6lHlyfJB6eoyoecPW+3lreYZ8iKXeeWR1knqJnbp7m6zZeXOIrXh9jeN3hIu6eFJUjnh/h9V4cojReG2B1nh4jfB4QEmEeUVNj3lTV6N5W2C1eWZrynl1fOV5cXfXeXJ723lze9t5fYDjeYCG5HmLiex5iYngeZCV83mSkOZ5j43leWGE4XlKV4Z6/W+Ue99XbXy9OU191ENafYQoOH6QLD1+jS9BfpMxRH6aN0x+/muPfdBqhH2ta3l9ind2fWqMdX1XknF9VK14fVjDfn3AtJd9zqSRfWTDe31m2399SO56fUTwd31D4HB9QtNnfUTSYX0z1ll9MMpPfS7ASX0sq0B9OZs+fUOYPn1KlT99VIU9fcfpfnzg6YJ8g2NAfaBaSH2xVEp9w05Ofd44Rn3qOUp9gCAofu87S33hOEZ9rTQ+fcdNWnzxaId6V5foeF+N33iKl9R4sJjZeImFv3iEgrJ4hI24eGuCnHhtdZ94Y2uDeGRiiHiwtup3pKLHd4+etHdtgqp3ZHyad4SCnXd4f5F3dX2Qd3Nxjnd7i6N4vtj+d5uqzXfAxO93i5O6d3eDn3ePnrt3laLHd7Wu+XaamL13eHmUd3N0lHeJkrh3eISod5Gex3eDjLR3lqPMd3J1mnegqNR3gZC0d4iNs3djbYJ4oLDXd4SKsXd6hrN3mafXd4+fzXeIlsZ3pbLsd2FukXhZaYt4YXGWeF1vgnuouZp9hJJ6epadp3hpdaN4fI3DeJWw93hXZ5F5V2mVeXiPxHmeu/p5iabheaS8+Hl4i7Z5gJS9eYSZyXmAmtR6k6/2e4Kc2XxUZo19TV+AfWh+qnxshaV7osDNfZGwyICp0PqAWG2AgV1xhIFkeIuBaXyQgWx/kIFwgpCBfpGjgYebroGFma2BgZargYKWroGlweOBYnWOgqrK74GAla6BZ3+OfWqEoHxTaIF8gKLQe1JmjXtSYIN7fpLEemh7oHpkcJN6b4mWfGaAlnticpF6lKrNeqXD9HmXq9Z5qb7seZ6y3XmVqNF5ip3DeYSTt3l9iKl5dH+aeWl3jXlgaoN5u830eK+/4XigrtF4gI6peKq35Hhtc4t5srvjd8u28XaLhqV3xtb9dtTY/HZmd4h3hImbd83X8naEmad3rdL+eJy45nlZaYJ6fJK0eZ603HijqtN4rLHhd2Zwg3h9hJx4nKzSeJehyXiGmbZ4wc35eHOEnXtZa4B7anaUeLS//HdbY4J4lqXMeJCix3h5jK14m7PceKS853ietN54cnyieICRvXh2iLF4kaDKeImfxXiar9Z4h5u9eHaMqniFkLF4coGeeLC35XdpdYp4rb/ld6q143etu+13a3iVeKi70nihsMh5scLkea7C8njV2fV4eYSRfIyp33pgbYh6iZKpenl/vnhdXYh4TlCAeFZfjXhvepZ5foyseW+Az3iGled4jqD7eElRh3lFUpB5TlabeVJdqHlbZrp5cX3eeWpyzXlsdct5a3XJeW9503l4f9x5foXeeYSK4nmOkO15lJv0eZSd+XlMUIF6T1KDemFdk3pXaKh6W3vGekRUiHt2crR70mmZfJ1JZ32xVnh9x1t/fe1jjH34bph9+XCcfYk5UX6UPll+mkJefplAXH6jQ15+oUdffp5GX36oQ19+qz9cfqlBW36oQlt+qTxVfq86UX6sNkt+mzJCfpguPn6VKzp+oC4+fqErOn6fKTh+nic2fp8nN36fKDh+oCc2fp0lMH6XJTB+kCYxfoQkLn7mO059ky88fdhLYHzoa4h763KoemJ+xXlbb6l5fWyXeVpfhnmqsPd4oqfmeJie2niZmtR4mZTIeIeQunh4hKh4cnmceGttkHhgYIB4uLXtd6eq2XeQl8l3fo+7d4WPsXeFibJ3g46pd5yuyXdvepJ4Y2yHeI2WwXeTlLp3jIipd4SOq3eDhqh3j4Kpd8Kz73bSu/x23N30eHiCl3l0g595xsj4d56v1XeZqc53iYiud46UuHdhXYB3m6TQd36FqXd9iKl3h5/Cd1togHhxeqV3Z3mid5Sq3XeLoM93dYe0d6y893dcbI54VmaLeFNbgXhkfKZ6m66le4Wb2Xmlt915Ym6YeIeWxHhha4h5bnqeeW16mXmIm8Z5g5bAeYSRtnmGmcZ5hZXDeZys4XmYquB5h5TBeZ23+Xl2kcx6Y3qqe2B7qXxLX4F9l73/fG+Jt3yUssF+oMLaf5a2yn+evtF/m7zUf63N43+qy+B/rcrZf7bT5X/B3/J/vt3wf7bT6X+yzNp/psHYf7nV8H9vgpSAr8XSfmV7o3plgaV6YHmZe1hphHxme5Z8VmmHfFdmhnyhxPt7bn+dfGBzhn1ofJl8obfnepKv03uyxvB5n7XhebnJ/Xmpv+t5pLfpeZus1nmKmcB5g46yeXyGpnlxeZd5YWuAebS+5nijrtJ4naLCeI6Ztnh0eph4d3yZeJumyXiDial4eHyUeYVveHaZorl3uL7cd2aCk3l5kr96fJbEenuSu3qovep5najEeJ+u1ni0yOh4objdeHiNqXlxe515tMTweH+TtXh1e5t4ZXOOeGZ0hXiWnat5bnWFeI2dtnekq8R3u8Ped9ji/Xd+gY94dX6QeIWPpXiNlq54gomceGl4kniNnb54dIOgeImZs3h1haB4j6DAeIGOqnirvN93zdfzd6WqxHeNlbB3bniMeJqhuHeorst3l525d8PN7ndobIB4rL7VeJmrv3l0f5V5wOL/eJSu1Hqjxvp5nrr/eXN6knpnaIt5n6fkd3iO1HdWX4l4aXGneHR+wXiTpPh4eInaeEpWhXlSWpF5UVuWeVNeo3lUYq95XGvGeXOF8Hlgbcx5YmzDeWNsvnlodMh5c3zVeXmD2Xl+iN15h4/oeZKb9HlMUoF6UFaIelJYjHpaYJZ6ZW6uenyI23pNVY17ZXW8e4Wd+XtKXZR8Vm+ofFt8vHxzj898wa30fHhljH2oeap92o7HfYNPbH6VUm9+sVh2fsBbe37SX4F+4mCEfthhiX7gWH9+31F1fs9Lan7TQ11+0UFYfsFBVH66PE5+sjVHfqIuPn6bKTh+hyMwfoIhLn78Pll930NdfbI6UX2KLUB9tktnfOhvnHvkl956U2ifejhVg3qMpvl5VVODepWc6Xl/gs55ZXSyeWRpo3lgYop5W12Beayz83igq+Z4maLYeJaXyHiKjrZ4e4GkeGtylHhkZ4h4tr31d66z43egrM53mqnPd46pzXebrdJ3rrHcd6+95Xeerdd3qrHld7+w3HeTiat3nZe0d56ctXeVmrZ3l5S2d4R1l3fUyPl2gHuVd6qy2XiElrl5wNT4ebu53XeQnLt3gZCvd2VtjHeIh6Z3r6fedp2lynd7gaF3c36cd3aDpHdud5B4g4y3d5aly3eRoch3ipq+d5KkyndzfJt4bn2aeFxqgnhga4J4sszgeWx6lnmEk694fIqheFpkhHh1gaN4mafSeLTD+Xixxf94obPeeWZ0lnlzf6F5d4ateX6LtXmImsd5karaeaCy43mbs+N5o8T7eU5hgHpcb5t6gp/menCMx3tQZIx8f6Lwe0RdkXuUt957jpGdfEhegXySq9l8W3qqfKGwx31rjMh8cYm9fICi5Hp8m896bJXOelVskHtRaYZ7jbLkeniZyHpUaIl6lrf2eZi29HlKYIB6jKXueWd1pXp0jLl7YHCMfG17knxdbIB8bX+be2VxhnyFmbZ8stD4e2+GonumvfR6c4SqeltrhHpea4Z6mafSeYGLsHmDja55bnmUecHP93i2vuh4cXqReaOqz3iywuB4fYuleKu523dzdo93YXOHemiAmXtqfZh6pLzfeXCBpXp6ksZ6kKziemJ5nnqGmcR5fZm5eZSu1XmUs9B5jaa9eYCPp3mZs9p4eouweH2Fn3i5yPF3t6/Wd6SfwXd/h553z9Hud7a10HfEyuR3ydbwd9Pe93dvc4B42dz2d7PDz3fS4/J3d36GeMbP3XdzeoR4c3mDeKu0xHe1vcp3kpGod7i+2Xerssl3sLvLd8PE3Hekpbl3h4edd8XF6Xfb3fN3ydPpd6esvHfR0uN3z9T7d8jJ5nfE1vB4doeheaCz1Hp+iZV7bHiZeaa65HdPTY93Y2Sjd3l8s3eLm953WlqCeGVqonhufcF4dY7SeElVhnlXZot6Z3i0eVVkpXlVY6R5Wmm1eWJz0nk7RoB6XW7UeVlkvnlaY7N5Y2/AeW95z3l3g9V5fIjaeYKQ5nmJlu15kqD9eUtThXpPV4t6WWKeemxzuXp8iuF6UFuZe2t/zntIWY58WXCzfG6J1XyEofR8SlyHfVlrl31ld6h9f43GfZei4X2ssfN9u77/fWZkhn5waIx+e2uUfnlpmX5xYpF+ZlqEfr6h6H2yisd9kHakfXxli33ht/Z8yqXdfJ6HvXx4cJx8ZFuAfH+Py3tVZYV8WHa/e014yHs+XZp7cZzxenqM3HpzhMp6bXW4el9mnHpXYJF6TFWAepGd73mIleJ5fIzTeXd5tXlqbZp5ZGeOeV1ghHmutfR4oanjeJSf1HiMksJ4hoaveHh8nnhpbo94YWWEeLS/9Xeyvu13sb/fd7LE5newz/Z3Y22IeGNngXiEkb53pLDid6Sm1Xejor93jY6md5KWq3eWnK93fHuXd8O6+HasmNB2d3eOd5CYsHicrtN5h5ezerC/4XiVmK13m6K6d46YsXeJkat3q6XBd5iSrHePla93oKLCd56rvXebnrR3kJSsd7fI5HfLz/J3u8Tmd6q31Xe9z+93aG+EeGhxhnjD1fp3usrqd73S4Hdmbo54v8vpd1xigHhjaYZ4aXCMeHB4l3iJkbt4pLXpeGRti3libIl5bHeXeXWCpnmCjrZ5i5vGeZKp1nmard15l63beZCp2Xmbt/B5kLHyeX+Tz3mWqvZ5fpfveWqE2HpOYZh7Znyce11wqHqDntR6orjhe3KUxXtbcZp8iKjde2Z4ont1iLZ6eY28eoGZyXqNp9V6kKzZeoqu2nqIpdN6hqLeenma1XpngbV6V2WNemdxgXqBhox6jZOWepWfrnqrusx6e4eYe7rL5Xt0fo98pLbWfJWozHxzgpx8pr3le4Odxntkd5l7epS7em2Ap3pwgah6fY+4enKGrHprgKV6gpjEemp6l3tXZoF7gpfAe4igy3uNo897o7npe1llgHxgaYN8WmuFfJu543tjeYN8a3eUe5y143qNp5Z7gpiteqTE6nmess95iZK6eG57lHh1dI94bHCIeLO55HecoMR3iY2sd4qCnneThKB3p6/Gd8zM53fOzul30djxd9Hd93dzd4N4cnaBeMrP53e0wM93ytXjd9TZ6HfGxdd3wMbZd8nQ4He7v8x3tbTCd721y3e7usp3uLvEd6eus3fZ3ed3xs3Qd6ersne/vdN3xsvnd7XG33ezvtB3x8jYd6yru3eKYX11ztXkeWV0h3qZrdB5iKHOeYGQsnmcod53WVeUd1JEgXdnXKJ3i4zTd1hcg3hkc6Z4bYTDeHmP1HiJmOt4f6L/eIKPs3tKWZh5WmmmeWFwt3lmddB5coP1eVtu13lXZcB5VmCxeVtntnlmc8J5cn/NeXmI13l/k+d5ip7zeZGj/3lKUoN6T1eLelxhnXpmc7l6fJLrelFhnntwid57TGCXfGmGzHyHqfx8UmWWfWh6rX12j8d9j6nofVpkiX5vdKB+f4KzfpOTxn6ioth+vrz/fru1+H6no95+k5DMfnt7sH5iaJN+oKvwfYeSx31zfKl9YWiOfZ+u73x/j8h8ZHWmfFBgiHyCo+17e5/0e3KS5Htlg8x7VGqoe0VWhnt6luZ6a4TFemZ3snphbaJ6WWCMeqSx/nmepPN5ipPfeX6Jynl5f7V5bnWfeWRoj3lbX4F5pq3qeJie1niJj8R4f4W1eH59qHhxeJt4cHWXeGpvkHhjbIl4Y26JeGhsgnhwdot4ZXKMeKCr7HeLmM93W2WDeJSizHeyt9d3jaW9d5akvXeOkKl3f3iPd7u083acmOB2amOKd7e93XegsM15aHmRepapxXp7dot3hpajd5+qu3eXnK13lpind6mhuHeuqb13pKi9d6qmxHeqtst3ta7Jd7KvzHeqwtx3vLTTd6+vzXelr8h3o7TOd7S31XfJ0fV3aW2BeHN2i3hsd4h4Z26HeGpshnhoa4x4ZmeHeGJlgXhtcZF4dHmheHuIsniir954Y2uGeWp1lnlndZV5d4OneX6Ls3l8jbZ5gY6zeYCSuHmEnct5g6DYeYGZ1HmBmdJ5gp3ceYys9XlIW4R6h6bYe3WO33pLV4R6b4bAepa143unyeZ8WGyXfHKMxHySsex8jKjgfHuTxHxleaJ8m7z0e3mPvXtTZIB7jafkeoCZ1nqHnep6g5zkek9ptXrPzZJ99vCcfdfRj33JxoN9srJ8fampdn2dklh9oYxKfcuvbXyrom98mZBnfJiUbnxkb5F6XmqOepKt4XmIn8l5orbpeWBsi3ptf6J6dYqveoGUv3qDmst6Xm2Le3WEp3t6iKx7a3iYe5urznuDlq98q8rhfJ+303x8jKN7mbrNfGJui3qZuul5mbXveYWgzXlgbYB6lp+6eISMvneBfZF3f3WMd3yDmXeQmbJ3qq7Fd6OrvnestcR3vr3Md7HA03fBy+B3xc/ld7zO4nfT2vR30NXqd8HK3He9yd53xNPed9Lf5nfV2+N31dLid9Lc9nfQ3O930trrd87P5HfAyuR3xtTnd8bQ4HfK0uN3w9Lld8XY4HfG1uN3ztj4d+Dn/XfR2fd3ydDnd9nj6neeusd4jqm0e5a2vXp0iZR6kZbCd7LP63qKoMh5bnmVeYKGvXeFgeR2VFCPd3Byu3dVVoJ4ZW6leHGCw3h6jtR4i5nreFZejnk7QYF5T12VeWZ9ynlvhMR5aHbEeXeO0npOW5Z6XW/EeVdmtHlZaLp5X3DFeWx80nl0g9h5gJDmeYWZ8HmLoPh5SFOBek1ZiXpVZZ16aXzBeoWi/3pZbrN7fZ36e1Zxr3xzmed8TmOTfWV7tH2Bmtd9U2GHfml5qH6Hk9B+UluAf5Kn6YA+aI2AAAAAAAAAAAAAAAAAAAAAAFxvlIF2eqN/jpbKfmxznn5XXYF+kJjSfXh6rX1eZIl9k6XkfG+DunxZa5x8SlyJfH+g+HtwkOJ7YHzDe1Bmn3tHV4V7fproenWM0nppfbd6YW2fellgj3pRWIJ6kp/qeYGMy3l8hsJ5dH+yeWx0nHlgZ4x5sbr4eKGn33iPls14hIu6eHl/qXhyeaF4aXSWeGd3lXhyfJx4eH6eeH6FpHh5gZF4f5OyeIOR0neOmuF3oaLVd7S+63erwup3prPZd52sx3eYn7p3ioWhd9/C+3adj812pp7cdo+JqXd+h6F5coKael9vgntvdYx5lqG1d52ltHetssJ3prXFd6euxHemqMV3pKvDd6SwwHedr7l3ssXSd7vG1ne0xNd3xs3kd8HM4ne8yt53vMzgd77M4HfM2u53ytn6d2ZugXhwdod4cYGReG96kHhudpV4cHqieGl1l3hlcY94YW6KeGV0knh6f6N4goqpeI+avXi0wvN4ZWyHebnJ/HheaYJ5ZXKNeWp4l3lwgqR5dYu1eX6YyXl/mtR5gp3XeYSg33lRY4l6coSueltqqHlTX4t6mrX2eoGm3HpOXIF7Z4KffHCHmX6SsMx+uNn9fVtvhn1phKt8Zn6vfI6t7nxWaIx9ZHigfWR4n31gcJZ9VWaHfYyp4HxbdKl8h3lIf6aUUn+2pV5/w7Bif8CtYn+rnFd/lIpMf4t/RH+SgUV/m4hEf5J+QX+BcDt/3dbSenKLuHtke6N7W22Re5Kx73qduOt6fpfEepCo3HkAAAAAAAAAAICOoHqOrsZ8lLTMfW+Hnn6Ts9N+pMnqfsHi+355jZ19XGOBeYaRr3psf5N6ZXKNepGx53mrqth2nnGddoJGbnaEdph2gHeLd7y22HfLyOx3u8DXd66tv3e4tsZ3tLfHd7u5zHe+vc53ub/Od7zG0ne1vs13vr/Rd8TF1nfV1eZ32dfsd9Ph5XfU3uZ35+Pyd97m9XfY5/l32uH0d9jb7nfT1+l33tzpd9zd9HfW3fN31+Ptd3R7hHh3eYB45O37d3Z1gnje8v93y9/2d8PT73fI2vN3xe75eJSww3q74e56gJSveZCNt3d2iZx6ZnWLerHF8nmBi615g4nId1pYknd4c8J3oZ/6d2Jponhufb14gJLYeI6d53iXqft4TViEeUtXjnlXaox6WW7EeX6Q/nlNW4B7fJDVemF00nlic8h5Xm/AeWt+1nlyhtx5d43ieXuQ5XmAlex5iJ72eUZUgHpMW4p6WWunenKI03pLW457aYLKe0tekHxphsl8RlqEfV12qX17ltN9U2GJfnaHvH5PW4F/YG6ffzdYlYBmdqqEZ3unh1hskohje6WIWm+WiH+d1Ydhd6WGAAAAAIifz4CUn9B+eHqjfmFfgH6bms19enylfVpjhX2LoN18b4K6fFtuoHxPYox8gaPse2WBvntRZpl7hqb+enqW4Xpyh8x6aHmzemBrnXpYXo16o6v/eZWb6HmKj9B5foXBeXB5rXllbpZ5X2KHea6y83ifo914j5XLeHqGtHh0e6V4cHWceG1yl3h4eZ54gIeneHp+nXibo8t4YWiCeWt1jXlxiHN6nre1esXd83i12fV3qsvld6yyznemus53l5+5d3l4kXewq9J2pZ7UdoqNqneotdp4Y3KHepSt0nqyyeh6rrDZd6Snwneir8F3sLbJd669zXewvM13ubnOd7i80ne6wNh3tL7Xd7vO3XfS2Ox3zdXpd9PN5nfM0ux30Nnzd87X8XfZ4fx3bHWBeGl0hXhocoZ4bXOGeG57jnh1gZt4fYeneH6IrXh7ga94dHqfeG10kXhkbYd4amuMeHN2knhxd5N4d36heJOawni/yfh4vsz9eKu773hcaIN5a3qaeXCDqnl/lcV5eZDGeXCEtnl8j8Z5YXKoeVFdjXlse7R5e4zLeWJyqnllbqp5k7XtemF2jXyry/x7tNXwfnaLnn95kKd/coecf2N2h3+mxuR+hJyzflxvgX6HnsB9hZ/RfIii2HyLpeB8gZrgfIaLln2XnJh9r7KqfczQvn2vsZh9qq2WfZKXh33e49l8xMfJfL/CvnySmaR8aG+HfI2u83uEmtl7VWGIe3uVxHqw0e57X3KFfbLU9X2Np8J+YHKHf3CIn392jqd/bIOZf7XZ/H6QqcV+aXmOfnuMpH2RpMp7kqLPd8fM73aPhK53eHaXd2p/lXu1yr16l6G5eJWTr3emX3p11Km3doeaonewtMp3qKnDd6mrxXevtMJ3trjJd6+2xne0vst3rr7Nd7PAzne5w853t77Md7e7zHfO0eF319npd9ja7XfN4+d30uHpd+jl9Hff5fR319zzd9ne8nfY4vF31OXxd+bs+Hd0eIN4dHqEeHV9gnh1e4p4e36KeHd+iXh4eop4d3yJeHF3g3hzd4N41+D6d3V0h3iEm6t6uNLgeoabsHmanLx3Y3GJeLDF4HpzhqV6c4Skemx7oHlsdr53eXLId42K6ndcY554anq6eHmKzniKmOl4kaH3eE9agnlXY515pr3wenmLkXtjcaN6RVeMeoeg73pQX6N6fJL+eURRhHpGUoR6Q1CAeoKg/HlCUoB6RVOBekpZiHpNXo16VGeYemF3tXp+mu56V2yne36e8XtYb6Z8fJzmfFVrmX1xjcd9mbb7fXB+sX5VYYd/b4O5fxE9iIBXZ4yHfp3TiH+j2IhvkLuIV3GTiFdukYhUao6IXHOciJO19IeCmdOEhJrIgK2o2X6AeKF+vLnwfY2Qwn1ncph9mK/zfHeLyHxjdqx8VWmXfIqs+Htpg8B7UWSXe32Y6npxiM96b4DDeml2sHphZ5p6WFqIeqKk9nmVl+J5iYvNeXuAvHlvdap5ZWyWeWJhiHmzsvh4o6bjeJOa0HiKkMV4g4W1eHZ2oHhwcJl4eYGkeIWQvXhzfJZ6mZ/feJepqXmCj853ZXaaeKW2uXqcpMJ3ztTzd7LD33ezv9t3pKvCd4eBonfKuvZ2s7LZdnt5knearM93X2yAeo+kx3qFmrJ7wdf/eLrA2ne7v9h3usvdd8fP5HfC0+R3xtLid8nL23fGzd93ydLnd8TS6XfF2+130d3xd8vd7nfX3vF3ztfwd9Tf93fU3vd3cHSBeHZ5hXhzfI14dX6SeHl+kHh1e5J4c32WeHqEn3iFiqh4gImteHV/mnhteIt4ZXKCeGZng3hmaYF4aG6FeHR8mHh6f554gYmqeKm24nhweZh5dICheXiFqHmKmsJ5WmiLeWh4o3lWZIl5nLL+eHR/snmElNV5eo7MeYKV1HmAjsx5gJXOeZOn7Hlaa4F7ip3Uellmhntkc4R9uNPufZCluH7C3vt+cIGRf3SIl397kaR/gpquf4SdsX+YtMt/lrTMf4+rw3+Jpb5/gJqyf3WPon9uhZh/ZXmJf11wgH+v1PB+r9HsfqfG4H5/max+gZuufqbF3n673vh+X3SBf2Z9jX9vhpl/comdf22Bl39ecIR/mLTRfnKFmn6kv9l9cYKYfYOUrny5zPN6AAAAAAAAAACdnaF4zt/veKysyXifrsh4n63JeIeSpXi3udp3j52xeKK+1njA2fB4fX+ReZecv3elpLd29Or/dp6qs3eyu8p3xcHRd8K9z3e5tsd3urrId7i/z3e+wNB3wb/Od8XE1XfP1uZ34eX0d9/h8Xfb3/F31uvyd9ro8nfv6/t35ev6d3R3gnh0doB44ev6d9rr9nfn8Px3eX+JeH6GkHiAio94g4mbeH+Cj3hzfod4c3uIeHB9gXhvfYF4y+L0d4+dsnirt+F4W2iDeaKQwXemqs13hpSmd3ZyiXdib4F6f5Gqe4eiznqMpc56fY6+eYWJ7HeAgOZ3SVKKeFlqqHhtgMF4eorQeIeY4HiPo/V4T1uOeURNhXlNXKZ5QU2heV5sj3tpgLh6SVibek9dnXpIVo16TFmQelFhl3phd7B6V26kekxejnpUaJp6WW+hemR+s3p3lNV6SluKe2eBxXtJXIx8Yn25fEdZgn1kfLB9h6TlfVtslX6Nod5+boO1fzFZk4BbaI+HhKniiG2Nu4h8o9eHkKrUiZ685Ip7j66Kd5bFh2aHsoeRvP2HUmaJiGFnjoNscJGAlou7fmhojH6cpuJ9dYO2fVZjkH2CluR8Z3m6fFhrnnyIp/h7Zny6e1FilHt9lON6a3y/em14uXpqcap6ZGSXelhXhHqgoPB5kZbdeYKGxnl4fLh5cXOpeWpsmHlmZIx5YF6Eebe6/Hirte54oqvoeJqj23iMlsZ4iJbHeGd3m3ljc4x6fo+0eWxxhXl+k3x7XGmAecrk+Hmuwdh4m6y0eoaMl3nK0vZ3nanJd4KLn3fCuPp2qaLhdpWiuXeJkZV5k52dfI6jxHp0hZ57ZXiIe9zV7nfI1eV3197ud9Hh83fe6P53b3iCeOPs/3fd3vp31t72d9jl93fW6vh32+b+d+Tn/3fc6Pt35+v9d3J2gHhxdYB4dHiCeHZ5hHiAeoV4e36NeHyBk3iAgJB4e36XeHJ8knhwe454eHySeH6EoniAhqF4eX+YeHN7lHhudIx4bXSJeHN9k3iDkKt4gYimeISPrnhlb4Z5gI6veXaCqnlcZoZ5mKndeJKj03iZrOp4WmeIeXGBqnl+jsB5fIzCeX6Qx3l/j8h5gY3IeXuPxnmCisN5fZTKeYCW03mryfN7Z3uSfLTG93oAAOF2ACbZd3eKrHu50vR8n7PPfXOCl36LnrJ+jJ2ufoaXpX56jZl+eImXfoGUpX6LpLZ+lrPGfpu4zX6dus1+mrbLfpCrvH6Al6N+bX+IfrPN2X2UrbR9d4iNfb7d5XyTo6d8cn2AfLHEyXuCjZh7uMrWeq292nl7got4AAAAAPHK8XaKmrx4q7rWeKWyzXizwtl4yNT7eG90iHlpdIZ5Z3OFebvQ6nimuNN4mqvAeIqOpXjY5fR3e5CbeLvQ43iRo7l4g5CteJqpxXehvtR2gXGHd5uZqHe2ucZ3vMPPd7S8yne+wc53v8TSd73G1HfJ1eh34Of3d+jp+Xfs7f135+v8d+Xw/Hfn7vt3fXqCeHl8g3hyeYJ4dHeAeOjr+3fk6fh35Oj2d3x/iniDipR4hI2UeIOIl3iBho54d4WJeHaCiXiIfpF4dXyJeJOXtXiOqtJ4fYqseYWLrnjLye53lpeyd4d+m3eLf6J3mZe+d5iwzXtldJN7m7rrepSt3nqKm954UVSBeEVOhnhGU5R4WGapeGlysnh+hdN4UV6HeYGZt3qOoeB5W3C2eXKI1nl0i7x6uNe/e15trnpJVpB6XnO6emB0tHpabah6UmWdemiBwnqCnuN6YHqyemOAt3p2ldJ6i679elVrnXtsjdB7Rl2LfGmJxXxNYot9bYnAfZS1+31oead+oLr8fpGj4YCtqu+DdJDDiGyKuYhzmMmHXGqCi3GEmYyFmayMkKO1jGRzg4x4k7+HXn6jh05miIhSZYaHVJP9fqWe1H5zdZ9+VFuBfn6MzX1fbKB9jaX+fGl8wXxSZZt8fJnoe2R7uHtRZpV7gqHvemp7u3ppdrJ6anOvemRmmHpbWod6o6DyeZGT3HmKiMx5gIC+eXV3rXlvcaJ5b22aeWxpkXlpaY15ZWmLeWJnhnlnbpB5bHaaeZmo1XlfaoR6cHudeWZuiXmPm656Z26IeXhrpndrd495e3+ZeIaYnHrA1+h4oavNd4SLpXdncYR3ZmKCd4F8mneYrsl3lbPWeWd8o3qrzP16rcbie5aXpXjIy953xtfod8jl8XdpdIJ4anWDeHJ4iXh0dYd4dHSDeNjp/3fT8P53zur1d2d6gnh0doF4eHaDeHB5hHhxd4Z4bHiEeG95hHh2e4V4dHqGeHd/jHh4g5N4d4KVeHeCnHh3gp54cn+WeHeElXh7g5p4fYqleH2KqXiBjKd4kZy+eHeEnHiAhaB4mqa/eYmYq3qQnrZ6aXKHem17lXmXpNZ4go67eHuKtXijuet4epC3eZWt3HmTqt95h5vTeXqLv3l7ibt5eom4eXeKtnl7ir15eom9eX+RxXl4jb55karbelhmhntVY4B7aHuhemx7nHpxhqh6gZm+eoSVuXqEoct5AACcdgAAAAB4kuJ5rsv9epChwnuhs9p7jaO+e3WFmnu50e56orTJepKfsnqJlaN6doKQerrO5Xmap7h5go+heZ+t0HhXWoJ3SC6MdlxUhXelqdh3fYeVeImcsHiywN14w9bzeLfL5nipvdd4srzYeMHV9HhodYV5ZXGAecja/Xhrc4d5cHeKec7c/HjD1ex4sb/TeJ6quHiGkZp4zODvd6u5xXeYpLJ3d3yHeMjd73ipuc54kZu0eGZrgnhocYh309HvdoqKkXeaoKJ3t7rMd72+wnfP1OR30uf5d+bi8nff6PZ3cHmAeHN5g3h0e4F4dXiEeHZ6h3h3gYh4dHiGeHZ5hXjv5/134uj3d+Xp+ndxd4J4hIuYeIyPm3iGjpp4gouZeHyGknh6hZB4i4eVeI2ZrniQp9B4e46wearA5HjEzvJ3nZywd3N3hndsdIp3iZCud66tzHeYr9V5aHePfFdoiXtSZYN7WGiFe1ZeiHlwbKN4Vl+deEtWlXhRYZ94UFybeIif6nh/ka96W2iFeoWZ0nlTXqJ5XWi1eVdknHpqept7Y3raeT9Ng3pjdLd6dIfNeomi6np2ktV6d47SellqkHuGncp7TF2De1Fok3tfea57dpnee05nlnxwkdB8UWaQfXSOyX1PXoR+b3+wflNghH+EqOOBfZDFhnaUyYhUa5KIhK/2hml4i4yLnbCMl6u+jKK4yYykuceMrMLmiWB8nId0msyHepnNhwAAAACrqud+cnWmflZbhH6Dj9N9ZnWrfUtYhX10hsx8VWecfHyY4XtjeK97UmWTe4yp9Xpsfrx6aHWwemx0sHplZ5t6X12NelZUgHqZmed5k5PZeY2NznmHh795goGzeXp9qXl5e6Z5dnmkeYOLuHmFkb95cXqleW10nnlscpx5oanheI2Sw3iDga54kYO+d6CXzHecnMB3ut7seIuUnHiMmKB5kJ6xeJeiuXh3gJN4fJCtd5CevnfH1v53prrceXOHrnqZvup6nbrae3yLonrS3/h3y9bud9bf+Xd0dYJ43+3+d3J5gnh8gIt4e3yIeHZ8gnhzeoF4dXyGeHV6hnhufYZ4eHuGeHx8h3h1foh4eICKeHSBinh6hI14hIaSeH6DkXh8hZJ4e4aVeHqFl3iBiZZ4foeaeH+LoHiDjp94jJmseIiKq3hubZJ4bWmDeYCPnHpxfop7i5qoe3KDkHtzf496ZHCIeYaNt3hxcZN4cHygeIiVu3icrNV4qsDreLHI/nhibY55cX6meYuZyXmds+l5obTreZmr4nmJntJ5doazeXKArXl4h7Z5gpTDeYme0XlygJ57epC7e2Jyjnyuy/l6ZHKOem19m3pjeZx6Xm6FelxmhHpga4t6V2mAelxphHqtwvV5XGaDel1ugXpaaIR6scn7ebrP/nmluOV5mqnFeX+NqHlve5J5bHWGeWVvgHmtwdl4rMHYeLPI5XjC1fh4u9D2eLTP6Xi11Pd4ZXGBeW55inlud4l5a3OGeWx1inltd415dH6UeXZ8kXlxeIp50d7+eMrY83jH1ep4tcLVeJymt3iNlqJ4f4iReHyHjHh5gYV44enxd9LT3Xewt7933ef2d36FkXi6xNZ4cHyRea+62nhvZYF3uqTRdoV1kneLf5F3qZ+3d8K+0nfLyNV32N/qd9fj7nfb5fN35vP4d+zy/Hd4fYN4eoOIeHuAjXh6gYt4e3yFeHuAhnh+e4N46uz+d4SFj3iIhI54hoyZeImOmHiKjZR4gYKMeISSunh/lLp4dpW2eYuXt3i+0/N3iYidd+TU83a/vNp2hJKmd6zH5XducoJ4cXOSeGl4knuyyvl7VmiKe5m//XqWreF6d4K7eEFWg3hWZ514b4O+eLbH/HmBlMJ5YXCMepaqyXqZqcJ6W2eheTtDf3lETYt5WGmveYmf0np4itx5eI3ueUVSiXpdcK96haLuelZnkXtZbJN7hJ3Oe22Et3togbh7gZ/ge0lcgnxedah8f57dfFlslX18k8t9U2CEfnSEtH5YZYl/gKXegXmMvYZshraIjrn+h4O184aHmq6Llai5jKS6y4y6z9yMfoyWjIKY0IaHuO6GbZLFh2iCr4cAAAAAo6ntfnFzpX5TWIF+go3TfWVyqn1LVoR9dYXNfFRik3x3kNF7X3Sme1Jkj3uSrvx6dYrKem5/u3pye7h6cnStemlnnHpfXIt6rqj9eaKe73mcmuZ5lJPXeY2NynmQmtd5srv+eVxhg3qWpd95fYm5eZCbynltdJl5mqTceKy653iUmcJ4kI61eHl0lXiyrNl3d3Wbd5yc2XZwa5p3i4SUd6invHd/gpJ4go6eeIycuXjB2vl4bHaAeoeYsnq80vp6anqUe4GWqHvF2/p3v+Xud8Hl8Hdwf4V4eYWOeIGJlHiAhpF4fYSNeHqCinh3g4l4eH6HeH2BjHh9gY94doOKeH2CjHiBg494foWQeISHkHh+h5B4goiVeIyKm3iIipR4iY6YeIqSnniJkaB4h5KheIaXrnh2jKd4psPieIGXrHl9jZx6bnqHe4aZpHt1g4x7la28esfc+Xlydox5aHeReGVyj3h6gqN4oqnIeKq73ni1xep4ssXreLvT+XhgaoJ5YmuFeWNsiXlqc5N5a3eVeXB6m3l9iq95jZ/JeY+fynl+jLR5bn2ieXWHq3mctuV5dYetemV6oHqFm8B7orzjfGt8lHxbbY16a3aWel5qiXpbaIZ6WmiDelpphXpfboh6ZG2MemJti3pebIp6XGeGeq3C93mardd5jaLCeY6gwHmMmrx5iZe4eYeVsnmBkKp5fYuheXiFmnl6h595fIuieXuJoHl2hJt5eIageXSCl3l4hJp5eoSceXuEnHl4hJx5doOaeXeDl3lzeox5bHSBecLQ43itu8h4naq1eJyisHiQl6R4ipGceIiQmHiBjJB4h46TeISIjniGhot4eH6AeODr83e+ydZ3w83ed4WUpHjG0eN5ws/fesHQ4Hquvcx5c5TWdp+Pv3akjKh3f4CRd5WXqHets8N3sbzNd8XQ4nfZ3+t35/D6d3N8g3h1eIZ4cnyHeHV7hXh7gop4goCIeISHkHh4eoN49O/9d3p/iniHjJN4gYWNeJmcsHiNoc95do6xeY6swXunx/t4cnWMd7qiynapiLF2p5TEdnJ1iHeoxuV3tsrwd6um2ndXYYB4tc7+eoObzXpZaYt6hJvBepKu0nqox/t5mbDgeZOszHmxyPB5us//eXyLunmkqvZ4cHGveHJ7wnhgZsN4c3zqeEdNhnlUXZN5b37KeYid8nlEUIN6RlWSelJorXpnfK17Z4Cwe193qntaca17dZzfe157pHxefql8bY3BfIyr6Xxhc5t9g5bKfVhkhH6pscV+XmuNf5Ws4ICbpN2DWm+YiEhdgYhdequHU3emhneIl4p0gpGLrb3SioKW1IZ+qeGGTmuRh4Su7oeSr+6Fh6vmgJql4n5ydqV+VFiBfn+J0n1ibKd9TVaGfXiI03xZaJ58gqDwe2SAwHtRap17SVuJe3+e7np4k916dofQenJ6vXptcq96ZGaeeltbjXpYWYd6XmKRempzo3p4hbV6bniiellghXpbZIV6oLXteYWNunlfZod5rb7weJCjx3iOk7x4hY+xeIWLpniFgpp4y9b9d8bM73eqXpp2AAAAAAAAAADMxtN3nKO6dnNzgHi20Od5kaSleoCKhXqgss14jaS7eHiClnl5g5Z5a3uKeXOJnHl7j516doOResPm/HmYobN5bXSDecvc93iVqL14aXaDeG92g3h5gYx4eomQeH6Hi3iCh5B4hYiWeIOKmHiKk5p4gJCZeH+OnHiEjqF4m6e5eJuqvHipvNN4vtLveHCDlnmQq8d5bYKVem6ClnqKob15aXuPebTS8nigr9Z4pbHLeG58mHhhaYZ4e4mieJemwXiot9l4ucPmeMHI5njA0PJ4xdb7eGNtgXljcIN5ZHGFeWx4j3lwe5Z5cXuYeW5/lnlxfph5cX6aeW19mnltepl5a3iYeWV0knlkd5N5cH+jeX+QuXmHmb96ZHibenOEn3t5i6F9hJeufaC41XtWY4B6a3yfemFzknphcZB6XGyIemZykHq30Px5WWqCelxohnpdaYd6W2iAeq7L8Hmmxe95q8Ppea7E7HmtxfJ5rMTreanB6nmkvOJ5obvbeZ+20nmhtNJ5nq3NeZCdvXmOnLh5iZezeYWVr3mElq95hZOpeXqMnXlwgo15y+j6eLXG03idrbR4kZ+leIqWnniQlJ54lJumeJScpniSmqF4ipSceImQmniLkZx4i4+aeIWVmnh9ipB4fIWNeN7q+3fS1Nh3y9Xfd9ju/ne8z9Z5g42Se7zM1HuptsF7tsTResnP5ngKAuJ0v8Lrdmx3jHd7fpt3hoaad5ucsXetttV3vb7ed7nO5nfG1ux31eL1d252gXjM5Pt3kqCseJ+nrXnc5/d3xdXfd4CNnHipu+J4aHCTeWF2n3qPse96b3eWeK2As3aTa4h2m3OjdqiCwXa9rOp2hoOsd6eu4ndlbox4fYiweJ+z5nhicop5q8bxeJKftnl1iZh6nbnLesfh/HqbrNR4lJnJeKgA3HXD6/J8bnyGfa/M2HvE5Ox6bG2ueJih+XhRV415V1uSeVhnpHlzf855R1OFemFxtnpshNl6fpr5ekZZjHt5ldN7couyfEZbhHxeeqd8cZLFfJrA/nxhdJp9a36qfYSYyn1aZYJ+nJ+zfoSEgX95jbR/ZZbbf1xsk4ZKXoSIdZzch1NzoYdWcpiHfKvjhlZvj4eGtv2GU3Keh3ef34eEpuOGAACte1Nfhn+FkdJ+Z26ifpul+X15gMN9X2WbfZWi/Xx2g9J8Xm6tfElbj3x0m+x7W37Ce05qp3tGXJV7QFKDe3aR5npxgc56eYfQeoSV4XqVqfR6Ul6Ce6G1/XqMmtp6cXqwelJbgnqfqvN5hYrGeWFkj3lhZYd5oqTYeJSVv3hwdpp4aWyNeGBigHhsaIB4dn+OeJiRw3fh8vR6e4yWfXB9hH+uycp+eZyZegAAAADwAMFywdnxeo+mtHp8i4J7ye3ze7bN2nuVlK14n6W0eKi/y3jL3vp4c36Je6m+0Xu72O57ZHKAfG5+j3xqeop8sc7ne3eJmnuy0vN5jqa7ebjT73jH1v54aHOGecTU83iyxt94uM7meGV0gHmzx+B4r8TfeLXJ6HhmboN5rLrgeLPF43i90+94jpmqeXN4iXmqvdd4bnGJeLHD73e4y/d3bG2FeIOQo3ijrcd4uMPgeL/R7HjL1/V4x9n+eMHW/HhncYF5aXCCeWtyhXlqdop5a3qOeXF8knlxf5V5c4KaeXmEnnl4h595eIiheXSDoHlzgqN5b3+feW1/nXltf5x5bX+deWx7m3lsfZx5ZXqbeavL/3lthqt6bIaneoaYqn1peIN+eoiTfX2QrnpgdpJ6aHebeml3knpnepZ6aHyWem59nHpugJp6bHyYemx8m3pneZd6aHeRemh3jnpndYt6Y3CGemZ1jHpmdY16ZHSLemJyh3phcIF6uNT+ebrU/Hmpwd15nrbTeZytynmRn7h5g4+jeYCMmXl0fIh51NvxeMPE2Xipt8R4pLPCeKGuvHiaprB4o6SzeJWeqXiUoap4lqKteJylr3iaqLJ4lqOteJ2lrniZoKp4kqGneJGfpXiWm6Z4jpejeI6WoXiIjph4lJeheIKIj3iAfIt4tr/SeXB4gXu2yc57xdTfe4mVnHt/kJh6dX2NeYKJoniiq9F3nabOd4mOsXeAf5t3cXqKd3N6h3eLepV3nZqud9Ls/nnd+P96Z3WDeK6853iEl8V5cYiqenaMtXpnf6Z6iJ29enWNr3qdrth4t8jmeK+83HiVob54kanCeJWuy3hyg5d5cIKYeaKpy3h2epd4fYOceY+exnmWpdN5d5Nhe36VxnpugJ57bX6qeXKQkXu31t591vX6foubpH+oucd+ip2lfXmMnnx2eqJ5la/eeFligXloa6R5eYjTeUxalXpqe9V6PkuBe0lYkntNYZ17TGSfe1Frp3tyldl7RluBfFdunHx5k858UmGFfWZ5o313jbt9mLPnfWx+mX65vsx+kI6Jf297nn9KabF/mLT2hFpwm4d2mdSHcJTRh2iJw4dmh8KHaYzGh1t2pYd3kcmFAADDfF5pkn+ClNN+Z3GjflNZgn6JlNd9cXi0fVxjlH2Vpfh8eYnQfGFyr3xMYJJ8QFaBfGyZ6HtijN97XYDUe117yntWcbR7aIC+e3yRy3uCls97dYa6e1ZiiXuFl916b3u5emBnnnpUWoh6k5TleX98uXlmZZB5qq3peI6MuXh0cZJ4xcf+d6+04Hevn8N3pqTAd7/R4Xh4iZZ8yun7fYWUmn94hId/i52dfo2jpn/E5uZ9eIuYe15wjHtecI17X3CMe7PT+3txf457inigd9S3/XZoa4130s73d8vI6neMi5h4lJWZeHZ+inm4wdp5e4OSeoydsHmis9R4eH6aeHJ6j3iwuNx3zcjzd4GDmXiLip94jJGkeIONnXiHl6V4cn2LeHeAjHllcoB5qrzaeGl0jXi8z/l3m7rcd4Sbuneut953cHmQeIiNo3igpMB4q7bSeLbH33jB1Ot4ztz2eNLg/HhpdIF50eD8eGdwgHlocoJ5a3SDeW12hnlxe4x5c4CUeXSFmXl2hJp5eIadeXuKonl/jaZ5gpGseX+Qqnl5jKh5d4upeXqLqXl5i6h5dYikeXGEoHlvhqV5bYGfeW6Bn3l0hql5j6PMeWuApHpxlsx5lqm+fHiKk359jJd+weL9fKG783l6jq56bXucemx6l3p5ka56eY6tenuPsHp5ja56eI2uenWLqXp4jKl6eoynenOEnnpyg5p6cICYenCAmHprepB6ZnSIemRxh3pjb4N6q8LdeY6htnmHlql5fImZeXJ9innY4vx4bXSAeW12gXnV5vx41uf3eNPk93jO3vB4w9LheMnM33i5xNR4s8HReLS+0Hi5x9d4t8raeLjJ2njAyt14vsTXeLnF1Xi5xNV4vsLVeLbD2Xi3w9l4vcfdeLm+1Xiqvc14q7PFeKqyy3ihrMV4kJqxeICMp3iRoKx5j56ner7K2XqFkJ56a3eIepGoyXlwepZ5u8jzeKm52XiXpr94hpGoeJKaq3iFk5x6hJqpem2Ep3lfcJd6cIeZe6PP6ntxlb95mKDBeVtuhnpldIZ7f46veGt0iniztt534d//d4mXqXh0g5d4fYqaea7F6HiLkLR4nqXQeGl6mHmBnMR6n7fhe5O2/3pRZ4t7WGqTe09chHvN8ft9jaawf8Li8X6BlJd+wdvdfpWstn6Urr99Y3WEfa3L5HtWXIV4laXleFVgm3lDUIt6aX3gej5NiXtHWJd7Sl2Ze1BoontfebZ7b4/Se4Wr9HtIW4V8Wm+hfHaRzXyVuPt8dY24fXWOu32Urt59YnCMfpejx35cY4F/Y2iKf4yj3IAAAAAAaWyBglBig4VsibiFWW+XhXGCr4MAAAAAdZPJgJaj4X5+i8F+ZnOjflNdhn6On+d9e4nKfWt3r31cZpZ9TVeAfYWa33x1ish8ZnyzfGN+sXxggLJ8cpbLfHaW0Hx4ksp8a4KyfFNihnx4jMF7V2eSe46l8np0hsp6WmajelFZk3pNUYh6lZf9eYmI3XlqaaB5kZLPeHd1nnjHxP93r6zVd6Gcvne1tM93kXKmdqG80HuMoK99udXifo6fo39+kpF+qcfKfqK+w3+lwsZ+fpeqe3OIqHtshaJ7bYane7TU/nuvx+p7osDceIWTo3hyhpB4dn2TeMTc+Hevw913ipeud36GnHd/fpd3dGqEd4V8lneCgpZ3gHqZd29khHdta4t3Z2aDd3l2jXd3eZB3fnyVd32EnHd8iqZ3iZ23d5mjwHeTn7x3s7/hd2hzg3hsfo14gJWoeJOftHicrsN4q7nPeLjJ33i7zuN4x9DreNPf+3jI3vN40eT9eG92gnlxeIV5b3qHeXJ+jHl1gI55eIKReXmClHl2gpF5eYWWeX2JnHl+jqN5fY6keYCPpnmCkap5gpSteYGXsHmDmLN5h5u3eYibuHmGmbZ5iZy5eYebt3mBl7F5fI+veXOHp3lwhqR5c4umeX+XuHmFm7h5XnKSemZ6nnp2k7N6prnIfZKkr351g4x+p7rMfI6punzE4Pt8Xm+KeneJpHp3iqR6eYymenqMpnpzhZ96c4KcenSBmnpseY56Y3OEer7a/Hm50fB5rcLdeam/2Xmpu9V5mam+eY6gsXl+jZx5eYaSeXeEjnl5gox5eX+OeXiBj3l0gI15c4CMeX2KlHl/ipd5f4qXeXqFkHl6f4x5bnaDeWp0gHnU5P14zeX6eMfi9njM5vt4anSAedLm/3jP5v94z+X+eNLj/HjK3fl4yNr3eMza+HjP2fl4vtbveMDV7njF0ed4vcjceK/C3Xiwvtx4rrnWeLrA3niUnK94maS8eJ6uznhodIt5gYyleYORp3l1gpR5l6m8eYiYrHl0hJ55ZXydeWV5n3qaufd6YG6Repu643lTaIR7b3WIeHB5jnh9jJZ5fIulea6t13fJy/R3am+FeHZ/i3huf5J4doqieI6ixHiWpc54p7voeLzN+3i20Pd4eZGzeVtrhXtvgJ18dIy3e3GFs3trf617XXCZe8Tn+n2Fnat/fJGdf3eNlX6MpKd+v9vjfn6Rnn6NpLt9ZHeIfZm00HtYYsh4QU2GemR93Ho4SoR7PVCMe0VXk3tJXph7Ummme151uHtsic57fZ/se0xhjXxbdql8cpLJfJK493xYapB9dom0fam87X2rufl9cnmkfoiPxH6doNx+tbv2fp2u4n+duvWAXG+WgVBihYFda4+As7/8fpKYz357hLl+aHSjfllnkH5OXIB+jqrpfYCZ0312jMJ9dIa3fXSGsn1pfKF9anqdfWd4l31bbId9VGiAfYmu33xwj718WnKbfI2z93tsg7t7SlmAe2mDxnpTaKh6S1yVekhWjXpGUYh6g5L9eXqH6XlearJ5dHzGeK6k7neck8N3m5rAd6+tyHeJWLl1jJ6xe2l5iH1re4V+cn+Df3GAgH9pfoJ+f5OZf6vIz3+ryM9+e5Kse36UuXtzia17fpa+e1tsgnxqfZR8bX+VeYabsHiElq94h5q0eIKTr3iGjJ14h4+geIuVpniFjp94hoyeeISFmHh/hpl4cYaZeHuHmHh7gpR4dYKReHqIlXiOmKd4iJKjeI6Rp3iXobh4lJ6ueJSksXiYpLF4orbCeKm0y3ivwdB4t87ceK/E2Xi7z+R4rsjdeMva8njF0OV4wNnteNLj/HhudYJ5cHaDeXJ9i3l3gIt5eIGMeXiFknl3h5d5gY6ceYONnHmFjqN5gpGheYaTpXmKlal5i5eteYedsnmNnbV5kaK7eY+mvnmQpL15j6XAeZGqxnmNqMN5k6nGeZeqyXmXq8l5jqbBeYSYtXmEm7x5d5CteXiSq3mCma55hZy+eYeeuHmkwN95YnGGenGBr3mwxtt71Oz4fXWDiX6QpLV9cIKQfXmLo32zyel5r8rmeaS+1nmnvNV5qMLceaC40XmjutB5nLPEeZmzxnmbssZ5nK7CeZupu3mYqr95mae6eZajtXmJmqt5jJureYWSnnmDkJp5h4+beXiFlHl9jJp5fImWeX2Gk3l/jZl5hZGheYiUpXmHlKN5iZOkeXuJmXlyg5J5cICNeXOAjXlsfIZ5bX2GeW57hnlteIZ5bXiHeW14iHlveId5anaDeWlzgXlrdIJ5bHOCeW1zgXlqdYR5a3OCeWdzgHnF3fZ4Z3KDecvb9XjG0/N4wdL4eMLS9Hi0wN94s73ceKu50nigtM54l6XFeLzU/HhvhKV5lbvveaTI+3qGnsx6fZrBeYGcsHtgd417g5iyeW1yhXhyd4x4d36WeHmAmnhze5J4hY6oeJeiwHieq8t4pLTbeKi75nixx/l4Ym6LeVxqg3lhbYd5Ym2IeW56l3mksNJ4domle3iLqHyJpNN7fpbGe3uTwXtzibJ7cIGafMfq/n6TrL1/uNjsfmV5gX6uytN+xeTwfn6Ton6LpcF9aX2VfWd7mHxviu16cIn5ekZUk3tFVpB7SV2Xe05koXtXaql7ZXq/e3CK03uBpe97S2KOfFt2qHxsjMR8gaPifE1bgX1gbJd9eIG2fZOc3H1XW4J+ZWqWfnR6q35yd6h+dX2ufneAsX51fq9+cnmpfm10oX5wead+U1yDfpOn732Cmdp9cYnCfWd/sn1ieah9WnCdfVRmj32Zt/58mLX0fJCv5XyGn9B8fpnGfGeDq3xSbJF8daHoe09vsXs4TIB7VWy4ekpenHpJW5F6RFWQej5Pino8TIJ6d5L7eXOI7Hlrfdh5VF2ieWduqnhrZ5V4l2+vd6nQ33eoyOR7aHuKfcfp/n3J4+9+cH6Af3WKjX6rzNl+fJKZf5m0u39tf4R+Y3ede3+WvXt+lrx7iqfOe2h8lXx4i6F8f529eZWlvXiWpL54l6PBeJWhvniPm7R4jpqueJCgtHiMm694jZqueJeXqniUmLF4kJWueJaarXiVm614lJmteJafsniZprd4obDDeKmxx3irs8h4prXGeLjB03ivvdN4r7zReLXB0Xi/yNt4u8bZeMTS53jA0OZ4xNbpeM3Y73jO2+14y93oeG96g3lve4R5cXyHeXmBkHl4h5R5fIeVeX2Kl3l4jJd5gJGgeYKQoXmGlKV5iJmpeY2gsXmNorN5lqe7eaKqwnmXqL15l6m/eZuuxnmesst5nrXUeaG52XmduNZ5mbjSeafC4nmkwd95oL3aeZy403mWsc55la3KeY2lwXmDnLd5f5axeYKZtnmKob55k63MeZKnxXmy2PZ5aniXep+47Xp9lMV6hpq6e7HU/3qFp8l6Z3eKfI2kvXqXrrl5t8nmea7E3XmovdR5lKWueYueqnmZtch5m7K+eaW0xHmUq7t5mKy7eZapuXmUp7d5lai5eZyuxHmUpbd5i5upeYqYpHmDmKF5hZiheYiWoHmIkp15iJKdeYaRnXmJlKF5hY+ceYmRpHmFlKV5f4+feYCMnnl6iZh5eYmXeXSEkXl2gZF5eH6PeXZ9jnl0fo15dH2KeWx8iXlufYx5b3yOeW97jnlxfIp5cHqLeXN7jHlze4p5a3qKeWp3iHloc4R5a3WFeW91hHlrdIN5Z3OHeWhwhXljbIJ5dYSkeXiQt3lbb5F6f53Reoim23pneJt6aXGNeaSoyXi6qtZ32s/2d212jniIjaV4kJWveI+XtHiXn794m6zJeKW62nixyO94t8/6eGRsh3lmcIt5Ym2IeWVxjHlmdZF5aniVeXJ9nXlyfJx5rcLxeLDG93hncoF8o7rZfFNkgXyCn9J7f5nHe4OfzXtsirB7c4uafoqis3+KorN/kay9fnKIkX6ivch+xOPzfoadsH6ox+l9g5y/fVZng32IpOZ7P0yAe09hnXtUa6p7Vmuke1Rqp3tfd7t7aofPe3qf8XtGXIl8UGqcfF56snxyi8t8jKPrfFVgin1mcaR9doK7fYKP0H2Jmd19j57kfZWk7H2Xp/B9lKPsfY+d5H2Jl9l9e4vLfXCBvn1keLF9WW6kfU9lln1GW4Z9ep/ufGyN1Xxfe7x8UWmifEBVhXxtk+p7XH7Ke09ytXtDZKF7P12YezdSinthk/p6VHjIekZcm3o+T4R6dpTueXiU8nlzkOh5c476eW+M6nltiO55dYnjeVdknXk/Tcl3fY6peoGZr3xxhpl9q8rnfaK/2H5zhYt/jKOnfnqVn352kpd/sdThf3uYl350iJd8f5e2e3yWvXuAnMJ7kbDYe2yAmXx9kqh8fJm8eaCvz3iZqMR4nKvIeJ6tyniercl4m6zFeJupwHiXpr14kaC2eJakuniUobR4lqO5eJehuHido7h4nqW5eJukuHibprp4oK7AeKy2zHiwuM94rrjOeKq8z3i5wtR4uMbbeL7K33jJ0uJ4ztnteMjV6XjM3fJ4ytzyeMng9XjV5Pt41eP4eM/h8XhteoR5dIGLeXeDjnl7g5J5eoaUeX+Jl3mAi5l5gI6beYGRonmGlKd5ipiseY2dr3mbqr15n7HEeaS4y3mqvNJ5prjPeam81HmpvdZ5r8TeebPO7Xmyzu55tdDxebHN63mzzu55r8zreazL6Hmqx+V5p8bgeZ661HmRq8R5iKK6eYeivXmDoLl5g563eYehu3mRqsJ5mbPFeaO50XmtxOl5hqnXeWaAuHl7jK18kajEfHuOo31tfZJ9hJi2fHmPp3tidYR6ts3hebTI9ntzg5p8vsfYeaG70Xmfu8x5qcDReZ+zxHmftMR5oLXFeaK3xnmkt8t5oLHDeZaltXmQnat5jqGteY+grHmNm6d5i5aieYuZpXmGlaF5hpSheYKRnnmJlqh5hpWmeYSTpXmIlad5hZWleYWWpXmAkqB5f46eeX2Kmnl6hpZ5doOSeXGAjnlyfo55cHyNeXB8jnlxfpF5cnyMeXWBknl2gpN5dIKQeXSAlnl1gZN5cX2MeXOAkHlwd4t5anGCeYGPsnl8jbp5iKXdeYOb2XpQX4N7iKjYelJhhnp9kr55ZXKKeaSvzHiSor54go+qeICLpXiHkap4lp22eKCnw3ijrcx4sLrdeK+72Xi3xOh4wNH8eGJshXlmbYd5aHCKeWRth3ljbYd5ZnWTeWx6mnl9iq15foereWt4m3lhaIR5ZW6LeZWtznuesth8Wm2MfI2r4XuKptp7iqXWe4GYz3uSrt17fpWlfoymt3+EnKx/iqS2frrh+X231N5+bHyEf6fD1X5tgpV+n8XtfXyav32Wt+t8fZTUe0NSh3tSZqZ7X3e+e2R/yHtoitd7dJzwe0BXhHxJYZN8WW6lfGh+unx5kNR8iqTyfE1biH1SYpJ9VmibfV1wpX1kdap9ZnitfWZ3rH1hcqZ9XGuefVFjk31IW4l9QFOAfXGY63xjidV8V3q/fE5urXxDYJp8O1WKfGaU9XtchN57UHG/e0hmqns8WpN7N1GGe2iR+Hpdg+R6UHPJekNen3p3nfp5aojbeWyG5HlqhtV5co3ieX6c8nlwjeZ5R2WueYui1XppfJh8ZXmLfaXB2n2SrcJ+cYWWf2l5iH9+lqJ+coqUfn6UoH+pzdt/Pc1sfW/Bkn1oe418gJrFe4afw3uNrNR7nL7qe46kwnx2hpt8hJ3DeZyvyXiks8p4prvZeKm62nirvNl4q73YeKS40niputN4orLKeJuqwnier8Z4nqi/eJqou3ibrL94m6vBeKKswnigrsJ4n67BeKOxxHivudB4srvReLG80XiwwdV4rsTSeK/M3Xi81+l4yeDseNPi9XjU5fl4bXeCeW56hXlqe4V5cHuGeXN7iHlyeoh5cXyJeXiFkXl+ipZ5g4ybeYOPnHmEkZ95hpSieYmVpHmFlad5iZmseY6fsnmbrcB5orLHeaa2y3mlus95q8PaebrO53m80+x5utHseb3V8HnG3P15Y2+AemZyhHplcoJ6ZHSEemFwgXq+3f95vNn7ebLR83msyux5q8jqea7J63mYtM95iqrEeYekvXmLorx5iai/eZGsyHmcttJ5oLfUeZGhtHmHoLF5a5fXeHmg1XhPaoR6p8Xye4SYu3yNpsl8aHmVfICZr3yPrtJ8lrbee32OqXyltdR5t8bUeaO/z3movtB5q8LTebHJ2Xmov895prrKeaa4yXmgr8B5mqe4eZeltXmYprV5kJ2reZKdq3mLm6h5i5qoeYyaqnmGlaV5hpeoeYWVpnmHlqh5iJipeYOUpHmFlqV5gpSieYGTonmDkqF5go2eeXyJm3l1h5l5eoaWeXeDk3l1g5J5dYSUeXeDkHlxf4x5b4CNeWt+i3lzf5l5a3qJeXiMoXlbaYJ6XXGQemh+o3qOr+16Y3mme2Z7rHuSs/R6YXehep2/+Xl1hKV5t8fteKu303iZpMZ4lZ+8eIiat3iPn714k5q2eKexyHirtc54rbnWeLK/33i8xuF4u8nneLvM8Xi8z/h4w835eMLO/nhkbId5ZGyLeWZzknlpdZV5foqueYKOs3l4g6Z5ZHOSeWpxlXlve5p5ZnSLe6e+43x5j7R8pMD9e5Wy6XuRqeh7j67fe4ei1XuKoc17s9Xwfp670H+DnK5/i6i+fnaMnX6qxdB+coKIf2t7hH+ctsp+boOZfqvP+X2EoMd9V2qJfVlvnXxcfMJ7VHG0e2qM2nt5nfN7Q1SDfEdbjHxPZZh8V2+nfF56t3xkgcd8aovUfHGX5Hx4nux8hKb3fIit/HyJrv18hKj2fHud63xtktt8YojPfFZ9w3xPcrR8SGmnfEFgm3w7V418Nk6BfGCM6HtYfdJ7T227e0dgqXs+U5F7a5b+el+I53pafdZ6UnHBekhkqnpAWI56f5//eUNRg3pvjNd5SF+9eYGn9Hl0hKd7g5e1fGh6kn2ZtM19jaSzfnuOnH+Xr8J/dYiUf3KJlH6Amql+hp6sf7XX6X+ZtcZ/gZmmfmt/m3yJntJ7i6rVe4qlz3uevet7qs76e6rF5nxhb4N8fZSwea7D2nipudd4ssTfeKzA5Hizx+l4s8fkeK/F3niowNp4rsHZeKu703iltMx4pLfOeKa1znihscJ4p7TGeKuyzXipt894prjMeKa3ynisuMx4tcPZeLnC13i6xNh4ucfceL/E1XjAzeJ4y9jteNvj8njU5fd41ej8eGx4gnlvfId5bH+IeXN/inl3gI55d3+SeXqCknl8hpR5gY2ZeYyXpnmNm6h5ipypeYqdqnmMnKp5i5+ueY+ltXmRp7d5nLHCearA1Hm0x9t5ssTaebLK4nm60ep5vtXvecTc+HnF3/t5ZnOEemh2iHpneYl6ZXqIemt8jXpneIp6Z3eJemh2inpldYZ6YXKDemFwgXrC3f95udPzeZ+/3HmXs9B5l6nIeZa0ynmVsdF5mLDReZq1zHmQobp5eYSTeYubqHmft9h5hZa+eXGEmnlZaod5qcn2emR3jXyiv/B6YHWNe3mOr3pvg6F7boGgem2Alnqit9F5oLPEebHF2Hmyxtl5p7vOea3B0Hmtv9B5qrjLeai0yHmkr8F5nai5eZynuHmbp7d5laOzeZGcrXmTna95jputeYiaq3mLmqx5jp6weYicrXmHmql5ipuqeYOUonl/kJ95hpWieYmRonmGkaV5fZKoeYCPn3l/jp55fI2ceXmJmHl9iZd5dYSVeYmfuHlebYB6WGeEeoWl2XlYaId7obnue1tvjnxhdZt8jrDue2B5p3uFot56VWiNenmPr3m91fN4vc7xeKm533ibrNJ4nq7SeKCoyXiarsd4k6vCeJuuzHiywdh4s8LbeLnG4Xi6xOJ4u8XleL7K6njAze54wtDyeMPT/XjF1vl4ZW6BeWVshnlpcYx5bHaTeXJ/n3l/j7J5eoeueXeGrHlwf6J5eYireaKy3XlldZJ6m7LRfKbA7XxZbI18UGCAfJGw7HuWufN7lbjye3WRw3t9lbJ8ZnaCfmJ0gH+Cmqt/tdrxfm2FlH6DnKd+vdznfnaGjn9wgYt/rsfhfn6VrX5fc4p+nb/pfXyXun1ZbYp9boi3fEZXgHxykeB7d5rte0NahXxHYpN8TWqkfFBvrHxUdLF8W3q6fF59vHxggcJ8X4HCfF1/v3xXd7R8T3CsfEZooXw+YJV8OlmNfDZThnxkmf17XYvpe1mA13tSdcN7S2mye0ZgqntAV5p7OEyCe2eQ7npmi+t6XXzPektmrnpoj/95dJP2eXeTzXqDqMt7hZy8fGB0h317j6Z9u9z2fbTR4H6RqrR/rMjTf4+lrn+nws1+Z3yGfq3P436auMp/vuH3f7HO3n6Ro7N9lrroe4un1HuYteV7jqvbe56+7Hufwe97doypfLTR83x8j6d7bn2Xeaq953i3yel4s8jneLjK63jBze94v9D1eLrT9Hi50PF4uMrteLbH73ixwuR4r8LfeK7E33isu9d4qbrTeLDA13i1xd14u8bdeK7B2Xiqu9N4vcTbeLrL5HjAzeV4xNHneL/P4njB0Ol4vtPpeMzd83hrdYB5bXiCeWx5hXlwfYp5d4KPeXmBj3l7g5B5eYSOeXqHkXmBi5d5f4mZeX+KmXmKlqJ5j5yqeZGgrnmSo7F5mKu4eZyrvHmaq7t5ma69eZ61w3mlvsx5tMnaebrM4Xm6zeN5vdr2ecPh+nnI4/15aneFenWFlXpyg5R6anyNemp8i3pqfYp6aXyJemx+jnptf5B6an2Memx7i3pte4x6bXyMemx5inrC3vx5rcrneaG92HmguNZ5mrDOeZquzXmgsdB5kaO4eXJ/kXl9jJ15iZmneZKfsXmxx+N5ZXaLemF2kHpvhJ97Zn+jeoep13qLo8B8W22Je2R4lXuFoMJ7rc73e1hsgHycvd17e5Ope6rO73pwgpF6laq/eYSQnXl3hox5iqOteaK6y3mcscR5obbIeZqvu3meq7t5nqu9eZehtXmTobV5lZ20eZSfrHmMn655ipyveZGfsnmTobd5i5y0eY2brnmFk6F5g5CeeYSSpXl+lKd5pr/ceWZ8k3prf596ZH2celtwmXqBncZ7h5u7fKe+5HxldZJ9an2efVprh32QruF8UmKCfJKs4nqct+d5b3iPebLC6ni5yfB4rLzheKm53XijsdR4n7DPeKCwz3ipss54qLHNeKq10Hiyvdd4w9DqeMDP6HjE0e14w8/seMfT83jF0/N4x9b3eGZvgHnD1f14ZG2AeWhwhXllbIV5aXKOeW13lXlyfqB5fIqveYWOuHl+irJ5eoiveXuLsXmMnMl5aXCPep2s6Xmqvud7ZnSLfXmOtXxXZol8oL76e1JfgXyeuvp7nLv2e1RmhXySrdB8iaO5fWl9i3+12PN+fZiqfqfK335wiZt+g5upfrrY4n54iI9/gJGbf2+BjH+x0Oh+hqC2fmqAl36s1P99krTbfXqXu31iepl9mcT9fHCXznxXea58SGaYfENgknxAXJF8QFyQfEJfk3xEYZR8Ql+RfD9ai3w6VIR8bJz3e2OW7Htai+F7U3/Te0pywHtEZqp7PluaezhPiXs0SIN7OU6Ce0RWiXtmgLR7n8D3e3aPsXyjxep8Z32TfWuCnX2CnLp9bYGPfs3u+X6ku8B/yufxf8Lg6n+RqK5/nrnDfmh+iX6mx9l+j6q8f2N0goBidIGAeI+ff3+VpX2SqdJ7WGaAfKC68Huctul7m7zse1dpgnxgdpN8rMnsfJWrxnx0jad6aXuReau61Hiyvd94ucnueLjN8Hi90vd4w9P5eMjZ/XjB2Pl4vtT0eL7P8ni2yu14uMfneMLN63i6x+J4sMXgeK7F3ni3y+R4vM/oeL3H4ni9y+Z4u8jieMrQ6XjC2vF4v9XseMbb8njB1+14ydvzeMTc83jS5f54b3uHeXmBjnl0fIp5dX2MeXqCkXl8iZd5fIqVeXuJk3l9jpd5gY+ceYOSoXmEkqF5ipileZiktnmaqbt5m62+eaC1xHmjs8R5o7XHeaW5zHmov9N5sMnbebfN4nm7z+V5xdnxeWVxgHpqeYZ6bX2LenKCkXp0g5J6cICQem6BkHppfYp6a3yKem+BkHpwg5R6coWXenOHmnpwgZJ6cH+OenCBjXpvf416a3uIemN0gHq83PV5tcnleaO50nmWqcF5fYugeXyFk3lxeId5aXiGeW98jnmPnrh5orfReaC71nmpyOR5w+D+ea/M6nmCn7V5eIyne1VogXpug5x6f5i5eqK/7nqiv/F6aH2Ye6nJ8ntnfJh8f5SufHmPpnyIoLh8m7vVfGZ5jnyvzvR7fZOwe6jJ8XqetdV6jaTBenePqXpvgZt6epGmeoaZs3p1iKJ6eJCseoWjwHqQstN6boSde3KIont1jKV7bIKZe6HL93pRZoF7e5K3e4KizXtQZYJ8aIOnfJ2+8XyBl7p9k63UfZy33n2Tq899d4usfZ+67nynyf97ZHeQe42lw3m82f14ZHWMebjM+Hixxu94rcLpeKm/5HitvuJ4rL3feKm83HiswN94t8LeeLfC33i6xuJ4wM3oeG5xgXnY3/542N//eNLZ+HjR2/x40t3/eNDd/3jP3f94ZG6BeWdwhXlrc4x5aXGJeWhyjHlueZZ5cn2eeXqFqnl/i7R5jZnGeYGNuXl9irR5iZfCeZGn0nlweZp6rLr1eYCPtnqTqsd8qcbvfGt7pHxYaIx8VmaHfFRkhnxVY4F8UGKDfKe//3uEpMd8YHWCfpSwxn6Ytcd/psfaf46puX9jeoV/h6e5fnaQn36QrLp+wN3sfnmKkn+DlZ5/hJagf3WFkH/F5Pl+or7VfoOdtH5rgpt+WG2FfqTM+n2Vuul9iq7ZfYGjzX17nMN9dJW6fW+NsX1nhKV9Y36dfWB6mX1ZdJN9WHKSfVl0lX1fept9ZoKifW+Kq313kbJ9epOzfYCau32GocR9mLjbfXmPon7D4e1+lqquf9Hq6n9/jo2AhZSTgHaFhICtwcR/xeTqfm+Fjn59l6V+aoCLf6bI139qgIuAan+MgJq6zX+at8x+jqjHfI+n2Htcbol8p8b6e6zI/XtVZoF8VWiCfGB0kXycttx8Y3GEfZy01Ht9lLF5a3aKebjJ6ni5yO14ZGiBecTT/XjA1v54YW2CeWNtgXnB3f54udv5eLnZ93i92fp4wNr7eMfW+HjS3P14ytj0eMHS73i9z+14x9b0eMnX9XjC0/B4x9bzeMnX8njS4Pp40eP/eM3g+nhrdIF51eX/eGpzgXlpdYJ5bXeEeXB8iXl3gIx5eYGQeXuDknl7hJN5f4iWeYSQnXmEkp15hJOdeYiXpnmNna15jp2teZKisXmdqrh5n6+9eZ+zwHmku8d5scLXea/C2Hmxxd15s8niebXN5Xm70+p5yN73eWt1gnpmc4F6aHeFemt7iXpygpB6doeUenKDkXpugY56bYGOenCBkHpxg5N6coOWeneJnXqSqsJ6hZiueoKUp3qAk6R6gZSjenqMm3p0hpV6bn6Mesjb8XmZr8B5fpCfeYGKm3mMkqB5r8LIecLn7nl0fYx5lqvFeZOqwnmgutJ5pL7Xeam92Xmpwtp5rsLQecTh6HlicYB6tNHpeanF53lZZ4J6iZi0erLR+Xlyi6V6gZeye5Sz3Xt+mbt7coeoe4CZvXuTrtp7rMr6e11uhnxabIF8psr6e11yi3x1j618f5i4fFpviXxleZZ8boSlfHONrnxrgpx8aoKdfJm+8HuGpdV7gZ3Le4mn1ntjd5R8jK3pe1VoinxmfKN8f5vGfJCw3nxYaYN9rMr7fIGYuXyfu9t7YG+Ke3GBmnpjbYJ5orW3eG+Bk3llc4V5YmyAeb3I73jAzPl4wM76eMHT/Hi80Pd4wNb6eMPZ/Hi60vJ4u9PyeMvd+XjP4Px4aXGAeWpzgnlze4x5b3eIeW13h3lpc4J5cXaHeW50hXltc4R5bnSGeWt0iHlrc4x5bXaReW53kHlodo95bnuYeXF7nHl1f6N5cYOqeYaVwnmKlcV5hIy7eYeQv3mZn9p5maHdeVxmh3pocJR6n6bdeWl4k3t5j6x8m7rnfHuPtXxgcJJ8V2aFfKG8/Ht5lbd8b4WGf6nG3H2Vr/N7dIu0fKfI5X2z2O5+ka+/f6vO4X+nydx/jqq6f2uCj3+bwNR+e5mqfnmTpH6RrLt+udfmfm9/iH+Ak5p/h5ulf4ugq3+Jnql/gZahf3mOnH9whJJ/boKSf2p+j39idoh/YnWFf2N2hX9leYd/Z3yKf2yCkH91jJp/g5upf5Otvn+mw9J/v9/qf25/g4B7jZCAh5icgIaYmYCCk5GA3/v3f6e8u3/P7/R+d5CafmR7iH6Rsb9+c4qVf6PD1H9me4aAbYWQgGJ2gIB/laR/coeYfq7I73yPp9t7X2+KfFpqhXyzzOl7psb4e1hng3xbbYp8aHuZfJiz1nxmdot9fI+nfFdng3pqdY95YHGKebzP/HhdaoF5XmuFeV9mgnlmb4V5ZG+EeWZziHlpc4l5ZXGDeWBvgHnB3f54Y2+BeWByg3llb4F5Z26AeWdxgXnK4v94wtv5eGRwgHnJ4P54ZXOAecvh/XjH3Pd4aHSCeWp1hHlteoh5cHyJeXN9inlzfo15dIKQeXWBjnlxf4t5coGLeXiFkXl/jJp5gZCeeX+NnHmFlqN5iJumeYyfq3mSnrB5l6S1eZmmt3mfrb95orDBeaKzxXmitsl5p77RebLE33m0x+F5us/oeb3T7Hm91e95v9nyeWp2g3ptd4R6ZXWBemh4hnpreYh6cHyKenGBjXpxgo56c4ORenOElHpwgZF6cYOTenOElnp0hJh6dIqZenuPoHqEmKh6hZureoWbrXqJna96hJepenqJm3pqeol6boSSenKBi3udrMB6kK6+e3yUlX2mzsx9l7bJebPN83mcttV5ss7qeZ21znmdvNR5nrrPeaG5z3mgtst5obvOeaO9znmow9V5orzPebrY9XlldoN6nLjLeYqltXmDla15gpOveYOTtHlwhKN5dYuZeZity3mwxfR5WmWAemFxiHp8jqx6iqXJeqPE8HqmxfJ6rsr3elpphHtZbIV7nLzoepGs2nqKpNV6hqPQepSy6Xpdb4p7Y3aRe6LD/HqUseZ6mrfoemBtiXpjcod6mLHQeaGx0Xlreo15xt33eIGPpHlzfpV5bXiIeWV1iHlicoR5ZHSFeWNthHlmbIh5Y2t/eWRugXlkcIN5ZXOEeWh1h3lseYt5Z3WGeWl3hnlue4l5b3yJeW56iHlseId5dISZeXKClnl2g5d5dn+TeXh8kXl3fZR5dX2VeXF8knlwe5F5bnuTeXB9l3lwfJl5c3qVeXV+nXl3gqZ5eoaueXyHsHl9ibR5gY28eYKQwHmCi715kZrPeZqj23mOmM15lJ7YeWdtkXpqcJV6nKfneXB+nXuVq9B8Xm2EfYOawnyduv97ka7ve2JylHxVY4N8WmuOfF5wmHxmfKp8WW6cfF5ym3xhdY99dIyefmR5hX+Mp7l/q8zhf7HT6H+ozN5/lrTFf36ZqH9nfot/psvifoqrv356lql+epWmfoCbq36LpLV+mbfGfqrL3H632+9+wOf9fmd7hn9sgIp/cISOf3KHkn9xh5J/b4WPf2p/iH9kd4B/r9Dhfpm3wn6Enql+cIeUfmd+jX53kZ9+m77SfmuBin+RsL9/sdTlf2R3gYBmeYWAv+L3f6PE1X98laR/kKq7fo+lvX1hcJB8X2+QfHWJrXxsfp98Z3iXfGFzknxgcZN8XW+PfGF0knxvg6R8psbtfGJzh312iqN8hJjCeniDoHloc415Z3CKeWVth3lmc4p5YnOJeWJxiXlpdI55aXSLeWhyiXlsd455bHiOeW94jnltdpB5a3WOeWt2inlodIZ5ZXGEeWZxhHlncoN5anaIeWdzhXlmcYN5aHKDeWt4h3lueol5bHiHeWx5h3lxeJB5dn6TeXJ/jnl5hpJ5e4qWeYGLmnmBi5p5e4mWeX+Km3mDj555hpOieYmZp3mJnKh5jqCteZWms3mbq7l5lam3eZmnu3mhr8R5obbGeZy0xXmsvtF5sMDUea/D1nm3y9x5utTneb3Y7HnA1+p5w+H2ecXf9HnP6P95bXuIemp7iXprfIh6bn+Lem19iXpufYp6a32Jem5/jHpvfYp6c4OQenGCj3pvgY96c4WTenaKlnpzhpV6eYyaen2QoHp8kaF6gJmpeouhtXp6i6B6boOZem+AlXpwfIl74qWxe8QgJH6u1+F/ZX+Lf53V8Hl5i596kK2zfND17Hx4jql5mbLJeZavx3mVrcZ5lqvFeZOmvXmTq8F5l7DHeZyvyXmar8h5m7DIeaC1znmds8p5ma/DeZitu3mas8B5oLLHeZivwnmSqr15kaq/eZWux3mQpLx5jqK6eY2ftnmQo7l5jKC6eYict3mEmrV5h522eYqfuXmHo715iqS+eYWUrHmElbB5jJy2eYaXrnl9j6J5dYSaeXJ/k3l3hJl5eougeXSCl3lxgJV5a3uPeW19kXlseY55bn2ReW16kHlwfJR5bH6TeWd6kHloeZB5b3uUeWx8knltfZN5coCWeXWEmnl4hJd5d4OXeXeDmXl6hZ15fYadeXmInXl1hZp5dYCWeX+NpnmAjaV5go2leYKNpHmAiqF5fYiheXiFn3lzgZp5doGaeXSBnHl1gqB5doGieXaAoHl1gKF5eYSpeXqFq3mAirJ5goy3eX+Ktnl/jLp5gY3BeYSPw3mIkMV5kZfNeYmXy3mHlMp5nKnmeWZuknppc5h6rLL9eZal2nqFl7R8YXCIfaXB8Hx5j7t8XnCZfGZ7n3xpgKZ8ZHyjfGV9pHxpgKl8b4WvfHGJs3xifKJ8XHWcfJi+7Xx7lrN9bYKVfqrK5X5tgpJ/hqGzf5e2yX+mxtx/r9Pof7HW63+r0OV/pMjdf5u+0X+Vtch/jq3Af4emt3+EorN/g6Cwf4SgsH+ForF/h6Szf4ils3+TssF/lLPDf6PH2H+y2u9/veT2f2d9iIBsgIuAdomUgGyAjICmx95/Y3WEf8bj+31zhpR9hpSpfJyv4HtUYIF8YHKXfHmRtHx4j7R8an2efHSDonxvf598bHycfGh6m3xqfaB8b4OmfJix2XxldIp9udb+fFprgHxxiK96f5W+eXaEp3lreZR5aXiSeWx4k3luepR5cX2ZeWx5k3lueJR5cniUeW53kXlveZJ5bXqSeWt9lHlzfJN5cXqTeXJ7lHlweY95a3SKeWlziHlpdYl5aXiKeW95jXlteIx5bniMeXF6jnlxe4t5c36PeXOCknlyhJR5eISYeXqJmnl4jJl5eY6ZeX6OnXmEkKF5h5OkeYSTonmFkaN5i5aoeY6aq3mUobJ5mKi6eZiqu3mYrL15mq/AeaCvwnmkssl5prfNeafB0XmmwNN5tMneebTG3Hm2y+B5ts/jeb3X8HnI3/p50eP8eczl/Hlod4J6aHeCem16hnpqfIh6aXuGemt7h3pvfYp6coKQem+Bj3pvgo96boCMenSIlXp2h5Z6dISTenODkHp8jJt6eYqbenSIlnp0iZh6dYeYenOHlnpwg5N6bn+Qem5/lHpecIV6ZXGMeod7kXrR1u9+aYKHgF14gH6x2M17lr/CfJ+6xH6dvK9+mKHBeZq0ynmSqb95kaK5eZWiunmQo7h5jKG1eYuftXmMn7Z5jqK2eYmdsXmJnrF5iZ+xeYygtnmLnK55i56weY6bs3mIla15iJiteYqbsHmNnrR5i52zeYmcsnmImbF5iJqyeYaXrXmGl655gZareX2UqHmBlat5eo6keXqNonl7i595d4mdeXWEmnl5h595dYSceXN+lXlwfJJ5bnqPeWx5jnlpeI15aXmPeWp7kXltfpN5coCVeXaEmnl4hJ55eoWheXSGnXlzhZ15d4mieX6OqHl4jqR5e5CneYGTqnmCk6p5gZGkeYWTqXmDkKl5g5CqeYOTrHmFlq55hJWseYCNpXmJl7Z5iZa0eYGOqnmElK95f4+peYCPrHmBj695go+veYCKqHl+iqp5fYmteXyIr3l9hqt5foateX2Eq3mCh655fYaueYCKtHmCjrp5f4y5eX+KvnmGj8N5hIu/eYeOwnmKlMZ5k53SeZGY0HmLkct5mprZeVlghHpzgat6kaDXenyKvHqeuOJ7qsXpfGN2i31md5B9lrDdfHaKtXxvgqx8a4KofGqBqXxpgah8boitfHGNsHx2k7V8dI+yfHaSunxxjbF8cYqyfGyEq3x1jLZ8pcf0fISfun2nyup9YnWHfoahuX6rzel+uuH/fmqBkX9thZd/aX+Qf19ygX+mx+J+qMjjfpazy35whpl+Y3WIfmh4i312i6N9aoGVfZ6+43xleI99XG2QfGF5m3yctvR7VmWGfHiPtnyClr98fI+3fH2Rt3xxh6p8bIGlfG+BpnxvhKd8c4KmfHSEpXx6j698fJGwfIuixnytyPB8a3ySfWRziX2Im7l8XGmDe5ChzHmCl715ho+3eXV/pHlxfqJ5cXybeXWCoXl3haN5dIKfeXSCn3l0f5x5dHyZeXmAnXl2gJ15dIGdeXGBm3lsf5d5dH6YeXaAmXl0fZV5dH6WeXF7lXlueJB5bHiOeWx6kHlwfJN5cHySeXJ+lHl2gZd5c4GVeXSAlXl5hJl5eYSaeYGLn3mBjqF5gZOkeYeaq3mGlql5ipqueY6esnmOnrB5kqG1eZamuXmUpLd5lKS4eZSrv3mZr8N5n7LHeaO1ynmmuc55qbvUeaq+1nmsxdh5rsreebnQ5nnC1+55xd30ebzb73m/2vR5x936edPl/nlreIN6cH+LenCAjHpxgIx6bX6Kemt9iHpwgo16b36LenSBknpyf5F6cH+PenOEk3p0h5V6eYiYenmHlnpygo56doOTenWElXpxgpB6dIaVenaFlnp2iJZ6dYaUenWFknpueYZ6aXqFemx3hXq0yd16q8vgfmqHmH/C6vp9epypfJi2xn2DnbJ9psXbeajB4HmlwNV5objOeZ2vxHmZpr15lqm+eZSlu3mRorh5j6K3eYucsHmImq15hJeqeYOXqnmGmK55hJSoeYKUqHmBj6d5gI+neX+Qpnl8jqN5fI2heX6Qpnl6jqR5e46neXqNp3mBi6d5gY2peX2Mp3l3iaN5eYumeXmJpHl7i6V5fY6neXWHnHl2hZt5doKaeXN/mHl0gJd5coGYeXKCmHl0gZd5coKaeXODm3l3h6B5eomheXuJoHl8iqR5f46qeYGRr3mCk615gpKseYOTrnmGmbN5iZ63eYmdtnmImbJ5iJeweYmZsXmPm7V5jJezeYuYtHmImrZ5ipq1eYWXsHmAlK15jJ2/eY6fwXmLnr55hZu5eYaXs3mIl7h5jJe8eY6Vu3mIkLR5hZC0eYKPtXmAjbZ5f420eX6Ls3mBi7R5hIu0eYKJtHmDjrl5f424eXyJtXmIkMN5i5LGeYWPwnmBj8F5iZXHeYmVx3mVntV5l57YeZCd3nmYoOB5mJ/Yeam0+Hl2g656WmeBe3aArXqEjr16dYqqe4mfunxhcYV9ZniOfV5vh32ZuON8fZnBfG+JsXxshKp8bYWrfG+Fq3xxiK58cYqyfHKIsXxyibB8do6yfHiQt3x4kLh8fZS9fIWaxHx3jrp8cIm0fGyEr3xpgKt8aX+ufG2Es3xuhbJ8d467fHKNt3xzjbV8coqwfJu9/3uct998aX6mfHKOsHx4kLd8d4+2fHSLsnx4ja98do20fHqPt3x7j7V8d4uvfHOJrXxyh6x8dIisfHmIsHx0hqx8eo6xfI2nyXyoxul8ZnaJfXiInH2iudt8aHePfKrH/Hp6g7B5f4iweYiSu3l/jrh5doOqeYKPtnl6iat5eYWleYCFqXl+h6p5go+xeXmHqHl1h6R5dIGeeXeEoXl6iqZ5d4ekeXaFonl4iKR5cICbeXSAnHl0gJh5c3+WeXF9l3l0gpt5dICXeXaAl3l5g515dYOceXSDmnl1g5p5eISceXqHnnl6h555gY2leYCOpHmGkal5jJmxeYeYsHmMnbZ5jp61eY+juXmTprx5lKO4eZWovXmcscV5mrHFeZeuw3mXrcJ5nLLHeaC4zXmkvNF5psHVeavC3Hm4zel5vdPrebTR6nm+1/F5vtbwecXe+XnH5fV5yeX8eWd0gXpufIV6aXiCemt6hXpse4h6aXuGemt3hnpreod6bYCLemx/i3pwgYx6dIOQenWFkXp4jJd6fYyben+Jm3p8iZl6cYOOenSDknp2hJZ6eoiWen+NnHp4iJl6eIqYenSEkHpygIt6c36Pem6Bi3prfYJ6w93xeZKxyHpxfoZ6AAAAAI+Po3jAusB3n7LReYGMnXmMnq95iqGyeZGounmYr8J5m7HFeZ6yyHmisMl5nKvEeZOmvXmUobl5jZy0eYiYsHmNnbZ5hJeoeYSWp3mCmap5gZapeYOSqnmAkKd5fY6keX+QpnmFj6d5gIyleYWRrHmHk695hJSweYGVr3l+kqx5epCqeYGNqXl9jqd5fI2leX+MpXl+jah5gY6oeYCNpXl9i6B5e4mgeXiOpHl3jqN5f5KneYCNqHmFka55jZi2eY6YtXmMl7J5kp28eZKiwnmJnLp5h5+5eYieuHmJobt5iajAeYymvnmHobd5hpyzeYietHmNpr15kaW/eY+iv3mPp8R5kaHAeZakwnmOpL95gaC4eY+jwnmPpMR5jqLCeZCgwXmOob95i52+eYmYvXmOnMV5i5vAeYyZv3mLmsF5hZi/eYiSvnmEkLx5hJC8eYeQu3mFkLl5gY21eX+MtHmGk7x5g5G8eYORvHmFk8B5gpC8eYqOxXmIlct5ipnSeY2X0nmUn9d5laHZeZmm4HmbqeZ5nqjjeaCs6Hmdq+h5fIitelxnhHtkb417kaPQeoufyXqBl7Z7c4idfJ661nyz0fJ8YXCEfWJziX2jwux8ocDrfJm02Xx+lrp8dYuxfHSJr3x1i618eJC0fHiQtnx2jrV8comzfHKJs3xyirN8epS+fH2SvXx5j7p8dY24fG+Isnxyi7R8bH+nfJ29/nt/mrx8eJC2fGV6n3xwhax8dYqufHeNtXx3jrZ8do6zfHaNr3x7krd8f5W6fIigxXyUrtR8qcPqfGRyh31odYl9aHSIfbbN8XyKnLl8uc78e2RwkntseaJ6oLPveZWj1XmSn9B5ipbJeYGTv3mBkLh5fI2yeYCMtXl+ibB5hJC2eYeTuXmBj695g5CyeYOQs3mAjrB5fIqteX+NsHl+jrB5eY2veXeIrHl5iax5fIuteXyMrXmBiqd5fISieXqGpHl1h6J5eIegeXKEnXl1haJ5eoameX6IpnmCj6p5fY2leYWXr3mAkat5fo6peYSSrXmGkq15ipmueZCft3mTpL15jqK3eZGmvHmPpbt5kKS7eZmqxHmesMl5nrPLeaG30HmmudJ5q7fReau803mmvNJ5p8DVea3B3Hmtw955sMvlebTT7Xm61/B5wNbxecPb9XlkdIB6ZnaCem18h3pqeoV6aX2Hem18hnpsfIh6aXiFeml2hHppd4J6a3mFem18iXpzhJF6c4SQenqIlnp8i5l6fI2Zen2NnXp8jZ16eoyaenaKlnpyhZR6fI+denmMmHp8jpt6eYuZenqMmnp5ipl6d4iWenKJkXpxhpB6dIeRenSEjXp6hpR6cX2Kep6zx3lyhJN5aHSFeWt1h3l1f5J5e4SXeYiVrHmKnbN5jqO5eZWpv3mdr8N5pLfLeavA1Xmpv9R5qrjQeaO1x3mcsMF5ma3CeZervHmUp7h5lqi6eZamuXmQoLp5kqW+eZWsxnmTqsN5kKS5eZGiuXmTobt5kaG9eZOkwXmSpcJ5kaTBeY2fvHmNnLh5jZ24eY6gvXmJnrx5jKK/eYqduXmQorp5l6i/eZGeuHmMnLV5jKC6eZGnw3mYqMR5k6jBeZKowXmarMZ5nq/KeaCuynmfrcp5na3JeZivzHmWrch5la3HeZGrw3mNqL95kKe9eZaqwnmUpcB5mqjGeZmpx3mZq8l5mazLeZexzXmTrMh5jqfCeYynwHmWqcx5l6zPeZWpzXmaqs95lKbJeZOkyHmPn8V5kaHJeZGjzHmQnsd5kp/KeZCfyXmUns15j5vKeY2ZyHmPlsZ5i5XCeYyWwnmJkb15jpbDeYuVwnmCjLd5gou2eYaQu3mJk8V5kJ7TeY6e1XmLmtN5jp3ReZKg1nmWo915mqbjeaiy9Hmjrux5oK3oeaGv6Hmgseh5qrz6eWx3nXp7h7F6lqrXeqnE93qpx/56qcX/elxtjHt+mLx7qcfze3aIpHyZs898psDgfK7I7Hy+2f98XWyAfbLQ93y10/t8tNT8fKjF7Xygu+R8l7LafJKt1XyLp9B8i6fQfIup03yGpc58epW9fHOLrHyLpMh8pcLpfISWv3yXrtp8obzpfK3M+XxdaoF9ZXOLfWh3j31qeZB9ZXWLfWFwhX2zzPV8l6rOfHF/m3yXqtd7WWSDe2ZwnXqmtf15V16BeldfgHqqufd5nq3neZqp33mVpdp5kKDYeYuez3mJnst5jZvGeYaVvXmIlcF5iJXAeYqYwHmEk7l5iZnAeYWUu3mCkrh5gpG3eYeYvHmFlrp5hpi8eYmav3mClLZ5gpGyeYaQsnmJkrN5iZS1eYSOr3mCj655fZCseX+SsXl+jat5go+teYORrXmEka15iJWxeYeUrnmerMh5mKnEeY6duXmNmbd5lJ+9eY2guHmQo7x5mavHeaWyz3mVrcZ5lK3EeZasxHmfsMt5o7XQeaG30HmjudR5qLrVea7D2Hmuxdx5rMPdea7E4Hmqx9x5r8vgebXP5Xm61et5wdv1ecff+nnH4vx5Y3SAesPk/HlmdoJ6ZXaBemV4g3pmd4J6aHiFem19i3pvfo16c4GNenOBjnp3hZN6d4WTen+OnHp8i5p6fY+eenqPnHp6jZ56doiZeniJmnp8jp56eI2YenySnnp2iph6eIqaen2Rn3p8j556eY2cenSJlnp5jpx6doqYenaJl3pxg456coKNemt5hXq2zuR5mKzAeYKXqnmFma15iZyweY+it3mVpr55nbHIeaW703muxt15sMjdebPM4nm0zuR5udXoebjM4nm4z+d5scjgebLJ3nmvxtx5q8LXebHI3nmrwNh5prrUeai+2Hmmvth5qMDaeaO+1nmhuNJ5obXSeaC103mes9F5orfVeZuyz3mctdF5n7PSeaG11Hmkudl5ornaeaO52nmhtdZ5obTReae71XmuwN95rcLgeanB3nmlvdt5pLvbeaK72Xmmv9x5p77aeaa72Hmnu9p5qL3ceai+3XmhvNt5oLnYeZ600nmgtdN5nrbUeaC303mdtM95nbPQeZqvyXmbscx5nrbReZ2303mYs8x5mrDNeZuuz3mZrM95nbDVeZuy13mZr9R5na7VeZ2t1Xmfrtd5narSeZ2p0XmbqdV5m6nWeZup1nmWpdJ5laXVeZGl03mPotB5jp3NeY+ZyXmPmcl5kZrKeYuTwnmKlMN5i5bEeYuVw3mLlsR5jJjHeZKcznmVodd5jZ3TeY+f0XmSodd5l6TeeZik4Hmep+Z5oKnmeaKq5XmnsOl5oq7leaOu53mmsux5qrbxea2283mirep5rrr9eWtxmHp9jL16k6rdelZigHtlcZR7aXqae2+Ao3tmd5t7YHKVe3WGqnt+kLZ7jaHJe6G44ntdboN8a3uSfHKBmnx9j6l8fJGtfHuQrHx8ka58c4ejfHaLqnyTrMt8h527fIaZvHyOoMR8iZq8fICQsXxkcY58qrnve4aUxXtodqF7mK/zeoqf23qCkMt6gIfAen2CuXpwdqZ6WmCJeqGs9Hmfqux5pa7zeaCs7nmeret5qrv5eaOw6Xmfr+V5nq/meZep4HmSotR5jJ3LeZGbyXmPm8d5jJzLeYiXxHmKm8Z5ip3GeY+hx3mKncF5h5q+eYaYvnmKncJ5iZ3CeYmbwHmMmb95jJ3AeY+cwHmRm8B5k5zBeZGhxnmQnsJ5i5q8eYmcu3mJnr95iZm5eY2buXmNnbl5la3JeY6kwHmOob15kKG9eYufu3mSpcN5lKXFeZenyHmVqsZ5la3IeZyxz3mmstV5obXSeaG303mjttJ5q7fXea2/3nmnvdl5p7zaeay/3Xmqwtl5rMffea7L43mzz+p5rs7kebTQ53m60up5u9PrecDX8XnC2/V5v9z1ebzb83lmd4R6Z3mGemh6iHpqfIl6aXqHemt7iXpwf456cYGQenB/i3pwf4x6d4aUeneHlXpzgpB6cICNenGDkHpwhZJ6dYmYenKElHp1h5d6e42denaLlXp7kJx6fpKhenqMnXp2hpR6d4iXenmKmXp5i5l6eouZenWGl3p5ipt6eYyZenGBjXpse4h6xOD6ebrU7nmy0up5sdHoebTT63m82vR5vNnyecTg+nnF5P15Y3SAemd1gnpndIJ6ZXKAemZ1gXrI4/x5ZXOBesfg/HnF3fZ5vNXweb3W8Xm+1/N5udLvebDI5Hm50e15udDsebfN6nmxy+l5scrpea/I6Xmtx+l5sMrqebLM7HmpxeN5qcrmeafE5nmrxul5qsTmeavF53mswuZ5q8LnebHK7XmyzOt5uNT2ebbT9Hm51vZ5v9z9ebLO9Hm20PV5tM7xebTR8nmsxud5rcjqea/K7Xmwy+55rMfuea3H7Xmtw+l5r8LneanA5XmowOJ5orvbeaW94HmetdF5n7bTeaC513meuth5mbXReZ601HmgsdR5n67UeZ2v03masNN5l6zQeZ+u1HmjsNx5qLTgeaWy23mjsNh5pLDbeZ+t2Hmgrtt5nqzbeZmn1nmXqtd5lanVeZOk0XmYpNh5kp/ReZCdz3mPnc95j5zKeY+cynmMmMd5j5vKeZKdzHmTmMl5kpjKeZGf0XmXpdh5mafeeZqo4XmZp+F5kqbceZmu5nmZq+Z5navoeaKs6HmtuPZ5qLPveaq28Hmvu/x5rbr8eam5/HlYY4V6XGOHellmi3pdaZB6X2uQempxlnpweqN6fpC9epax33qiwfB6WmqEe2J0kXtofJx7a32he2Vzlntqd5p7ZXKUe2F0mHteb5J7XGyPe1ppi3tUY4R7WmqLe6W//np9j856e4XFeoSQzXp/i8R6g4/LeoeJx3p/gr16fYO4enR8qnpudqJ6aGmUel1fh3pVXIJ6pLj8eZ+y9Xmltfx5qbb/eai7/nmktfd5orHweaCt63mbquZ5nazmeZ6s4nmfrN15l6nbeZSo13mWqNZ5jqXReZCh0nmSo9N5lKjVeYyizHmNosx5jqLKeY2hynmLn8t5k6XMeYmew3mHmb55jZi/eY2cw3mJl755ipnBeZGhynmVqc95l6fOeZSjyHmUpsl5lqrHeZKmxHmWqch5majKeZGpxHmZsM55nbHSeaK11nmgut15pb7jeaC323mit9x5n7LSeZu20nmhvNx5rL7keaa82Xmmwd15pb/deavA4XmyxeV5ts3sebvS83m90PF5utDuebbT7Xmt0eV5rtPkebTT7Xm71vF5vNbxebnV8HnE2vR5w9/4ecXk/Xlkc4F6Z3iFemR2hHpleYd6anyKem59i3pvfot6bXyJem58inpwgY56bX+Lem+Cj3pxhJJ6cYOQenWFkXp1hJB6e46benaIlHp1h5R6dIiVenOIlXp9j516gZKheoWWpXqBkqB6e46cenmMmnp5jJp6eIqXeniIknp0hJN6d4eYenaHlXp2g5J6cX+Oemt7inprfYt6a32Memh6h3pqe4l6a3yLem98iXpvfYp6a3mIeml5h3pteYl6a3eHemp2h3ppdIV6aHmIeml4hXpndoN6Y3CAemRygnpmc4J6xN39eWRxgnpkcoJ6ZHGCemVwgXrF2/x5xdn7eWNugHpgboF6YG6CemBwgXq/3P55vd7+ebri/3lcbYB6X2+DerrW/Hm82Pt5X22AemBwhHpfcYR6XXCBel5ugXphcYN6vt3+ebjU9nlebIB6u9P8eb3V/nlebYF6tNH2eWFyhHpic4Z6utf9ebnP+3m81P95YG2CerrU/Hm00/p5s9D1ebfP9nm+0v15t83yebTL8Hmxye95rsjveaC+4XmkvuJ5pbreeaK013mrwut5qcDoeaG533msxOt5nrnneae+7nmovO15o7npeaS14nmgtOF5n7Pieaa46nmkseZ5pbLmeaOv5HmgreF5pq/ieaGy5HmXqtt5nKveeZuo3nmdp955l6PWeY+fznmUn9B5jprJeZSez3mantN5nKLUeZqj1Xmbp9l5nKnbeZip3HmXrN95ma3jeaGv6nmmse15prbveaW373mou/N5qrnzebW493m2u/15rsD/eVdkgnpTY4J6VmaFeltlhHpZZoZ6W2eIemBrjnpjbpJ6XmmLemNuknplcph6Z3ademl2n3pjcZh6YW6VemRwmHplc5d6YHOXemJ1nXpkc596ZHKeemd1onpmcqB6anSjem1xoXpqcKF6cHWoenByo3pycaF6cnKhenJ1o3prcJx6Z22YemNnknpdYYp6WF2FelRbgXqYq/N5ma71eaG2/nmgtv15ma/xeZWr6XmTqOZ5lKbieZqn5Hmhq+d5nabgeZap3XmYq+B5l6vgeZSo2nmUqdh5j6XTeZWr2nmUqdh5lKzXeZOi0HmUpNF5jKTNeZOgyHmYps95majSeZOjy3mUosR5laTKeZin0XmfsNx5n7XaeZis0HmVp8t5manNeZyv1HmesdZ5nrHVeaCz13mgt915nbfaeabA33mmvNl5prvfea295HmxwOh5qr7ieae93nmvxud5s8rtebPL73mpwuV5rsvuebnU+HnC1fx5vdf3ecDa/Hm81/l5u9f4eb/a93m71/R5vNnzecbl/HnF5Pl5YnGAemRygnrE3/l5yN77eWdygHpndYN6ZneFenB7jXpvfZB6b3+SenKAknpxgJF6coGRenaFlHp6iJZ6dYWXenGCknpwgZB6coGSenSFlXpxg5Z6b4SVenKJlnpyh5V6d4ubenSIl3p1i5d6douZen2Nnnp+jp56fI6eenmLm3p2h5Z6dIaVenKFlXp2hZd6dISUenaHlXp6iph6c4KRenGCknp0hZd6c4GTemx9iHpwgI96c4OUenGBj3pzgpJ6a3qMemx8jXpse4t6cnqMem96i3pseYl6bn6Nemp4iHpufY56aXeIemp4inpndod6Z3eIemV2h3pldYd6aHaEemZzgnplcYJ6aHOGemZ1hHpmc4N6aHSEemVygXppd4x6aXeMemRyh3pldIl6ZHOGemh2inpreo96ZXWJemdyiXpkcIV6YXCEemNxhHpjb4F6ZHOFerrd/3m22/95udf8eWBwg3pfboN6Xm2DemBsgXpjc4l6X2+EemBwg3phb4V6utX/ebjU/Xm31v55uNT+eWFrgnq90v15tdH5ebjW+XldaoB6t8/8ebPJ8Xm00Px5psfveavN83msxux5ss32ea7H8nmowu15sc37eajJ+HmuzP15rsj5ea7H+Xm2xfl5r8Dyea/B9Hmywvd5tMT6ebDB9nmisuV5obDjeaOy5XmitOZ5nq/ieaKy5XmhrOF5pK3keaWw53mjs+h5orHneZym23mbpdp5nKjeeZ6n3XmdqN15nKjceaGt43mkruh5oq7peaSw7nmrtfd5V16AelhggXqrvfl5qLnzeZ+153mlt+p5p7bueae28HmtuPN5qrv3eay++nlbYoF6s8X9eV1kgnpfZIZ6Y2eKemVrj3piZ4t6Y2qNemFpjXpdaIt6W2eJemBrjnpibJB6YGiPel5ojnpdaY16Y2+Uel9rkXpibZR6YmySemRtk3pscpl6bHSdemlwnHprb516ZWmWenV5qXptcZ56aW2ZemVslXpjaZJ6YWiRel1ljHpUX4V6UFuAep+1+nmbsPJ5nbb3eaC5+Hmas+55lq/oeZur5Xmbq+Z5ma3oeZSr5nmSqNx5jKPWeY2k13mRqdp5kaTTeZSn1nmbrd15mKnZeZCjz3mPpNF5kKbSeY6jzXmSos15j5/JeZGjzHmar9h5mLHTeZat0XmZrtV5mKvSeaG23XmoveV5qr/meaW64HmeuNx5n7jceZy013mjvuF5pr7deaC62nmkvuB5pr/iearG6XmxyO95tsv0ebDG7HmyzOx5utPxebjR63m40ux5vtj+eb3X/Xm60fd5wNP6ebzX9nm61fZ5vNf5eb7Z/XnD2/t5xd//eb/c+HnB4vl5vdv0ecPe/3llcoR6ZXOEemh2hnpodoV6a3yLeml7inpofIx6aHyNeml8jHpre4x6dIKWenGAknp1hpd6d4iaenSAkXp1hZN6dISSenSDk3pyg5R6cIKTenGElnp1ipp6e4iaeoCPoXp9kKB6eIyZenWJl3p3iJd6eIiZenOElXp3iZp6d4iZenOFlnpzh5d6fI+fenmMm3p1h5V6dIWUeneJmHpyhZR6dYiWeneJlXp1hpF6doeUenKDknpuf456dIWXenCClHpvgpN6bYCQem+AkXptfo56b3+Pemx8i3prfYx6aXqKem+BkXpqe4x6bX2Nemx+jnppe4x6bHyOem19jnpqe4x6bHyPemt7jnprfI96Z3eKemh3i3pqeYx6cHmPem57kXppeo96Y3aKemV2iXpndop6ZXaKemJ0iHpndId6aXaKemZ2jHpldYx6ZXeJemd5jHphcoR6ZXaKemRzh3pnd4x6Z3iOemJziXpicol6YnKLemFxiXpgbYR6X2yCel5sgnpfb4R6XXCFeltsgHpdbYF6XW2BelxvgnpidYp6X3CHelppgHq00P15YWyDelxqgHq00Px5uMz5eV5rgnpcaYF6WmiAel5shXpZZ4B6WGeAeltpg3pbZ4F6YGuGeltmgHpaZoB6XGeCerXK/3lbZYB6s8j8ea3C9Xmtxfl5rL/0ea6/9Hm1yP15tsT8ea+683msuPF5rb72eaa38HmuvPZ5qrrzeaCz7Hmhsut5n67neZ+t5nmhr+h5o7PveaKy73mgsfF5nrP0eaKz/3lUXoN6Vl+Deldggnqku/d5pLv3eaa7+3mlt/l5orPueaKx7XmotfJ5sL76ebbB+nleYoB6YGKBemJjg3phZIJ6ZGWFemJlhHpfY4J6XGSEeltjgnpcZIN6WWGAel1kiHpfZYl6W2OGelplh3pYZYd6W2aJelpliHpZY4V6WWOEelplh3pYY4d6XGWMelxkiXphaY96WF+Eelpih3pYYYd6WGCHeldfhXpUXoR6UV2Eep61/nmftPp5n7X3eaO093mkt/d5pbn2eZ2x7Xmbte15m7PseZiu6XmYrul5mavjeZWn3nmRo9h5j6HTeZGp13mUqtl5lKnYeZKn1XmVqdZ5karXeZGs2HmSqNR5lKnUeZSp03mZsNp5nLTgeZax3nmXst15kqrVeZOr1nmXrdR5nLLZeaC33nmiud95nLjdeZu323matth5ob/heabA4HmnweN5p8LneaXA5nmrwed5rsTsebfL9Xmxw+p5sc3zebvW+3m61fh5vtr9ebXY/Hmx0PR5tdH2ebrW/Hm30fB5tM7tebjT9Xm61Ph5t8vuecPZ+3m91PJ5yuL/ecnm/nlndYJ6aXaGemt5inpldYZ6ZneIemZ2h3prfI56ZnmIeml7inpufY16cn6Pem9+kXppeYp6anyNemp9jnpqe4p6boGPeneIl3p7iZp6dISWenGBkXp6jZ16c4aWenWHmHpwhJR6c4qZenOLmHp0iJZ6c4aVenODlHpyf5F6cYOUenWHmXpxhJV6c4aYem+GlXpyiZh6cYeVenWJmHp0iJd6dYeWenSGlHpzhZF6coOQenGCj3p0hpR6d4qbenGDlnpxhZZ6dYqaem6CknpsgpF6d4ubenCCknpufo56bYCOenKFlXprfo56bICQemx+j3psf5B6bH+Qem9+kHpxfI96bXyPem1+knpwfpR6a32Seml9knpqfpJ6anuPemx9knpneo16a3uQemhziXpmdIp6aXeNemh2jHpod416aXeLemp3jXpnd416ZXWMemR4jHpoeo96ZXWKemZ1inpmeIt6ZHeLemJ1inpkeI56Z3uUemV3kXpldpF6YnOMemRziXpldYt6YnOKel5xh3phdIl6YXKIemJxh3picIZ6YXKKel5thHpdaoF6X2qEel5ngXpdaoN6WmiAel9ngHpgaoR6YGqEel5qg3pdaYJ6Xm+IeltuhnpcbYV6XmuFeltrhHpcbIV6XGyFelxsh3pZZ4B6W2aAelxognphb4l6XWuGelxmgnq4yf95tcr/eVplgHpcZIJ6XGKAeq+++Hmvvvl5rcH7eaa99nmluvR5pr76eaW79nmsv/x5pbfzeaG08Hmmt/V5orf2eZi083mbsvR5nbX4eZ+09nmktvd5o7X0eaW3+Xmluv95orv+eabA/3mtvP55sbn9eV5ihXpdYoR6YGSFemRnh3pkZ4R6YmSFemNlh3pjZYh6Y2eKemJniXpcYoJ6W2GBel1khXpbZYN6W2WEeltliHpXYod6WGGFelphh3pbYYh6WV+FeltiiXpaYod6WmOIellgh3pbYol6VV6EeldiiHpZZYt6V2OLellljHpWYol6WGSMeldkjXpVYId6VV+EelVgg3pZYoh6VV+CeqK3+HmgtvZ5mrPteZ218Hmds+55orfyeZ2z7Xmds+x5m7LpeZiv43mWqdh5mKraeZuu3nmdseF5nrXkeZ635nmSrNl5m7bieZu03HmXsNh5mLDbeZy15Xmjuup5nrbieZy44Hmeu+N5pL/neaK743mku+N5qcDoeaK85Hmiv+R5pcLmeabB5HmoxOp5qMLoeaXA5XmkwOR5rMPqearF7Xm00Pl5rMTrebDM7nm00PR5udb9eV1sgXqu0PR5utb8eb3W/Xm51fx5w93/eWVzhHq+2vt5YXCBemR3iXphcoN6aXiIemt3iHpmc4N6ZnSDemZzg3ppd4p6Z3aJeml5jHpsfZB6a32QemmBj3prg496cIaTenOIl3p0iJl6cISUenWIl3pyhJV6bn+Reml9jXpwhpd6dIeaeneFmHpygZF6coOSenWKm3pzg5R6bH2NenSFlnpzg5R6d4WWenKDk3pzhpZ6cIKSenKDlHpvgpN6cYSWem6AkHpwhJV6c4eXem1/j3pwgJB6b4GPenKBknpygJN6coKTenOFlXpwg5B6bH+OemyAknp1iJt6coWWenOGlXpwgZF6c4WVenOElHpwgZF6c4OTem5/j3ptfo56cYOUem1/kHpsfpN6cISXenCBlHpxfpF6bHqMemN3iHplfI56aXyRemp8j3pkeYx6ZXmMemp6jXpvfJF6a36Semh6j3pqeI56aXiQemp6knpwgJh6aHmQemh4j3ppd456Z3qPeml8kXpmdo16Z3eOemt7knppeo56aHiOem18k3pse5R6b3+Zeml3j3plcYp6ZXOMemN0jHpleI56ZXeOemV2jnpqfJV6YnCIemJzinpld496Y3SNemFxh3pebYF6Y3CFemRviXpfbIh6XnCKelxthnpfa4V6YnGJemBuhnpjcIp6ZHCLemNuiHpkcYt6X26IelxthnpgbYd6Ym2Jel9ohXpfaYd6XmeFel9ohHpeZ4J6YWqFemNtiXpjbot6XWqGellphHpaZoR6XGiGelxmhXpaY4F6W2aEeltmhHpaZYR6WWSDelhlgnpXYoB6WGKBelljgnpaY4Z6V2KFelZjhXpUYYN6VmKFelRfg3pTX4F6oLf3eae++nmqwP55prv6eaW5+nmsufp5WF6Aelphg3pZYIJ6XGOCel5khHpcYoF6XGKBel1jg3peY4V6X2OIel5gh3pfYYl6XmKJel1ki3pdZIx6XGSPelpijHpaYop6WGCGeldihnpXYYR6V2CDelpghnpXXoZ6VVuBeq20/3mtsvx5Wl2Deltgh3paX4V6WmCGellfhnpcYop6WmGKeldfiHpXX4d6U1uCelNcgnpTXIJ6n7D4eZ+w93mfsfZ5obb5eZyz9HmluPp5prb1eaCu6nmfr+h5n7TqeZu053mZs+R5obbqeau773msvu95p77teaXD93mjwfd5ob7xeaK+7HmdvON5obrkeai86Hmrv+15pL7reaW/63mmv+t5rMTzearD7nmsx/J5q8bvea/L83mqx/B5qsXweafB7XmuyPV5pcLpeazJ83myzvl5sMv0eafF7XlcbYJ6r874ebXS/nlfbYB6X2yAerzW/XlfbIB6ZnmLemByhXpfcYN6YXKFemR0h3phcIN6YW+CemFwgnpodYl6Z3WIemV0hnpldYZ6ZXSEemZ1hnppeYp6bHuMenB+kHpqeYt6bH2Pemp8jHpvgZF6bH+NenGFlHpzh5Z6bX6NenOElnp0hZd6cIGSemuAkHpvgpN6bH6Oem6AjXprgJF6boKUenGClHp2hJZ6dIOVenOElnpxgZN6coKUemx9jnpxgZN6bn2PenKAknpsfY56b3+Rem18jnpvf5F6bYGQenCBkHpzgZB6bXqHem+AkHpvgJB6cYGSenSCk3pwhJJ6bYCNem+CkHpyhZR6coaYem+AknpyhJV6aX+PemuBk3psgZN6b4KVenOEmHpuf5F6bX+QenCBlHpuf5N6boCTenODlnpygZR6bnyOem9+j3pvgJB6cIKUemh4jHprfJF6an2Qeml7jnppe456bn+Temp5jnpvfJN6c3+Yemp6kHpse5N6cH+Yem18lHppf5N6Z3uPemp5jnprdox6bXqSeml4jnppeZB6aXuRemd1inppeI56anuRemt9k3pjcod6ZXSKemNyinpoeJF6ZHaLemR3jXpmeZF6YXKKemFwiHpmdY16ZXSMeml3j3pldIl6YHCEemh4jnpgb4V6YG+GemV1jXpebYR6YnKJel9wiXpfbod6YnCKemJvinpkcYt6X22Gel5uh3peb4d6XmyGemVyjnpgbYl6YXCNelxqhnpfbYh6XWuFel5sh3pibIt6YGqJemVukHpjbI56Y2uMel9oiHpgaol6Ym2Mel5piHpbZoV6XWiIemFtjXphbYt6XWmHel1piHpdaId6X2mMelpmiHpbaYt6WWaIeltniHpZZoh6XGmNelxojHpdaYt6W2eKelhjhnpYY4d6WGGFelhihnpZZIh6WGOHel5linpdY4l6XmSKemBli3peY4h6XGKHellghXpaYYh6XGOIelpihnpYYYR6V2CDelhhhnpYYYZ6WWGFelZegXpbYIN6Wl+CelhegXqst/55Wl2Felhbgnqutf95Wl6Deqa3/Hmltvx5pLX6eVZegXpZYYV6V1+DeldghHpWXoN6WF6CelZdgHpVXoJ6VF+CelVfgXpXYIJ6VV+AeqO493mitfN5n7Lteaq893mou/R5qbvweazA9XmvxPp5qr/0earB83mvxPZ5rMLzebHJ+3laaIF6r8v9ebHN/XmqxfB5scr2ebDI9nmnwO15sMv6eanD8nmvyfZ5ssv4ebbO/nmryPR5sc76eaXC63mnxe15rMjzebbS/3mvyvd5sMr4eanF7nmvyvR5ss34ea/K9Hm51v15XmyAerLN9Hm71f55YW2AerrV+HleboB6utv9eWBxg3pgcYN6YXKFemR1iXpsfZJ6Z3iMemV2iXpkdYh6YW+BemNxg3pndod6aHmJemh2iHpod4h6anmKemx6jHpufo56bH2NenKElXpxg5R6aH2PemuBknpofo96ZXuLemR2hnppe4x6cIGSenCAkHp4hpl6dIOVem9/j3poe4h6bX2Nemx9jnpygpV6cYCTenGBk3pqfI16boOTemyCknppfIt6cYSUenCCknpyhJR6coKTemx8jHpvfY56b32Oemp8inprfIx6cICRemx9j3prf456aHuJemt9i3pxg5F6anuJemx+jHpoeYl6a3yNeneClnpygZR6aXyMemp/j3p1ip16b4OVenOGmXp0hpp6b3+XenGBmHpvfpN6c4OXenCBlXptfpB6a32Peml8jXpqgZN6bYKUemyAlHptgZd6an6Vemt+lHppe5B6boCVenOEnHpvgJd6boGVemt+kXpvgJZ6bHuSenKBmXptfZR6ZHyNemZ+kHppf5F6aXyPemp3jXppd416bHuRemV0iXpqeI96aHaNeml5j3pnd416ZXSKemV0i3pjcol6anmSemd4jnpidIt6Y3aOemd6k3ppd5F6Y3GKeml3kHpodo56Z3SLemd0inpodo16Y3CHemNwiXpjcIt6ZHKNemZzj3pjdI56ZHSPemZ0kXpodZJ6Z3SQemh2kXplcox6ZnOMemZxjHpibol6Ym+MemBwjXpjco16YnGMemBvinphb4t6YW+MemFui3pncZF6Y2yMemVvkHpqdZZ6aXWWeml1lXpndZV6Ym+OemJujnplcZF6YWyKemJujHpgbYt6XGmHel9qinpcaIh6WmeGellmhXpea4p6XWqKeltoiXpbZ4h6XmeJemBpjXpfaY16Y22TemBskXpgbZF6Xm2Reltrj3pfbpV6X26Vel1qkXpfbZN6YWmQel9ojnpdZo16XGaOel5qkXpcaY96W2mOeltojnpaaY96WGaMellnjHpaaIt6X2aKelxkiHpdZop6XWaKel9njXpeZIp6XGGFel1hhHpdZIR6XGKDerPA/3lcY4J6WmKBeltignpdY4R6XGGCelphgHqxwv95rsL/eVdjgXpYY4B6V2KAelhjgHpaZoN6rsP2earA8Xmvx/d5qcHwea7D9nmwxPh5tsj/eV9phXquxfR5tM3+eVpmgHpdaIR6tcn+eV5ognpdaIB6XmiAel5qgnqzzf15XWyFelxshXpba4B6stT6eazO9Xmw0Pp5WWmAellpgHqx0f55WmqBerHP+HlbaoB6XmyDemBvhnphb4Z6Xm2CerXS+3lca4B6XGuAerbT/Hm20fp5YG6DemFvgnq10vV5udr9eV1ugHpfb4F6YXGEemFwhHpjcod6Z3WKemd1inpqeY16ZnWIemt7jnpneIp6ZXaIemZ4inpmdYd6bHuMem99j3pufY56aXqKemt9jHppfIt6aXyMemh6i3prfI16ZXaGeml7i3pmeYp6an2Oemt8jXppeYl6bHyLem5/jXpxhZF6do2YemmBkHpsgpJ6dIiaenOEl3p0hJd6coSWemp+jnpsgJF6cYOWenCClHprfY96aHqLemV6inpkeIh6an+PemuAkXpxhJR6boGSem2AknptgJN6ZXeLemh6jXpsfI56bHuOem58jXpwf5F6bXuOenB9kXpxf5N6b4GTem+FlnpyiJp6cICTenGBlHpwgZR6a3uOem59lXpxgZh6a3qQemx7kHppfZF6aH2Qemd9j3ppgZN6bYSXeml9j3pwhZh6cIWaenGInnpvg5l6anqQemx7knppeI96a3ySemd6jnpofZF6anyRem9/lHpre5B6aXmOemd6kHppfJN6aHuSemZ4kHpufJZ6aniRemp5knpndo56Z3iOemR0inpnd416aXiOemZ1jHpod456Z3aNemZ1jXpreZN6anmUemp5lnpndZJ6aXiSemd1jnppd5B6ZnSMeml4j3pjcYl6Y3GJemZ0jHpmdZB6anqUemFviHpod5F6aXaTemd0kXpmcY96Z3KQemdykHpkbot6Z3GOemVsiXprcY56aXGOemZxj3pjcpB6YHONemV5k3pec416YHSQel5ujnpgcZF6YHGRemJyk3pldZV6YnGQemFvjnpkcJB6ZnSUemZzk3podJN6aXSUem13lnppdJN6Ym+NemVzknpnc5N6ZHGQemRykHpjcY56YnGQemd2lXphb416YXCLemJvjHplcpF6Y3CRemRxk3phbY96Ym+SemJylXphcpR6YHSWemB0l3pfcpV6XnGTemFwk3plcpd6Y26UemVvlnpkcZZ6YHCUel5wk3pccJN6YnKXemBvlHpicZR6ZHKUemJskHpgaY56Y2uRemJqj3phbIx6X2iHemBohnphaYZ6XGeCel9qhnpcaIN6WmiBelxrhHpcaoN6XGeBemBqhHpeaoV6Ym6KemFsiXpeaYV6X2uIemFtiXphbYp6X2uGel9riHpfbIh6W2iDeltognpZZoB6XWqFemBsh3peaoZ6Y3CJemBviXphcIx6ZnKRemNwjnpkco96Y3KNemFviXpib4l6YG+Jel1shnpaaIJ6WmiCelxrhHpdbYZ6X3CKemN1j3pcbYZ6WmuDel5vh3pgcYd6YHCHel5uhXpkc4t6ZXOKerXT/HlcbIF6YnOJel9xiXpfb4d6YHGIemJyiXpkdot6Xm6Del1sgXpkdIp6ZXWIemFwg3pndop6ZXOIemZ4i3phc4V6Y3aIemN0h3pldoh6ZneLemh5jXppeo96ZneKemZ1iHppeIp6bX2PenCClHpugZF6aX2Meml+jXprfZB6Z3iLem18kXpreo96ZXeIeml8jXpmeop6aHuMem+ClnpvgZR6coOUenGBknpzgpV6c4GTenF+kHpyf5J6a3mLenCAknpzg5Z6bnyPem59knpod416bHyTemx8knprfJF6aHmOemZ4jHptgpZ6aHqMemh6jHpkd4d6an+Oemp/kHpkeIh6ZXiJemx/kXppfI96ZXmLemZ5jHpoe4x6anuOemt7jnp0hJd6bn6Remp4i3pse456b3+Sem+Ak3prfI16bHyQemx7kXpufZN6ZniNem1+lHpwgJZ6bX2Semx6jXppeIl6aXqLemx+kHprgZB6a3+Qemt8kHpte5N6bHmOem99k3pvf5V6anqRemx9lHpnd4x6ZnWKemp7kXpqfJJ6anmQemx9lXpoepJ6aXmQemd4jnpkd4x6a4CWemZ4jnppeY96a3mQemt4kHpmdIx6ZXSLemp6knpqe5J6bH2Teml7kXpugJh6bXyWemd2j3ppd5B6ZnSMemZ1jHpjd456ZHePemp9lnpldY16ZnKLemhzjHpnc4x6anaOemZ1j3pkdI56ZnaQemJyi3pkdZF6ZXaSemd4lHphcY16anqWeml6lnpicox6YHCKemd1j3podY96bXuVemx7lXprd5J6anaSenB8mXpxfZx6aneVemh2lHpldJF6ZnWSemdzknpkcI56ZXCPemZykXpgbYt6YW6LemNwjnpjcI56ZG+OemVwj3pjcY96YnGOel9xjHphco16Y3OPemNzj3pqco96bneVemhwjnptdZV6a3eYemx4mXppdZV6anaVemZykXpnc5J6anaWemp3l3pmd5R6ZXaTemN1knpidJF6Y3KTemh2mHppd5l6Z3SWemd2mHpldJR6aHeXemZ2lHpnc5N6aXWWeml1l3prd5l6Y3GTemBuj3pgbY56YnCRemh0lnpjb496YW2MemZyknpicY16X26Jel9uiXpicIx6YnGNemNyjXpgb4p6ZXOPemd0j3podZB6aHWRemdzkHpibot6ZXCNemdzkHplcY56YnCLemBvinpcbIZ6XG2HeltqhHpfbol6YG6JemJxjHpicYx6ZHONemFwiXphcIp6YXOKemN1jXpjdYx6Y3WMemRzj3phcIx6YnCMemRyjnpjcYx6YnGKemNxinpicIl6YXOKemN1jHpidYx6ZHeOel9ziXpgcoh6ZXWMemd2jHphcYd6ZXWMemNyinphcIh6YnKIemBxh3pdb4V6X3KIemN3jXpld456ZHSKel9tg3pgb4N6ZnaLemh5jnpsfpN6ZXaIem1/k3p1iJ16c4WbenCCmnpugJd6anySemZ5jnpoeo56aXuPenCCl3pvgpZ6bHyOem19j3pzhJZ6b3+RenF9kXpseIt6anaKemdzh3pneYt6aHqMemN2hnpne4p6bX6QenCBlHptfZB6bXyQemt9j3ptf5J6bH+Sem6ClXpneY16aXuPeml6jnpneIt6aniKeml3iXpmdYd6ZHKGemZ2inpicYV6ZneKemNyhXpecIF6YXODemBygXpkd4Z6ZHWFemFygnpidIR6an6Oemh7jHpoeot6a3uNenGBk3pwfpN6cH6Sem99kXpreY16bHmOemVzh3pjc4d6Z3mMemd6jXpoeo16Z3mMemt8j3pugpV6aHuOemh7jXprfpF6aX2Remt/k3pugZZ6an6Temp8lHpyhZ56boCYemd5kHpsf5d6a3+Weml8k3pneZB6aHiPemx8lHpkdIp6Z3iNem6AlnpofJJ6ZnqRemZ5kHppe5N6ZHaNem5/mHpqepJ6a3uVemx7lXpndY56bX2Xemp7lXppepN6anyVeml7lHpmeJF6ZHaOemFyinpleJB6bX6Xemd4kHpldY16aHiRemZ1j3prepR6bHqVem58l3pvfZl6aHaRemZzjnpreJR6aHaSemZ0j3podpF6aHWRemBvinpkdI96ZHWQemV2kHplcot6Z3WOemd2j3pndpB6aXeTemVyjnplc496Z3WTeml5lnpndpN6Z3aTemd1knpkcY96ZXOQemd0knpndJJ6ZnKRemdzkXpmc5B6aXaTeml2k3pmc496ZXGNemVwjHpnco56ZXGMemJuiXpgbId6Y2+Kemd0kHpmco96aHSRemp3lXpkcY56Ym6Kemd1kXppdpJ6aHWQemZzj3pndZF6aXWSemd0kXplc5B6ZHOQemRxjnpndJB6ZHGMemBsh3pjcIp6ZnONeml2kXplcox6ZHGLemVyjXpkcYx6ZHGMemFwinpgb4l6Y3KMemRzjnpmdZJ6Z3aSemVzj3pkco16ZXSPemZ2kXpoeJN6aXmTemd2j3pndo96ZHOMemJxinpldY56ZXaOemZ2jnpldY56bHuYem5+m3pre5d6aHeTemNxi3pod5F6Z3eRemh5k3pgcol6YXSLeml8lXpkdo56YG+Hel5thHpoeJB6YnKJemFxiHpeboV6X2+Gel9vhnpcbod6YnOOemV2knpjdI56ZXaPemR2jnpic4t6YXKKel9yiHpidYt6X3OIel1xhnpjdox6YXOKemZ3j3poeJF6aXuTemZ4j3pkdYx6Z3iQemd4j3ppepF6bH6Wemt9lHprfJN6a3uSemt6kXppd456aHeOemh3jXpmdYt6anqQemt7kHpneI16anuQemZ2i3pldo16aHmRemh5j3pkdIp6ZHWKemd4jXpoeY56YnOGemN0h3prfZB6a32Qemt9kXpsfZF6bX6Teml7j3pqe5B6bX6Sem1+kXpuf5J6aXqMemh4jHptfZJ6bXySemt7kHpreo56aXiLemV1h3pldYd6ZXaJemJzhnpjc4d6aXmOemp8kXppe5B6ZniMemJ0iHpmdIh6Y3GFemNxhHpmdIh6aXiMemh4i3pnd4l6Y3SGemBzhHpkeIp6ZHiKemN4iXpkeIp6ZXiLemd5i3ppeo16anuQemt8kXppe5B6anyReml7kHpneo56ZXiNemZ7kHpnfJB6ZnqOemV4i3pne456bH6Tem2AlXppfJB6ZniMemh6j3pqfJJ6aXuRemh6kHpre5R6anqSemZ2jnpoeJB6cICYeml5kHpoeI96bX2VenKFnXpugJh6ZHWLemZ4jXpvgpl6a36VemN1jHpfb4Z6ZHWMemh5kXpldY16aHiQemx/mHppe5R6anuVemZ5kXpoeZR6aHiTemZ3knpsfpl6aHqTemh6k3pnepJ6a36Xem1/mXpoepN6ZHWOemR1jXpndpB6aXiSemt6lXpqeJN6b36Yem99mHpreJN6aneRenF+mnpseZR6aXaQemh1j3pod5F6aHeSemd1kHplc456Z3aQeml5k3pmd496ZHWOemh5lHpoeZR6ZneTemV2knpneJN6ZHaQemV2kXpldpF6ZnaRemR0j3pjc456Y3ONemZ0kHpndpF6Z3aRemp5k3poeZN6a3uWemx8l3pte5d6bnuXemx5lHpodZB6ZnOOemd3kXppeZR6anqVeml5lHprepR6bn2Yem19l3pse5Z6aHaQemd1j3pjcYt6YnCKemZ1kHpldI96ZHSPemR1j3pleJB6ZHaOemN1jHpjdYx6XnCGemBxiHpidIt6Y3SLemJyi3pjc4x6YnGLemBwiXpldY16aHiQemV1jXpjc4p6Y3ONemV1jnpldI56Z3aQemd3knpkc416YnKLemNzjHpicIl6YnGJemNyi3pqepN6anqUeml6k3pqepN6a3yUemp6lXpre5Z6anqVemt7lnpufJZ6aHiRemR0jXpjdIx6ZnaOemp6knpsfZV6aXmQemR0i3peboN6YXGHemR0i3pqfZV6bH+Yemt+l3ppfJV6ZHaPemJ0jnphcox6YHGKemV3j3pmeJB6Y3SMemN1jXpldo16ZniPemd5kHpkdo16ZnWOemZ2jnpnd5B6a3yVeml6k3pmd456ZHWMemR1jHpkdox6YnOKemV2jXppepF6ZXiOemR3jXpld416ZXeNemd5kHpqe5J6aXuSemh6kXpofJJ6ZnmQemR2jHpkd4x6ZHiOemV4j3pmeZB6Z3uRemp+lHpne5B6aHyRemyAlXptgZd6a3+Vemd7kXppfZN6aXySemp9k3psf5V6boCXenB/l3pufpR6bn2Uem18k3ptfZR6a3uReml5j3pqeY96aXqPemh6j3ppe5B6anyQem1/lHpsfZJ6aHiOemZ1i3ppdo16Z3SKemh0inpqd4x6aniNemh2i3pndYt6Z3WLemNxhnpicYZ6Z3eMemh5jnpoe496bYGVem6Cl3ptgZZ6aHuPemV3i3pkdYl6aHiMeml7kHprfJJ6Z3iNemR1inpicYd6YnKIemZ3jXppe5F6ZniOemV2jXpneY96anySemx9lHprfJN6Z3eOemZ2jXpmdo16ZnaNemNzinpjc4p6ZnaNemZ1jXpjc4p6Y3KKemNziXppepF6bH2Uemp6kXprfJR6aXqSemR1jHpkdYx6ZHWMemd4kHppepJ6ZHOLemNzinpjc4t6aHmQeml6knpoepN6aXuUem1/mXprfpd6ZnePemN0i3pmeI96b4Kaem6AmnppfJV6Z3mSeml7lXppe5R6ZXaPemR1jnpnd5F6ZnWPemNyi3pldY56aXmSemFxiXpjc4t6ZnWOemp5knpsfJZ6bH2Wemp7lHpoeZJ6ZHaPemN0jXpjdI56ZHaQemd4kXppe5R6aHqTemV3kHpido56YHOLel5xiXpgc4t6YXOMemFzjHpgcot6YXSNemJ0jXpjdY96Y3aPemJ0jnphc416YnSNemN2j3pjdo96ZniSemZ5k3pmepR6ZnuVemZ5k3pmeZN6ZnmTemZ4knpnd5F6Z3eQemZ2j3pnd5B6aXmSeml5k3pneJF6ZneQemh3knpoeZN6aXmUemZ0kHpjdI56Y3SNemR0jXpkdI16ZHOMemNzi3pjc4x6ZHONemNyi3picYl6X22Gel1rg3pebIR6YG+HemJwiXpicYp6Y3KMemRzjXpldI96ZXWQemd1kHpndZB6Z3WQemp4k3pod5N6anmVemt7l3prepZ6anqVemp5lXpse5d6bHuXem57l3pseZV6a3mUem16lnpufJd6bHqVeml3kXplcot6Y3GJemh3j3prfJR6bX+Yem1/mHpsfZZ6aXmSemZ3j3pjc4t6YXGJemFxiXpkdI16ZXaPemV2j3pmd496Z3iQemd3j3pldY56ZXaOemZ3j3pod5B6Z3eQemd3kHpmdo96aXeQemh2kHppeJF6aHeQemt4knpqeJJ6aHeQemd2j3pldY16Y3KJemFxiHpfb4V6Xm6Eel9vhXpeboR6X2+FemJyiXpicol6ZHOKemRzinpjcYl6YnCIemJxiXphcYl6YXGIemFxiHphcYl6YXKJemJyiXpjc4p6Y3SKemN0inpldY16Z3ePemh4kHpoeI96aHaOemh2jnpndo56aHaOemd2jnpndo16Z3WNemh1jXppd496aHaOemh3j3pod5B6ZnaOemd2jnpod496aHeOemh3j3pndo56aHePemh2j3pldIx6ZXSLemRzinpjc4l6ZHOKemNyiXpjcol6ZHSKemV1i3pldYx6ZXWMemV1jXpldYx6ZHWMemR1jHpkdYx6ZnaOemh4j3poeJB6aXmRemp7knppeZB6aHeNemh1jHpndYx6ZnWMemZ1jHplc4p6ZXOLemZ1jXpnd496aHmQemp4knppd5B6anmSemt6knpqeZJ6aHeQemd2jnpmdY16ZXOLemJwiHphb4Z6YG2FemBuhXpgboV6YG6FemBthHphb4Z6YG2Eel9sg3pgboV6YW+GemFvh3pjcYl6ZHOLemV0jHpmdY16Z3ePemh5kXpneJB6Z3eQemV0jHpkc4x6Y3OLemNzjHpkdI16Y3OMemR0jXpkdY16ZXaPemV2j3pkdo96ZHaOemR2j3pjdo96ZHSNemNzjHpkdI16ZXSOemJxiXpgb4h6X2+HemFwiXo=";var Lg=i=>document.getElementById(i),It=document.documentElement,Js=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Vt=(i,e,t)=>i+(e-i)*t,Dh=i=>(i=Js(i),i*i*i*(i*(6*i-15)+10)),hn=Math.PI,Da=It.classList.contains("calmo"),Bg=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer},yi=Lg("cena"),gt;try{if(/sem3d/.test(location.search))throw 0;gt=new Pa({canvas:yi,alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{throw It.classList.add("sem3d"),lf(),new Error("sem 3D")}var Qh=gt.getContext(),kh=Qh.getExtension("WEBGL_debug_renderer_info"),$h=kh?Qh.getParameter(kh.UNMASKED_RENDERER_WEBGL):"",zl=!/completo/.test(location.search)&&/basic render|swiftshader|llvmpipe|software/i.test($h),Us=It.classList.contains("movel"),xt=Us||zl;gt.toneMapping=ea;gt.toneMappingExposure=1;gt.shadowMap.enabled=!xt;gt.shadowMap.type=zr;var fn=new Cs,jn=new At(24,1,.1,60),ef=9;jn.position.z=ef;var Vs=2*ef*Math.tan(12*hn/180);{let i=new Uint8Array(Bg(Wh)),e=new Uint16Array(i.length),t=bs.toHalfFloat;for(let r=0;r<i.length;r+=4){let a=i[r+3]?Math.pow(2,i[r+3]-136):0;for(let o=0;o<3;o++)e[r+o]=t(Math.min(65e3,i[r+o]*a));e[r+3]=15360}let n=new Ms(e,256,128,Lt,zn);n.mapping=Ui,n.colorSpace=_n,n.minFilter=n.magFilter=Pt,n.needsUpdate=!0;let s=new is(gt);fn.environment=s.fromEquirectangular(n).texture,n.dispose(),s.dispose()}fn.environmentIntensity=.85;fn.environmentRotation.y=.9;var Qn=new Ji("#fff4e6",2.1);Qn.position.set(-2.6,4.6,8);Qn.castShadow=!xt;Qn.shadow.mapSize.set(1024,1024);Qn.shadow.radius=6;Qn.shadow.bias=-4e-4;Qn.shadow.normalBias=.015;Object.assign(Qn.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:16});fn.add(Qn);var tf=new Ji("#fff",1.6);tf.position.set(4,2,-5);fn.add(tf);var nf=(i,e)=>new Rs(i.map(t=>new O(t[0],t[1],0)),!1,"centripetal").getPoints(Math.round(e*Og)).map(t=>new Re(t.x,t.y)),no=xt?64:128,Og=xt?.55:1,Ng=xt?Ki:qs,io=(i,e)=>new Ng(xt?i:{...i,...e}),Xn=-.66,so=.42,ja=new Es(.985,.705,so-Xn,no,xt?10:1,!0);ja.translate(0,(Xn+so)/2,0);if(xt){let i=ja.attributes.position,e=[];for(let t=0;t<i.count;t++){let n=Js((so-i.getY(t))/.34),s=.5+.5*n*n*(3-2*n);e.push(s,s,s)}ja.setAttribute("color",new ct(e,3))}var Zg=new zi(nf([[0,Xn+.05],[.6,Xn+.05],[.655,Xn+.035],[.672,Xn-.004],[.69,Xn-.012],[.704,Xn-.002],[.7065,Xn+.008]],26),no),Fg=new zi(nf([[.86,.2],[.99,.16],[1.055,.09],[1.075,.03],[1.085,.002],[1.112,-.004],[1.124,.008],[1.12,.03],[1.106,.085],[1.099,.104],[1.086,.114],[1.081,.126],[1.078,.15],[1.062,.2],[1.02,.246],[.965,.264],[.92,.256],[.888,.232],[.874,.2],[.868,.186]],110),no),Kl=new Ts(.872,no);Kl.rotateX(-hn/2);Kl.translate(0,.19,0);var Pg=xt?null:(()=>{let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=9;for(let r=0;r<65536;r++){n=n*16807%2147483647;let a=110+n%60;t.data.set([a,a,a,255],r*4)}e.putImageData(t,0,0);let s=new Hs(i);return s.wrapS=s.wrapT=li,s.repeat.set(10,3),s})(),Pl=io({roughness:.42,metalness:0,vertexColors:xt},{clearcoat:.55,clearcoatRoughness:.22}),Gl=io({roughness:.4},{clearcoat:.5,clearcoatRoughness:.2}),Gg=io({color:"#101011",roughness:.36,...xt?{}:{bumpMap:Pg,bumpScale:.25}},{clearcoat:.25,clearcoatRoughness:.35}),Yg=io({color:"#f4ede2",roughness:.4,side:Kt},{});function sf(){let i=new $t,e=new $t,t=(n,s,r=i,a=1)=>{let o=new Xt(n,s);return o.castShadow=!!a,o.receiveShadow=!0,r.add(o),o};return t(ja,Pl),t(Zg,Yg),t(Fg,Gg,e),t(Kl,Gl,e),e.position.y=so-.02,i.add(e),i.userData.t=e,i}var St=new $t,Kn=sf();St.add(Kn);fn.add(St);St.visible=!1;var zs=[],Vn=new Xt(new ci(1,1),new Gt({transparent:!0,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float a;void main(){float d=length(v);gl_FragColor=vec4(.08,.01,0.,a*pow(max(0.,1.-d),1.9));}"}));Vn.rotation.x=-hn/2+.16;Vn.renderOrder=-1;fn.add(Vn);var Wg={topo:[.3,-.12,0,2.25,1.75,0,.5],zero:[hn/2,0,0,2.25,2.25,0,0],abre:[-.25,.5,.3,2.3,2.2,0,0],rotulo:[.1,0,-.05,2.25,1.45,0,.5],onde:[.34,-.45,-.34,2.35,2.1,0,0],pedido:[.2,-.2,0,2.25,1.5,0,.5],fim:[.42,.3,.14,2.3,1.78,0,0]},Ks=[...document.querySelectorAll("[data-pose]")].map(i=>({e:i,n:i.dataset.pose,fx:i.querySelector(".fx"),sl:i.querySelector(".slot")})),Dg=matchMedia("(hover:hover) and (pointer:fine)").matches,Qa=1,Jn=scrollY,Vl=1,Tn=1,ka=1;function js(){let i=scrollY;Vl=It.clientWidth,Tn=innerHeight,ka=yi.clientHeight||Tn,Ks.forEach(e=>{let t=e.e.getBoundingClientRect(),n=(e.fx||e.e).getBoundingClientRect(),s=e.sl.getBoundingClientRect();e.t0=t.top+i,e.h=t.height,e.r=[s.left+s.width/2,s.top+s.height/2-n.top,s.width,s.height],e.solta=!e.fx&&e.h>Tn*1.04})}function $a(){let i=It.clientWidth,e=yi.clientHeight||innerHeight,t=i/e<.85;gt.setPixelRatio(zl?.62*Math.min(1,Qa+.25):Math.min(devicePixelRatio||1,Us?1.75:t?2:1.5)*Qa),gt.setSize(i,e,!1),jn.aspect=i/e,jn.updateProjectionMatrix()}var rs=null,eo=0,Yl=!1,za=0;function vi(){za=0,Yl&&(Yl=!1,to=performance.now()-16,requestAnimationFrame(Jl))}var Wl=0,Dl=0;addEventListener("scroll",()=>{Jn=scrollY,vi()},{passive:!0});addEventListener("resize",()=>{(It.clientWidth!=Wl||Math.abs(innerHeight-Dl)>140)&&(Wl=It.clientWidth,Dl=innerHeight,$a(),js(),rs=null,vi())});Wl=It.clientWidth;Dl=innerHeight;$a();js();new ResizeObserver(js).observe(document.body);document.fonts.ready.then(js);var wn=0,Ka=0,os=null,rf=0,af=0;addEventListener("pointerdown",i=>{vi(),!i.target.closest("a,button,input,.painel")&&(os=[i.clientX,wn])});addEventListener("pointermove",i=>{if(rf=i.clientX/innerWidth-.5,af=i.clientY/innerHeight-.5,os){let e=os[1]+(i.clientX-os[0])*.009;Ka=e-wn,wn=e,vi()}},{passive:!0});["pointerup","pointercancel"].forEach(i=>addEventListener(i,()=>{os=null,vi()}));document.addEventListener("click",()=>setTimeout(vi,0));function Bl(i){let e=Wg[i.n],t=Vs/ka,n=i.t0-Jn,[s,r,a,o]=i.r,l=i.n=="abre"?-ka*.55:r;i.solta?l+=i.n=="fim"?Math.min(n,Tn*.3):n:i.n=="fim"&&(l+=Math.min(0,n));let c=e[3],h=e[4];if(i.n=="pedido"){let f=of(window.__potes||1);c=f.c*2.3,h=(f.l-1)*Va+1.6}return[(s-Vl/2)*t,-(l-ka/2)*t,Math.min(a/c,o/h)*t,e[0],e[1],e[2],e[5],e[6]]}var Va=1.3,of=i=>{let e=i<2?1:i<7?2:3;return{c:e,l:Math.ceil(i/e)}},kl=(i,e,t)=>i.map((n,s)=>Vt(n,e[s],t)),Ya=null,zh=null,Kh=-1,Ol=[...document.querySelectorAll("#onde li")];function kg(){let i=Tn*.5,e=0;Ks.forEach((o,l)=>{o.top=o.t0-Jn,o.top<=i&&(e=l)});let t=Ks[e],n=Ks[e+1],s=Ks[e-1],r=Bl(t),a=Tn*.56;if(n){let o=n.top-i;o<a&&(r=kl(r,Bl(n),Dh(1-o/a)*.5))}if(s){let o=i-t.top;o<a&&(r=kl(Bl(s),r,.5+.5*Dh(o/a)))}return{p:r,s:t,pr:t.h>Tn*1.2?Js(-t.top/(t.h-Tn)):Js(-t.top/t.h+.5)}}var ot={giro:0,sp:0,ped:0,k:0},Nl=0;function Un(i,e,t){let n=kg(),s=1-Math.exp(-i*(Da||Us?14:8));Ya=Ya?kl(Ya,n.p,s):n.p.slice();let r=n.s.n;zh!=r&&(zh=r,It.dataset.cena=r);let a=r=="zero"&&n.pr>.5?1:0;if(a!=Kh&&(Kh=a,It.dataset.vez=a),r=="onde"){let I=Math.min(Ol.length-1,Math.floor(n.pr*Ol.length));I!=Un.li&&(Un.li=I,Ol.forEach((_,T)=>_.classList.toggle("on",T==I)))}Nl=Da||xt?1:Math.min(1,Nl+i/1.3);let o=1-Math.pow(1-Nl,4),l=Da||xt?0:1,c=Ya;ot.sp=Vt(ot.sp,a*2*hn,1-Math.exp(-i*5)),r!="zero"&&(ot.sp=0+(r=="abre"?0:ot.sp)),ot.giro=Vt(ot.giro,r=="rotulo"?(n.pr-.5)*-1.1:r=="onde"?n.pr*2*hn:0,s),r!="onde"&&ot.giro>hn&&(ot.giro-=2*hn),os||(Ka*=.94,wn+=Ka,Math.abs(Ka)<.002&&(wn=Vt(wn,Math.round(wn/(2*hn))*2*hn,1-Math.exp(-i*1.4))));let h=window.__potes||1,f=r=="pedido"?1:0;ot.ped=Vt(ot.ped,f,1-Math.exp(-i*9));let d=of(h);St.position.set(c[0],c[1]+l*Math.sin(e*1.2)*.02*(1-ot.ped)-(1-o)*3,0),St.scale.setScalar(c[2]),St.rotation.set(c[3]+af*.08*l*(1-ot.ped),0,c[5]+(1-o)*-.5);let p=I=>{let _=Math.floor(I/d.c),T=I%d.c,C=Math.min(d.c,h-_*d.c);return[(T-(C-1)/2)*2.29,_*Va-(d.l-1)*Va/2]},g=p(0);if(ot.x=Vt(ot.x||0,g[0]*f,s),ot.y=Vt(ot.y||0,g[1]*f,s),Kn.position.set(ot.x,ot.y,0),Kn.rotation.y=c[4]+wn+ot.giro+ot.sp+(rf*.35*l+l*Math.sin(e*.6)*.05)*(r=="zero"?0:1)+(1-o)*-2.5,f)for(;zs.length<h-1;){let I=sf();I.userData.y=null,St.add(I),zs.push(I)}zs.forEach((I,_)=>{let T=_+1<h&&ot.ped>.02,C=I.userData;if(!T||!f){C.s=Vt(C.s||0,0,s*1.3),C.s<.02&&(I.visible=!1,C.y=null),I.scale.setScalar(Math.max(.001,C.s));return}let E=p(_+1);C.y==null&&(C.y=E[1]+2.2+_*.18,C.v=0,C.x=E[0],C.s=1),I.visible=!0,C.s=Vt(C.s,1,s),C.v+=-26*(C.y>E[1]?1:0)*i,C.y+=C.v*i,C.y<E[1]&&(C.v<-1.2?(C.y=E[1],C.v*=-.22):(C.y=Vt(C.y,E[1],s*2>1?1:s*2),C.v=0)),C.x=Vt(C.x,E[0],s),I.position.set(C.x,C.y,0),I.scale.setScalar(C.s),I.rotation.y=c[4]+wn+Math.sin(_*2.3)*.25});let b=f?(d.l-1)*Va/2:0,m=Vt(1,f?d.c:1,ot.ped);Vn.position.set(c[0],c[1]-c[2]*(.66*Math.cos(c[3])+.16+b),-.05),Vn.scale.set(c[2]*2.5*m,c[2]*.95,1),Vn.material.uniforms.a.value=c[7]*o*.9;let u=r=="abre"&&c[1]>Vs*.95;u!=Un.fora&&!t&&(Un.fora=u,yi.style.visibility=u?"hidden":"",rs=null);let M=[St.position.x,St.position.y,St.scale.x,St.rotation.x,St.rotation.z,Kn.position.x,Kn.position.y,Kn.rotation.y,Vn.scale.x,c[7]];for(let I of zs)I.visible&&M.push(I.position.x,I.position.y,I.scale.x,I.rotation.y);eo=!rs||rs.length!=M.length||M.some((I,_)=>Math.abs(I-rs[_])>4e-4),!t&&(eo||!xt)&&(rs=M,u||gt.render(fn,jn))}var Zl=[1,.8,.64,.5],to=0,Fl=0,Wa=0,Ja=0,Ua=0,ks=0,Vh=!1,Jh=0;function zg(i){if(Ja+=i,++Ua<36)return;let e=Ja/Ua;if(Jh=1/e,Ja=Ua=0,as&&(as.textContent=$h+`
`+Vl+"x"+Tn+" x"+devicePixelRatio+"  3D "+yi.width+"x"+yi.height+(xt?" leve":"")+`
`+Math.round(Jh)+" quadros por segundo"),!Vh){if(ks){if(e>ks*.9){Wa--,Vh=!0,Qa=Zl[Wa],$a(),ks=0;return}ks=0}e>.0215&&Wa<Zl.length-1&&(ks=e,Qa=Zl[++Wa],$a())}}function Jl(i){let e=(i-to)/1e3,t=Math.min(.05,e>0?e:.016);if(to=i,Fl=Fl||i,Kg(t),Us&&(Jn=scrollY),Un(t,i/1e3),eo&&!Un.fora&&i-Fl>1500&&e<.25?zg(e):Ja=Ua=0,za=eo?0:za+1,xt&&za>30&&Wt==null){Yl=!0;return}window.__parado||requestAnimationFrame(Jl)}var as=null;/teste/.test(location.search)&&(as=document.createElement("div"),as.style.cssText="position:fixed;z-index:99;left:16px;top:76px;background:#000;color:#fff;font:600 16px/1.5 monospace;padding:16px;white-space:pre-wrap;border-radius:12px;max-width:90vw",as.textContent="Medindo. Role a p\xE1gina.",document.body.append(as));var Wt=null;function Kg(i){if(Wt==null)return;let e=Jn+(Wt-Jn)*(1-Math.exp(-i*(Da?15:9)));Math.abs(Wt-e)<.6?(scrollTo(0,Wt),Jn=Wt,Wt=null):(Jn=e,scrollTo(0,e))}Dg&&(It.style.scrollBehavior="auto",addEventListener("wheel",i=>{if(i.ctrlKey||i.shiftKey||Math.abs(i.deltaX)>Math.abs(i.deltaY))return;i.preventDefault();let e=i.deltaY*(i.deltaMode==1?34:i.deltaMode==2?innerHeight:1);vi(),Wt=Js((Wt??scrollY)+e,0,It.scrollHeight-innerHeight)},{passive:!1}),addEventListener("mousedown",()=>Wt=null),addEventListener("keydown",()=>Wt=null),document.querySelectorAll('a[href^="#"]').forEach(i=>i.addEventListener("click",e=>{let t=document.querySelector(i.getAttribute("href"));t&&(e.preventDefault(),Wt=t.getBoundingClientRect().top+scrollY)})));function lf(){let i=()=>{let e=innerHeight/2;document.querySelectorAll("[data-pose]").forEach(t=>{let n=t.getBoundingClientRect();if(n.top<=e&&n.bottom>e){It.dataset.cena=t.dataset.pose;let s=-n.top/(n.height-innerHeight||1);if(It.dataset.vez=t.id=="zero"&&s>.5?1:0,t.id=="onde"){let r=t.querySelectorAll("li");r.forEach((a,o)=>a.classList.toggle("on",o==Math.max(0,Math.min(r.length-1,Math.floor(s*r.length)))))}}})};addEventListener("scroll",i,{passive:!0}),i()}window.__passo=(i=60)=>{for(let e=0;e<i;e++)Un(1/60,2+e/60,e<i-1)};window.__sai=(i,e,t,n,s)=>(gt.setPixelRatio(1),gt.setSize(t,n,!1),jn.aspect=t/n,jn.updateProjectionMatrix(),St.position.set(0,0,0),Kn.position.set(0,0,0),St.rotation.set(i,0,0),Kn.rotation.y=e,St.scale.setScalar(s?Vs/2.5:Math.min(Vs/1.9,Vs*t/n/2.3)),Vn.visible=!1,zs.forEach(r=>r.visible=!1),gt.render(fn,jn),yi.toDataURL("image/png"));var Uh=async i=>{let e=await fetch(i);if(!e.ok)throw 0;let t=await e.blob(),n;try{let s=await createImageBitmap(t,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});n=new mt(s),n.flipY=!1}catch{n=await new Bs().loadAsync(i)}return n.colorSpace=Mt,n.anisotropy=zl?1:Math.min(xt?4:8,gt.capabilities.getMaxAnisotropy()),n.needsUpdate=!0,n},jh=Us?"-m.jpg":".jpg";Promise.all([Uh("rotulo"+jh),Uh("tampa"+jh)]).then(async([i,e])=>{i.wrapS=li,i.offset.x=.25,Pl.map=i,Gl.map=e;for(let[t,n]of[[Pl,i],[Gl,e]])t.emissive.set("#fff"),t.emissiveMap=n,t.emissiveIntensity=.2,t.needsUpdate=!0;St.visible=!0,gt.initTexture(i),gt.initTexture(e),js();try{await gt.compileAsync(fn,jn)}catch{}window.__parado?__passo(2):(to=performance.now()-16,Un(.016,0),requestAnimationFrame(Jl)),It.classList.add("pronto")}).catch(()=>{It.classList.add("sem3d"),lf()});})();
