(()=>{var Rn=i=>document.getElementById(i),Gt=3;try{let i=Number(sessionStorage.getItem("potes"));i>=1&&i<=12&&i%1===0&&(Gt=i)}catch{}function Ec(i){let e=i*250;return e<1e3?e+" g":(e/1e3).toFixed(2).replace(/0$/,"").replace(/[.,]0$/,"").replace(".",",")+" kg"}function Oa(){let i=Gt+(Gt>1?" potes":" pote"),e=Rn("cidade").value.trim().slice(0,60);Rn("qtd").textContent=Gt,Rn("soma").textContent=i+" de 250 g. Total: "+Ec(Gt)+".",Rn("menos").disabled=Gt<=1,Rn("mais").disabled=Gt>=12,document.querySelectorAll("#rapido button").forEach(t=>t.setAttribute("aria-pressed",Number(t.dataset.n)===Gt)),Rn("pedir").href="https://wa.me/?text="+encodeURIComponent("Oi! Quero reservar "+i+` do Doce de Leite ValeMoou 250 g.

Total: `+Ec(Gt)+(e?`
Cidade: `+e:"")+`

Qual \xE9 o valor e como recebo?`),window.__potes=Gt;try{sessionStorage.setItem("potes",Gt)}catch{}}var Fa=i=>{Gt=Math.max(1,Math.min(12,i)),Oa()};Rn("menos").onclick=()=>Fa(Gt-1);Rn("mais").onclick=()=>Fa(Gt+1);document.querySelectorAll("#rapido button").forEach(i=>i.onclick=()=>Fa(Number(i.dataset.n)));Rn("cidade").oninput=Oa;Oa();var Fu=[...document.querySelectorAll(".olho")],wc=document.documentElement.classList.contains("calmo"),Rr=.2,Pr=.9,Cr=0,Is=0,bc=-1e9;addEventListener("pointermove",i=>{Rr=(i.clientX/innerWidth-.5)*2,Pr=(i.clientY/innerHeight-.38)*2,bc=performance.now()},{passive:!0});var Na=[0,1];(function i(e){if(e-bc>2600){let r=Math.floor(e/1700)%6;Na=[[0,1],[-.8,.5],[.8,.4],[0,1],[.7,-.5],[-.6,.8]][r],Rr=Na[0],Pr=Na[1]}let t=Math.hypot(Rr,Pr)||1,n=Math.min(1,t);Cr+=(Rr/t*n-Cr)*.12,Is+=(Pr/t*n-Is)*.12;let s=e%4300<130&&!wc?.08:1;Fu.forEach(r=>{let o=r.dataset.css?.17:1;r.dataset.css?r.style.transform="translate("+(Cr*17).toFixed(1)+"%,"+(Is*17).toFixed(1)+"%) scaleY("+s+")":(r.setAttribute("transform","translate("+(Cr*84-12).toFixed(1)+" "+(Is*(Is<0?70:50)).toFixed(1)+")"),r.firstChild.setAttribute("transform",s<1?"translate(0 957) scale(1 .08)":""))}),wc||requestAnimationFrame(i)})(0);var Ir=document.getElementById("doce"),Ut=Ir.getContext("2d",{alpha:!1}),zu=document.getElementById("abre"),za=document.documentElement.classList.contains("calmo"),gi=[];Ir.width=Ir.height=720;Ut.fillStyle="#482b1b";Ut.fillRect(0,0,720,720);var Fi=i=>Math.max(0,Math.min(1,i)),zi=(i,e,t)=>i+(e-i)*t,ku=i=>i*i*(3-2*i),Hu=i=>i<.2?zi(-2,28,1-(1-Fi(i/.2))**1.6):i<.25?28:i<.45?zi(29,54,ku(Fi((i-.25)/.2))):i<.76?zi(55,93,Fi((i-.45)/.31)):zi(94,113,Fi((i-.76)/.16)),Tc=0;function Br(){if(Tc)return;Tc=1;let i=[];for(let n of[8,4,2,1])for(let s=0;s<114;s++)!i.includes(s)&&s%n==0&&i.push(s);i.unshift(113);let e=0,t=()=>{if(e>=i.length)return;let n=i[e++];if(gi[n])return t();let s=new Image;s.decoding="async",s.src="d"+String(n).padStart(3,"0")+".jpg";let r=()=>{s.naturalWidth&&(gi[n]=s),ka=-1,t()};s.decode?s.decode().then(r,r):s.onload=s.onerror=r};for(let n=0;n<6;n++)t()}var mi=-2,ka=-1,Zn=0,Ha=0;function Gu(i){for(let e=0;e<114;e++){if(gi[i-e])return gi[i-e];if(gi[i+e])return gi[i+e]}}function Vu(i,e){if(i<-.5){Ut.fillStyle="#482b1b",Ut.fillRect(0,0,720,720);return}let t=Math.max(0,Math.round(i)),n=Gu(t);if(n&&(Ut.drawImage(n,0,0,720,720),Zn>.01)){for(let s=520;s<720;s+=2){let r=Fi((s-520)/90)*Zn,o=1+r*(.075*Math.sin(s*.034-e*4.6)+.04*Math.sin(s*.071-e*7.1)),a=r*3.4*Math.sin(s*.013-e*1.9),c=584-(s-520)*.02,l=Math.max(498,c-90),f=c+74;Ut.drawImage(n,l,s,f-l,2.4,c+(l-c)*o+a,s,(f-l)*o,2.4)}Ut.globalCompositeOperation="screen";for(let s=0;s<3;s++){let r=(e*.42+s/3)%1,o=500+r*250,a=Math.sin(r*Math.PI)*.34*Zn,c=Ut.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"rgba(255,214,150,"+a+")"),c.addColorStop(1,"rgba(255,190,110,0)"),Ut.save(),Ut.translate(577+s*4-(o-520)*.02,o),Ut.scale(7,30),Ut.fillStyle=c,Ut.fillRect(-1,-1,2,2),Ut.restore()}Ut.globalCompositeOperation="source-over"}}function Ga(i){let e=Math.min(.05,(i-Ha)/1e3||.016),t=i/1e3;Ha=i;let n=zu.getBoundingClientRect(),s=innerHeight;if(n.top<s*2.5&&Br(),n.top<s&&n.bottom>0){let r=Hu(Fi(-n.top/(n.height-s)));mi=zi(mi,r,1-Math.exp(-e*(za?20:11))),Math.abs(r-mi)<.05&&(mi=r),Zn=zi(Zn,!za&&mi>102?1:0,1-Math.exp(-e*4));let o=Math.round(mi);(o!=ka||Zn>.01)&&(Vu(mi,t),ka=o),za||(Ir.style.transform="translate3d(0,"+(Math.sin(t*1.3)*.5*Zn).toFixed(2)+"%,0) rotate("+(Math.sin(t*.9)*.45*Zn).toFixed(3)+"deg)")}window.__parado||requestAnimationFrame(Ga)}requestAnimationFrame(Ga);document.readyState=="complete"?setTimeout(Br,1200):addEventListener("load",()=>setTimeout(Br,1200));window.__doce=()=>{Br();for(let i=0;i<80;i++)Ga(Ha+16)};window.__doceN=()=>gi.filter(Boolean).length;var Jc=0,bl=1,qc=2;var Tl=1,To=2,wn=3,Fn=0,Ft=1,en=2,Hn=0,Mi=1,_l=2,Cl=3,Rl=4,Qc=5,si=100,Yc=101,Zc=102,jc=103,Kc=104,$c=200,eh=201,th=202,nh=203,$r=204,eo=205,ih=206,sh=207,rh=208,oh=209,ah=210,lh=211,ch=212,hh=213,uh=214,_o=0,Co=1,Ro=2,Ei=3,Po=4,Io=5,Bo=6,Do=7,Pl=0,fh=1,dh=2,Gn=0,ph=1,mh=2,gh=3,vh=4,xh=5,yh=6,Uo=7;var Il=300,Ci=301,Ri=302,ps=303,Lo=304,sr=306,wi=1e3,Mn=1001,to=1002,Wt=1003,Ah=1004;var rr=1005;var Mt=1006,No=1007;var Vn=1008;var pn=1009,Bl=1010,Dl=1011,ms=1012,Oo=1013,hi=1014,Xt=1015,mn=1016,Fo=1017,zo=1018,gs=1020,Ul=35902,Ll=35899,Nl=1021,Ol=1022,wt=1023,ts=1026,vs=1027,ui=1028,ko=1029,Wn=1030,Ho=1031;var Go=1033,or=33776,ar=33777,lr=33778,cr=33779,Vo=35840,Wo=35841,Xo=35842,Jo=35843,qo=36196,Qo=37492,Yo=37496,Zo=37808,jo=37809,Ko=37810,$o=37811,ea=37812,ta=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,la=37820,ca=37821,ha=36492,ua=36494,fa=36495,da=36283,pa=36284,ma=36285,ga=36286;var Os=2300,no=2301,Kr=2302,gl=2400,vl=2401,xl=2402;var Sh=3200,Mh=3201;var Fl=0,Eh=1,Xn="",Lt="srgb",Ct="srgb-linear",Fs="linear",at="srgb";var Si=7680;var yl=519,wh=512,bh=513,Th=514,zl=515,_h=516,Ch=517,Rh=518,Ph=519,Al=35044;var kl="300 es",hn=2e3,zs=2001;var zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Va=Math.PI/180,io=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Wu(i,e){return(i%e+e)%e}function Wa(i,e,t){return(1-t)*i+t*e}function Bs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],g=r[o+1],A=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=g,e[t+2]=A,e[t+3]=M;return}if(u!==M||c!==p||l!==g||f!==A){let v=1-a,m=c*p+l*g+f*A+u*M,I=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){let B=Math.sqrt(P),D=Math.atan2(B,m*I);v=Math.sin(v*D)/B,a=Math.sin(a*D)/B}let b=a*I;if(c=c*v+p*b,l=l*v+g*b,f=f*v+A*b,u=u*v+M*b,v===1-a){let B=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=B,l*=B,f*=B,u*=B}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],p=r[o+1],g=r[o+2],A=r[o+3];return e[t]=a*A+f*u+c*g-l*p,e[t+1]=c*A+f*p+l*u-a*g,e[t+2]=l*A+f*g+a*p-c*u,e[t+3]=f*A-a*u-c*p-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),p=c(n/2),g=c(s/2),A=c(r/2);switch(o){case"XYZ":this._x=p*f*u+l*g*A,this._y=l*g*u-p*f*A,this._z=l*f*A+p*g*u,this._w=l*f*u-p*g*A;break;case"YXZ":this._x=p*f*u+l*g*A,this._y=l*g*u-p*f*A,this._z=l*f*A-p*g*u,this._w=l*f*u+p*g*A;break;case"ZXY":this._x=p*f*u-l*g*A,this._y=l*g*u+p*f*A,this._z=l*f*A+p*g*u,this._w=l*f*u-p*g*A;break;case"ZYX":this._x=p*f*u-l*g*A,this._y=l*g*u+p*f*A,this._z=l*f*A-p*g*u,this._w=l*f*u+p*g*A;break;case"YZX":this._x=p*f*u+l*g*A,this._y=l*g*u+p*f*A,this._z=l*f*A-p*g*u,this._w=l*f*u-p*g*A;break;case"XZY":this._x=p*f*u-l*g*A,this._y=l*g*u-p*f*A,this._z=l*f*A+p*g*u,this._w=l*f*u+p*g*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],p=n+a+u;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(f-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(f-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-t;return this._w=g*o+t*this._w,this._x=g*n+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,p=Math.sin(t*f)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new V,_c=new kn,Qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],p=n[2],g=n[5],A=n[8],M=s[0],v=s[3],m=s[6],I=s[1],P=s[4],b=s[7],B=s[2],D=s[5],O=s[8];return r[0]=o*M+a*I+c*B,r[3]=o*v+a*P+c*D,r[6]=o*m+a*b+c*O,r[1]=l*M+f*I+u*B,r[4]=l*v+f*P+u*D,r[7]=l*m+f*b+u*O,r[2]=p*M+g*I+A*B,r[5]=p*v+g*P+A*D,r[8]=p*m+g*b+A*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,p=a*c-f*r,g=l*r-o*c,A=t*u+n*p+s*g;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/A;return e[0]=u*M,e[1]=(s*l-f*n)*M,e[2]=(a*n-s*o)*M,e[3]=p*M,e[4]=(f*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=g*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new Qe;function Hl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=ns("canvas");return i.style.display="block",i}var Cc={};function is(i){i in Cc||(Cc[i]=!0,console.warn(i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let i={enabled:!0,workingColorSpace:Ct,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ct]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Rc,fromXYZ:Pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Rc,fromXYZ:Pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var it=Xu();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=ns("canvas")),ki.width=e.width,ki.height=e.height;let s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ju=0,ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qa(s[o].image)):r.push(qa(s[o]))}else r=qa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qu=0,Qa=new V,Bt=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Mt,o=Vn,a=wt,c=pn,l=i.DEFAULT_ANISOTROPY,f=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=hr(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Il;Bt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],u=c[8],p=c[1],g=c[5],A=c[9],M=c[2],v=c[6],m=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-M)<.01&&Math.abs(A-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+M)<.1&&Math.abs(A+v)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,b=(g+1)/2,B=(m+1)/2,D=(f+p)/4,O=(u+M)/4,z=(A+v)/4;return P>b&&P>B?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=D/n,r=O/n):b>B?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=D/s,r=z/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=O/r,s=z/r),this.set(n,s,r,t),this}let I=Math.sqrt((v-A)*(v-A)+(u-M)*(u-M)+(p-f)*(p-f));return Math.abs(I)<.001&&(I=1),this.x=(v-A)/I,this.y=(u-M)/I,this.z=(p-f)/I,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Bt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ks=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),Ur.subVectors(this.max,Ds),Hi.subVectors(e.a,Ds),Gi.subVectors(e.b,Ds),Vi.subVectors(e.c,Ds),jn.subVectors(Gi,Hi),Kn.subVectors(Vi,Gi),vi.subVectors(Hi,Vi);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-vi.z,vi.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,vi.z,0,-vi.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-vi.y,vi.x,0];return!Ya(t,Hi,Gi,Vi,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,Hi,Gi,Vi,Ur))?!1:(Lr.crossVectors(jn,Kn),t=[Lr.x,Lr.y,Lr.z],Ya(t,Hi,Gi,Vi,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new V,new V,new V,new V,new V,new V,new V,new V],an=new V,Dr=new ri,Hi=new V,Gi=new V,Vi=new V,jn=new V,Kn=new V,vi=new V,Ds=new V,Ur=new V,Lr=new V,xi=new V;function Ya(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),f=n.dot(xi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Qu=new ri,Us=new V,Za=new V,rs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Za)),this.expandByPoint(Us.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},In=new V,ja=new V,Nr=new V,$n=new V,Ka=new V,Or=new V,$a=new V,ao=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ja.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(ja);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nr),a=$n.dot(this.direction),c=-$n.dot(Nr),l=$n.lengthSq(),f=Math.abs(1-o*o),u,p,g,A;if(f>0)if(u=o*c-a,p=o*a-c,A=r*f,u>=0)if(p>=-A)if(p<=A){let M=1/f;u*=M,p*=M,g=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*c)+l;else p<=-A?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),g=-u*u+p*(p+2*c)+l):p<=A?(u=0,p=Math.min(Math.max(-r,-c),r),g=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),g=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ja).addScaledVector(Nr,p),g}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),f>=0?(r=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){Ka.subVectors(t,e),Or.subVectors(n,e),$a.crossVectors(Ka,Or);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,e);let c=a*this.direction.dot(Or.crossVectors($n,Or));if(c<0)return null;let l=a*this.direction.dot(Ka.cross($n));if(l<0||c+l>o)return null;let f=-a*$n.dot($a);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,s,r,o,a,c,l,f,u,p,g,A,M,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,u,p,g,A,M,v)}set(e,t,n,s,r,o,a,c,l,f,u,p,g,A,M,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=p,m[3]=g,m[7]=A,m[11]=M,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),o=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*f,g=o*u,A=a*f,M=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=g+A*l,t[5]=p-M*l,t[9]=-a*c,t[2]=M-p*l,t[6]=A+g*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*f,g=c*u,A=l*f,M=l*u;t[0]=p+M*a,t[4]=A*a-g,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=g*a-A,t[6]=M+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*f,g=c*u,A=l*f,M=l*u;t[0]=p-M*a,t[4]=-o*u,t[8]=A+g*a,t[1]=g+A*a,t[5]=o*f,t[9]=M-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*f,g=o*u,A=a*f,M=a*u;t[0]=c*f,t[4]=A*l-g,t[8]=p*l+M,t[1]=c*u,t[5]=M*l+p,t[9]=g*l-A,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,g=o*l,A=a*c,M=a*l;t[0]=c*f,t[4]=M-p*u,t[8]=A*u+g,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=g*u+A,t[10]=p-M*u}else if(e.order==="XZY"){let p=o*c,g=o*l,A=a*c,M=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=p*u+M,t[5]=o*f,t[9]=g*u-A,t[2]=A*u-g,t[6]=a*f,t[10]=M*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,Zu)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ei.crossVectors(n,Jt),ei.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ei.crossVectors(n,Jt)),ei.normalize(),Fr.crossVectors(Jt,ei),s[0]=ei.x,s[4]=Fr.x,s[8]=Jt.x,s[1]=ei.y,s[5]=Fr.y,s[9]=Jt.y,s[2]=ei.z,s[6]=Fr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],p=n[9],g=n[13],A=n[2],M=n[6],v=n[10],m=n[14],I=n[3],P=n[7],b=n[11],B=n[15],D=s[0],O=s[4],z=s[8],w=s[12],E=s[1],N=s[5],G=s[9],Y=s[13],j=s[2],ne=s[6],K=s[10],ce=s[14],Z=s[3],pe=s[7],Ae=s[11],Ce=s[15];return r[0]=o*D+a*E+c*j+l*Z,r[4]=o*O+a*N+c*ne+l*pe,r[8]=o*z+a*G+c*K+l*Ae,r[12]=o*w+a*Y+c*ce+l*Ce,r[1]=f*D+u*E+p*j+g*Z,r[5]=f*O+u*N+p*ne+g*pe,r[9]=f*z+u*G+p*K+g*Ae,r[13]=f*w+u*Y+p*ce+g*Ce,r[2]=A*D+M*E+v*j+m*Z,r[6]=A*O+M*N+v*ne+m*pe,r[10]=A*z+M*G+v*K+m*Ae,r[14]=A*w+M*Y+v*ce+m*Ce,r[3]=I*D+P*E+b*j+B*Z,r[7]=I*O+P*N+b*ne+B*pe,r[11]=I*z+P*G+b*K+B*Ae,r[15]=I*w+P*Y+b*ce+B*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],p=e[10],g=e[14],A=e[3],M=e[7],v=e[11],m=e[15];return A*(+r*c*u-s*l*u-r*a*p+n*l*p+s*a*g-n*c*g)+M*(+t*c*g-t*l*p+r*o*p-s*o*g+s*l*f-r*c*f)+v*(+t*l*u-t*a*g-r*o*u+n*o*g+r*a*f-n*l*f)+m*(-s*a*f-t*c*u+t*a*p+s*o*u-n*o*p+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],p=e[10],g=e[11],A=e[12],M=e[13],v=e[14],m=e[15],I=u*v*l-M*p*l+M*c*g-a*v*g-u*c*m+a*p*m,P=A*p*l-f*v*l-A*c*g+o*v*g+f*c*m-o*p*m,b=f*M*l-A*u*l+A*a*g-o*M*g-f*a*m+o*u*m,B=A*u*c-f*M*c-A*a*p+o*M*p+f*a*v-o*u*v,D=t*I+n*P+s*b+r*B;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=I*O,e[1]=(M*p*r-u*v*r-M*s*g+n*v*g+u*s*m-n*p*m)*O,e[2]=(a*v*r-M*c*r+M*s*l-n*v*l-a*s*m+n*c*m)*O,e[3]=(u*c*r-a*p*r-u*s*l+n*p*l+a*s*g-n*c*g)*O,e[4]=P*O,e[5]=(f*v*r-A*p*r+A*s*g-t*v*g-f*s*m+t*p*m)*O,e[6]=(A*c*r-o*v*r-A*s*l+t*v*l+o*s*m-t*c*m)*O,e[7]=(o*p*r-f*c*r+f*s*l-t*p*l-o*s*g+t*c*g)*O,e[8]=b*O,e[9]=(A*u*r-f*M*r-A*n*g+t*M*g+f*n*m-t*u*m)*O,e[10]=(o*M*r-A*a*r+A*n*l-t*M*l-o*n*m+t*a*m)*O,e[11]=(f*a*r-o*u*r-f*n*l+t*u*l+o*n*g-t*a*g)*O,e[12]=B*O,e[13]=(f*M*s-A*u*s+A*n*p-t*M*p-f*n*v+t*u*v)*O,e[14]=(A*a*s-o*M*s-A*n*c+t*M*c+o*n*v-t*a*v)*O,e[15]=(o*u*s-f*a*s+f*n*c-t*u*c-o*n*p+t*a*p)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,u=a+a,p=r*l,g=r*f,A=r*u,M=o*f,v=o*u,m=a*u,I=c*l,P=c*f,b=c*u,B=n.x,D=n.y,O=n.z;return s[0]=(1-(M+m))*B,s[1]=(g+b)*B,s[2]=(A-P)*B,s[3]=0,s[4]=(g-b)*D,s[5]=(1-(p+m))*D,s[6]=(v+I)*D,s[7]=0,s[8]=(A+P)*O,s[9]=(v-I)*O,s[10]=(1-(p+M))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),a=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ln.copy(this);let l=1/r,f=1/o,u=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=f,ln.elements[5]*=f,ln.elements[6]*=f,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,t.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=hn,c=!1){let l=this.elements,f=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),g=(n+s)/(n-s),A,M;if(c)A=r/(o-r),M=o*r/(o-r);else if(a===hn)A=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===zs)A=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hn,c=!1){let l=this.elements,f=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),g=-(n+s)/(n-s),A,M;if(c)A=1/(o-r),M=o/(o-r);else if(a===hn)A=-2/(o-r),M=-(o+r)/(o-r);else if(a===zs)A=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=A,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new V,ln=new gt,Yu=new V(0,0,0),Zu=new V(1,1,1),ei=new V,Fr=new V,Jt=new V,Ic=new gt,Bc=new kn,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ju=0,Dc=new V,Xi=new kn,Bn=new gt,zr=new V,Ls=new V,Ku=new V,$u=new kn,Uc=new V(1,0,0),Lc=new V(0,1,0),Nc=new V(0,0,1),Oc={type:"added"},ef={type:"removed"},Ji={type:"childadded",child:null},el={type:"childremoved",child:null},Nt=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new fn,n=new kn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Qe}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(Uc,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Nc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uc,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ls,zr,this.up):Bn.lookAt(zr,Ls,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,Ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),p=o(e.skeletons),g=o(e.animations),A=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),A.length>0&&(n.nodes=A)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new V(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new V,Dn=new V,tl=new V,Un=new V,qi=new V,Qi=new V,Fc=new V,nl=new V,il=new V,sl=new V,rl=new mt,ol=new mt,al=new mt,ii=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),cn.subVectors(e,t),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){cn.subVectors(s,t),Dn.subVectors(n,t),tl.subVectors(e,t);let o=cn.dot(cn),a=cn.dot(Dn),c=cn.dot(tl),l=Dn.dot(Dn),f=Dn.dot(tl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,g=(l*c-a*f)*p,A=(o*f-a*c)*p;return r.set(1-g-A,A,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),al.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(e,t,n,s){return cn.subVectors(n,t),Dn.subVectors(e,t),cn.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),cn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qi.subVectors(s,n),Qi.subVectors(r,n),nl.subVectors(e,n);let c=qi.dot(nl),l=Qi.dot(nl);if(c<=0&&l<=0)return t.copy(n);il.subVectors(e,s);let f=qi.dot(il),u=Qi.dot(il);if(f>=0&&u<=f)return t.copy(s);let p=c*u-f*l;if(p<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(qi,o);sl.subVectors(e,r);let g=qi.dot(sl),A=Qi.dot(sl);if(A>=0&&g<=A)return t.copy(r);let M=g*l-c*A;if(M<=0&&l>=0&&A<=0)return a=l/(l-A),t.copy(n).addScaledVector(Qi,a);let v=f*A-g*u;if(v<=0&&u-f>=0&&g-A>=0)return Fc.subVectors(r,s),a=(u-f)/(u-f+(g-A)),t.copy(s).addScaledVector(Fc,a);let m=1/(v+M+p);return o=M*m,a=p*m,t.copy(n).addScaledVector(qi,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},kr={h:0,s:0,l:0};function ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Wu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ll(o,r,e+1/3),this.g=ll(o,r,e),this.b=ll(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return it.workingToColorSpace(Pt.copy(this),e),Math.round(Ze(Pt.r*255,0,255))*65536+Math.round(Ze(Pt.g*255,0,255))*256+Math.round(Ze(Pt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Lt){it.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(kr);let n=Wa(ti.h,kr.h,t),s=Wa(ti.s,kr.s,t),r=Wa(ti.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new nt;nt.NAMES=Dh;var tf=0,oi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=Mi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=eo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gs=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nn=nf();function nf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function sf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),Nn.floatView[0]=i;let e=Nn.uint32View[0],t=e>>23&511;return Nn.baseTable[t]+((e&8388607)>>Nn.shiftTable[t])}function rf(i){let e=i>>10;return Nn.uint32View[0]=Nn.mantissaTable[Nn.offsetTable[e]+(i&1023)]+Nn.exponentTable[e],Nn.floatView[0]}var os=class{static toHalfFloat(e){return sf(e)}static fromHalfFloat(e){return rf(e)}},St=new V,Hr=new qe,of=0,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Xt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var Vs=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},af=0,$t=new gt,cl=new Nt,Yi=new V,qt=new ri,Ns=new ri,_t=new V,dn=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hl(e)?Ws:Vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(qt.min,Ns.min),qt.expandByPoint(_t),_t.addVectors(qt.max,Ns.max),qt.expandByPoint(_t)):(qt.expandByPoint(Ns.min),qt.expandByPoint(Ns.max))}qt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)_t.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(e,l),_t.add(Yi)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new V,c[z]=new V;let l=new V,f=new V,u=new V,p=new qe,g=new qe,A=new qe,M=new V,v=new V;function m(z,w,E){l.fromBufferAttribute(n,z),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),p.fromBufferAttribute(r,z),g.fromBufferAttribute(r,w),A.fromBufferAttribute(r,E),f.sub(l),u.sub(l),g.sub(p),A.sub(p);let N=1/(g.x*A.y-A.x*g.y);isFinite(N)&&(M.copy(f).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(N),v.copy(u).multiplyScalar(g.x).addScaledVector(f,-A.x).multiplyScalar(N),a[z].add(M),a[w].add(M),a[E].add(M),c[z].add(v),c[w].add(v),c[E].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let z=0,w=I.length;z<w;++z){let E=I[z],N=E.start,G=E.count;for(let Y=N,j=N+G;Y<j;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let P=new V,b=new V,B=new V,D=new V;function O(z){B.fromBufferAttribute(s,z),D.copy(B);let w=a[z];P.copy(w),P.sub(B.multiplyScalar(B.dot(w))).normalize(),b.crossVectors(D,w);let N=b.dot(c[z])<0?-1:1;o.setXYZW(z,P.x,P.y,P.z,N)}for(let z=0,w=I.length;z<w;++z){let E=I[z],N=E.start,G=E.count;for(let Y=N,j=N+G;Y<j;Y+=3)O(e.getX(Y+0)),O(e.getX(Y+1)),O(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,f=new V,u=new V;if(e)for(let p=0,g=e.count;p<g;p+=3){let A=e.getX(p+0),M=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,v),a.add(f),c.add(f),l.add(f),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,u=a.normalized,p=new l.constructor(c.length*f),g=0,A=0;for(let M=0,v=c.length;M<v;M++){a.isInterleavedBufferAttribute?g=c[M]*a.data.stride+a.offset:g=c[M]*f;for(let m=0;m<f;m++)p[A++]=l[g++]}return new Qt(p,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){let p=l[f],g=e(p,n);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,p=l.length;u<p;u++){let g=l[u];f.push(g.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],u=r[l];for(let p=0,g=u.length;p<g;p++)f.push(u[p].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zc=new gt,yi=new ao,Gr=new rs,kc=new V,Vr=new V,Wr=new V,Xr=new V,hl=new V,Jr=new V,Hc=new V,qr=new V,Ot=class extends Nt{constructor(e=new dn,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],u=r[c];f!==0&&(hl.fromBufferAttribute(u,e),o?Jr.addScaledVector(hl,f):Jr.addScaledVector(hl.sub(t),f))}t.add(Jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Gr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Gr,kc)===null||yi.origin.distanceToSquared(kc)>(e.far-e.near)**2))&&(zc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(zc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,M=p.length;A<M;A++){let v=p[A],m=o[v.materialIndex],I=Math.max(v.start,g.start),P=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let b=I,B=P;b<B;b+=3){let D=a.getX(b),O=a.getX(b+1),z=a.getX(b+2);s=Qr(this,m,e,n,l,f,u,D,O,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let A=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let v=A,m=M;v<m;v+=3){let I=a.getX(v),P=a.getX(v+1),b=a.getX(v+2);s=Qr(this,o,e,n,l,f,u,I,P,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,M=p.length;A<M;A++){let v=p[A],m=o[v.materialIndex],I=Math.max(v.start,g.start),P=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let b=I,B=P;b<B;b+=3){let D=b,O=b+1,z=b+2;s=Qr(this,m,e,n,l,f,u,D,O,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let A=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let v=A,m=M;v<m;v+=3){let I=v,P=v+1,b=v+2;s=Qr(this,o,e,n,l,f,u,I,P,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function lf(i,e,t,n,s,r,o,a){let c;if(e.side===Ft?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Fn,a),c===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qr);return l<t.near||l>t.far?null:{distance:l,point:qr.clone(),object:i}}function Qr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Vr),i.getVertexPosition(c,Wr),i.getVertexPosition(l,Xr);let f=lf(i,e,t,n,Vr,Wr,Xr,Hc);if(f){let u=new V;ii.getBarycoord(Hc,Vr,Wr,Xr,u),s&&(f.uv=ii.getInterpolatedAttribute(s,a,c,l,u,new qe)),r&&(f.uv1=ii.getInterpolatedAttribute(r,a,c,l,u,new qe)),o&&(f.normal=ii.getInterpolatedAttribute(o,a,c,l,u,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new V,materialIndex:0};ii.getNormal(Vr,Wr,Xr,p.normal),f.face=p,f.barycoord=u}return f}var as=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],u=[],p=0,g=0;A("z","y","x",-1,-1,n,t,e,o,r,0),A("z","y","x",1,-1,n,t,-e,o,r,1),A("x","z","y",1,1,e,n,t,s,o,2),A("x","z","y",1,-1,e,n,-t,s,o,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(u,2));function A(M,v,m,I,P,b,B,D,O,z,w){let E=b/O,N=B/z,G=b/2,Y=B/2,j=D/2,ne=O+1,K=z+1,ce=0,Z=0,pe=new V;for(let Ae=0;Ae<K;Ae++){let Ce=Ae*N-Y;for(let Oe=0;Oe<ne;Oe++){let et=Oe*E-G;pe[M]=et*I,pe[v]=Ce*P,pe[m]=j,l.push(pe.x,pe.y,pe.z),pe[M]=0,pe[v]=0,pe[m]=D>0?1:-1,f.push(pe.x,pe.y,pe.z),u.push(Oe/O),u.push(1-Ae/z),ce+=1}}for(let Ae=0;Ae<z;Ae++)for(let Ce=0;Ce<O;Ce++){let Oe=p+Ce+ne*Ae,et=p+Ce+ne*(Ae+1),rt=p+(Ce+1)+ne*(Ae+1),Ke=p+(Ce+1)+ne*Ae;c.push(Oe,et,Ke),c.push(et,rt,Ke),Z+=6}a.addGroup(g,Z,w),g+=Z,p+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function cf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Uh={clone:Pi,merge:Dt},hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xs=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new V,Gc=new qe,Vc=new qe,It=class extends Xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Vc),t.subVectors(Vc,Gc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,ji=1,lo=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(Zi,ji,e,t);s.layers=this.layers,this.add(s);let r=new It(Zi,ji,e,t);r.layers=this.layers,this.add(r);let o=new It(Zi,ji,e,t);o.layers=this.layers,this.add(o);let a=new It(Zi,ji,e,t);a.layers=this.layers,this.add(a);let c=new It(Zi,ji,e,t);c.layers=this.layers,this.add(c);let l=new It(Zi,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,p,g),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Js=class extends Bt{constructor(e=[],t=Ci,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Hn});r.uniforms.tEquirect.value=t;let o=new Ot(s,r),a=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Mt),new lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},un=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),m=this._getHandJoint(l,M);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=f.position.distanceTo(u.position),g=.02,A=.005;l.inputState.pinching&&p>g+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=g-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var qs=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cs=class extends Bt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Wt,f=Wt,u,p){super(null,o,a,c,l,f,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ul=new V,df=new V,pf=new Qe,Sn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ul.subVectors(n,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new rs,mf=new qe(.5,.5),Yr=new V,hs=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],p=r[6],g=r[7],A=r[8],M=r[9],v=r[10],m=r[11],I=r[12],P=r[13],b=r[14],B=r[15];if(s[0].setComponents(l-o,g-f,m-A,B-I).normalize(),s[1].setComponents(l+o,g+f,m+A,B+I).normalize(),s[2].setComponents(l+a,g+u,m+M,B+P).normalize(),s[3].setComponents(l-a,g-u,m-M,B-P).normalize(),n)s[4].setComponents(c,p,v,b).normalize(),s[5].setComponents(l-c,g-p,m-v,B-b).normalize();else if(s[4].setComponents(l-c,g-p,m-v,B-b).normalize(),t===hn)s[5].setComponents(l+c,g+p,m+v,B+b).normalize();else if(t===zs)s[5].setComponents(c,p,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=mf.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qs=class extends Bt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends Bt{constructor(e,t,n=hi,s,r,o,a=Wt,c=Wt,l,f=ts,u=1){if(f!==ts&&f!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zs=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var us=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,f=new qe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let g=n+u/t*s;l.x=e*Math.cos(g),l.y=e*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(a,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},js=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],p=[],g=[],A=0,M=[],v=n/2,m=0;I(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(p,3)),this.setAttribute("uv",new Et(g,2));function I(){let b=new V,B=new V,D=0,O=(t-e)/n;for(let z=0;z<=r;z++){let w=[],E=z/r,N=E*(t-e)+e;for(let G=0;G<=s;G++){let Y=G/s,j=Y*c+a,ne=Math.sin(j),K=Math.cos(j);B.x=N*ne,B.y=-E*n+v,B.z=N*K,u.push(B.x,B.y,B.z),b.set(ne,O,K).normalize(),p.push(b.x,b.y,b.z),g.push(Y,1-E),w.push(A++)}M.push(w)}for(let z=0;z<s;z++)for(let w=0;w<r;w++){let E=M[w][z],N=M[w+1][z],G=M[w+1][z+1],Y=M[w][z+1];(e>0||w!==0)&&(f.push(E,N,Y),D+=3),(t>0||w!==r-1)&&(f.push(N,G,Y),D+=3)}l.addGroup(m,D,0),m+=D}function P(b){let B=A,D=new qe,O=new V,z=0,w=b===!0?e:t,E=b===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,v*E,0),p.push(0,E,0),g.push(.5,.5),A++;let N=A;for(let G=0;G<=s;G++){let j=G/s*c+a,ne=Math.cos(j),K=Math.sin(j);O.x=w*K,O.y=v*E,O.z=w*ne,u.push(O.x,O.y,O.z),p.push(0,E,0),D.x=ne*.5+.5,D.y=K*.5*E+.5,g.push(D.x,D.y),A++}for(let G=0;G<s;G++){let Y=B+G,j=N+G;b===!0?f.push(j,j+1,Y):f.push(j+1,j,Y),z+=3}l.addGroup(m,z,b===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ho=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,g=(o-f)/p;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new qe:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new gt;for(let g=0;g<=e;g++){let A=g/e;s[g]=this.getTangentAt(A,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let A=Math.acos(Ze(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(a,A))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Ze(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let A=1;A<=e;A++)r[A].applyMatrix4(c.makeRotationAxis(s[A],g*A)),o[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Vl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let p=(o-r)/l-(a-r)/(l+f)+(a-o)/f,g=(a-o)/f-(c-o)/(f+u)+(c-a)/u;p*=f,g*=f,s(o,a,p,g)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zr=new V,fl=new Vl,dl=new Vl,pl=new Vl,Ks=class extends ho{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),l=Zr);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,A=Math.pow(l.distanceToSquared(u),g),M=Math.pow(u.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(f),g);M<1e-4&&(M=1),A<1e-4&&(A=M),v<1e-4&&(v=M),fl.initNonuniformCatmullRom(l.x,u.x,p.x,f.x,A,M,v),dl.initNonuniformCatmullRom(l.y,u.y,p.y,f.y,A,M,v),pl.initNonuniformCatmullRom(l.z,u.z,p.z,f.z,A,M,v)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(l.x,u.x,p.x,f.x,this.tension),dl.initCatmullRom(l.y,u.y,p.y,f.y,this.tension),pl.initCatmullRom(l.z,u.z,p.z,f.z,this.tension));return n.set(fl.calc(c),dl.calc(c),pl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var bi=class i extends dn{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/t,u=new V,p=new qe,g=new V,A=new V,M=new V,v=0,m=0;for(let I=0;I<=e.length-1;I++)switch(I){case 0:v=e[I+1].x-e[I].x,m=e[I+1].y-e[I].y,g.x=m*1,g.y=-v,g.z=m*0,M.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:c.push(M.x,M.y,M.z);break;default:v=e[I+1].x-e[I].x,m=e[I+1].y-e[I].y,g.x=m*1,g.y=-v,g.z=m*0,A.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),c.push(g.x,g.y,g.z),M.copy(A)}for(let I=0;I<=t;I++){let P=n+I*f*s,b=Math.sin(P),B=Math.cos(P);for(let D=0;D<=e.length-1;D++){u.x=e[D].x*b,u.y=e[D].y,u.z=e[D].x*B,o.push(u.x,u.y,u.z),p.x=I/t,p.y=D/(e.length-1),a.push(p.x,p.y);let O=c[3*D+0]*b,z=c[3*D+1],w=c[3*D+0]*B;l.push(O,z,w)}}for(let I=0;I<t;I++)for(let P=0;P<e.length-1;P++){let b=P+I*e.length,B=b,D=b+e.length,O=b+e.length+1,z=b+1;r.push(B,D,z),r.push(O,z,D)}this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("uv",new Et(a,2)),this.setAttribute("normal",new Et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ti=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=e/a,p=t/c,g=[],A=[],M=[],v=[];for(let m=0;m<f;m++){let I=m*p-o;for(let P=0;P<l;P++){let b=P*u-r;A.push(b,-I,0),M.push(0,0,1),v.push(P/a),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let I=0;I<a;I++){let P=I+l*m,b=I+l*(m+1),B=I+1+l*(m+1),D=I+1+l*m;g.push(P,b,D),g.push(b,B,D)}this.setIndex(g),this.setAttribute("position",new Et(A,3)),this.setAttribute("normal",new Et(M,3)),this.setAttribute("uv",new Et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fs=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$s=class extends fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var uo=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vl:r=e,a=2*t-n;break;case xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vl:o=e,c=2*n-t;break;case xl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,g=this._weightNext,A=(n-t)/(s-t),M=A*A,v=M*A,m=-p*v+2*p*M-p*A,I=(1+p)*v+(-1.5-2*p)*M+(-.5+p)*A+1,P=(-1-g)*v+(1.5+g)*M+.5*A,b=g*v-g*M;for(let B=0;B!==a;++B)r[B]=m*o[f+B]+I*o[l+B]+P*o[c+B]+b*o[u+B];return r}},mo=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),u=1-f;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*f;return r}},go=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Kr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&gf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,p=u-n,g=u+n;for(let A=0;A!==n;++A){let M=t[u+A];if(M!==t[p+A]||M!==t[g+A]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let g=0;g!==n;++g)t[p+g]=t[u+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zt.prototype.ValueTypeName="";Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=no;var ai=class extends Zt{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Os;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var xo=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="number";var yo=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},er=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends Zt{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Os;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="vector";var es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},So=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=l.length;u<p;u+=2){let g=l[u],A=l[u+1];if(g.global&&(g.lastIndex=0),g.test(f))return A}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lh=new So,ci=class{constructor(e){this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ln={},Sl=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=es.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:n,onError:s});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=Ln[e],u=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),g=p?parseInt(p):0,A=g!==0,M=0,v=new ReadableStream({start(m){I();function I(){u.read().then(({done:P,value:b})=>{if(P)m.close();else{M+=b.byteLength;let B=new ProgressEvent("progress",{lengthComputable:A,loaded:M,total:g});for(let D=0,O=f.length;D<O;D++){let z=f[D];z.onProgress&&z.onProgress(B)}m.enqueue(b),I()}},P=>{m.error(P)})}}});return new Response(v)}else throw new Sl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),p=u&&u[1]?u[1].toLowerCase():void 0,g=new TextDecoder(p);return l.arrayBuffer().then(A=>g.decode(A))}}}).then(l=>{es.add(`file:${e}`,l);let f=Ln[e];delete Ln[e];for(let u=0,p=f.length;u<p;u++){let g=f[u];g.onLoad&&g.onLoad(l)}}).catch(l=>{let f=Ln[e];if(f===void 0)throw this.manager.itemError(e),l;delete Ln[e];for(let u=0,p=f.length;u<p;u++){let g=f[u];g.onError&&g.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ki=new WeakMap,Eo=class extends ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=es.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ki.get(o);u===void 0&&(u=[],Ki.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ns("img");function c(){f(),t&&t(this);let u=Ki.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onLoad&&g.onLoad(this)}Ki.delete(this),r.manager.itemEnd(e)}function l(u){f(),s&&s(u),es.remove(`image:${e}`);let p=Ki.get(this)||[];for(let g=0;g<p.length;g++){let A=p[g];A.onError&&A.onError(u)}Ki.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),es.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var tr=class extends ci{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new cs,a=new Mo(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(f){if(s!==void 0)s(f);else{console.error(f);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Mn,o.wrapT=l.wrapT!==void 0?l.wrapT:Mn,o.magFilter=l.magFilter!==void 0?l.magFilter:Mt,o.minFilter=l.minFilter!==void 0?l.minFilter:Mt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Vn),l.mipmapCount===1&&(o.minFilter=Mt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},nr=class extends ci{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,o=new Eo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wo=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ml=new gt,Wc=new V,Xc=new V,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ir=class extends Xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},El=class extends Ml{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new El}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bo=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wl="\\[\\]\\.:\\/",vf=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",xf="[^"+Wl.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",Xl),Af=/(WCOD+)?/.source.replace("WCOD",xf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),Ef=new RegExp("^"+yf+Af+Sf+Mf+"$"),wf=["material","materials","bones","map"],wl=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=wl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R0=new Float32Array(1);function Jl(i,e,t,n){let s=bf(n);switch(t){case Nl:return i*e;case ui:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case Wn:return i*e*2/s.components*s.byteLength;case Ho:return i*e*2/s.components*s.byteLength;case Ol:return i*e*3/s.components*s.byteLength;case wt:return i*e*4/s.components*s.byteLength;case Go:return i*e*4/s.components*s.byteLength;case or:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case Jo:return Math.max(i,16)*Math.max(e,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case qo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ha:case ua:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case da:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bf(i){switch(i){case pn:case Bl:return{byteLength:1,components:1};case ms:case Dl:case mn:return{byteLength:2,components:1};case Fo:case zo:return{byteLength:2,components:4};case hi:case Oo:case Xt:return{byteLength:4,components:1};case Ul:case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ru(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _f(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,f),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((g,A)=>g.start-A.start);let p=0;for(let g=1;g<u.length;g++){let A=u[p],M=u[g];M.start<=A.start+A.count+1?A.count=Math.max(A.count,M.start+M.count-A.start):(++p,u[p]=M)}u.length=p+1;for(let g=0,A=u.length;g<A;g++){let M=u[g];i.bufferSubData(l,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$f=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,md=`#ifdef USE_GRADIENTMAP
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
}`,gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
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
#endif`,Td=`struct PhysicalMaterial {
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
}`,_d=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,Fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`#ifdef USE_MORPHTARGETS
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
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zd=`#ifdef USE_NORMALMAP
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
#endif`,jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Up=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,$p=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Cf,alphahash_pars_fragment:Rf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Bf,alphatest_pars_fragment:Df,aomap_fragment:Uf,aomap_pars_fragment:Lf,batching_pars_vertex:Nf,batching_vertex:Of,begin_vertex:Ff,beginnormal_vertex:zf,bsdfs:kf,iridescence_fragment:Hf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:Jf,color_fragment:qf,color_pars_fragment:Qf,color_pars_vertex:Yf,color_vertex:Zf,common:jf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:$f,displacementmap_pars_vertex:ed,displacementmap_vertex:td,emissivemap_fragment:nd,emissivemap_pars_fragment:id,colorspace_fragment:sd,colorspace_pars_fragment:rd,envmap_fragment:od,envmap_common_pars_fragment:ad,envmap_pars_fragment:ld,envmap_pars_vertex:cd,envmap_physical_pars_fragment:Ad,envmap_vertex:hd,fog_vertex:ud,fog_pars_vertex:fd,fog_fragment:dd,fog_pars_fragment:pd,gradientmap_pars_fragment:md,lightmap_pars_fragment:gd,lights_lambert_fragment:vd,lights_lambert_pars_fragment:xd,lights_pars_begin:yd,lights_toon_fragment:Sd,lights_toon_pars_fragment:Md,lights_phong_fragment:Ed,lights_phong_pars_fragment:wd,lights_physical_fragment:bd,lights_physical_pars_fragment:Td,lights_fragment_begin:_d,lights_fragment_maps:Cd,lights_fragment_end:Rd,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Dd,map_fragment:Ud,map_pars_fragment:Ld,map_particle_fragment:Nd,map_particle_pars_fragment:Od,metalnessmap_fragment:Fd,metalnessmap_pars_fragment:zd,morphinstance_vertex:kd,morphcolor_vertex:Hd,morphnormal_vertex:Gd,morphtarget_pars_vertex:Vd,morphtarget_vertex:Wd,normal_fragment_begin:Xd,normal_fragment_maps:Jd,normal_pars_fragment:qd,normal_pars_vertex:Qd,normal_vertex:Yd,normalmap_pars_fragment:Zd,clearcoat_normal_fragment_begin:jd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:ap,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:fp,skinbase_vertex:dp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:vp,specularmap_pars_fragment:xp,tonemapping_fragment:yp,tonemapping_pars_fragment:Ap,transmission_fragment:Sp,transmission_pars_fragment:Mp,uv_pars_fragment:Ep,uv_pars_vertex:wp,uv_vertex:bp,worldpos_vertex:Tp,background_vert:_p,background_frag:Cp,backgroundCube_vert:Rp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Bp,depth_vert:Dp,depth_frag:Up,distanceRGBA_vert:Lp,distanceRGBA_frag:Np,equirect_vert:Op,equirect_frag:Fp,linedashed_vert:zp,linedashed_frag:kp,meshbasic_vert:Hp,meshbasic_frag:Gp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:Jp,meshnormal_vert:qp,meshnormal_frag:Qp,meshphong_vert:Yp,meshphong_frag:Zp,meshphysical_vert:jp,meshphysical_frag:Kp,meshtoon_vert:$p,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:om},Se={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},bn={basic:{uniforms:Dt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Dt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Dt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Dt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Dt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Dt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Dt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Dt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Dt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Dt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Dt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Dt([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Dt([Se.lights,Se.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};bn.physical={uniforms:Dt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var va={r:0,b:0,g:0},Ii=new fn,am=new gt;function lm(i,e,t,n,s,r,o){let a=new nt(0),c=r===!0?0:1,l,f,u=null,p=0,g=null;function A(P){let b=P.isScene===!0?P.background:null;return b&&b.isTexture&&(b=(P.backgroundBlurriness>0?t:e).get(b)),b}function M(P){let b=!1,B=A(P);B===null?m(a,c):B&&B.isColor&&(m(B,1),b=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,b){let B=A(b);B&&(B.isCubeTexture||B.mapping===sr)?(f===void 0&&(f=new Ot(new as(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Pi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,O,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ii.copy(b.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),f.material.uniforms.envMap.value=B,f.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(Ii)),f.material.toneMapped=it.getTransfer(B.colorSpace)!==at,(u!==B||p!==B.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,u=B,p=B.version,g=i.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new Ot(new Ti(2,2),new Yt({name:"BackgroundMaterial",uniforms:Pi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=it.getTransfer(B.colorSpace)!==at,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||p!==B.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,u=B,p=B.version,g=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function m(P,b){P.getRGB(va,Gl(i)),n.buffers.color.setClear(va.r,va.g,va.b,b,o)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(P,b=1){a.set(P),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,m(a,c)},render:M,addToRenderList:v,dispose:I}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(E,N,G,Y,j){let ne=!1,K=u(Y,G,N);r!==K&&(r=K,l(r.object)),ne=g(E,Y,G,j),ne&&A(E,Y,G,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,b(E,N,G,Y),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,N,G){let Y=G.wireframe===!0,j=n[E.id];j===void 0&&(j={},n[E.id]=j);let ne=j[N.id];ne===void 0&&(ne={},j[N.id]=ne);let K=ne[Y];return K===void 0&&(K=p(c()),ne[Y]=K),K}function p(E){let N=[],G=[],Y=[];for(let j=0;j<t;j++)N[j]=0,G[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:Y,object:E,attributes:{},index:null}}function g(E,N,G,Y){let j=r.attributes,ne=N.attributes,K=0,ce=G.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let Ae=j[Z],Ce=ne[Z];if(Ce===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(Ce=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(Ce=E.instanceColor)),Ae===void 0||Ae.attribute!==Ce||Ce&&Ae.data!==Ce.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function A(E,N,G,Y){let j={},ne=N.attributes,K=0,ce=G.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let Ae=ne[Z];Ae===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(Ae=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(Ae=E.instanceColor));let Ce={};Ce.attribute=Ae,Ae&&Ae.data&&(Ce.data=Ae.data),j[Z]=Ce,K++}r.attributes=j,r.attributesNum=K,r.index=Y}function M(){let E=r.newAttributes;for(let N=0,G=E.length;N<G;N++)E[N]=0}function v(E){m(E,0)}function m(E,N){let G=r.newAttributes,Y=r.enabledAttributes,j=r.attributeDivisors;G[E]=1,Y[E]===0&&(i.enableVertexAttribArray(E),Y[E]=1),j[E]!==N&&(i.vertexAttribDivisor(E,N),j[E]=N)}function I(){let E=r.newAttributes,N=r.enabledAttributes;for(let G=0,Y=N.length;G<Y;G++)N[G]!==E[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function P(E,N,G,Y,j,ne,K){K===!0?i.vertexAttribIPointer(E,N,G,j,ne):i.vertexAttribPointer(E,N,G,Y,j,ne)}function b(E,N,G,Y){M();let j=Y.attributes,ne=G.getAttributes(),K=N.defaultAttributeValues;for(let ce in ne){let Z=ne[ce];if(Z.location>=0){let pe=j[ce];if(pe===void 0&&(ce==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),ce==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),pe!==void 0){let Ae=pe.normalized,Ce=pe.itemSize,Oe=e.get(pe);if(Oe===void 0)continue;let et=Oe.buffer,rt=Oe.type,Ke=Oe.bytesPerElement,q=rt===i.INT||rt===i.UNSIGNED_INT||pe.gpuType===Oo;if(pe.isInterleavedBufferAttribute){let se=pe.data,Me=se.stride,Fe=pe.offset;if(se.isInstancedInterleavedBuffer){for(let Ie=0;Ie<Z.locationSize;Ie++)m(Z.location+Ie,se.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ie=0;Ie<Z.locationSize;Ie++)v(Z.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Ie=0;Ie<Z.locationSize;Ie++)P(Z.location+Ie,Ce/Z.locationSize,rt,Ae,Me*Ke,(Fe+Ce/Z.locationSize*Ie)*Ke,q)}else{if(pe.isInstancedBufferAttribute){for(let se=0;se<Z.locationSize;se++)m(Z.location+se,pe.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let se=0;se<Z.locationSize;se++)v(Z.location+se);i.bindBuffer(i.ARRAY_BUFFER,et);for(let se=0;se<Z.locationSize;se++)P(Z.location+se,Ce/Z.locationSize,rt,Ae,Ce*Ke,Ce/Z.locationSize*se*Ke,q)}}else if(K!==void 0){let Ae=K[ce];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(Z.location,Ae);break;case 3:i.vertexAttrib3fv(Z.location,Ae);break;case 4:i.vertexAttrib4fv(Z.location,Ae);break;default:i.vertexAttrib1fv(Z.location,Ae)}}}}I()}function B(){z();for(let E in n){let N=n[E];for(let G in N){let Y=N[G];for(let j in Y)f(Y[j].object),delete Y[j];delete N[G]}delete n[E]}}function D(E){if(n[E.id]===void 0)return;let N=n[E.id];for(let G in N){let Y=N[G];for(let j in Y)f(Y[j].object),delete Y[j];delete N[G]}delete n[E.id]}function O(E){for(let N in n){let G=n[N];if(G[E.id]===void 0)continue;let Y=G[E.id];for(let j in Y)f(Y[j].object),delete Y[j];delete G[E.id]}}function z(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:D,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:v,disableUnusedAttributes:I}}function hm(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let g=0;for(let A=0;A<u;A++)g+=f[A];t.update(g,n,1)}function c(l,f,u,p){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let A=0;A<l.length;A++)o(l[A],f[A],p[A]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,f,0,p,0,u);let A=0;for(let M=0;M<u;M++)A+=f[M]*p[M];t.update(A,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==wt&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){let z=O===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==pn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Xt&&!z)}function c(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=A>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:A,maxTextureSize:M,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:b,vertexTextures:B,maxSamples:D}}function fm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Sn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let g=u.length!==0||p||n!==0||s;return s=p,n=u.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=f(u,p,0)},this.setState=function(u,p,g){let A=u.clippingPlanes,M=u.clipIntersection,v=u.clipShadows,m=i.get(u);if(!s||A===null||A.length===0||r&&!v)r?f(null):l();else{let I=r?0:n,P=I*4,b=m.clippingState||null;c.value=b,b=f(A,p,P,g);for(let B=0;B!==P;++B)b[B]=t[B];m.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,p,g,A){let M=u!==null?u.length:0,v=null;if(M!==0){if(v=c.value,A!==!0||v===null){let m=g+M*4,I=p.matrixWorldInverse;a.getNormalMatrix(I),(v===null||v.length<m)&&(v=new Float32Array(m));for(let P=0,b=g;P!==M;++P,b+=4)o.copy(u[P]).applyMatrix4(I,a),o.normal.toArray(v,b),v[b+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}function dm(i){let e=new WeakMap;function t(o,a){return a===ps?o.mapping=Ci:a===Lo&&(o.mapping=Ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ps||a===Lo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new co(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ys=4,Nh=[.125,.215,.35,.446,.526,.582],Ui=20,ql=new ir,Oh=new nt,Ql=null,Yl=0,Zl=0,jl=!1,Di=(1+Math.sqrt(5))/2,xs=1/Di,Fh=[new V(-Di,xs,0),new V(Di,xs,0),new V(-xs,0,Di),new V(xs,0,Di),new V(0,Di,-xs),new V(0,Di,xs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],pm=new V,Ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=pm}=r;Ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,Yl,Zl),this._renderer.xr.enabled=jl,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:mn,format:wt,colorSpace:Ct,depthBuffer:!1},s=zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,e,t)}return s}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,ql)}_sceneToCubeUV(e,t,n,s,r){let c=new It(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,g=u.toneMapping;u.getClearColor(Oh),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let M=new Gs({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),v=new Ot(new as,M),m=!1,I=e.background;I?I.isColor&&(M.color.copy(I),e.background=null,m=!0):(M.color.copy(Oh),m=!0);for(let P=0;P<6;P++){let b=P%3;b===0?(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[P],r.y,r.z)):b===1?(c.up.set(0,0,l[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[P],r.z)):(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[P]));let B=this._cubeSize;xa(s,b*B,P>2?B:0,B,B),u.setRenderTarget(s),m&&u.render(v,c),u.render(e,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=g,u.autoClear=p,e.background=I}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ci||e.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ql)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fh[(s-r-1)%Fh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Ot(this._lodPlanes[s],l),p=l.uniforms,g=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ui-1),M=r/A,v=isFinite(r)?1+Math.floor(f*M):Ui;v>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ui}`);let m=[],I=0;for(let O=0;O<Ui;++O){let z=O/M,w=Math.exp(-z*z/2);m.push(w),O===0?I+=w:O<v&&(I+=2*w)}for(let O=0;O<m.length;O++)m[O]=m[O]/I;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:P}=this;p.dTheta.value=A,p.mipInt.value=P-n;let b=this._sizeLods[s],B=3*b*(s>P-ys?s-P+ys:0),D=4*(this._cubeSize-b);xa(t,B,D,3*b,2*b),c.setRenderTarget(t),c.render(u,ql)}};function mm(i){let e=[],t=[],n=[],s=i,r=i-ys+1+Nh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ys?c=Nh[o-i+ys-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,u=1+l,p=[f,f,u,f,u,u,f,f,u,u,f,u],g=6,A=6,M=3,v=2,m=1,I=new Float32Array(M*A*g),P=new Float32Array(v*A*g),b=new Float32Array(m*A*g);for(let D=0;D<g;D++){let O=D%3*2/3-1,z=D>2?0:-1,w=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];I.set(w,M*A*D),P.set(p,v*A*D);let E=[D,D,D,D,D,D];b.set(E,m*A*D)}let B=new dn;B.setAttribute("position",new Qt(I,M)),B.setAttribute("uv",new Qt(P,v)),B.setAttribute("faceIndex",new Qt(b,m)),e.push(B),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zh(i,e,t){let n=new En(i,e,t);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gm(i,e,t){let n=new Float32Array(Ui),s=new V(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function kh(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Hh(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function vm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ps||c===Lo,f=c===Ci||c===Ri;if(l||f){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ss(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let g=a.image;return l&&g&&g.height>0||f&&g&&s(g)?(t===null&&(t=new Ss(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,e,t,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let A in p.attributes)e.remove(p.attributes[A]);p.removeEventListener("dispose",o),delete s[p.id];let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let g in p)e.update(p[g],i.ARRAY_BUFFER)}function l(u){let p=[],g=u.index,A=u.attributes.position,M=0;if(g!==null){let I=g.array;M=g.version;for(let P=0,b=I.length;P<b;P+=3){let B=I[P+0],D=I[P+1],O=I[P+2];p.push(B,D,D,O,O,B)}}else if(A!==void 0){let I=A.array;M=A.version;for(let P=0,b=I.length/3-1;P<b;P+=3){let B=P+0,D=P+1,O=P+2;p.push(B,D,D,O,O,B)}}else return;let v=new(Hl(p)?Ws:Vs)(p,1);v.version=M;let m=r.get(u);m&&e.remove(m),r.set(u,v)}function f(u){let p=r.get(u);if(p){let g=u.index;g!==null&&p.version<g.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Am(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,g){i.drawElements(n,g,r,p*o),t.update(g,n,1)}function l(p,g,A){A!==0&&(i.drawElementsInstanced(n,g,r,p*o,A),t.update(g,n,A))}function f(p,g,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,A);let v=0;for(let m=0;m<A;m++)v+=g[m];t.update(v,n,1)}function u(p,g,A,M){if(A===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<p.length;m++)l(p[m]/o,g[m],M[m]);else{v.multiDrawElementsInstancedWEBGL(n,g,0,r,p,0,M,0,A);let m=0;for(let I=0;I<A;I++)m+=g[I]*M[I];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Sm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==u){let w=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],P=0;g===!0&&(P=1),A===!0&&(P=2),M===!0&&(P=3);let b=a.attributes.position.count*P,B=1;b>e.maxTextureSize&&(B=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let D=new Float32Array(b*B*4*u),O=new ks(D,b,B,u);O.type=Xt,O.needsUpdate=!0;let z=P*4;for(let E=0;E<u;E++){let N=v[E],G=m[E],Y=I[E],j=b*B*4*E;for(let ne=0;ne<N.count;ne++){let K=ne*z;g===!0&&(s.fromBufferAttribute(N,ne),D[j+K+0]=s.x,D[j+K+1]=s.y,D[j+K+2]=s.z,D[j+K+3]=0),A===!0&&(s.fromBufferAttribute(G,ne),D[j+K+4]=s.x,D[j+K+5]=s.y,D[j+K+6]=s.z,D[j+K+7]=0),M===!0&&(s.fromBufferAttribute(Y,ne),D[j+K+8]=s.x,D[j+K+9]=s.y,D[j+K+10]=s.z,D[j+K+11]=Y.itemSize===4?s.w:1)}}p={count:u,texture:O,size:new qe(b,B)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let A=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Em(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ou=new Bt,Gh=new Ys(1,1),au=new ks,lu=new oo,cu=new Js,Vh=[],Wh=[],Xh=new Float32Array(16),Jh=new Float32Array(9),qh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vh[s];if(r===void 0&&(r=new Float32Array(s),Vh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),Tt(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),Tt(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Tt(t,n)}}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=zl,r=Gh):r=ou,t.setTexture2D(e||r,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lu,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cu,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||au,s)}function Vm(i){switch(i){case 5126:return wm;case 35664:return bm;case 35665:return Tm;case 35666:return _m;case 35674:return Cm;case 35675:return Rm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Bm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Lm;case 36294:return Nm;case 36295:return Om;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Wm(i,e){i.uniform1fv(this.addr,e)}function Xm(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Jm(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function qm(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Qm(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ym(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zm(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jm(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function $m(i,e){i.uniform3iv(this.addr,e)}function eg(i,e){i.uniform4iv(this.addr,e)}function tg(i,e){i.uniform1uiv(this.addr,e)}function ng(i,e){i.uniform2uiv(this.addr,e)}function ig(i,e){i.uniform3uiv(this.addr,e)}function sg(i,e){i.uniform4uiv(this.addr,e)}function rg(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ou,r[o])}function og(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lu,r[o])}function ag(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cu,r[o])}function lg(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||au,r[o])}function cg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return Jm;case 35666:return qm;case 35674:return Qm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return jm;case 35667:case 35671:return Km;case 35668:case 35672:return $m;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return lg}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Qh(i,e){i.seq.push(e),i.map[e.id]=e}function hg(i,e,t){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qh(t,l===void 0?new $l(a,i,e):new ec(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new tc(a),Qh(t,u)),t=u}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ug=37297,fg=0;function dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zh=new Qe;function pg(i){it._getMatrix(Zh,it.workingColorSpace,i);let e=`mat3( ${Zh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(e),a)}else return r}function mg(i,e){let t=pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,e){let t;switch(e){case ph:t="Linear";break;case mh:t="Reinhard";break;case gh:t="Cineon";break;case vh:t="ACESFilmic";break;case yh:t="AgX";break;case Uo:t="Neutral";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new V;function vg(){it.getLuminanceCoefficients(ya);let i=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ag(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ur(i){return i!==""}function Kh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(Sg,Eg)}var Mg=new Map;function Eg(i,e){let t=je[e];if(t===void 0){let n=Mg.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(wg,bg)}function bg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Tg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===To?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function _g(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ri:e="ENVMAP_TYPE_CUBE";break;case sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ri&&(e="ENVMAP_MODE_REFRACTION"),e}function Rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pl:e="ENVMAP_BLENDING_MULTIPLY";break;case fh:e="ENVMAP_BLENDING_MIX";break;case dh:e="ENVMAP_BLENDING_ADD";break}return e}function Pg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ig(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Tg(t),l=_g(t),f=Cg(t),u=Rg(t),p=Pg(t),g=xg(t),A=yg(r),M=s.createProgram(),v,m,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(ur).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(v=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?je.tonemapping_pars_fragment:"",t.toneMapping!==Gn?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),o=nc(o),o=Kh(o,t),o=$h(o,t),a=nc(a),a=Kh(a,t),a=$h(a,t),o=eu(o),a=eu(a),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let P=I+v+o,b=I+m+a,B=Yh(s,s.VERTEX_SHADER,P),D=Yh(s,s.FRAGMENT_SHADER,b);s.attachShader(M,B),s.attachShader(M,D),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function O(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(M)||"",Y=s.getShaderInfoLog(B)||"",j=s.getShaderInfoLog(D)||"",ne=G.trim(),K=Y.trim(),ce=j.trim(),Z=!0,pe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,B,D);else{let Ae=jh(s,B,"vertex"),Ce=jh(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+ne+`
`+Ae+`
`+Ce)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(K===""||ce==="")&&(pe=!1);pe&&(N.diagnostics={runnable:Z,programLog:ne,vertexShader:{log:K,prefix:v},fragmentShader:{log:ce,prefix:m}})}s.deleteShader(B),s.deleteShader(D),z=new As(s,M),w=Ag(s,M)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(M,ug)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=B,this.fragmentShader=D,this}var Bg=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sc(e),t.set(e,n)),n}},sc=class{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}};function Dg(i,e,t,n,s,r,o){let a=new Hs,c=new ic,l=new Set,f=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(w){return l.add(w),w===0?"uv":`uv${w}`}function v(w,E,N,G,Y){let j=G.fog,ne=Y.geometry,K=w.isMeshStandardMaterial?G.environment:null,ce=(w.isMeshStandardMaterial?t:e).get(w.envMap||K),Z=ce&&ce.mapping===sr?ce.image.height:null,pe=A[w.type];w.precision!==null&&(g=s.getMaxPrecision(w.precision),g!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));let Ae=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ce=Ae!==void 0?Ae.length:0,Oe=0;ne.morphAttributes.position!==void 0&&(Oe=1),ne.morphAttributes.normal!==void 0&&(Oe=2),ne.morphAttributes.color!==void 0&&(Oe=3);let et,rt,Ke,q;if(pe){let st=bn[pe];et=st.vertexShader,rt=st.fragmentShader}else et=w.vertexShader,rt=w.fragmentShader,c.update(w),Ke=c.getVertexShaderID(w),q=c.getFragmentShaderID(w);let se=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Fe=Y.isInstancedMesh===!0,Ie=Y.isBatchedMesh===!0,Ye=!!w.map,xt=!!w.matcap,U=!!ce,ct=!!w.aoMap,Ve=!!w.lightMap,ke=!!w.bumpMap,Te=!!w.normalMap,ht=!!w.displacementMap,we=!!w.emissiveMap,Xe=!!w.metalnessMap,yt=!!w.roughnessMap,dt=w.anisotropy>0,R=w.clearcoat>0,y=w.dispersion>0,W=w.iridescence>0,te=w.sheen>0,oe=w.transmission>0,$=dt&&!!w.anisotropyMap,Be=R&&!!w.clearcoatMap,de=R&&!!w.clearcoatNormalMap,Re=R&&!!w.clearcoatRoughnessMap,De=W&&!!w.iridescenceMap,ue=W&&!!w.iridescenceThicknessMap,ve=te&&!!w.sheenColorMap,_e=te&&!!w.sheenRoughnessMap,Pe=!!w.specularMap,xe=!!w.specularColorMap,Ue=!!w.specularIntensityMap,L=oe&&!!w.transmissionMap,fe=oe&&!!w.thicknessMap,J=!!w.gradientMap,Ee=!!w.alphaMap,le=w.alphaTest>0,ie=!!w.alphaHash,be=!!w.extensions,We=Gn;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(We=i.toneMapping);let lt={shaderID:pe,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:rt,defines:w.defines,customVertexShaderID:Ke,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:Ie,batchingColor:Ie&&Y._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&Y.instanceColor!==null,instancingMorph:Fe&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ct,alphaToCoverage:!!w.alphaToCoverage,map:Ye,matcap:xt,envMap:U,envMapMode:U&&ce.mapping,envMapCubeUVHeight:Z,aoMap:ct,lightMap:Ve,bumpMap:ke,normalMap:Te,displacementMap:p&&ht,emissiveMap:we,normalMapObjectSpace:Te&&w.normalMapType===Eh,normalMapTangentSpace:Te&&w.normalMapType===Fl,metalnessMap:Xe,roughnessMap:yt,anisotropy:dt,anisotropyMap:$,clearcoat:R,clearcoatMap:Be,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:y,iridescence:W,iridescenceMap:De,iridescenceThicknessMap:ue,sheen:te,sheenColorMap:ve,sheenRoughnessMap:_e,specularMap:Pe,specularColorMap:xe,specularIntensityMap:Ue,transmission:oe,transmissionMap:L,thicknessMap:fe,gradientMap:J,opaque:w.transparent===!1&&w.blending===Mi&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:le,alphaHash:ie,combine:w.combine,mapUv:Ye&&M(w.map.channel),aoMapUv:ct&&M(w.aoMap.channel),lightMapUv:Ve&&M(w.lightMap.channel),bumpMapUv:ke&&M(w.bumpMap.channel),normalMapUv:Te&&M(w.normalMap.channel),displacementMapUv:ht&&M(w.displacementMap.channel),emissiveMapUv:we&&M(w.emissiveMap.channel),metalnessMapUv:Xe&&M(w.metalnessMap.channel),roughnessMapUv:yt&&M(w.roughnessMap.channel),anisotropyMapUv:$&&M(w.anisotropyMap.channel),clearcoatMapUv:Be&&M(w.clearcoatMap.channel),clearcoatNormalMapUv:de&&M(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&M(w.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&M(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&M(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&M(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&M(w.sheenRoughnessMap.channel),specularMapUv:Pe&&M(w.specularMap.channel),specularColorMapUv:xe&&M(w.specularColorMap.channel),specularIntensityMapUv:Ue&&M(w.specularIntensityMap.channel),transmissionMapUv:L&&M(w.transmissionMap.channel),thicknessMapUv:fe&&M(w.thicknessMap.channel),alphaMapUv:Ee&&M(w.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Te||dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ne.attributes.uv&&(Ye||Ee),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:Y.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Oe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Ye&&w.map.isVideoTexture===!0&&it.getTransfer(w.map.colorSpace)===at,decodeVideoTextureEmissive:we&&w.emissiveMap.isVideoTexture===!0&&it.getTransfer(w.emissiveMap.colorSpace)===at,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===Ft,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&w.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)E.push(N),E.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(I(E,w),P(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function I(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function P(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function b(w){let E=A[w.type],N;if(E){let G=bn[E];N=Uh.clone(G.uniforms)}else N=w.uniforms;return N}function B(w,E){let N;for(let G=0,Y=f.length;G<Y;G++){let j=f[G];if(j.cacheKey===E){N=j,++N.usedTimes;break}}return N===void 0&&(N=new Ig(i,E,w,r),f.push(N)),N}function D(w){if(--w.usedTimes===0){let E=f.indexOf(w);f[E]=f[f.length-1],f.pop(),w.destroy()}}function O(w){c.remove(w)}function z(){c.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:B,releaseProgram:D,releaseShaderCache:O,programs:f,dispose:z}}function Ug(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,g,A,M,v){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:g,groupOrder:A,renderOrder:u.renderOrder,z:M,group:v},i[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=g,m.groupOrder=A,m.renderOrder=u.renderOrder,m.z=M,m.group=v),e++,m}function a(u,p,g,A,M,v){let m=o(u,p,g,A,M,v);g.transmission>0?n.push(m):g.transparent===!0?s.push(m):t.push(m)}function c(u,p,g,A,M,v){let m=o(u,p,g,A,M,v);g.transmission>0?n.unshift(m):g.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,p){t.length>1&&t.sort(u||Lg),n.length>1&&n.sort(p||nu),s.length>1&&s.sort(p||nu)}function f(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function Ng(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new iu,i.set(n,[o])):s>=r.length?(o=new iu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new nt};break;case"SpotLight":t={position:new V,direction:new V,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zg=0;function kg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hg(i){let e=new Og,t=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new gt,o=new gt;function a(l){let f=0,u=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let g=0,A=0,M=0,v=0,m=0,I=0,P=0,b=0,B=0,D=0,O=0;l.sort(kg);for(let w=0,E=l.length;w<E;w++){let N=l[w],G=N.color,Y=N.intensity,j=N.distance,ne=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=G.r*Y,u+=G.g*Y,p+=G.b*Y;else if(N.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(N.sh.coefficients[K],Y);O++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ce=N.shadow,Z=t.get(N);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=N.shadow.matrix,I++}n.directional[g]=K,g++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(G).multiplyScalar(Y),K.distance=j,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[M]=K;let ce=N.shadow;if(N.map&&(n.spotLightMap[B]=N.map,B++,ce.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[M]=ce.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=ne,b++}M++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(G).multiplyScalar(Y),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=K,v++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let ce=N.shadow,Z=t.get(N);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,Z.shadowCameraNear=ce.camera.near,Z.shadowCameraFar=ce.camera.far,n.pointShadow[A]=Z,n.pointShadowMap[A]=ne,n.pointShadowMatrix[A]=N.shadow.matrix,P++}n.point[A]=K,A++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(Y),K.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[m]=K,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==g||z.pointLength!==A||z.spotLength!==M||z.rectAreaLength!==v||z.hemiLength!==m||z.numDirectionalShadows!==I||z.numPointShadows!==P||z.numSpotShadows!==b||z.numSpotMaps!==B||z.numLightProbes!==O)&&(n.directional.length=g,n.spot.length=M,n.rectArea.length=v,n.point.length=A,n.hemi.length=m,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=b+B-D,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=O,z.directionalLength=g,z.pointLength=A,z.spotLength=M,z.rectAreaLength=v,z.hemiLength=m,z.numDirectionalShadows=I,z.numPointShadows=P,z.numSpotShadows=b,z.numSpotMaps=B,z.numLightProbes=O,n.version=zg++)}function c(l,f){let u=0,p=0,g=0,A=0,M=0,v=f.matrixWorldInverse;for(let m=0,I=l.length;m<I;m++){let P=l[m];if(P.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),u++}else if(P.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),g++}else if(P.isRectAreaLight){let b=n.rectArea[A];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(v),o.identity(),r.copy(P.matrixWorld),r.premultiply(v),o.extractRotation(r),b.halfWidth.set(P.width*.5,0,0),b.halfHeight.set(0,P.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),A++}else if(P.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(v),p++}else if(P.isHemisphereLight){let b=n.hemi[M];b.direction.setFromMatrixPosition(P.matrixWorld),b.direction.transformDirection(v),M++}}}return{setup:a,setupView:c,state:n}}function su(i){let e=new Hg(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new su(i),e.set(s,[a])):r>=o.length?(a=new su(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,e,t){let n=new hs,s=new qe,r=new qe,o=new mt,a=new uo({depthPacking:Mh}),c=new fo,l={},f=t.maxTextureSize,u={[Fn]:Ft,[Ft]:Fn,[en]:en},p=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let A=new dn;A.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ot(A,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let m=this.type;this.render=function(D,O,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Hn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=m!==wn&&this.type===wn,j=m===wn&&this.type!==wn;for(let ne=0,K=D.length;ne<K;ne++){let ce=D[ne],Z=ce.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pe=Z.getFrameExtents();if(s.multiply(pe),r.copy(Z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/pe.x),s.x=r.x*pe.x,Z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/pe.y),s.y=r.y*pe.y,Z.mapSize.y=r.y)),Z.map===null||Y===!0||j===!0){let Ce=this.type!==wn?{minFilter:Wt,magFilter:Wt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new En(s.x,s.y,Ce),Z.map.texture.name=ce.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let Ae=Z.getViewportCount();for(let Ce=0;Ce<Ae;Ce++){let Oe=Z.getViewport(Ce);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),G.viewport(o),Z.updateMatrices(ce,Ce),n=Z.getFrustum(),b(O,z,Z.camera,ce,this.type)}Z.isPointLightShadow!==!0&&this.type===wn&&I(Z,z),Z.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(w,E,N)};function I(D,O){let z=e.update(M);p.defines.VSM_SAMPLES!==D.blurSamples&&(p.defines.VSM_SAMPLES=D.blurSamples,g.defines.VSM_SAMPLES=D.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new En(s.x,s.y)),p.uniforms.shadow_pass.value=D.map.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(O,null,z,p,M,null),g.uniforms.shadow_pass.value=D.mapPass.texture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(O,null,z,g,M,null)}function P(D,O,z,w){let E=null,N=z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)E=N;else if(E=z.isPointLight===!0?c:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let G=E.uuid,Y=O.uuid,j=l[G];j===void 0&&(j={},l[G]=j);let ne=j[Y];ne===void 0&&(ne=E.clone(),j[Y]=ne,O.addEventListener("dispose",B)),E=ne}if(E.visible=O.visible,E.wireframe=O.wireframe,w===wn?E.side=O.shadowSide!==null?O.shadowSide:O.side:E.side=O.shadowSide!==null?O.shadowSide:u[O.side],E.alphaMap=O.alphaMap,E.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,E.map=O.map,E.clipShadows=O.clipShadows,E.clippingPlanes=O.clippingPlanes,E.clipIntersection=O.clipIntersection,E.displacementMap=O.displacementMap,E.displacementScale=O.displacementScale,E.displacementBias=O.displacementBias,E.wireframeLinewidth=O.wireframeLinewidth,E.linewidth=O.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=i.properties.get(E);G.light=z}return E}function b(D,O,z,w,E){if(D.visible===!1)return;if(D.layers.test(O.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&E===wn)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,D.matrixWorld);let Y=e.update(D),j=D.material;if(Array.isArray(j)){let ne=Y.groups;for(let K=0,ce=ne.length;K<ce;K++){let Z=ne[K],pe=j[Z.materialIndex];if(pe&&pe.visible){let Ae=P(D,pe,w,E);D.onBeforeShadow(i,D,O,z,Y,Ae,Z),i.renderBufferDirect(z,null,Y,Ae,D,Z),D.onAfterShadow(i,D,O,z,Y,Ae,Z)}}}else if(j.visible){let ne=P(D,j,w,E);D.onBeforeShadow(i,D,O,z,Y,ne,null),i.renderBufferDirect(z,null,Y,ne,D,null),D.onAfterShadow(i,D,O,z,Y,ne,null)}}let G=D.children;for(let Y=0,j=G.length;Y<j;Y++)b(G[Y],O,z,w,E)}function B(D){D.target.removeEventListener("dispose",B);for(let z in l){let w=l[z],E=D.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var Jg={[_o]:Co,[Ro]:Bo,[Po]:Do,[Ei]:Io,[Co]:_o,[Bo]:Ro,[Do]:Po,[Io]:Ei};function qg(i,e){function t(){let L=!1,fe=new mt,J=null,Ee=new mt(0,0,0,0);return{setMask:function(le){J!==le&&!L&&(i.colorMask(le,le,le,le),J=le)},setLocked:function(le){L=le},setClear:function(le,ie,be,We,lt){lt===!0&&(le*=We,ie*=We,be*=We),fe.set(le,ie,be,We),Ee.equals(fe)===!1&&(i.clearColor(le,ie,be,We),Ee.copy(fe))},reset:function(){L=!1,J=null,Ee.set(-1,0,0,0)}}}function n(){let L=!1,fe=!1,J=null,Ee=null,le=null;return{setReversed:function(ie){if(fe!==ie){let be=e.get("EXT_clip_control");ie?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;let We=le;le=null,this.setClear(We)}},getReversed:function(){return fe},setTest:function(ie){ie?se(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ie){J!==ie&&!L&&(i.depthMask(ie),J=ie)},setFunc:function(ie){if(fe&&(ie=Jg[ie]),Ee!==ie){switch(ie){case _o:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=ie}},setLocked:function(ie){L=ie},setClear:function(ie){le!==ie&&(fe&&(ie=1-ie),i.clearDepth(ie),le=ie)},reset:function(){L=!1,J=null,Ee=null,le=null,fe=!1}}}function s(){let L=!1,fe=null,J=null,Ee=null,le=null,ie=null,be=null,We=null,lt=null;return{setTest:function(st){L||(st?se(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(st){fe!==st&&!L&&(i.stencilMask(st),fe=st)},setFunc:function(st,on,jt){(J!==st||Ee!==on||le!==jt)&&(i.stencilFunc(st,on,jt),J=st,Ee=on,le=jt)},setOp:function(st,on,jt){(ie!==st||be!==on||We!==jt)&&(i.stencilOp(st,on,jt),ie=st,be=on,We=jt)},setLocked:function(st){L=st},setClear:function(st){lt!==st&&(i.clearStencil(st),lt=st)},reset:function(){L=!1,fe=null,J=null,Ee=null,le=null,ie=null,be=null,We=null,lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},u={},p=new WeakMap,g=[],A=null,M=!1,v=null,m=null,I=null,P=null,b=null,B=null,D=null,O=new nt(0,0,0),z=0,w=!1,E=null,N=null,G=null,Y=null,j=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ce=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=ce>=1):Z.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=ce>=2);let pe=null,Ae={},Ce=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),et=new mt().fromArray(Ce),rt=new mt().fromArray(Oe);function Ke(L,fe,J,Ee){let le=new Uint8Array(4),ie=i.createTexture();i.bindTexture(L,ie),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<J;be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(fe+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ie}let q={};q[i.TEXTURE_2D]=Ke(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Ei),ke(!1),Te(bl),se(i.CULL_FACE),ct(Hn);function se(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function Me(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function Fe(L,fe){return u[L]!==fe?(i.bindFramebuffer(L,fe),u[L]=fe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ie(L,fe){let J=g,Ee=!1;if(L){J=p.get(fe),J===void 0&&(J=[],p.set(fe,J));let le=L.textures;if(J.length!==le.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,be=le.length;ie<be;ie++)J[ie]=i.COLOR_ATTACHMENT0+ie;J.length=le.length,Ee=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(J)}function Ye(L){return A!==L?(i.useProgram(L),A=L,!0):!1}let xt={[si]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[Zc]:i.FUNC_REVERSE_SUBTRACT};xt[jc]=i.MIN,xt[Kc]=i.MAX;let U={[$c]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(L,fe,J,Ee,le,ie,be,We,lt,st){if(L===Hn){M===!0&&(Me(i.BLEND),M=!1);return}if(M===!1&&(se(i.BLEND),M=!0),L!==Qc){if(L!==v||st!==w){if((m!==si||b!==si)&&(i.blendEquation(i.FUNC_ADD),m=si,b=si),st)switch(L){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}I=null,P=null,B=null,D=null,O.set(0,0,0),z=0,v=L,w=st}return}le=le||fe,ie=ie||J,be=be||Ee,(fe!==m||le!==b)&&(i.blendEquationSeparate(xt[fe],xt[le]),m=fe,b=le),(J!==I||Ee!==P||ie!==B||be!==D)&&(i.blendFuncSeparate(U[J],U[Ee],U[ie],U[be]),I=J,P=Ee,B=ie,D=be),(We.equals(O)===!1||lt!==z)&&(i.blendColor(We.r,We.g,We.b,lt),O.copy(We),z=lt),v=L,w=!1}function Ve(L,fe){L.side===en?Me(i.CULL_FACE):se(i.CULL_FACE);let J=L.side===Ft;fe&&(J=!J),ke(J),L.blending===Mi&&L.transparent===!1?ct(Hn):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ee=L.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),we(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){E!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),E=L)}function Te(L){L!==Jc?(se(i.CULL_FACE),L!==N&&(L===bl?i.cullFace(i.BACK):L===qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),N=L}function ht(L){L!==G&&(K&&i.lineWidth(L),G=L)}function we(L,fe,J){L?(se(i.POLYGON_OFFSET_FILL),(Y!==fe||j!==J)&&(i.polygonOffset(fe,J),Y=fe,j=J)):Me(i.POLYGON_OFFSET_FILL)}function Xe(L){L?se(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function yt(L){L===void 0&&(L=i.TEXTURE0+ne-1),pe!==L&&(i.activeTexture(L),pe=L)}function dt(L,fe,J){J===void 0&&(pe===null?J=i.TEXTURE0+ne-1:J=pe);let Ee=Ae[J];Ee===void 0&&(Ee={type:void 0,texture:void 0},Ae[J]=Ee),(Ee.type!==L||Ee.texture!==fe)&&(pe!==J&&(i.activeTexture(J),pe=J),i.bindTexture(L,fe||q[L]),Ee.type=L,Ee.texture=fe)}function R(){let L=Ae[pe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(L){et.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function _e(L){rt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),rt.copy(L))}function Pe(L,fe){let J=l.get(fe);J===void 0&&(J=new WeakMap,l.set(fe,J));let Ee=J.get(L);Ee===void 0&&(Ee=i.getUniformBlockIndex(fe,L.name),J.set(L,Ee))}function xe(L,fe){let Ee=l.get(fe).get(L);c.get(fe)!==Ee&&(i.uniformBlockBinding(fe,Ee,L.__bindingPointIndex),c.set(fe,Ee))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},pe=null,Ae={},u={},p=new WeakMap,g=[],A=null,M=!1,v=null,m=null,I=null,P=null,b=null,B=null,D=null,O=new nt(0,0,0),z=0,w=!1,E=null,N=null,G=null,Y=null,j=null,et.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Me,bindFramebuffer:Fe,drawBuffers:Ie,useProgram:Ye,setBlending:ct,setMaterial:Ve,setFlipSided:ke,setCullFace:Te,setLineWidth:ht,setPolygonOffset:we,setScissorTest:Xe,activeTexture:yt,bindTexture:dt,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:De,texImage3D:ue,updateUBOMapping:Pe,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Re,texSubImage2D:te,texSubImage3D:oe,compressedTexSubImage2D:$,compressedTexSubImage3D:Be,scissor:ve,viewport:_e,reset:Ue}}function Qg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,f=new WeakMap,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(R,y){return g?new OffscreenCanvas(R,y):ns("canvas")}function M(R,y,W){let te=1,oe=dt(R);if((oe.width>W||oe.height>W)&&(te=W/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(te*oe.width),Be=Math.floor(te*oe.height);u===void 0&&(u=A($,Be));let de=y?A($,Be):u;return de.width=$,de.height=Be,de.getContext("2d").drawImage(R,0,0,$,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+$+"x"+Be+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function v(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(R,y,W,te,oe=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=y;if(y===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),y===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let Be=oe?Fs:it.getTransfer(te);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=Be===at?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(R,y){let W;return R?y===null||y===hi||y===gs?W=i.DEPTH24_STENCIL8:y===Xt?W=i.DEPTH32F_STENCIL8:y===ms&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===gs?W=i.DEPTH_COMPONENT24:y===Xt?W=i.DEPTH_COMPONENT32F:y===ms&&(W=i.DEPTH_COMPONENT16),W}function B(R,y){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==Mt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function D(R){let y=R.target;y.removeEventListener("dispose",D),z(y),y.isVideoTexture&&f.delete(y)}function O(R){let y=R.target;y.removeEventListener("dispose",O),E(y)}function z(R){let y=n.get(R);if(y.__webglInit===void 0)return;let W=R.source,te=p.get(W);if(te){let oe=te[y.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(R),Object.keys(te).length===0&&p.delete(W)}n.remove(R)}function w(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let W=R.source,te=p.get(W);delete te[y.__cacheKey],o.memory.textures--}function E(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let oe=0;oe<y.__webglFramebuffer[te].length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[te][oe]);else i.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)i.deleteFramebuffer(y.__webglFramebuffer[te]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=R.textures;for(let te=0,oe=W.length;te<oe;te++){let $=n.get(W[te]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(W[te])}n.remove(R)}let N=0;function G(){N=0}function Y(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function j(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function ne(R,y){let W=n.get(R);if(R.isVideoTexture&&Xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,R,y);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function K(R,y){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){q(W,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function ce(R,y){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){q(W,R,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function Z(R,y){let W=n.get(R);if(R.version>0&&W.__version!==R.version){se(W,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let pe={[wi]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Ae={[Wt]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Ce={[wh]:i.NEVER,[Ph]:i.ALWAYS,[bh]:i.LESS,[zl]:i.LEQUAL,[Th]:i.EQUAL,[Rh]:i.GEQUAL,[_h]:i.GREATER,[Ch]:i.NOTEQUAL};function Oe(R,y){if(y.type===Xt&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Mt||y.magFilter===No||y.magFilter===rr||y.magFilter===Vn||y.minFilter===Mt||y.minFilter===No||y.minFilter===rr||y.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,pe[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,pe[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,pe[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ae[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ae[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ce[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Wt||y.minFilter!==rr&&y.minFilter!==Vn||y.type===Xt&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function et(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",D));let te=y.source,oe=p.get(te);oe===void 0&&(oe={},p.set(te,oe));let $=j(y);if($!==R.__cacheKey){oe[$]===void 0&&(oe[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[$].usedTimes++;let Be=oe[R.__cacheKey];Be!==void 0&&(oe[R.__cacheKey].usedTimes--,Be.usedTimes===0&&w(y)),R.__cacheKey=$,R.__webglTexture=oe[$].texture}return W}function rt(R,y,W){return Math.floor(Math.floor(R/W)/y)}function Ke(R,y,W,te){let $=R.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,te,y.data);else{$.sort((ue,ve)=>ue.start-ve.start);let Be=0;for(let ue=1;ue<$.length;ue++){let ve=$[Be],_e=$[ue],Pe=ve.start+ve.count,xe=rt(_e.start,y.width,4),Ue=rt(ve.start,y.width,4);_e.start<=Pe+1&&xe===Ue&&rt(_e.start+_e.count-1,y.width,4)===xe?ve.count=Math.max(ve.count,_e.start+_e.count-ve.start):(++Be,$[Be]=_e)}$.length=Be+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ue=0,ve=$.length;ue<ve;ue++){let _e=$[ue],Pe=Math.floor(_e.start/4),xe=Math.ceil(_e.count/4),Ue=Pe%y.width,L=Math.floor(Pe/y.width),fe=xe,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ue,L,fe,J,W,te,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function q(R,y,W){let te=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=i.TEXTURE_3D);let oe=et(R,y),$=y.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+W);let Be=n.get($);if($.version!==Be.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let de=it.getPrimaries(it.workingColorSpace),Re=y.colorSpace===Xn?null:it.getPrimaries(y.colorSpace),De=y.colorSpace===Xn||de===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ue=M(y.image,!1,s.maxTextureSize);ue=yt(y,ue);let ve=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),Pe=P(y.internalFormat,ve,_e,y.colorSpace,y.isVideoTexture);Oe(te,y);let xe,Ue=y.mipmaps,L=y.isVideoTexture!==!0,fe=Be.__version===void 0||oe===!0,J=$.dataReady,Ee=B(y,ue);if(y.isDepthTexture)Pe=b(y.format===vs,y.type),fe&&(L?t.texStorage2D(i.TEXTURE_2D,1,Pe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ue.width,ue.height,0,ve,_e,null));else if(y.isDataTexture)if(Ue.length>0){L&&fe&&t.texStorage2D(i.TEXTURE_2D,Ee,Pe,Ue[0].width,Ue[0].height);for(let le=0,ie=Ue.length;le<ie;le++)xe=Ue[le],L?J&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,ve,_e,xe.data):t.texImage2D(i.TEXTURE_2D,le,Pe,xe.width,xe.height,0,ve,_e,xe.data);y.generateMipmaps=!1}else L?(fe&&t.texStorage2D(i.TEXTURE_2D,Ee,Pe,ue.width,ue.height),J&&Ke(y,ue,ve,_e)):t.texImage2D(i.TEXTURE_2D,0,Pe,ue.width,ue.height,0,ve,_e,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Pe,Ue[0].width,Ue[0].height,ue.depth);for(let le=0,ie=Ue.length;le<ie;le++)if(xe=Ue[le],y.format!==wt)if(ve!==null)if(L){if(J)if(y.layerUpdates.size>0){let be=Jl(xe.width,xe.height,y.format,y.type);for(let We of y.layerUpdates){let lt=xe.data.subarray(We*be/xe.data.BYTES_PER_ELEMENT,(We+1)*be/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,We,xe.width,xe.height,1,ve,lt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ue.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Pe,xe.width,xe.height,ue.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ue.depth,ve,_e,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Pe,xe.width,xe.height,ue.depth,0,ve,_e,xe.data)}else{L&&fe&&t.texStorage2D(i.TEXTURE_2D,Ee,Pe,Ue[0].width,Ue[0].height);for(let le=0,ie=Ue.length;le<ie;le++)xe=Ue[le],y.format!==wt?ve!==null?L?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Pe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?J&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,ve,_e,xe.data):t.texImage2D(i.TEXTURE_2D,le,Pe,xe.width,xe.height,0,ve,_e,xe.data)}else if(y.isDataArrayTexture)if(L){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Pe,ue.width,ue.height,ue.depth),J)if(y.layerUpdates.size>0){let le=Jl(ue.width,ue.height,y.format,y.type);for(let ie of y.layerUpdates){let be=ue.data.subarray(ie*le/ue.data.BYTES_PER_ELEMENT,(ie+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ue.width,ue.height,1,ve,_e,be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ve,_e,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ue.width,ue.height,ue.depth,0,ve,_e,ue.data);else if(y.isData3DTexture)L?(fe&&t.texStorage3D(i.TEXTURE_3D,Ee,Pe,ue.width,ue.height,ue.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ve,_e,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ue.width,ue.height,ue.depth,0,ve,_e,ue.data);else if(y.isFramebufferTexture){if(fe)if(L)t.texStorage2D(i.TEXTURE_2D,Ee,Pe,ue.width,ue.height);else{let le=ue.width,ie=ue.height;for(let be=0;be<Ee;be++)t.texImage2D(i.TEXTURE_2D,be,Pe,le,ie,0,ve,_e,null),le>>=1,ie>>=1}}else if(Ue.length>0){if(L&&fe){let le=dt(Ue[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Pe,le.width,le.height)}for(let le=0,ie=Ue.length;le<ie;le++)xe=Ue[le],L?J&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve,_e,xe):t.texImage2D(i.TEXTURE_2D,le,Pe,ve,_e,xe);y.generateMipmaps=!1}else if(L){if(fe){let le=dt(ue);t.texStorage2D(i.TEXTURE_2D,Ee,Pe,le.width,le.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,_e,ue)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ve,_e,ue);v(y)&&m(te),Be.__version=$.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function se(R,y,W){if(y.image.length!==6)return;let te=et(R,y),oe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let $=n.get(oe);if(oe.version!==$.__version||te===!0){t.activeTexture(i.TEXTURE0+W);let Be=it.getPrimaries(it.workingColorSpace),de=y.colorSpace===Xn?null:it.getPrimaries(y.colorSpace),Re=y.colorSpace===Xn||Be===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let De=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let ie=0;ie<6;ie++)!De&&!ue?ve[ie]=M(y.image[ie],!0,s.maxCubemapSize):ve[ie]=ue?y.image[ie].image:y.image[ie],ve[ie]=yt(y,ve[ie]);let _e=ve[0],Pe=r.convert(y.format,y.colorSpace),xe=r.convert(y.type),Ue=P(y.internalFormat,Pe,xe,y.colorSpace),L=y.isVideoTexture!==!0,fe=$.__version===void 0||te===!0,J=oe.dataReady,Ee=B(y,_e);Oe(i.TEXTURE_CUBE_MAP,y);let le;if(De){L&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ue,_e.width,_e.height);for(let ie=0;ie<6;ie++){le=ve[ie].mipmaps;for(let be=0;be<le.length;be++){let We=le[be];y.format!==wt?Pe!==null?L?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,We.width,We.height,Pe,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,Ue,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,We.width,We.height,Pe,xe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,Ue,We.width,We.height,0,Pe,xe,We.data)}}}else{if(le=y.mipmaps,L&&fe){le.length>0&&Ee++;let ie=dt(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ue,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ue){L?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ve[ie].width,ve[ie].height,Pe,xe,ve[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ue,ve[ie].width,ve[ie].height,0,Pe,xe,ve[ie].data);for(let be=0;be<le.length;be++){let lt=le[be].image[ie].image;L?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,lt.width,lt.height,Pe,xe,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,Ue,lt.width,lt.height,0,Pe,xe,lt.data)}}else{L?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Pe,xe,ve[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ue,Pe,xe,ve[ie]);for(let be=0;be<le.length;be++){let We=le[be];L?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,Pe,xe,We.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,Ue,Pe,xe,We.image[ie])}}}v(y)&&m(i.TEXTURE_CUBE_MAP),$.__version=oe.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Me(R,y,W,te,oe,$){let Be=r.convert(W.format,W.colorSpace),de=r.convert(W.type),Re=P(W.internalFormat,Be,de,W.colorSpace),De=n.get(y),ue=n.get(W);if(ue.__renderTarget=y,!De.__hasExternalTextures){let ve=Math.max(1,y.width>>$),_e=Math.max(1,y.height>>$);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,$,Re,ve,_e,y.depth,0,Be,de,null):t.texImage2D(oe,$,Re,ve,_e,0,Be,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),we(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,oe,ue.__webglTexture,0,ht(y)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,oe,ue.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(R,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let te=y.depthTexture,oe=te&&te.isDepthTexture?te.type:null,$=b(y.stencilBuffer,oe),Be=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=ht(y);we(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,$,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,R)}else{let te=y.textures;for(let oe=0;oe<te.length;oe++){let $=te[oe],Be=r.convert($.format,$.colorSpace),de=r.convert($.type),Re=P($.internalFormat,Be,de,$.colorSpace),De=ht(y);W&&we(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Re,y.width,y.height):we(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Re,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(y.depthTexture);te.__renderTarget=y,(!te.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ne(y.depthTexture,0);let oe=te.__webglTexture,$=ht(y);if(y.depthTexture.format===ts)we(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(y.depthTexture.format===vs)we(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ye(R){let y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){let oe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),y.__depthDisposeCallback=oe}y.__boundDepthTexture=te}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let te=R.texture.mipmaps;te&&te.length>0?Ie(y.__webglFramebuffer[0],R):Ie(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=i.createRenderbuffer(),Fe(y.__webglDepthbuffer[te],R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,$)}}else{let te=R.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Fe(y.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(R,y,W){let te=n.get(R);y!==void 0&&Me(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ye(R)}function U(R){let y=R.texture,W=n.get(R),te=n.get(y);R.addEventListener("dispose",O);let oe=R.textures,$=R.isWebGLCubeRenderTarget===!0,Be=oe.length>1;if(Be||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=y.version,o.memory.textures++),$){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let Re=0;Re<y.mipmaps.length;Re++)W.__webglFramebuffer[de][Re]=i.createFramebuffer()}else W.__webglFramebuffer[de]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)W.__webglFramebuffer[de]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Be)for(let de=0,Re=oe.length;de<Re;de++){let De=n.get(oe[de]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){let Re=oe[de];W.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[de]);let De=r.convert(Re.format,Re.colorSpace),ue=r.convert(Re.type),ve=P(Re.internalFormat,De,ue,Re.colorSpace,R.isXRRenderTarget===!0),_e=ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ve,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,W.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)Me(W.__webglFramebuffer[de][Re],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else Me(W.__webglFramebuffer[de],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);v(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let de=0,Re=oe.length;de<Re;de++){let De=oe[de],ue=n.get(De),ve=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ue.__webglTexture),Oe(ve,De),Me(W.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+de,ve,0),v(De)&&m(ve)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),Oe(de,y),y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)Me(W.__webglFramebuffer[Re],R,y,i.COLOR_ATTACHMENT0,de,Re);else Me(W.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,de,0);v(y)&&m(de),t.unbindTexture()}R.depthBuffer&&Ye(R)}function ct(R){let y=R.textures;for(let W=0,te=y.length;W<te;W++){let oe=y[W];if(v(oe)){let $=I(R),Be=n.get(oe).__webglTexture;t.bindTexture($,Be),m($),t.unbindTexture()}}}let Ve=[],ke=[];function Te(R){if(R.samples>0){if(we(R)===!1){let y=R.textures,W=R.width,te=R.height,oe=i.COLOR_BUFFER_BIT,$=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(R),de=y.length>1;if(de)for(let De=0;De<y.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let Re=R.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let De=0;De<y.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[De]);let ue=n.get(y[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,oe,i.NEAREST),c===!0&&(Ve.length=0,ke.length=0,Ve.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ve.push($),ke.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let De=0;De<y.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Be.__webglColorRenderbuffer[De]);let ue=n.get(y[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ht(R){return Math.min(s.maxSamples,R.samples)}function we(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Xe(R){let y=o.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function yt(R,y){let W=R.colorSpace,te=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ct&&W!==Xn&&(it.getTransfer(W)===at?(te!==wt||oe!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=G,this.setTexture2D=ne,this.setTexture2DArray=K,this.setTexture3D=ce,this.setTextureCube=Z,this.rebindTextures=xt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=we}function Yg(i,e){function t(n,s=Xn){let r,o=it.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===Dl)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Xt)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===wt)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===ui)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Wn)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===or||n===ar||n===lr||n===cr)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===Jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Qo)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===jo||n===Ko||n===$o||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ua||n===fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:Zg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,p=null,g=null,A=null,M=typeof XRWebGLBinding<"u",v=new rc,m={},I=t.getContextAttributes(),P=null,b=null,B=[],D=[],O=new qe,z=null,w=new It;w.viewport=new mt;let E=new It;E.viewport=new mt;let N=[w,E],G=new bo,Y=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=B[q];return se===void 0&&(se=new ls,B[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=B[q];return se===void 0&&(se=new ls,B[q]=se),se.getGripSpace()},this.getHand=function(q){let se=B[q];return se===void 0&&(se=new ls,B[q]=se),se.getHandSpace()};function ne(q){let se=D.indexOf(q.inputSource);if(se===-1)return;let Me=B[se];Me!==void 0&&(Me.update(q.inputSource,q.frame,l||o),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ce);for(let q=0;q<B.length;q++){let se=D[q];se!==null&&(D[q]=null,B[q].disconnect(se))}Y=null,j=null,v.reset();for(let q in m)delete m[q];e.setRenderTarget(P),g=null,p=null,u=null,s=null,b=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ce),I.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(O),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Fe=null,Ie=null;I.depth&&(Ie=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=I.stencil?vs:ts,Fe=I.stencil?gs:hi);let Ye={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new En(p.textureWidth,p.textureHeight,{format:wt,type:pn,depthTexture:new Ys(p.textureWidth,p.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Me={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new En(g.framebufferWidth,g.framebufferHeight,{format:wt,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ce(q){for(let se=0;se<q.removed.length;se++){let Me=q.removed[se],Fe=D.indexOf(Me);Fe>=0&&(D[Fe]=null,B[Fe].disconnect(Me))}for(let se=0;se<q.added.length;se++){let Me=q.added[se],Fe=D.indexOf(Me);if(Fe===-1){for(let Ye=0;Ye<B.length;Ye++)if(Ye>=D.length){D.push(Me),Fe=Ye;break}else if(D[Ye]===null){D[Ye]=Me,Fe=Ye;break}if(Fe===-1)break}let Ie=B[Fe];Ie&&Ie.connect(Me)}}let Z=new V,pe=new V;function Ae(q,se,Me){Z.setFromMatrixPosition(se.matrixWorld),pe.setFromMatrixPosition(Me.matrixWorld);let Fe=Z.distanceTo(pe),Ie=se.projectionMatrix.elements,Ye=Me.projectionMatrix.elements,xt=Ie[14]/(Ie[10]-1),U=Ie[14]/(Ie[10]+1),ct=(Ie[9]+1)/Ie[5],Ve=(Ie[9]-1)/Ie[5],ke=(Ie[8]-1)/Ie[0],Te=(Ye[8]+1)/Ye[0],ht=xt*ke,we=xt*Te,Xe=Fe/(-ke+Te),yt=Xe*-ke;if(se.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(yt),q.translateZ(Xe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ie[10]===-1)q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let dt=xt+Xe,R=U+Xe,y=ht-yt,W=we+(Fe-yt),te=ct*U/R*dt,oe=Ve*U/R*dt;q.projectionMatrix.makePerspective(y,W,te,oe,dt,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ce(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let se=q.near,Me=q.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),G.near=E.near=w.near=se,G.far=E.far=w.far=Me,(Y!==G.near||j!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Y=G.near,j=G.far),G.layers.mask=q.layers.mask|6,w.layers.mask=G.layers.mask&3,E.layers.mask=G.layers.mask&5;let Fe=q.parent,Ie=G.cameras;Ce(G,Fe);for(let Ye=0;Ye<Ie.length;Ye++)Ce(Ie[Ye],Fe);Ie.length===2?Ae(G,w,E):G.projectionMatrix.copy(w.projectionMatrix),Oe(q,G,Fe)};function Oe(q,se,Me){Me===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=io*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(q){return m[q]};let et=null;function rt(q,se){if(f=se.getViewerPose(l||o),A=se,f!==null){let Me=f.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let Fe=!1;Me.length!==G.cameras.length&&(G.cameras.length=0,Fe=!0);for(let U=0;U<Me.length;U++){let ct=Me[U],Ve=null;if(g!==null)Ve=g.getViewport(ct);else{let Te=u.getViewSubImage(p,ct);Ve=Te.viewport,U===0&&(e.setRenderTargetTextures(b,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(b))}let ke=N[U];ke===void 0&&(ke=new It,ke.layers.enable(U),ke.viewport=new mt,N[U]=ke),ke.matrix.fromArray(ct.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(ct.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),U===0&&(G.matrix.copy(ke.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Fe===!0&&G.cameras.push(ke)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let U=u.getDepthInformation(Me[0]);U&&U.isValid&&U.texture&&v.init(U,s.renderState)}if(Ie&&Ie.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Me.length;U++){let ct=Me[U].camera;if(ct){let Ve=m[ct];Ve||(Ve=new Zs,m[ct]=Ve);let ke=u.getCameraImage(ct);Ve.sourceTexture=ke}}}}for(let Me=0;Me<B.length;Me++){let Fe=D[Me],Ie=B[Me];Fe!==null&&Ie!==void 0&&Ie.update(Fe,se,l||o)}et&&et(q,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),A=null}let Ke=new ru;Ke.setAnimationLoop(rt),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Bi=new fn,Kg=new gt;function $g(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Gl(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,I,P,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),f(v,m)):m.isMeshStandardMaterial?(r(v,m),p(v,m),m.isMeshPhysicalMaterial&&g(v,m,b)):m.isMeshMatcapMaterial?(r(v,m),A(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),M(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?c(v,m,I,P):m.isSpriteMaterial?l(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Ft&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Ft&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let I=e.get(m),P=I.envMap,b=I.envMapRotation;P&&(v.envMap.value=P,Bi.copy(b),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),v.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(Bi)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,I,P){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*I,v.scale.value=P*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function p(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function g(v,m,I){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ft&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=I.texture,v.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function A(v,m){m.matcap&&(v.matcap.value=m.matcap)}function M(v,m){let I=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(I.matrixWorld),v.nearDistance.value=I.shadow.camera.near,v.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,P){let b=P.program;n.uniformBlockBinding(I,b)}function l(I,P){let b=s[I.id];b===void 0&&(A(I),b=f(I),s[I.id]=b,I.addEventListener("dispose",v));let B=P.program;n.updateUBOMapping(I,B);let D=e.render.frame;r[I.id]!==D&&(p(I),r[I.id]=D)}function f(I){let P=u();I.__bindingPointIndex=P;let b=i.createBuffer(),B=I.__size,D=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,B,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,b),b}function u(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(I){let P=s[I.id],b=I.uniforms,B=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let D=0,O=b.length;D<O;D++){let z=Array.isArray(b[D])?b[D]:[b[D]];for(let w=0,E=z.length;w<E;w++){let N=z[w];if(g(N,D,w,B)===!0){let G=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],j=0;for(let ne=0;ne<Y.length;ne++){let K=Y[ne],ce=M(K);typeof K=="number"||typeof K=="boolean"?(N.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,G+j,N.__data)):K.isMatrix3?(N.__data[0]=K.elements[0],N.__data[1]=K.elements[1],N.__data[2]=K.elements[2],N.__data[3]=0,N.__data[4]=K.elements[3],N.__data[5]=K.elements[4],N.__data[6]=K.elements[5],N.__data[7]=0,N.__data[8]=K.elements[6],N.__data[9]=K.elements[7],N.__data[10]=K.elements[8],N.__data[11]=0):(K.toArray(N.__data,j),j+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(I,P,b,B){let D=I.value,O=P+"_"+b;if(B[O]===void 0)return typeof D=="number"||typeof D=="boolean"?B[O]=D:B[O]=D.clone(),!0;{let z=B[O];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return B[O]=D,!0}else if(z.equals(D)===!1)return z.copy(D),!0}return!1}function A(I){let P=I.uniforms,b=0,B=16;for(let O=0,z=P.length;O<z;O++){let w=Array.isArray(P[O])?P[O]:[P[O]];for(let E=0,N=w.length;E<N;E++){let G=w[E],Y=Array.isArray(G.value)?G.value:[G.value];for(let j=0,ne=Y.length;j<ne;j++){let K=Y[j],ce=M(K),Z=b%B,pe=Z%ce.boundary,Ae=Z+pe;b+=pe,Ae!==0&&B-Ae<ce.storage&&(b+=B-Ae),G.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=ce.storage}}}let D=b%B;return D>0&&(b+=B-D),I.__size=b,I.__cache={},this}function M(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function v(I){let P=I.target;P.removeEventListener("dispose",v);let b=o.indexOf(P.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Aa=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let A=new Uint32Array(4),M=new Int32Array(4),v=null,m=null,I=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,B=!1;this._outputColorSpace=Lt;let D=0,O=0,z=null,w=-1,E=null,N=new mt,G=new mt,Y=null,j=new nt(0),ne=0,K=t.width,ce=t.height,Z=1,pe=null,Ae=null,Ce=new mt(0,0,K,ce),Oe=new mt(0,0,K,ce),et=!1,rt=new hs,Ke=!1,q=!1,se=new gt,Me=new V,Fe=new mt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function xt(){return z===null?Z:1}let U=n;function ct(h,x){return t.getContext(h,x)}try{let h={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){let x="webgl2";if(U=ct(x,h),U===null)throw ct(x)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw console.error("THREE.WebGLRenderer: "+h.message),h}let Ve,ke,Te,ht,we,Xe,yt,dt,R,y,W,te,oe,$,Be,de,Re,De,ue,ve,_e,Pe,xe,Ue;function L(){Ve=new xm(U),Ve.init(),Pe=new Yg(U,Ve),ke=new um(U,Ve,e,Pe),Te=new qg(U,Ve),ke.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),ht=new Sm(U),we=new Ug,Xe=new Qg(U,Ve,Te,we,ke,Pe,ht),yt=new dm(b),dt=new vm(b),R=new _f(U),xe=new cm(U,R),y=new ym(U,R,ht,xe),W=new Em(U,y,R,ht),ue=new Mm(U,ke,Xe),de=new fm(we),te=new Dg(b,yt,dt,Ve,ke,xe,de),oe=new $g(b,we),$=new Ng,Be=new Gg(Ve),De=new lm(b,yt,dt,Te,W,g,c),Re=new Xg(b,W,ke),Ue=new e0(U,ht,ke,Te),ve=new hm(U,Ve,ht),_e=new Am(U,Ve,ht),ht.programs=te.programs,b.capabilities=ke,b.extensions=Ve,b.properties=we,b.renderLists=$,b.shadowMap=Re,b.state=Te,b.info=ht}L();let fe=new oc(b,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let h=Ve.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){let h=Ve.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(h){h!==void 0&&(Z=h,this.setSize(K,ce,!1))},this.getSize=function(h){return h.set(K,ce)},this.setSize=function(h,x,S=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=h,ce=x,t.width=Math.floor(h*Z),t.height=Math.floor(x*Z),S===!0&&(t.style.width=h+"px",t.style.height=x+"px"),this.setViewport(0,0,h,x)},this.getDrawingBufferSize=function(h){return h.set(K*Z,ce*Z).floor()},this.setDrawingBufferSize=function(h,x,S){K=h,ce=x,Z=S,t.width=Math.floor(h*S),t.height=Math.floor(x*S),this.setViewport(0,0,h,x)},this.getCurrentViewport=function(h){return h.copy(N)},this.getViewport=function(h){return h.copy(Ce)},this.setViewport=function(h,x,S,_){h.isVector4?Ce.set(h.x,h.y,h.z,h.w):Ce.set(h,x,S,_),Te.viewport(N.copy(Ce).multiplyScalar(Z).round())},this.getScissor=function(h){return h.copy(Oe)},this.setScissor=function(h,x,S,_){h.isVector4?Oe.set(h.x,h.y,h.z,h.w):Oe.set(h,x,S,_),Te.scissor(G.copy(Oe).multiplyScalar(Z).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(h){Te.setScissorTest(et=h)},this.setOpaqueSort=function(h){pe=h},this.setTransparentSort=function(h){Ae=h},this.getClearColor=function(h){return h.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(h=!0,x=!0,S=!0){let _=0;if(h){let C=!1;if(z!==null){let T=z.texture.format;C=T===Go||T===Ho||T===ko}if(C){let T=z.texture.type,H=T===pn||T===hi||T===ms||T===gs||T===Fo||T===zo,k=De.getClearColor(),F=De.getClearAlpha(),X=k.r,ee=k.g,Q=k.b;H?(A[0]=X,A[1]=ee,A[2]=Q,A[3]=F,U.clearBufferuiv(U.COLOR,0,A)):(M[0]=X,M[1]=ee,M[2]=Q,M[3]=F,U.clearBufferiv(U.COLOR,0,M))}else _|=U.COLOR_BUFFER_BIT}x&&(_|=U.DEPTH_BUFFER_BIT),S&&(_|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(_)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",le,!1),De.dispose(),$.dispose(),Be.dispose(),we.dispose(),yt.dispose(),dt.dispose(),W.dispose(),xe.dispose(),Ue.dispose(),te.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",jt),fe.removeEventListener("sessionend",Ar),_n.stop()};function J(h){h.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let h=ht.autoReset,x=Re.enabled,S=Re.autoUpdate,_=Re.needsUpdate,C=Re.type;L(),ht.autoReset=h,Re.enabled=x,Re.autoUpdate=S,Re.needsUpdate=_,Re.type=C}function le(h){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function ie(h){let x=h.target;x.removeEventListener("dispose",ie),be(x)}function be(h){We(h),we.remove(h)}function We(h){let x=we.get(h).programs;x!==void 0&&(x.forEach(function(S){te.releaseProgram(S)}),h.isShaderMaterial&&te.releaseShaderCache(h))}this.renderBufferDirect=function(h,x,S,_,C,T){x===null&&(x=Ie);let H=C.isMesh&&C.matrixWorld.determinant()<0,k=Tr(h,x,S,_,C);Te.setMaterial(_,H);let F=S.index,X=1;if(_.wireframe===!0){if(F=y.getWireframeAttribute(S),F===void 0)return;X=2}let ee=S.drawRange,Q=S.attributes.position,re=ee.start*X,me=(ee.start+ee.count)*X;T!==null&&(re=Math.max(re,T.start*X),me=Math.min(me,(T.start+T.count)*X)),F!==null?(re=Math.max(re,0),me=Math.min(me,F.count)):Q!=null&&(re=Math.max(re,0),me=Math.min(me,Q.count));let ae=me-re;if(ae<0||ae===1/0)return;xe.setup(C,_,k,S,F);let he,ye=ve;if(F!==null&&(he=R.get(F),ye=_e,ye.setIndex(he)),C.isMesh)_.wireframe===!0?(Te.setLineWidth(_.wireframeLinewidth*xt()),ye.setMode(U.LINES)):ye.setMode(U.TRIANGLES);else if(C.isLine){let ge=_.linewidth;ge===void 0&&(ge=1),Te.setLineWidth(ge*xt()),C.isLineSegments?ye.setMode(U.LINES):C.isLineLoop?ye.setMode(U.LINE_LOOP):ye.setMode(U.LINE_STRIP)}else C.isPoints?ye.setMode(U.POINTS):C.isSprite&&ye.setMode(U.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))ye.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let ge=C._multiDrawStarts,Ne=C._multiDrawCounts,Le=C._multiDrawCount,Je=F?R.get(F).bytesPerElement:1,ze=we.get(_).currentProgram.getUniforms();for(let tt=0;tt<Le;tt++)ze.setValue(U,"_gl_DrawID",tt),ye.render(ge[tt]/Je,Ne[tt])}else if(C.isInstancedMesh)ye.renderInstances(re,ae,C.count);else if(S.isInstancedBufferGeometry){let ge=S._maxInstanceCount!==void 0?S._maxInstanceCount:1/0,Ne=Math.min(S.instanceCount,ge);ye.renderInstances(re,ae,Ne)}else ye.render(re,ae)};function lt(h,x,S){h.transparent===!0&&h.side===en&&h.forceSinglePass===!1?(h.side=Ft,h.needsUpdate=!0,Oi(h,x,S),h.side=Fn,h.needsUpdate=!0,Oi(h,x,S),h.side=en):Oi(h,x,S)}this.compile=function(h,x,S=null){S===null&&(S=h),m=Be.get(S),m.init(x),P.push(m),S.traverseVisible(function(C){C.isLight&&C.layers.test(x.layers)&&(m.pushLight(C),C.castShadow&&m.pushShadow(C))}),h!==S&&h.traverseVisible(function(C){C.isLight&&C.layers.test(x.layers)&&(m.pushLight(C),C.castShadow&&m.pushShadow(C))}),m.setupLights();let _=new Set;return h.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let T=C.material;if(T)if(Array.isArray(T))for(let H=0;H<T.length;H++){let k=T[H];lt(k,S,C),_.add(k)}else lt(T,S,C),_.add(T)}),m=P.pop(),_},this.compileAsync=function(h,x,S=null){let _=this.compile(h,x,S);return new Promise(C=>{function T(){if(_.forEach(function(H){we.get(H).currentProgram.isReady()&&_.delete(H)}),_.size===0){C(h);return}setTimeout(T,10)}Ve.get("KHR_parallel_shader_compile")!==null?T():setTimeout(T,10)})};let st=null;function on(h){st&&st(h)}function jt(){_n.stop()}function Ar(){_n.start()}let _n=new ru;_n.setAnimationLoop(on),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(h){st=h,fe.setAnimationLoop(h),h===null?_n.stop():_n.start()},fe.addEventListener("sessionstart",jt),fe.addEventListener("sessionend",Ar),this.render=function(h,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(x),x=fe.getCamera()),h.isScene===!0&&h.onBeforeRender(b,h,x,z),m=Be.get(h,P.length),m.init(x),P.push(m),se.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),rt.setFromProjectionMatrix(se,hn,x.reversedDepth),q=this.localClippingEnabled,Ke=de.init(this.clippingPlanes,q),v=$.get(h,I.length),v.init(),I.push(v),fe.enabled===!0&&fe.isPresenting===!0){let T=b.xr.getDepthSensingMesh();T!==null&&Ps(T,x,-1/0,b.sortObjects)}Ps(h,x,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(pe,Ae),Ye=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ye&&De.addToRenderList(v,h),this.info.render.frame++,Ke===!0&&de.beginShadows();let S=m.state.shadowsArray;Re.render(S,h,x),Ke===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let _=v.opaque,C=v.transmissive;if(m.setupLights(),x.isArrayCamera){let T=x.cameras;if(C.length>0)for(let H=0,k=T.length;H<k;H++){let F=T[H];Mr(_,C,h,F)}Ye&&De.render(h);for(let H=0,k=T.length;H<k;H++){let F=T[H];Sr(v,h,F,F.viewport)}}else C.length>0&&Mr(_,C,h,x),Ye&&De.render(h),Sr(v,h,x);z!==null&&O===0&&(Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),h.isScene===!0&&h.onAfterRender(b,h,x),xe.resetDefaultState(),w=-1,E=null,P.pop(),P.length>0?(m=P[P.length-1],Ke===!0&&de.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?v=I[I.length-1]:v=null};function Ps(h,x,S,_){if(h.visible===!1)return;if(h.layers.test(x.layers)){if(h.isGroup)S=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(x);else if(h.isLight)m.pushLight(h),h.castShadow&&m.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||rt.intersectsSprite(h)){_&&Fe.setFromMatrixPosition(h.matrixWorld).applyMatrix4(se);let H=W.update(h),k=h.material;k.visible&&v.push(h,H,k,S,Fe.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||rt.intersectsObject(h))){let H=W.update(h),k=h.material;if(_&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Fe.copy(h.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),Fe.copy(H.boundingSphere.center)),Fe.applyMatrix4(h.matrixWorld).applyMatrix4(se)),Array.isArray(k)){let F=H.groups;for(let X=0,ee=F.length;X<ee;X++){let Q=F[X],re=k[Q.materialIndex];re&&re.visible&&v.push(h,H,re,S,Fe.z,Q)}}else k.visible&&v.push(h,H,k,S,Fe.z,null)}}let T=h.children;for(let H=0,k=T.length;H<k;H++)Ps(T[H],x,S,_)}function Sr(h,x,S,_){let C=h.opaque,T=h.transmissive,H=h.transparent;m.setupLightsView(S),Ke===!0&&de.setGlobalState(b.clippingPlanes,S),_&&Te.viewport(N.copy(_)),C.length>0&&pi(C,x,S),T.length>0&&pi(T,x,S),H.length>0&&pi(H,x,S),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Mr(h,x,S,_){if((S.isScene===!0?S.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_.id]===void 0&&(m.state.transmissionRenderTarget[_.id]=new En(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?mn:pn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let T=m.state.transmissionRenderTarget[_.id],H=_.viewport||N;T.setSize(H.z*b.transmissionResolutionScale,H.w*b.transmissionResolutionScale);let k=b.getRenderTarget(),F=b.getActiveCubeFace(),X=b.getActiveMipmapLevel();b.setRenderTarget(T),b.getClearColor(j),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),Ye&&De.render(S);let ee=b.toneMapping;b.toneMapping=Gn;let Q=_.viewport;if(_.viewport!==void 0&&(_.viewport=void 0),m.setupLightsView(_),Ke===!0&&de.setGlobalState(b.clippingPlanes,_),pi(h,S,_),Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let me=0,ae=x.length;me<ae;me++){let he=x[me],ye=he.object,ge=he.geometry,Ne=he.material,Le=he.group;if(Ne.side===en&&ye.layers.test(_.layers)){let Je=Ne.side;Ne.side=Ft,Ne.needsUpdate=!0,Er(ye,S,_,ge,Ne,Le),Ne.side=Je,Ne.needsUpdate=!0,re=!0}}re===!0&&(Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T))}b.setRenderTarget(k,F,X),b.setClearColor(j,ne),Q!==void 0&&(_.viewport=Q),b.toneMapping=ee}function pi(h,x,S){let _=x.isScene===!0?x.overrideMaterial:null;for(let C=0,T=h.length;C<T;C++){let H=h[C],k=H.object,F=H.geometry,X=H.group,ee=H.material;ee.allowOverride===!0&&_!==null&&(ee=_),k.layers.test(S.layers)&&Er(k,x,S,F,ee,X)}}function Er(h,x,S,_,C,T){h.onBeforeRender(b,x,S,_,C,T),h.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),C.onBeforeRender(b,x,S,_,h,T),C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=Ft,C.needsUpdate=!0,b.renderBufferDirect(S,x,_,C,h,T),C.side=Fn,C.needsUpdate=!0,b.renderBufferDirect(S,x,_,C,h,T),C.side=en):b.renderBufferDirect(S,x,_,C,h,T),h.onAfterRender(b,x,S,_,C,T)}function Oi(h,x,S){x.isScene!==!0&&(x=Ie);let _=we.get(h),C=m.state.lights,T=m.state.shadowsArray,H=C.state.version,k=te.getParameters(h,C.state,T,x,S),F=te.getProgramCacheKey(k),X=_.programs;_.environment=h.isMeshStandardMaterial?x.environment:null,_.fog=x.fog,_.envMap=(h.isMeshStandardMaterial?dt:yt).get(h.envMap||_.environment),_.envMapRotation=_.environment!==null&&h.envMap===null?x.environmentRotation:h.envMapRotation,X===void 0&&(h.addEventListener("dispose",ie),X=new Map,_.programs=X);let ee=X.get(F);if(ee!==void 0){if(_.currentProgram===ee&&_.lightsStateVersion===H)return br(h,k),ee}else k.uniforms=te.getUniforms(h),h.onBeforeCompile(k,b),ee=te.acquireProgram(k,F),X.set(F,ee),_.uniforms=k.uniforms;let Q=_.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Q.clippingPlanes=de.uniform),br(h,k),_.needsLights=La(h),_.lightsStateVersion=H,_.needsLights&&(Q.ambientLightColor.value=C.state.ambient,Q.lightProbe.value=C.state.probe,Q.directionalLights.value=C.state.directional,Q.directionalLightShadows.value=C.state.directionalShadow,Q.spotLights.value=C.state.spot,Q.spotLightShadows.value=C.state.spotShadow,Q.rectAreaLights.value=C.state.rectArea,Q.ltc_1.value=C.state.rectAreaLTC1,Q.ltc_2.value=C.state.rectAreaLTC2,Q.pointLights.value=C.state.point,Q.pointLightShadows.value=C.state.pointShadow,Q.hemisphereLights.value=C.state.hemi,Q.directionalShadowMap.value=C.state.directionalShadowMap,Q.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Q.spotShadowMap.value=C.state.spotShadowMap,Q.spotLightMatrix.value=C.state.spotLightMatrix,Q.spotLightMap.value=C.state.spotLightMap,Q.pointShadowMap.value=C.state.pointShadowMap,Q.pointShadowMatrix.value=C.state.pointShadowMatrix),_.currentProgram=ee,_.uniformsList=null,ee}function wr(h){if(h.uniformsList===null){let x=h.currentProgram.getUniforms();h.uniformsList=As.seqWithValue(x.seq,h.uniforms)}return h.uniformsList}function br(h,x){let S=we.get(h);S.outputColorSpace=x.outputColorSpace,S.batching=x.batching,S.batchingColor=x.batchingColor,S.instancing=x.instancing,S.instancingColor=x.instancingColor,S.instancingMorph=x.instancingMorph,S.skinning=x.skinning,S.morphTargets=x.morphTargets,S.morphNormals=x.morphNormals,S.morphColors=x.morphColors,S.morphTargetsCount=x.morphTargetsCount,S.numClippingPlanes=x.numClippingPlanes,S.numIntersection=x.numClipIntersection,S.vertexAlphas=x.vertexAlphas,S.vertexTangents=x.vertexTangents,S.toneMapping=x.toneMapping}function Tr(h,x,S,_,C){x.isScene!==!0&&(x=Ie),Xe.resetTextureUnits();let T=x.fog,H=_.isMeshStandardMaterial?x.environment:null,k=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ct,F=(_.isMeshStandardMaterial?dt:yt).get(_.envMap||H),X=_.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,ee=!!S.attributes.tangent&&(!!_.normalMap||_.anisotropy>0),Q=!!S.morphAttributes.position,re=!!S.morphAttributes.normal,me=!!S.morphAttributes.color,ae=Gn;_.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ae=b.toneMapping);let he=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ye=he!==void 0?he.length:0,ge=we.get(_),Ne=m.state.lights;if(Ke===!0&&(q===!0||h!==E)){let ut=h===E&&_.id===w;de.setState(_,h,ut)}let Le=!1;_.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Ne.state.version||ge.outputColorSpace!==k||C.isBatchedMesh&&ge.batching===!1||!C.isBatchedMesh&&ge.batching===!0||C.isBatchedMesh&&ge.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&ge.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&ge.instancing===!1||!C.isInstancedMesh&&ge.instancing===!0||C.isSkinnedMesh&&ge.skinning===!1||!C.isSkinnedMesh&&ge.skinning===!0||C.isInstancedMesh&&ge.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&ge.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&ge.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&ge.instancingMorph===!1&&C.morphTexture!==null||ge.envMap!==F||_.fog===!0&&ge.fog!==T||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==de.numPlanes||ge.numIntersection!==de.numIntersection)||ge.vertexAlphas!==X||ge.vertexTangents!==ee||ge.morphTargets!==Q||ge.morphNormals!==re||ge.morphColors!==me||ge.toneMapping!==ae||ge.morphTargetsCount!==ye)&&(Le=!0):(Le=!0,ge.__version=_.version);let Je=ge.currentProgram;Le===!0&&(Je=Oi(_,x,C));let ze=!1,tt=!1,pt=!1,He=Je.getUniforms(),Ge=ge.uniforms;if(Te.useProgram(Je.program)&&(ze=!0,tt=!0,pt=!0),_.id!==w&&(w=_.id,tt=!0),ze||E!==h){Te.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),He.setValue(U,"projectionMatrix",h.projectionMatrix),He.setValue(U,"viewMatrix",h.matrixWorldInverse);let At=He.map.cameraPosition;At!==void 0&&At.setValue(U,Me.setFromMatrixPosition(h.matrixWorld)),ke.logarithmicDepthBuffer&&He.setValue(U,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(_.isMeshPhongMaterial||_.isMeshToonMaterial||_.isMeshLambertMaterial||_.isMeshBasicMaterial||_.isMeshStandardMaterial||_.isShaderMaterial)&&He.setValue(U,"isOrthographic",h.isOrthographicCamera===!0),E!==h&&(E=h,tt=!0,pt=!0)}if(C.isSkinnedMesh){He.setOptional(U,C,"bindMatrix"),He.setOptional(U,C,"bindMatrixInverse");let ut=C.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),He.setValue(U,"boneTexture",ut.boneTexture,Xe))}C.isBatchedMesh&&(He.setOptional(U,C,"batchingTexture"),He.setValue(U,"batchingTexture",C._matricesTexture,Xe),He.setOptional(U,C,"batchingIdTexture"),He.setValue(U,"batchingIdTexture",C._indirectTexture,Xe),He.setOptional(U,C,"batchingColorTexture"),C._colorsTexture!==null&&He.setValue(U,"batchingColorTexture",C._colorsTexture,Xe));let $e=S.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&ue.update(C,S,Je),(tt||ge.receiveShadow!==C.receiveShadow)&&(ge.receiveShadow=C.receiveShadow,He.setValue(U,"receiveShadow",C.receiveShadow)),_.isMeshGouraudMaterial&&_.envMap!==null&&(Ge.envMap.value=F,Ge.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1),_.isMeshStandardMaterial&&_.envMap===null&&x.environment!==null&&(Ge.envMapIntensity.value=x.environmentIntensity),tt&&(He.setValue(U,"toneMappingExposure",b.toneMappingExposure),ge.needsLights&&_r(Ge,pt),T&&_.fog===!0&&oe.refreshFogUniforms(Ge,T),oe.refreshMaterialUniforms(Ge,_,Z,ce,m.state.transmissionRenderTarget[h.id]),As.upload(U,wr(ge),Ge,Xe)),_.isShaderMaterial&&_.uniformsNeedUpdate===!0&&(As.upload(U,wr(ge),Ge,Xe),_.uniformsNeedUpdate=!1),_.isSpriteMaterial&&He.setValue(U,"center",C.center),He.setValue(U,"modelViewMatrix",C.modelViewMatrix),He.setValue(U,"normalMatrix",C.normalMatrix),He.setValue(U,"modelMatrix",C.matrixWorld),_.isShaderMaterial||_.isRawShaderMaterial){let ut=_.uniformsGroups;for(let At=0,Ht=ut.length;At<Ht;At++){let Kt=ut[At];Ue.update(Kt,Je),Ue.bind(Kt,Je)}}return Je}function _r(h,x){h.ambientLightColor.needsUpdate=x,h.lightProbe.needsUpdate=x,h.directionalLights.needsUpdate=x,h.directionalLightShadows.needsUpdate=x,h.pointLights.needsUpdate=x,h.pointLightShadows.needsUpdate=x,h.spotLights.needsUpdate=x,h.spotLightShadows.needsUpdate=x,h.rectAreaLights.needsUpdate=x,h.hemisphereLights.needsUpdate=x}function La(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(h,x,S){let _=we.get(h);_.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,_.__autoAllocateDepthBuffer===!1&&(_.__useRenderToTexture=!1),we.get(h.texture).__webglTexture=x,we.get(h.depthTexture).__webglTexture=_.__autoAllocateDepthBuffer?void 0:S,_.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,x){let S=we.get(h);S.__webglFramebuffer=x,S.__useDefaultFramebuffer=x===void 0};let Cn=U.createFramebuffer();this.setRenderTarget=function(h,x=0,S=0){z=h,D=x,O=S;let _=!0,C=null,T=!1,H=!1;if(h){let F=we.get(h);if(F.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),_=!1;else if(F.__webglFramebuffer===void 0)Xe.setupRenderTarget(h);else if(F.__hasExternalTextures)Xe.rebindTextures(h,we.get(h.texture).__webglTexture,we.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let Q=h.depthTexture;if(F.__boundDepthTexture!==Q){if(Q!==null&&we.has(Q)&&(h.width!==Q.image.width||h.height!==Q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(h)}}let X=h.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(H=!0);let ee=we.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(ee[x])?C=ee[x][S]:C=ee[x],T=!0):h.samples>0&&Xe.useMultisampledRTT(h)===!1?C=we.get(h).__webglMultisampledFramebuffer:Array.isArray(ee)?C=ee[S]:C=ee,N.copy(h.viewport),G.copy(h.scissor),Y=h.scissorTest}else N.copy(Ce).multiplyScalar(Z).floor(),G.copy(Oe).multiplyScalar(Z).floor(),Y=et;if(S!==0&&(C=Cn),Te.bindFramebuffer(U.FRAMEBUFFER,C)&&_&&Te.drawBuffers(h,C),Te.viewport(N),Te.scissor(G),Te.setScissorTest(Y),T){let F=we.get(h.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+x,F.__webglTexture,S)}else if(H){let F=x;for(let X=0;X<h.textures.length;X++){let ee=we.get(h.textures[X]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+X,ee.__webglTexture,S,F)}}else if(h!==null&&S!==0){let F=we.get(h.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,F.__webglTexture,S)}w=-1},this.readRenderTargetPixels=function(h,x,S,_,C,T,H,k=0){if(!(h&&h.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F=we.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&H!==void 0&&(F=F[H]),F){Te.bindFramebuffer(U.FRAMEBUFFER,F);try{let X=h.textures[k],ee=X.format,Q=X.type;if(!ke.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=h.width-_&&S>=0&&S<=h.height-C&&(h.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+k),U.readPixels(x,S,_,C,Pe.convert(ee),Pe.convert(Q),T))}finally{let X=z!==null?we.get(z).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(h,x,S,_,C,T,H,k=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F=we.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&H!==void 0&&(F=F[H]),F)if(x>=0&&x<=h.width-_&&S>=0&&S<=h.height-C){Te.bindFramebuffer(U.FRAMEBUFFER,F);let X=h.textures[k],ee=X.format,Q=X.type;if(!ke.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,T.byteLength,U.STREAM_READ),h.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+k),U.readPixels(x,S,_,C,Pe.convert(ee),Pe.convert(Q),0);let me=z!==null?we.get(z).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,me);let ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bh(U,ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,T),U.deleteBuffer(re),U.deleteSync(ae),T}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,x=null,S=0){let _=Math.pow(2,-S),C=Math.floor(h.image.width*_),T=Math.floor(h.image.height*_),H=x!==null?x.x:0,k=x!==null?x.y:0;Xe.setTexture2D(h,0),U.copyTexSubImage2D(U.TEXTURE_2D,S,0,0,H,k,C,T),Te.unbindTexture()};let An=U.createFramebuffer(),d=U.createFramebuffer();this.copyTextureToTexture=function(h,x,S=null,_=null,C=0,T=null){T===null&&(C!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),T=C,C=0):T=0);let H,k,F,X,ee,Q,re,me,ae,he=h.isCompressedTexture?h.mipmaps[T]:h.image;if(S!==null)H=S.max.x-S.min.x,k=S.max.y-S.min.y,F=S.isBox3?S.max.z-S.min.z:1,X=S.min.x,ee=S.min.y,Q=S.isBox3?S.min.z:0;else{let $e=Math.pow(2,-C);H=Math.floor(he.width*$e),k=Math.floor(he.height*$e),h.isDataArrayTexture?F=he.depth:h.isData3DTexture?F=Math.floor(he.depth*$e):F=1,X=0,ee=0,Q=0}_!==null?(re=_.x,me=_.y,ae=_.z):(re=0,me=0,ae=0);let ye=Pe.convert(x.format),ge=Pe.convert(x.type),Ne;x.isData3DTexture?(Xe.setTexture3D(x,0),Ne=U.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(Xe.setTexture2DArray(x,0),Ne=U.TEXTURE_2D_ARRAY):(Xe.setTexture2D(x,0),Ne=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,x.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,x.unpackAlignment);let Le=U.getParameter(U.UNPACK_ROW_LENGTH),Je=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ze=U.getParameter(U.UNPACK_SKIP_PIXELS),tt=U.getParameter(U.UNPACK_SKIP_ROWS),pt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,he.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,X),U.pixelStorei(U.UNPACK_SKIP_ROWS,ee),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Q);let He=h.isDataArrayTexture||h.isData3DTexture,Ge=x.isDataArrayTexture||x.isData3DTexture;if(h.isDepthTexture){let $e=we.get(h),ut=we.get(x),At=we.get($e.__renderTarget),Ht=we.get(ut.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,At.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Kt=0;Kt<F;Kt++)He&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(h).__webglTexture,C,Q+Kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(x).__webglTexture,T,ae+Kt)),U.blitFramebuffer(X,ee,H,k,re,me,H,k,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(C!==0||h.isRenderTargetTexture||we.has(h)){let $e=we.get(h),ut=we.get(x);Te.bindFramebuffer(U.READ_FRAMEBUFFER,An),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,d);for(let At=0;At<F;At++)He?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.__webglTexture,C,Q+At):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$e.__webglTexture,C),Ge?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.__webglTexture,T,ae+At):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,T),C!==0?U.blitFramebuffer(X,ee,H,k,re,me,H,k,U.COLOR_BUFFER_BIT,U.NEAREST):Ge?U.copyTexSubImage3D(Ne,T,re,me,ae+At,X,ee,H,k):U.copyTexSubImage2D(Ne,T,re,me,X,ee,H,k);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ge?h.isDataTexture||h.isData3DTexture?U.texSubImage3D(Ne,T,re,me,ae,H,k,F,ye,ge,he.data):x.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,T,re,me,ae,H,k,F,ye,he.data):U.texSubImage3D(Ne,T,re,me,ae,H,k,F,ye,ge,he):h.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,T,re,me,H,k,ye,ge,he.data):h.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,T,re,me,he.width,he.height,ye,he.data):U.texSubImage2D(U.TEXTURE_2D,T,re,me,H,k,ye,ge,he);U.pixelStorei(U.UNPACK_ROW_LENGTH,Le),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Je),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,tt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,pt),T===0&&x.generateMipmaps&&U.generateMipmap(Ne),Te.unbindTexture()},this.initRenderTarget=function(h){we.get(h).__webglFramebuffer===void 0&&Xe.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?Xe.setTextureCube(h,0):h.isData3DTexture?Xe.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?Xe.setTexture2DArray(h,0):Xe.setTexture2D(h,0),Te.unbindTexture()},this.resetState=function(){D=0,O=0,z=null,Te.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var tn=Uint8Array,Es=Uint16Array,n0=Int32Array,hu=new tn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),uu=new tn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),i0=new tn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fu=function(i,e){for(var t=new Es(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new n0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},du=fu(hu,2),pu=du.b,s0=du.r;pu[28]=258,s0[258]=28;var mu=fu(uu,0),r0=mu.b,Qy=mu.r,hc=new Es(32768);for(ot=0;ot<32768;++ot)Jn=(ot&43690)>>1|(ot&21845)<<1,Jn=(Jn&52428)>>2|(Jn&13107)<<2,Jn=(Jn&61680)>>4|(Jn&3855)<<4,hc[ot]=((Jn&65280)>>8|(Jn&255)<<8)>>1;var Jn,ot,fr=(function(i,e,t){for(var n=i.length,s=0,r=new Es(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Es(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Es(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=e-i[s],u=o[i[s]-1]++<<f,p=u|(1<<f)-1;u<=p;++u)a[hc[u]>>c]=l}else for(a=new Es(n),s=0;s<n;++s)i[s]&&(a[s]=hc[o[i[s]-1]++]>>15-i[s]);return a}),dr=new tn(288);for(ot=0;ot<144;++ot)dr[ot]=8;var ot;for(ot=144;ot<256;++ot)dr[ot]=9;var ot;for(ot=256;ot<280;++ot)dr[ot]=7;var ot;for(ot=280;ot<288;++ot)dr[ot]=8;var ot,gu=new tn(32);for(ot=0;ot<32;++ot)gu[ot]=5;var ot;var o0=fr(dr,9,1);var a0=fr(gu,5,1),lc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},gn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},cc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},l0=function(i){return(i+7)/8|0},c0=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new tn(i.subarray(e,t))};var h0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],vn=function(i,e,t){var n=new Error(e||h0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,vn),!t)throw n;return n},u0=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new tn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new tn(s*3));var l=function(Ye){var xt=t.length;if(Ye>xt){var U=new tn(Math.max(xt*2,Ye));U.set(t),t=U}},f=e.f||0,u=e.p||0,p=e.b||0,g=e.l,A=e.d,M=e.m,v=e.n,m=s*8;do{if(!g){f=gn(i,u,1);var I=gn(i,u+1,3);if(u+=3,I)if(I==1)g=o0,A=a0,M=9,v=5;else if(I==2){var D=gn(i,u,31)+257,O=gn(i,u+10,15)+4,z=D+gn(i,u+5,31)+1;u+=14;for(var w=new tn(z),E=new tn(19),N=0;N<O;++N)E[i0[N]]=gn(i,u+N*3,7);u+=O*3;for(var G=lc(E),Y=(1<<G)-1,j=fr(E,G,1),N=0;N<z;){var ne=j[gn(i,u,Y)];u+=ne&15;var P=ne>>4;if(P<16)w[N++]=P;else{var K=0,ce=0;for(P==16?(ce=3+gn(i,u,3),u+=2,K=w[N-1]):P==17?(ce=3+gn(i,u,7),u+=3):P==18&&(ce=11+gn(i,u,127),u+=7);ce--;)w[N++]=K}}var Z=w.subarray(0,D),pe=w.subarray(D);M=lc(Z),v=lc(pe),g=fr(Z,M,1),A=fr(pe,v,1)}else vn(1);else{var P=l0(u)+4,b=i[P-4]|i[P-3]<<8,B=P+b;if(B>s){c&&vn(0);break}a&&l(p+b),t.set(i.subarray(P,B),p),e.b=p+=b,e.p=u=B*8,e.f=f;continue}if(u>m){c&&vn(0);break}}a&&l(p+131072);for(var Ae=(1<<M)-1,Ce=(1<<v)-1,Oe=u;;Oe=u){var K=g[cc(i,u)&Ae],et=K>>4;if(u+=K&15,u>m){c&&vn(0);break}if(K||vn(2),et<256)t[p++]=et;else if(et==256){Oe=u,g=null;break}else{var rt=et-254;if(et>264){var N=et-257,Ke=hu[N];rt=gn(i,u,(1<<Ke)-1)+pu[N],u+=Ke}var q=A[cc(i,u)&Ce],se=q>>4;q||vn(3),u+=q&15;var pe=r0[se];if(se>3){var Ke=uu[se];pe+=cc(i,u)&(1<<Ke)-1,u+=Ke}if(u>m){c&&vn(0);break}a&&l(p+131072);var Me=p+rt;if(p<pe){var Fe=r-pe,Ie=Math.min(pe,Me);for(Fe+p<0&&vn(3);p<Ie;++p)t[p]=n[Fe+p]}for(;p<Me;++p)t[p]=t[p-pe]}}e.l=g,e.p=Oe,e.b=p,e.f=f,g&&(f=1,e.m=M,e.d=A,e.n=v)}while(!f);return p!=t.length&&o?c0(t,0,p):t.subarray(0,p)};var f0=new tn(0);var d0=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&vn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&vn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function pr(i,e){return u0(i.subarray(d0(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var p0=typeof TextDecoder<"u"&&new TextDecoder,m0=0;try{p0.decode(f0,{stream:!0}),m0=1}catch{}var Ma=class extends tr{constructor(e){super(e),this.type=mn,this.outputFormat=wt}parse(e){let w=Math.pow(2.7182818,2.2);function E(d,h){let x=0;for(let _=0;_<65536;++_)(_==0||d[_>>3]&1<<(_&7))&&(h[x++]=_);let S=x-1;for(;x<65536;)h[x++]=0;return S}function N(d){for(let h=0;h<16384;h++)d[h]={},d[h].len=0,d[h].lit=0,d[h].p=null}let G={l:0,c:0,lc:0};function Y(d,h,x,S,_){for(;x<d;)h=h<<8|Pe(S,_),x+=8;x-=d,G.l=h>>x&(1<<d)-1,G.c=h,G.lc=x}let j=new Array(59);function ne(d){for(let x=0;x<=58;++x)j[x]=0;for(let x=0;x<65537;++x)j[d[x]]+=1;let h=0;for(let x=58;x>0;--x){let S=h+j[x]>>1;j[x]=h,h=S}for(let x=0;x<65537;++x){let S=d[x];S>0&&(d[x]=S|j[S]++<<6)}}function K(d,h,x,S,_,C){let T=h,H=0,k=0;for(;S<=_;S++){if(T.value-h.value>x)return!1;Y(6,H,k,d,T);let F=G.l;if(H=G.c,k=G.lc,C[S]=F,F==63){if(T.value-h.value>x)throw new Error("Something wrong with hufUnpackEncTable");Y(8,H,k,d,T);let X=G.l+6;if(H=G.c,k=G.lc,S+X>_+1)throw new Error("Something wrong with hufUnpackEncTable");for(;X--;)C[S++]=0;S--}else if(F>=59){let X=F-59+2;if(S+X>_+1)throw new Error("Something wrong with hufUnpackEncTable");for(;X--;)C[S++]=0;S--}}ne(C)}function ce(d){return d&63}function Z(d){return d>>6}function pe(d,h,x,S){for(;h<=x;h++){let _=Z(d[h]),C=ce(d[h]);if(_>>C)throw new Error("Invalid table entry");if(C>14){let T=S[_>>C-14];if(T.len)throw new Error("Invalid table entry");if(T.lit++,T.p){let H=T.p;T.p=new Array(T.lit);for(let k=0;k<T.lit-1;++k)T.p[k]=H[k]}else T.p=new Array(1);T.p[T.lit-1]=h}else if(C){let T=0;for(let H=1<<14-C;H>0;H--){let k=S[(_<<14-C)+T];if(k.len||k.p)throw new Error("Invalid table entry");k.len=C,k.lit=h,T++}}}return!0}let Ae={c:0,lc:0};function Ce(d,h,x,S){d=d<<8|Pe(x,S),h+=8,Ae.c=d,Ae.lc=h}let Oe={c:0,lc:0};function et(d,h,x,S,_,C,T,H,k){if(d==h){S<8&&(Ce(x,S,_,C),x=Ae.c,S=Ae.lc),S-=8;let F=x>>S;if(F=new Uint8Array([F])[0],H.value+F>k)return!1;let X=T[H.value-1];for(;F-- >0;)T[H.value++]=X}else if(H.value<k)T[H.value++]=d;else return!1;Oe.c=x,Oe.lc=S}function rt(d){return d&65535}function Ke(d){let h=rt(d);return h>32767?h-65536:h}let q={a:0,b:0};function se(d,h){let x=Ke(d),_=Ke(h),C=x+(_&1)+(_>>1),T=C,H=C-_;q.a=T,q.b=H}function Me(d,h){let x=rt(d),S=rt(h),_=x-(S>>1)&65535,C=S+_-32768&65535;q.a=C,q.b=_}function Fe(d,h,x,S,_,C,T){let H=T<16384,k=x>_?_:x,F=1,X,ee;for(;F<=k;)F<<=1;for(F>>=1,X=F,F>>=1;F>=1;){ee=0;let Q=ee+C*(_-X),re=C*F,me=C*X,ae=S*F,he=S*X,ye,ge,Ne,Le;for(;ee<=Q;ee+=me){let Je=ee,ze=ee+S*(x-X);for(;Je<=ze;Je+=he){let tt=Je+ae,pt=Je+re,He=pt+ae;H?(se(d[Je+h],d[pt+h]),ye=q.a,Ne=q.b,se(d[tt+h],d[He+h]),ge=q.a,Le=q.b,se(ye,ge),d[Je+h]=q.a,d[tt+h]=q.b,se(Ne,Le),d[pt+h]=q.a,d[He+h]=q.b):(Me(d[Je+h],d[pt+h]),ye=q.a,Ne=q.b,Me(d[tt+h],d[He+h]),ge=q.a,Le=q.b,Me(ye,ge),d[Je+h]=q.a,d[tt+h]=q.b,Me(Ne,Le),d[pt+h]=q.a,d[He+h]=q.b)}if(x&F){let tt=Je+re;H?se(d[Je+h],d[tt+h]):Me(d[Je+h],d[tt+h]),ye=q.a,d[tt+h]=q.b,d[Je+h]=ye}}if(_&F){let Je=ee,ze=ee+S*(x-X);for(;Je<=ze;Je+=he){let tt=Je+ae;H?se(d[Je+h],d[tt+h]):Me(d[Je+h],d[tt+h]),ye=q.a,d[tt+h]=q.b,d[Je+h]=ye}}X=F,F>>=1}return ee}function Ie(d,h,x,S,_,C,T,H,k){let F=0,X=0,ee=T,Q=Math.trunc(S.value+(_+7)/8);for(;S.value<Q;)for(Ce(F,X,x,S),F=Ae.c,X=Ae.lc;X>=14;){let me=F>>X-14&16383,ae=h[me];if(ae.len)X-=ae.len,et(ae.lit,C,F,X,x,S,H,k,ee),F=Oe.c,X=Oe.lc;else{if(!ae.p)throw new Error("hufDecode issues");let he;for(he=0;he<ae.lit;he++){let ye=ce(d[ae.p[he]]);for(;X<ye&&S.value<Q;)Ce(F,X,x,S),F=Ae.c,X=Ae.lc;if(X>=ye&&Z(d[ae.p[he]])==(F>>X-ye&(1<<ye)-1)){X-=ye,et(ae.p[he],C,F,X,x,S,H,k,ee),F=Oe.c,X=Oe.lc;break}}if(he==ae.lit)throw new Error("hufDecode issues")}}let re=8-_&7;for(F>>=re,X-=re;X>0;){let me=h[F<<14-X&16383];if(me.len)X-=me.len,et(me.lit,C,F,X,x,S,H,k,ee),F=Oe.c,X=Oe.lc;else throw new Error("hufDecode issues")}return!0}function Ye(d,h,x,S,_,C){let T={value:0},H=x.value,k=_e(h,x),F=_e(h,x);x.value+=4;let X=_e(h,x);if(x.value+=4,k<0||k>=65537||F<0||F>=65537)throw new Error("Something wrong with HUF_ENCSIZE");let ee=new Array(65537),Q=new Array(16384);N(Q);let re=S-(x.value-H);if(K(d,x,re,k,F,ee),X>8*(S-(x.value-H)))throw new Error("Something wrong with hufUncompress");pe(ee,k,F,Q),Ie(ee,Q,d,x,X,F,C,_,T)}function xt(d,h,x){for(let S=0;S<x;++S)h[S]=d[h[S]]}function U(d){for(let h=1;h<d.length;h++){let x=d[h-1]+d[h]-128;d[h]=x}}function ct(d,h){let x=0,S=Math.floor((d.length+1)/2),_=0,C=d.length-1;for(;!(_>C||(h[_++]=d[x++],_>C));)h[_++]=d[S++]}function Ve(d){let h=d.byteLength,x=new Array,S=0,_=new DataView(d);for(;h>0;){let C=_.getInt8(S++);if(C<0){let T=-C;h-=T+1;for(let H=0;H<T;H++)x.push(_.getUint8(S++))}else{let T=C;h-=2;let H=_.getUint8(S++);for(let k=0;k<T+1;k++)x.push(H)}}return x}function ke(d,h,x,S,_,C){let T=new DataView(C.buffer),H=x[d.idx[0]].width,k=x[d.idx[0]].height,F=3,X=Math.floor(H/8),ee=Math.ceil(H/8),Q=Math.ceil(k/8),re=H-(ee-1)*8,me=k-(Q-1)*8,ae={value:0},he=new Array(F),ye=new Array(F),ge=new Array(F),Ne=new Array(F),Le=new Array(F);for(let ze=0;ze<F;++ze)Le[ze]=h[d.idx[ze]],he[ze]=ze<1?0:he[ze-1]+ee*Q,ye[ze]=new Float32Array(64),ge[ze]=new Uint16Array(64),Ne[ze]=new Uint16Array(ee*64);for(let ze=0;ze<Q;++ze){let tt=8;ze==Q-1&&(tt=me);let pt=8;for(let Ge=0;Ge<ee;++Ge){Ge==ee-1&&(pt=re);for(let $e=0;$e<F;++$e)ge[$e].fill(0),ge[$e][0]=_[he[$e]++],ht(ae,S,ge[$e]),we(ge[$e],ye[$e]),Xe(ye[$e]);F==3&&yt(ye);for(let $e=0;$e<F;++$e)dt(ye[$e],Ne[$e],Ge*64)}let He=0;for(let Ge=0;Ge<F;++Ge){let $e=x[d.idx[Ge]].type;for(let ut=8*ze;ut<8*ze+tt;++ut){He=Le[Ge][ut];for(let At=0;At<X;++At){let Ht=At*64+(ut&7)*8;T.setUint16(He+0*$e,Ne[Ge][Ht+0],!0),T.setUint16(He+2*$e,Ne[Ge][Ht+1],!0),T.setUint16(He+4*$e,Ne[Ge][Ht+2],!0),T.setUint16(He+6*$e,Ne[Ge][Ht+3],!0),T.setUint16(He+8*$e,Ne[Ge][Ht+4],!0),T.setUint16(He+10*$e,Ne[Ge][Ht+5],!0),T.setUint16(He+12*$e,Ne[Ge][Ht+6],!0),T.setUint16(He+14*$e,Ne[Ge][Ht+7],!0),He+=16*$e}}if(X!=ee)for(let ut=8*ze;ut<8*ze+tt;++ut){let At=Le[Ge][ut]+8*X*2*$e,Ht=X*64+(ut&7)*8;for(let Kt=0;Kt<pt;++Kt)T.setUint16(At+Kt*2*$e,Ne[Ge][Ht+Kt],!0)}}}let Je=new Uint16Array(H);T=new DataView(C.buffer);for(let ze=0;ze<F;++ze){x[d.idx[ze]].decoded=!0;let tt=x[d.idx[ze]].type;if(x[ze].type==2)for(let pt=0;pt<k;++pt){let He=Le[ze][pt];for(let Ge=0;Ge<H;++Ge)Je[Ge]=T.getUint16(He+Ge*2*tt,!0);for(let Ge=0;Ge<H;++Ge)T.setFloat32(He+Ge*2*tt,J(Je[Ge]),!0)}}}function Te(d,h,x,S,_,C){let T=new DataView(C.buffer),H=x[d],k=H.width,F=H.height,X=Math.ceil(k/8),ee=Math.ceil(F/8),Q=Math.floor(k/8),re=k-(X-1)*8,me=F-(ee-1)*8,ae={value:0},he=0,ye=new Float32Array(64),ge=new Uint16Array(64),Ne=new Uint16Array(X*64);for(let Le=0;Le<ee;++Le){let Je=8;Le==ee-1&&(Je=me);for(let ze=0;ze<X;++ze)ge.fill(0),ge[0]=_[he++],ht(ae,S,ge),we(ge,ye),Xe(ye),dt(ye,Ne,ze*64);for(let ze=8*Le;ze<8*Le+Je;++ze){let tt=h[d][ze];for(let pt=0;pt<Q;++pt){let He=pt*64+(ze&7)*8;for(let Ge=0;Ge<8;++Ge)T.setUint16(tt+Ge*2*H.type,Ne[He+Ge],!0);tt+=16*H.type}if(X!=Q){let pt=Q*64+(ze&7)*8;for(let He=0;He<re;++He)T.setUint16(tt+He*2*H.type,Ne[pt+He],!0)}}}H.decoded=!0}function ht(d,h,x){let S,_=1;for(;_<64;)S=h[d.value],S==65280?_=64:S>>8==255?_+=S&255:(x[_]=S,_++),d.value++}function we(d,h){h[0]=J(d[0]),h[1]=J(d[1]),h[2]=J(d[5]),h[3]=J(d[6]),h[4]=J(d[14]),h[5]=J(d[15]),h[6]=J(d[27]),h[7]=J(d[28]),h[8]=J(d[2]),h[9]=J(d[4]),h[10]=J(d[7]),h[11]=J(d[13]),h[12]=J(d[16]),h[13]=J(d[26]),h[14]=J(d[29]),h[15]=J(d[42]),h[16]=J(d[3]),h[17]=J(d[8]),h[18]=J(d[12]),h[19]=J(d[17]),h[20]=J(d[25]),h[21]=J(d[30]),h[22]=J(d[41]),h[23]=J(d[43]),h[24]=J(d[9]),h[25]=J(d[11]),h[26]=J(d[18]),h[27]=J(d[24]),h[28]=J(d[31]),h[29]=J(d[40]),h[30]=J(d[44]),h[31]=J(d[53]),h[32]=J(d[10]),h[33]=J(d[19]),h[34]=J(d[23]),h[35]=J(d[32]),h[36]=J(d[39]),h[37]=J(d[45]),h[38]=J(d[52]),h[39]=J(d[54]),h[40]=J(d[20]),h[41]=J(d[22]),h[42]=J(d[33]),h[43]=J(d[38]),h[44]=J(d[46]),h[45]=J(d[51]),h[46]=J(d[55]),h[47]=J(d[60]),h[48]=J(d[21]),h[49]=J(d[34]),h[50]=J(d[37]),h[51]=J(d[47]),h[52]=J(d[50]),h[53]=J(d[56]),h[54]=J(d[59]),h[55]=J(d[61]),h[56]=J(d[35]),h[57]=J(d[36]),h[58]=J(d[48]),h[59]=J(d[49]),h[60]=J(d[57]),h[61]=J(d[58]),h[62]=J(d[62]),h[63]=J(d[63])}function Xe(d){let h=.5*Math.cos(.7853975),x=.5*Math.cos(3.14159/16),S=.5*Math.cos(3.14159/8),_=.5*Math.cos(3*3.14159/16),C=.5*Math.cos(5*3.14159/16),T=.5*Math.cos(3*3.14159/8),H=.5*Math.cos(7*3.14159/16),k=new Array(4),F=new Array(4),X=new Array(4),ee=new Array(4);for(let Q=0;Q<8;++Q){let re=Q*8;k[0]=S*d[re+2],k[1]=T*d[re+2],k[2]=S*d[re+6],k[3]=T*d[re+6],F[0]=x*d[re+1]+_*d[re+3]+C*d[re+5]+H*d[re+7],F[1]=_*d[re+1]-H*d[re+3]-x*d[re+5]-C*d[re+7],F[2]=C*d[re+1]-x*d[re+3]+H*d[re+5]+_*d[re+7],F[3]=H*d[re+1]-C*d[re+3]+_*d[re+5]-x*d[re+7],X[0]=h*(d[re+0]+d[re+4]),X[3]=h*(d[re+0]-d[re+4]),X[1]=k[0]+k[3],X[2]=k[1]-k[2],ee[0]=X[0]+X[1],ee[1]=X[3]+X[2],ee[2]=X[3]-X[2],ee[3]=X[0]-X[1],d[re+0]=ee[0]+F[0],d[re+1]=ee[1]+F[1],d[re+2]=ee[2]+F[2],d[re+3]=ee[3]+F[3],d[re+4]=ee[3]-F[3],d[re+5]=ee[2]-F[2],d[re+6]=ee[1]-F[1],d[re+7]=ee[0]-F[0]}for(let Q=0;Q<8;++Q)k[0]=S*d[16+Q],k[1]=T*d[16+Q],k[2]=S*d[48+Q],k[3]=T*d[48+Q],F[0]=x*d[8+Q]+_*d[24+Q]+C*d[40+Q]+H*d[56+Q],F[1]=_*d[8+Q]-H*d[24+Q]-x*d[40+Q]-C*d[56+Q],F[2]=C*d[8+Q]-x*d[24+Q]+H*d[40+Q]+_*d[56+Q],F[3]=H*d[8+Q]-C*d[24+Q]+_*d[40+Q]-x*d[56+Q],X[0]=h*(d[Q]+d[32+Q]),X[3]=h*(d[Q]-d[32+Q]),X[1]=k[0]+k[3],X[2]=k[1]-k[2],ee[0]=X[0]+X[1],ee[1]=X[3]+X[2],ee[2]=X[3]-X[2],ee[3]=X[0]-X[1],d[0+Q]=ee[0]+F[0],d[8+Q]=ee[1]+F[1],d[16+Q]=ee[2]+F[2],d[24+Q]=ee[3]+F[3],d[32+Q]=ee[3]-F[3],d[40+Q]=ee[2]-F[2],d[48+Q]=ee[1]-F[1],d[56+Q]=ee[0]-F[0]}function yt(d){for(let h=0;h<64;++h){let x=d[0][h],S=d[1][h],_=d[2][h];d[0][h]=x+1.5747*_,d[1][h]=x-.1873*S-.4682*_,d[2][h]=x+1.8556*S}}function dt(d,h,x){for(let S=0;S<64;++S)h[x+S]=os.toHalfFloat(R(d[S]))}function R(d){return d<=1?Math.sign(d)*Math.pow(Math.abs(d),2.2):Math.sign(d)*Math.pow(w,Math.abs(d)-1)}function y(d){return new DataView(d.array.buffer,d.offset.value,d.size)}function W(d){let h=d.viewer.buffer.slice(d.offset.value,d.offset.value+d.size),x=new Uint8Array(Ve(h)),S=new Uint8Array(x.length);return U(x),ct(x,S),new DataView(S.buffer)}function te(d){let h=d.array.slice(d.offset.value,d.offset.value+d.size),x=pr(h),S=new Uint8Array(x.length);return U(x),ct(x,S),new DataView(S.buffer)}function oe(d){let h=d.viewer,x={value:d.offset.value},S=new Uint16Array(d.columns*d.lines*(d.inputChannels.length*d.type)),_=new Uint8Array(8192),C=0,T=new Array(d.inputChannels.length);for(let me=0,ae=d.inputChannels.length;me<ae;me++)T[me]={},T[me].start=C,T[me].end=T[me].start,T[me].nx=d.columns,T[me].ny=d.lines,T[me].size=d.type,C+=T[me].nx*T[me].ny*T[me].size;let H=Ee(h,x),k=Ee(h,x);if(k>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(H<=k)for(let me=0;me<k-H+1;me++)_[me+H]=xe(h,x);let F=new Uint16Array(65536),X=E(_,F),ee=_e(h,x);Ye(d.array,h,x,ee,S,C);for(let me=0;me<d.inputChannels.length;++me){let ae=T[me];for(let he=0;he<T[me].size;++he)Fe(S,ae.start+he,ae.nx,ae.size,ae.ny,ae.nx*ae.size,X)}xt(F,S,C);let Q=0,re=new Uint8Array(S.buffer.byteLength);for(let me=0;me<d.lines;me++)for(let ae=0;ae<d.inputChannels.length;ae++){let he=T[ae],ye=he.nx*he.size,ge=new Uint8Array(S.buffer,he.end*2,ye*2);re.set(ge,Q),Q+=ye*2,he.end+=ye}return new DataView(re.buffer)}function $(d){let h=d.array.slice(d.offset.value,d.offset.value+d.size),x=pr(h),S=d.inputChannels.length*d.lines*d.columns*d.totalBytes,_=new ArrayBuffer(S),C=new DataView(_),T=0,H=0,k=new Array(4);for(let F=0;F<d.lines;F++)for(let X=0;X<d.inputChannels.length;X++){let ee=0;switch(d.inputChannels[X].pixelType){case 1:k[0]=T,k[1]=k[0]+d.columns,T=k[1]+d.columns;for(let re=0;re<d.columns;++re){let me=x[k[0]++]<<8|x[k[1]++];ee+=me,C.setUint16(H,ee,!0),H+=2}break;case 2:k[0]=T,k[1]=k[0]+d.columns,k[2]=k[1]+d.columns,T=k[2]+d.columns;for(let re=0;re<d.columns;++re){let me=x[k[0]++]<<24|x[k[1]++]<<16|x[k[2]++]<<8;ee+=me,C.setUint32(H,ee,!0),H+=4}break}}return C}function Be(d){let h=d.viewer,x={value:d.offset.value},S=new Uint8Array(d.columns*d.lines*(d.inputChannels.length*d.type*2)),_={version:Ue(h,x),unknownUncompressedSize:Ue(h,x),unknownCompressedSize:Ue(h,x),acCompressedSize:Ue(h,x),dcCompressedSize:Ue(h,x),rleCompressedSize:Ue(h,x),rleUncompressedSize:Ue(h,x),rleRawSize:Ue(h,x),totalAcUncompressedCount:Ue(h,x),totalDcUncompressedCount:Ue(h,x),acCompression:Ue(h,x)};if(_.version<2)throw new Error("EXRLoader.parse: "+Cn.compression+" version "+_.version+" is unsupported");let C=new Array,T=Ee(h,x)-2;for(;T>0;){let ae=de(h.buffer,x),he=xe(h,x),ye=he>>2&3,ge=(he>>4)-1,Ne=new Int8Array([ge])[0],Le=xe(h,x);C.push({name:ae,index:Ne,type:Le,compression:ye}),T-=ae.length+3}let H=Cn.channels,k=new Array(d.inputChannels.length);for(let ae=0;ae<d.inputChannels.length;++ae){let he=k[ae]={},ye=H[ae];he.name=ye.name,he.compression=0,he.decoded=!1,he.type=ye.pixelType,he.pLinear=ye.pLinear,he.width=d.columns,he.height=d.lines}let F={idx:new Array(3)};for(let ae=0;ae<d.inputChannels.length;++ae){let he=k[ae];for(let ye=0;ye<C.length;++ye){let ge=C[ye];he.name==ge.name&&(he.compression=ge.compression,ge.index>=0&&(F.idx[ge.index]=ae),he.offset=ae)}}let X,ee,Q;if(_.acCompressedSize>0)switch(_.acCompression){case 0:X=new Uint16Array(_.totalAcUncompressedCount),Ye(d.array,h,x,_.acCompressedSize,X,_.totalAcUncompressedCount);break;case 1:let ae=d.array.slice(x.value,x.value+_.totalAcUncompressedCount),he=pr(ae);X=new Uint16Array(he.buffer),x.value+=_.totalAcUncompressedCount;break}if(_.dcCompressedSize>0){let ae={array:d.array,offset:x,size:_.dcCompressedSize};ee=new Uint16Array(te(ae).buffer),x.value+=_.dcCompressedSize}if(_.rleRawSize>0){let ae=d.array.slice(x.value,x.value+_.rleCompressedSize),he=pr(ae);Q=Ve(he.buffer),x.value+=_.rleCompressedSize}let re=0,me=new Array(k.length);for(let ae=0;ae<me.length;++ae)me[ae]=new Array;for(let ae=0;ae<d.lines;++ae)for(let he=0;he<k.length;++he)me[he].push(re),re+=k[he].width*d.type*2;F.idx[0]!==void 0&&k[F.idx[0]]&&ke(F,me,k,X,ee,S);for(let ae=0;ae<k.length;++ae){let he=k[ae];if(!he.decoded)switch(he.compression){case 2:let ye=0,ge=0;for(let Ne=0;Ne<d.lines;++Ne){let Le=me[ae][ye];for(let Je=0;Je<he.width;++Je){for(let ze=0;ze<2*he.type;++ze)S[Le++]=Q[ge+ze*he.width*he.height];ge++}ye++}break;case 1:Te(ae,me,k,X,ee,S);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(S.buffer)}function de(d,h){let x=new Uint8Array(d),S=0;for(;x[h.value+S]!=0;)S+=1;let _=new TextDecoder().decode(x.slice(h.value,h.value+S));return h.value=h.value+S+1,_}function Re(d,h,x){let S=new TextDecoder().decode(new Uint8Array(d).slice(h.value,h.value+x));return h.value=h.value+x,S}function De(d,h){let x=ve(d,h),S=_e(d,h);return[x,S]}function ue(d,h){let x=_e(d,h),S=_e(d,h);return[x,S]}function ve(d,h){let x=d.getInt32(h.value,!0);return h.value=h.value+4,x}function _e(d,h){let x=d.getUint32(h.value,!0);return h.value=h.value+4,x}function Pe(d,h){let x=d[h.value];return h.value=h.value+1,x}function xe(d,h){let x=d.getUint8(h.value);return h.value=h.value+1,x}let Ue=function(d,h){let x;return"getBigInt64"in DataView.prototype?x=Number(d.getBigInt64(h.value,!0)):x=d.getUint32(h.value+4,!0)+Number(d.getUint32(h.value,!0)<<32),h.value+=8,x};function L(d,h){let x=d.getFloat32(h.value,!0);return h.value+=4,x}function fe(d,h){return os.toHalfFloat(L(d,h))}function J(d){let h=(d&31744)>>10,x=d&1023;return(d>>15?-1:1)*(h?h===31?x?NaN:1/0:Math.pow(2,h-15)*(1+x/1024):6103515625e-14*(x/1024))}function Ee(d,h){let x=d.getUint16(h.value,!0);return h.value+=2,x}function le(d,h){return J(Ee(d,h))}function ie(d,h,x,S){let _=x.value,C=[];for(;x.value<_+S-1;){let T=de(h,x),H=ve(d,x),k=xe(d,x);x.value+=3;let F=ve(d,x),X=ve(d,x);C.push({name:T,pixelType:H,pLinear:k,xSampling:F,ySampling:X})}return x.value+=1,C}function be(d,h){let x=L(d,h),S=L(d,h),_=L(d,h),C=L(d,h),T=L(d,h),H=L(d,h),k=L(d,h),F=L(d,h);return{redX:x,redY:S,greenX:_,greenY:C,blueX:T,blueY:H,whiteX:k,whiteY:F}}function We(d,h){let x=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],S=xe(d,h);return x[S]}function lt(d,h){let x=ve(d,h),S=ve(d,h),_=ve(d,h),C=ve(d,h);return{xMin:x,yMin:S,xMax:_,yMax:C}}function st(d,h){let x=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],S=xe(d,h);return x[S]}function on(d,h){let x=["ENVMAP_LATLONG","ENVMAP_CUBE"],S=xe(d,h);return x[S]}function jt(d,h){let x=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],S=["ROUND_DOWN","ROUND_UP"],_=_e(d,h),C=_e(d,h),T=xe(d,h);return{xSize:_,ySize:C,levelMode:x[T&15],roundingMode:S[T>>4]}}function Ar(d,h){let x=L(d,h),S=L(d,h);return[x,S]}function _n(d,h){let x=L(d,h),S=L(d,h),_=L(d,h);return[x,S,_]}function Ps(d,h,x,S,_){if(S==="string"||S==="stringvector"||S==="iccProfile")return Re(h,x,_);if(S==="chlist")return ie(d,h,x,_);if(S==="chromaticities")return be(d,x);if(S==="compression")return We(d,x);if(S==="box2i")return lt(d,x);if(S==="envmap")return on(d,x);if(S==="tiledesc")return jt(d,x);if(S==="lineOrder")return st(d,x);if(S==="float")return L(d,x);if(S==="v2f")return Ar(d,x);if(S==="v3f")return _n(d,x);if(S==="int")return ve(d,x);if(S==="rational")return De(d,x);if(S==="timecode")return ue(d,x);if(S==="preview")return x.value+=_,"skipped";x.value+=_}function Sr(d,h){let x=Math.log2(d);return h=="ROUND_DOWN"?Math.floor(x):Math.ceil(x)}function Mr(d,h,x){let S=0;switch(d.levelMode){case"ONE_LEVEL":S=1;break;case"MIPMAP_LEVELS":S=Sr(Math.max(h,x),d.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return S}function pi(d,h,x,S){let _=new Array(d);for(let C=0;C<d;C++){let T=1<<C,H=h/T|0;S=="ROUND_UP"&&H*T<h&&(H+=1);let k=Math.max(H,1);_[C]=(k+x-1)/x|0}return _}function Er(){let d=this,h=d.offset,x={value:0};for(let S=0;S<d.tileCount;S++){let _=ve(d.viewer,h),C=ve(d.viewer,h);h.value+=8,d.size=_e(d.viewer,h);let T=_*d.blockWidth,H=C*d.blockHeight;d.columns=T+d.blockWidth>d.width?d.width-T:d.blockWidth,d.lines=H+d.blockHeight>d.height?d.height-H:d.blockHeight;let k=d.columns*d.totalBytes,X=d.size<d.lines*k?d.uncompress(d):y(d);h.value+=d.size;for(let ee=0;ee<d.lines;ee++){let Q=ee*d.columns*d.totalBytes;for(let re=0;re<d.inputChannels.length;re++){let me=Cn.channels[re].name,ae=d.channelByteOffsets[me]*d.columns,he=d.decodeChannels[me];if(he===void 0)continue;x.value=Q+ae;let ye=(d.height-(1+H+ee))*d.outLineWidth;for(let ge=0;ge<d.columns;ge++){let Ne=ye+(ge+T)*d.outputChannels+he;d.byteArray[Ne]=d.getter(X,x)}}}}}function Oi(){let d=this,h=d.offset,x={value:0};for(let S=0;S<d.height/d.blockHeight;S++){let _=ve(d.viewer,h)-Cn.dataWindow.yMin;d.size=_e(d.viewer,h),d.lines=_+d.blockHeight>d.height?d.height-_:d.blockHeight;let C=d.columns*d.totalBytes,H=d.size<d.lines*C?d.uncompress(d):y(d);h.value+=d.size;for(let k=0;k<d.blockHeight;k++){let F=S*d.blockHeight,X=k+d.scanOrder(F);if(X>=d.height)continue;let ee=k*C,Q=(d.height-1-X)*d.outLineWidth;for(let re=0;re<d.inputChannels.length;re++){let me=Cn.channels[re].name,ae=d.channelByteOffsets[me]*d.columns,he=d.decodeChannels[me];if(he!==void 0){x.value=ee+ae;for(let ye=0;ye<d.columns;ye++){let ge=Q+ye*d.outputChannels+he;d.byteArray[ge]=d.getter(H,x)}}}}}}function wr(d,h,x){let S={};if(d.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");S.version=d.getUint8(4);let _=d.getUint8(5);S.spec={singleTile:!!(_&2),longName:!!(_&4),deepFormat:!!(_&8),multiPart:!!(_&16)},x.value=8;let C=!0;for(;C;){let T=de(h,x);if(T==="")C=!1;else{let H=de(h,x),k=_e(d,x),F=Ps(d,h,x,H,k);F===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${H}'.`):S[T]=F}}if((_&-7)!=0)throw console.error("THREE.EXRHeader:",S),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return S}function br(d,h,x,S,_,C){let T={size:0,viewer:h,array:x,offset:S,width:d.dataWindow.xMax-d.dataWindow.xMin+1,height:d.dataWindow.yMax-d.dataWindow.yMin+1,inputChannels:d.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Ct};switch(d.compression){case"NO_COMPRESSION":T.blockHeight=1,T.uncompress=y;break;case"RLE_COMPRESSION":T.blockHeight=1,T.uncompress=W;break;case"ZIPS_COMPRESSION":T.blockHeight=1,T.uncompress=te;break;case"ZIP_COMPRESSION":T.blockHeight=16,T.uncompress=te;break;case"PIZ_COMPRESSION":T.blockHeight=32,T.uncompress=oe;break;case"PXR24_COMPRESSION":T.blockHeight=16,T.uncompress=$;break;case"DWAA_COMPRESSION":T.blockHeight=32,T.uncompress=Be;break;case"DWAB_COMPRESSION":T.blockHeight=256,T.uncompress=Be;break;default:throw new Error("EXRLoader.parse: "+d.compression+" is unsupported")}let H={};for(let Q of d.channels)switch(Q.name){case"Y":case"R":case"G":case"B":case"A":H[Q.name]=!0,T.type=Q.pixelType}let k=!1,F=!1;if(H.R&&H.G&&H.B)T.outputChannels=4;else if(H.Y)T.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(T.outputChannels){case 4:C==wt?(k=!H.A,T.format=wt,T.colorSpace=Ct,T.outputChannels=4,T.decodeChannels={R:0,G:1,B:2,A:3}):C==Wn?(T.format=Wn,T.colorSpace=Ct,T.outputChannels=2,T.decodeChannels={R:0,G:1}):C==ui?(T.format=ui,T.colorSpace=Ct,T.outputChannels=1,T.decodeChannels={R:0}):F=!0;break;case 1:C==wt?(k=!0,T.format=wt,T.colorSpace=Ct,T.outputChannels=4,T.shouldExpand=!0,T.decodeChannels={Y:0}):C==Wn?(T.format=Wn,T.colorSpace=Ct,T.outputChannels=2,T.shouldExpand=!0,T.decodeChannels={Y:0}):C==ui?(T.format=ui,T.colorSpace=Ct,T.outputChannels=1,T.decodeChannels={Y:0}):F=!0;break;default:F=!0}if(F)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(T.type==1)switch(_){case Xt:T.getter=le;break;case mn:T.getter=Ee;break}else if(T.type==2)switch(_){case Xt:T.getter=L;break;case mn:T.getter=fe}else throw new Error("EXRLoader.parse: unsupported pixelType "+T.type+" for "+d.compression+".");T.columns=T.width;let X=T.width*T.height*T.outputChannels;switch(_){case Xt:T.byteArray=new Float32Array(X),k&&T.byteArray.fill(1,0,X);break;case mn:T.byteArray=new Uint16Array(X),k&&T.byteArray.fill(15360,0,X);break;default:console.error("THREE.EXRLoader: unsupported type: ",_);break}let ee=0;for(let Q of d.channels)T.decodeChannels[Q.name]!==void 0&&(T.channelByteOffsets[Q.name]=ee),ee+=Q.pixelType*2;if(T.totalBytes=ee,T.outLineWidth=T.width*T.outputChannels,d.lineOrder==="INCREASING_Y"?T.scanOrder=Q=>Q:T.scanOrder=Q=>T.height-1-Q,d.spec.singleTile){T.blockHeight=d.tiles.ySize,T.blockWidth=d.tiles.xSize;let Q=Mr(d.tiles,T.width,T.height),re=pi(Q,T.width,d.tiles.xSize,d.tiles.roundingMode),me=pi(Q,T.height,d.tiles.ySize,d.tiles.roundingMode);T.tileCount=re[0]*me[0];for(let ae=0;ae<Q;ae++)for(let he=0;he<me[ae];he++)for(let ye=0;ye<re[ae];ye++)Ue(h,S);T.decode=Er.bind(T)}else{T.blockWidth=T.width;let Q=Math.ceil(T.height/T.blockHeight);for(let re=0;re<Q;re++)Ue(h,S);T.decode=Oi.bind(T)}return T}let Tr={value:0},_r=new DataView(e),La=new Uint8Array(e),Cn=wr(_r,e,Tr),An=br(Cn,_r,La,Tr,this.type,this.outputFormat);if(An.decode(),An.shouldExpand){let d=An.byteArray;if(this.outputFormat==wt)for(let h=0;h<d.length;h+=4)d[h+2]=d[h+1]=d[h];else if(this.outputFormat==Wn)for(let h=0;h<d.length;h+=2)d[h+1]=d[h]}return{header:Cn,width:An.width,height:An.height,data:An.byteArray,format:An.format,colorSpace:An.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}load(e,t,n,s){function r(o,a){o.colorSpace=a.colorSpace,o.minFilter=Mt,o.magFilter=Mt,o.generateMipmaps=!1,o.flipY=!1,t&&t(o,a)}return super.load(e,r,n,s)}};var vu="data:application/exr;base64,di8xAQIAAABjaGFubmVscwBjaGxpc3QANwAAAEIAAQAAAAAAAAABAAAAAQAAAEcAAQAAAAAAAAABAAAAAQAAAFIAAQAAAAAAAAABAAAAAQAAAABjb21wcmVzc2lvbgBjb21wcmVzc2lvbgABAAAACWRhdGFXaW5kb3cAYm94MmkAEAAAAAAAAAAAAAAA/wEAAP8AAABkaXNwbGF5V2luZG93AGJveDJpABAAAAAAAAAAAAAAAP8BAAD/AAAAbGluZU9yZGVyAGxpbmVPcmRlcgABAAAAAHBpeGVsQXNwZWN0UmF0aW8AZmxvYXQABAAAAAAAgD9zY3JlZW5XaW5kb3dDZW50ZXIAdjJmAAgAAAAAAAAAAAAAAHNjcmVlbldpbmRvd1dpZHRoAGZsb2F0AAQAAAAAAIA/AEEBAAAAAAAAAAAAAEavAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArkQEAAAAAALUdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZAICAAAAAAAAGAAAAAAAAAAAAAAAAAAADgBSABQBRwAkAUIANAEAAAAAKf8AAKgPAAB3CwwAAAAAABP///////////////////////////////////64T////////qG////Qz///9BP/kn/5G/+Tv/kX95K/eR/3k795H/eS/3kj95P/eRPzkv85J/OUfzkf85M/OSvzk/85G/OTPzkr85R/OSfzkz85K/OUPzkb8ZN/GSvxk/8ZJ/GTPxkv85I/GTfxkr8ZR/GSvxk38ZL/GUfxkf8ZO/GS/xlH8ZJ/GTvxkz8ZR/GSPxlD8ZL/OSvxk78ZL/OSPwk78JL/GSvwk78JM/GSfwk/8JM/GS/wk/8JM/GSPwk/8JM/CUfwkv8JO/CTPwk/8JK/CTvwkz8JR/CS/wlD8JN/GSfwk78JM/GS/wk78JM/GSvwlD8JM/GTPwk/8JN/GSfwk78JN/GS/wk/8JN/GSvwk/8JN/GTPwk/8JN/GSfwE78BN/CTPwFD8BN/CSvwE/8BN/CTPwE/8BO/CSvwFH8BO/CTPwE/8BO/CS/wFD8BN/CTPwFH8BO/CSvwFH8BO/CTPwE/8BN/CS/wFH8BN/AUfwE38BP/ATvwkr8BP/ATvwkz8BQ/ATvwkz8BQ/ATfwk38BQ/ATvwkr8BR/ATfwFH8BN/AT/wE78JL/AUPwE78BQ/ATfwE/8BQ/CS/wFD8BO/CTfwE/8BO/CTPwFH8BN/CTfwFH8BQ/CS/wk78JN/CUPwkz8BR/ATfwk78BR/ATvwkz8BQ/ATvwk78BR/AUPwkz8BP/ATvwk78JQ/CS/EfDvwE78BO/ATPEfDvwE3xHw/8BM8R8O/ATfEPDvwE38BP/AT/D/D/wEzxHw/8BO8R8P/ATPwE/8BP8Q8Q/ATPEfDvwE78JN8R8P/ATvEfEPEfDPEfD/EfD/wFD8BN8R/BTvwFH8BM/AUPwE3xHw/8BN8R8R/ATvEfD/wE38BP/ATvEfEfwE38BP/AUPEfEfwEzxHw/8BP/CTvwFD8BO/CTPEfEfwE/8BQ/ATfwE78BO/AUfwE3w/xD8BO/AUfwE/xHxD8BP/AUPwE3xHw/8BQ/AUPwE3xHxD8BP/AUfwE78BQ/AT/wk/xH8FP8R8Q/ATfwE/8BP/AUPwE7xHxH8BQ8R8P/ATvEfD/wE/xHxD8BP/AT/wE/xH8FN/AT/wE/xHxH8BO8R8Q/AUfwk78BR/AUPwFH8BO/AUfwE/8BP/ATQDwEfEQEfj/EPEfEfDvEfD/wE/w/w8BH44BABHw/xDw8BH5ABEA/w0BEBHw4BABHw8BEBHxHxHw7xDxEBEBHw/xHxD8BOAQAP8P/AUPEfwFHw7xHxD8BP8Q8R8R8OARAR8PARAR8R8Q/AUfDvEfD/EPD/EfD/EfD/D/D/wFDxDxHxHw7xDw8BEBDw/8BQAR+O/AUPwFDxD8BR8OARAQ+Q+O8R8O/ATvwFABH5EBABDxH8BO/AUQEQEPEfEPEfwFDxDxD8BP/AUPEfDvwFH8BP8Q8P+RAP8Q+R+Q/CTvwE/8BP/AT/wFD8BR8R8Q/CTvEfD/EfEAEQEfEfwFD8BR/AUfEfEPEPDvEPD/wFDxH8BR8R8R8RAR+R8R8P8R8P/AUfwlHxDxDxHxD8BP8R+R+P/AUfwFEBEBH8FR+RAR/AUPwk8BABHxH8BQ/CUfwE/8BR8Q8RAR/B0fwFDxH8BR8Q/AUPwk/xHxDxABFFDxHxD8BRAR+QAQAR8Q/ATwEfkAEAEfEPwNH8DRARAR8Q8QAR8RAP8Q8R/AUfEfD/EfD/xE/8FQ8Q/AUQEfkfEUe0QEfkfEfkfj/EfwFEBABH5HxEBEBEBABD5DxHxABH5D8BQ/A0QEfEPwVHxABEA8BEBEBEBDxH8BQ8R8R/EUfwFBH1EBH8FRAR+R/FUfwE/5H8BR/Az/wFEBEBH8vR/H0fwVHxDxD8FP/AUPwlH8JR+R/BUfwdH8JR/AUPwk8BH5H8JR/C0fkQEQEPwVD8BR/BUfEfxVHxH8BRAR/B0fwFH8RQ8R/CUfwVEBH8fR/AUfwVH8BR/CUPEfwFHtD1H8BR/AUfwFDtFFH8IQ8R/AUfwdH8AR7R/AUUUfkfwFH8ER9R/BEfwZHxH8BR/Ake0fwFH8BR7R7R/A0PUe0e0e0fwNH8ZRRRR7R+R8R7R/AEfwFEBH8NR/EUfwtEBH8IR/GkUe0QEfkUfwBDxHxHxH8NRAR+R/AUfwFEBH1H1H8DR/A0fwZH8ERAR/BEfwZEBH1FH5H8RR/GUfzFH8DRR/FkfxlH8JR/EUfwhEBH8QR/AUQEfwVEBD8DR+R/CUfEPEfwZH8kR/AUfx9H8UR7R/DUfwJH8AQ8RAR/C0UfwVH8BR/EkfxNFH1EBH8RQ/B0UfwxH8BR/AEfEfkPxBH8HR/A0fzFH8ZR/TUfxlH8tR/CUfkfzVH8UR/DUfUf0FH8CR7RAR/G0UfyJH9YR/CEf1RH8CR/LkfyRH8HR/1Uf5lH8ZR/JUf9VH/QR////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////5YT////////qG////Q3///9BP/kn/5G/+Tf/kX95K/eR/3k795H/eSv3kj95O/eRPzkv85J/OT/zkf85M/OSfzk785G/OTPzkr85R/OSPzkz85K/OUfzkb8ZM/GSvxlH8ZJ/GTfxkr8ZR/GR/xk78ZK/GUfxkr8ZN/GS/zkf8ZN/GS/xlH8ZJ/GTfxkv85J/GTvxkv85K/GTvxkv85I/CTfwkz8JR/CSvwk78JM/GSfwk78JM/CUfwkv8JO/CTPwlH8JI/CTvwkz8ZK/CT/wkz8ZK/CTvwkz8ZL/CTvwkz8ZI/CTvwkz8ZL/CT/wkz8ZK/CT/wk38ZL/CTvwk38ZJ/CTvwk38ZL/CUfwk38ZL/CT/wk38ZL/CT/wk78ZJ/AUPwE38BR/AS/wE/8BN/CSvwE/8BN/CTPwFH8BN/CSvwE/8BN/CTPwFD8BO/AUfwEv8BP/ATvwk38BP/ATvwkr8BR/ATvwkz8BO/ATvwkv8BQ/ATfwkz8BP/ATfwkr8BP/ATfwkz8BP/ATvwkv8BP/ATfwkz8BP/ATfwkv8BP/ATfwkz8BQ/ATvwkv8BP/ATvwk38BR/ATvwkv8BP/ATvwk38BP/ATfwkv8BP/ATfwk38BP/ATvwkv8JO/CTfwFH8BP/CTPwFD8BO/CTvwk78JM/AT/wE/8JN/AT/wE78JM/AT/wE78JN/AT/wE78JL8R8O/ATfD/DvwEzw/w78BN8Q8P/AS/EfDvwE3w/w78BM/AT/wE38BP/ATPEfDvwE3xHw78BM8Q8P/ATvEPDvwEzxDw78BN8R8P/ATfwE78BN8P8Q/ATPEfDvwE78BP/ATfD/D/wE7w/w78BM8R8P/ATvwE/8BN8R8O/ATvEfEPwEzxHxH8BO8R8Q/ATvEPD/wE78BP8R8N8R8P/ATvEPEPEfDvEPEPwE7xH8FM/AT/EfDvwFHxHw3xHw/8BO/AUPwE3xHw/8BO/AT/wE3xHw78BO8R8Q/ATfwE/xHxDxHw/8BO8R8R/ATvEfD/wE3w/xH8BO8R8P/ATvwFD8BR8R8Q/ATfwE78BQ/CTvwFH8BO/AT/wE3xHxD8BP8R8Q/ATvwE/8BP8Q8R/ATfwFD8BP8R8Q/ATvEPD/wFD8BQ/ATfwE/8BO/CTvwFH8BP8R8R/ATfwE8BH47w/xDxHw38BPARAR8O+RAPARAQ8N8P8P8P8Q/AUfEQEQDvEPEAEAEPEAEAEfDgEPjgEPkPwE7xHw/8BOARAP8Q8R8P8P8QAQ+N8Q8PARAQ8P+RAPAR+Q/AUPkQD/EfD/EPDgEQEfDwEQEPEPwE/8BP/AUQEQEfD/wE/xDw4BABDxEBEBHw8A/5ABH5H8BP/AT/wVHw/8BRAR+QARAP8P/ATQEPkAEAEQEQD/EfwU7xEBEBDxHxEBEBH5EBDw/xDxEBH5EBH5EBEBHw7xHw8BEBHw/xHxH8BPAR+QAR+Q/AT/wFH8BP8RARAQ8R8Q8R8P/AUPwE7xHxHxHw78BR/AT/wFH8BP8R/A0QEfwFD8BR8P8Q8R8PAR+R8R8P/AUQEPkPEfEfwE/8BR8R8P/AUfwE/8DR+P8R8PAR+R8R/BTwEQEPwU/w/8FR/BUfD/wNH5D8BR/AUPw1HxABH4/8BR/AUAEfkfwE/xHxHxDw/xH8BR/AT/EAD/kQEfkPwE8BD8BRAQ8QAR+RAQ8RAR8R7RR/AT/EQEQEfD/DwD/kfkQEAEQEPEfwFDxFHtDxHw/8BQ/AUAEPkPEPEAEAEfkQEPDwEfwlABEBEA/xHxD8BRAQ+R/AUPkQD/kQEAEQEQEQEfkfEQEPEe0fUAEQEfEPwVFHtD8BQ8RAQAQAR/AUfEfkPEPwBHtHxD5HxABEBHw/8BPAR+R/A0QEfEQEQEfwFHxHxHxEBEBH8DR/E0fwhFDxHw78ARRAR+RAR+R8R8R/AUfkQEfwFH8BPARAR8R/AUfwVHxH8DRARARAQ/CUfwFH8BRARAR/BUfwFH8BQ8Q+RAQ/B0QEfEfEfwFEBEBHxHxHxHxH8BRARAR8R8R+R/AUfwFH5EBH8BR8R/C0PwVH8DR/D0fwVEBH8DR/BUfkQEfwNH8HR/B0fwVH5HxEBD8DQ/BUQEfwND8FRAR7RRR8RRR/AEe0fwBH1H8AR/AkUfEfEfEUfEfwFBEBDxH5H5HtH8FR7RAQR7R8QR8RAR/AEfEfUfwFH8AR+R8R8R8PRQR/CEfwdH8BR+R/A0QEfwFH8MR8R/AUfwBH8FR8R/CUfkQEfwlEBH8ER+R/AkfwpH1HtH8ER/AEUfEfEfwVHxH8FRR/BEQEfxVH5D5H8HR+RAR8RR/BEfwlDtFD8GR/AEe0fUfwtH5H8JR/BUfxVD8RQ/BEfwFH1H8JRARR/G0e0fwVD8NR/EUPwFH8WR7R/GUfw1H8NR/JUe0fyVH8AR8RR+R9R/LEUfw1H8FR/F0fwlH5H8LR8RARAR/B0fwJH1DtHxH8BR7RAR/bUfxRH8BR/A0QEfw1H8AR/BUfwZH8CR/H0fyZH8KR/AkfxFH9zR/DUfUfyJH8bR/NEf2ZH9eR/IEf0dH8HR///x1H9WR/m0f//8tR/OUfx1H////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////2QUAUYccggggkkkos0ww0ww0000049E9E9FDtEBEBFELU947nUBEmmObt1245GkvT05CV9S1DZ7YG8m17td8vf3Tcef1QnoSmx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";var v0=i=>document.getElementById(i),kt=document.documentElement,Da=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),nn=(i,e,t)=>i+(e-i)*t,xu=i=>(i=Da(i),i*i*i*(i*(6*i-15)+10)),xn=Math.PI,Ta=kt.classList.contains("calmo"),x0=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer},_s=v0("cena"),zt;try{if(/sem3d/.test(location.search))throw 0;zt=new Aa({canvas:_s,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{throw kt.classList.add("sem3d"),Ou(),new Error("sem 3D")}var _u=zt.getContext(),yu=_u.getExtension("WEBGL_debug_renderer_info"),Cu=yu?_u.getParameter(yu.UNMASKED_RENDERER_WEBGL):"",Cs=!/completo/.test(location.search)&&/basic render|swiftshader|llvmpipe|software/i.test(Cu);zt.toneMapping=Uo;zt.toneMappingExposure=1;zt.shadowMap.enabled=!Cs;zt.shadowMap.type=To;var Tn=new qs,fi=new It(24,1,.1,60),Ru=9;fi.position.z=Ru;var gr=2*Ru*Math.tan(12*xn/180);{let i=new Ma().parse(x0(vu.split(",")[1])),e=new cs(i.data,i.width,i.height,i.format,i.type);e.mapping=ps,e.colorSpace=Ct,e.minFilter=e.magFilter=Mt,e.needsUpdate=!0;let t=new Ss(zt);Tn.environment=t.fromEquirectangular(e).texture,e.dispose()}Tn.environmentIntensity=.85;Tn.environmentRotation.y=.9;var di=new ds("#fff4e6",2.1);di.position.set(-2.6,4.6,8);di.castShadow=!0;di.shadow.mapSize.set(2048,2048);di.shadow.radius=6;di.shadow.bias=-4e-4;di.shadow.normalBias=.015;Object.assign(di.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:16});Tn.add(di);var Pu=new ds("#fff",1.6);Pu.position.set(4,2,-5);Tn.add(Pu);var xc=(i,e)=>new Ks(i.map(t=>new V(t[0],t[1],0)),!1,"centripetal").getPoints(e).map(t=>new qe(t.x,t.y)),Rs=Cs?72:128,y0=Cs?fs:$s,Ua=(i,e)=>new y0(Cs?i:{...i,...e}),qn=-.66,sn=.42,Iu=new js(.985,.705,sn-qn,Rs,1,!0);Iu.translate(0,(qn+sn)/2,0);var A0=new bi(xc([[0,qn+.05],[.6,qn+.05],[.655,qn+.035],[.672,qn-.004],[.69,qn-.012],[.704,qn-.002],[.7065,qn+.008]],26),Rs),S0=new bi(xc([[.984,sn-.004],[1,sn+.01],[1.012,sn+.03],[1.005,sn+.05],[.985,sn+.055],[.968,sn+.045],[.958,sn],[.93,sn-.16],[.9,sn-.3]],40),Rs),M0=new bi(xc([[.86,.2],[.99,.16],[1.055,.09],[1.075,.03],[1.085,.002],[1.112,-.004],[1.124,.008],[1.12,.03],[1.106,.085],[1.099,.104],[1.086,.114],[1.081,.126],[1.078,.15],[1.062,.2],[1.02,.246],[.965,.264],[.92,.256],[.888,.232],[.874,.2],[.868,.186]],110),Rs),yc=new us(.872,Rs);yc.rotateX(-xn/2);yc.translate(0,.19,0);var Ac=new us(.9,Rs);Ac.rotateX(xn/2);Ac.translate(0,.17,0);var E0=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=9;for(let r=0;r<65536;r++){n=n*16807%2147483647;let o=110+n%60;t.data.set([o,o,o,255],r*4)}e.putImageData(t,0,0);let s=new Qs(i);return s.wrapS=s.wrapT=wi,s.repeat.set(10,3),s})(),_a=Ua({roughness:.42,metalness:0},{clearcoat:.55,clearcoatRoughness:.22}),Ca=Ua({roughness:.4},{clearcoat:.5,clearcoatRoughness:.2}),Au=Ua({color:"#101011",roughness:.36,bumpMap:E0,bumpScale:.25},{clearcoat:.25,clearcoatRoughness:.35}),Su=Ua({color:"#f4ede2",roughness:.4,side:en},{});function Bu(){let i=new un,e=new un,t=(n,s,r=i,o=1)=>{let a=new Ot(n,s);return a.castShadow=!!o,a.receiveShadow=!0,r.add(a),a};return t(Iu,_a),t(A0,Su),t(S0,Su),t(M0,Au,e),t(yc,Ca,e),t(Ac,Au,e,0),e.position.y=sn-.02,i.add(e),i.userData.t=e,i}var yn=new un,xr=Bu();yn.add(xr);Tn.add(yn);yn.visible=!1;var Ra=[],Ni=new Ot(new Ti(1,1),new Yt({transparent:!0,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float a;void main(){float d=length(v);gl_FragColor=vec4(.08,.01,0.,a*pow(max(0.,1.-d),1.9));}"}));Ni.rotation.x=-xn/2+.16;Ni.renderOrder=-1;Tn.add(Ni);var w0={topo:[.3,-.12,0,2.25,1.75,0,.5],zero:[xn/2,0,0,2.25,2.25,0,0],abre:[-.25,.5,.3,2.3,2.2,0,0],rotulo:[.1,0,-.05,2.25,1.45,0,.5],onde:[.34,-.45,-.34,2.35,2.1,0,0],pedido:[.2,-.2,0,2.25,1.5,0,.5],fim:[.42,.3,.14,2.3,1.78,0,0]},mr=[...document.querySelectorAll("[data-pose]")].map(i=>({e:i,n:i.dataset.pose,fx:i.querySelector(".fx"),sl:i.querySelector(".slot")})),b0=matchMedia("(hover:hover) and (pointer:fine)").matches,vr=1,Li=scrollY,Sc=1,Yn=1,Pa=1;function yr(){let i=scrollY;Sc=kt.clientWidth,Yn=innerHeight,Pa=_s.clientHeight||Yn,mr.forEach(e=>{let t=e.e.getBoundingClientRect(),n=(e.fx||e.e).getBoundingClientRect(),s=e.sl.getBoundingClientRect();e.t0=t.top+i,e.h=t.height,e.r=[s.left+s.width/2,s.top+s.height/2-n.top,s.width,s.height],e.solta=!e.fx&&e.h>Yn*1.04})}function Mc(){let i=kt.clientWidth,e=_s.clientHeight||innerHeight,t=i/e<.85;zt.setPixelRatio(Cs?.62*Math.min(1,vr+.25):Math.min(devicePixelRatio||1,t?2:1.5)*vr),zt.setSize(i,e,!1),fi.aspect=i/e,fi.updateProjectionMatrix()}var mc=0,gc=0;addEventListener("scroll",()=>{Li=scrollY},{passive:!0});addEventListener("resize",()=>{(kt.clientWidth!=mc||Math.abs(innerHeight-gc)>140)&&(mc=kt.clientWidth,gc=innerHeight,Mc(),yr())});mc=kt.clientWidth;gc=innerHeight;Mc();yr();new ResizeObserver(yr).observe(document.body);document.fonts.ready.then(yr);var Qn=0,Ia=0,Ts=null,Du=0,Uu=0;addEventListener("pointerdown",i=>{i.target.closest("a,button,input,.painel")||(Ts=[i.clientX,Qn])});addEventListener("pointermove",i=>{if(Du=i.clientX/innerWidth-.5,Uu=i.clientY/innerHeight-.5,Ts){let e=Ts[1]+(i.clientX-Ts[0])*.009;Ia=e-Qn,Qn=e}});["pointerup","pointercancel"].forEach(i=>addEventListener(i,()=>Ts=null));function uc(i){let e=w0[i.n],t=gr/Pa,n=i.t0-Li,[s,r,o,a]=i.r,c=i.n=="abre"?-Pa*.55:r;i.solta?c+=i.n=="fim"?Math.min(n,Yn*.3):n:i.n=="fim"&&(c+=Math.min(0,n));let l=e[3],f=e[4];if(i.n=="pedido"){let u=Lu(window.__potes||1);l=u.c*2.3,f=(u.l-1)*Ba+1.6}return[(s-Sc/2)*t,-(c-Pa/2)*t,Math.min(o/l,a/f)*t,e[0],e[1],e[2],e[5],e[6]]}var Ba=1.3,Lu=i=>{let e=i<2?1:i<7?2:3;return{c:e,l:Math.ceil(i/e)}},vc=(i,e,t)=>i.map((n,s)=>nn(n,e[s],t)),Ea=null,Mu=null,Eu=-1,fc=[...document.querySelectorAll("#onde li")];function T0(){let i=Yn*.5,e=0;mr.forEach((a,c)=>{a.top=a.t0-Li,a.top<=i&&(e=c)});let t=mr[e],n=mr[e+1],s=mr[e-1],r=uc(t),o=Yn*.56;if(n){let a=n.top-i;a<o&&(r=vc(r,uc(n),xu(1-a/o)*.5))}if(s){let a=i-t.top;a<o&&(r=vc(uc(s),r,.5+.5*xu(a/o)))}return{p:r,s:t,pr:t.h>Yn*1.2?Da(-t.top/(t.h-Yn)):Da(-t.top/t.h+.5)}}var vt={giro:0,sp:0,ped:0,k:0},dc=0;function ws(i,e,t){let n=T0(),s=1-Math.exp(-i*(Ta?14:8));Ea=Ea?vc(Ea,n.p,s):n.p.slice();let r=n.s.n;Mu!=r&&(Mu=r,kt.dataset.cena=r);let o=r=="zero"&&n.pr>.5?1:0;if(o!=Eu&&(Eu=o,kt.dataset.vez=o),r=="onde"){let I=Math.min(fc.length-1,Math.floor(n.pr*fc.length));I!=ws.li&&(ws.li=I,fc.forEach((P,b)=>P.classList.toggle("on",b==I)))}dc=Ta?1:Math.min(1,dc+i/1.3);let a=1-Math.pow(1-dc,4),c=Ta?0:1,l=Ea;vt.sp=nn(vt.sp,o*2*xn,1-Math.exp(-i*5)),r!="zero"&&(vt.sp=0+(r=="abre"?0:vt.sp)),vt.giro=nn(vt.giro,r=="rotulo"?(n.pr-.5)*-1.1:r=="onde"?n.pr*2*xn:0,s),r!="onde"&&vt.giro>xn&&(vt.giro-=2*xn),Ts||(Ia*=.94,Qn+=Ia,Math.abs(Ia)<.002&&(Qn=nn(Qn,Math.round(Qn/(2*xn))*2*xn,1-Math.exp(-i*1.4))));let f=window.__potes||1,u=r=="pedido"?1:0;vt.ped=nn(vt.ped,u,1-Math.exp(-i*9));let p=Lu(f);yn.position.set(l[0],l[1]+c*Math.sin(e*1.2)*.02*(1-vt.ped)-(1-a)*3,0),yn.scale.setScalar(l[2]),yn.rotation.set(l[3]+Uu*.08*c*(1-vt.ped),0,l[5]+(1-a)*-.5);let g=I=>{let P=Math.floor(I/p.c),b=I%p.c,B=Math.min(p.c,f-P*p.c);return[(b-(B-1)/2)*2.29,P*Ba-(p.l-1)*Ba/2]},A=g(0);if(vt.x=nn(vt.x||0,A[0]*u,s),vt.y=nn(vt.y||0,A[1]*u,s),xr.position.set(vt.x,vt.y,0),xr.rotation.y=l[4]+Qn+vt.giro+vt.sp+(Du*.35*c+c*Math.sin(e*.6)*.05)*(r=="zero"?0:1)+(1-a)*-2.5,u)for(;Ra.length<f-1;){let I=Bu();I.userData.y=null,yn.add(I),Ra.push(I)}Ra.forEach((I,P)=>{let b=P+1<f&&vt.ped>.02,B=I.userData;if(!b||!u){B.s=nn(B.s||0,0,s*1.3),B.s<.02&&(I.visible=!1,B.y=null),I.scale.setScalar(Math.max(.001,B.s));return}let D=g(P+1);B.y==null&&(B.y=D[1]+2.2+P*.18,B.v=0,B.x=D[0],B.s=1),I.visible=!0,B.s=nn(B.s,1,s),B.v+=-26*(B.y>D[1]?1:0)*i,B.y+=B.v*i,B.y<D[1]&&(B.v<-1.2?(B.y=D[1],B.v*=-.22):(B.y=nn(B.y,D[1],s*2>1?1:s*2),B.v=0)),B.x=nn(B.x,D[0],s),I.position.set(B.x,B.y,0),I.scale.setScalar(B.s),I.rotation.y=l[4]+Qn+Math.sin(P*2.3)*.25});let M=u?(p.l-1)*Ba/2:0,v=nn(1,u?p.c:1,vt.ped);Ni.position.set(l[0],l[1]-l[2]*(.66*Math.cos(l[3])+.16+M),-.05),Ni.scale.set(l[2]*2.5*v,l[2]*.95,1),Ni.material.uniforms.a.value=l[7]*a*.9;let m=r=="abre"&&l[1]>gr*.95;!t&&!(m&&ws.fora)&&zt.render(Tn,fi),t||(ws.fora=m)}var wu=0,wa=0,ba=0,pc=0,bu=0;function Nu(i){let e=(i-wu)/1e3,t=Math.min(.05,e||.016);wu=i,pc=pc||i,_0(t),i-pc>3500&&e<1&&(wa+=e,++ba>=60&&(bu=ba/wa,wa/ba>.024&&vr>.5&&(vr=vr>.8?.75:.5,Mc()),wa=ba=0,bs&&(bs.textContent=Cu+`
`+Sc+"x"+Yn+" x"+devicePixelRatio+"  3D "+_s.width+"x"+_s.height+`
`+Math.round(bu)+" quadros por segundo"))),ws(t,i/1e3),window.__parado||requestAnimationFrame(Nu)}var bs=null;/teste/.test(location.search)&&(bs=document.createElement("div"),bs.style.cssText="position:fixed;z-index:99;left:16px;top:76px;background:#000;color:#fff;font:600 16px/1.5 monospace;padding:16px;white-space:pre-wrap;border-radius:12px;max-width:90vw",bs.textContent="Medindo. Role a p\xE1gina.",document.body.append(bs));var rn=null;function _0(i){if(rn==null)return;let e=Li+(rn-Li)*(1-Math.exp(-i*(Ta?15:9)));Math.abs(rn-e)<.6?(scrollTo(0,rn),Li=rn,rn=null):(Li=e,scrollTo(0,e))}b0&&(kt.style.scrollBehavior="auto",addEventListener("wheel",i=>{if(i.ctrlKey||i.shiftKey||Math.abs(i.deltaX)>Math.abs(i.deltaY))return;i.preventDefault();let e=i.deltaY*(i.deltaMode==1?34:i.deltaMode==2?innerHeight:1);rn=Da((rn??scrollY)+e,0,kt.scrollHeight-innerHeight)},{passive:!1}),addEventListener("mousedown",()=>rn=null),addEventListener("keydown",()=>rn=null),document.querySelectorAll('a[href^="#"]').forEach(i=>i.addEventListener("click",e=>{let t=document.querySelector(i.getAttribute("href"));t&&(e.preventDefault(),rn=t.getBoundingClientRect().top+scrollY)})));function Ou(){let i=()=>{let e=innerHeight/2;document.querySelectorAll("[data-pose]").forEach(t=>{let n=t.getBoundingClientRect();if(n.top<=e&&n.bottom>e){kt.dataset.cena=t.dataset.pose;let s=-n.top/(n.height-innerHeight||1);if(kt.dataset.vez=t.id=="zero"&&s>.5?1:0,t.id=="onde"){let r=t.querySelectorAll("li");r.forEach((o,a)=>o.classList.toggle("on",a==Math.max(0,Math.min(r.length-1,Math.floor(s*r.length)))))}}})};addEventListener("scroll",i,{passive:!0}),i()}window.__passo=(i=60)=>{for(let e=0;e<i;e++)ws(1/60,2+e/60,e<i-1)};window.__sai=(i,e,t,n,s)=>(zt.setPixelRatio(1),zt.setSize(t,n,!1),fi.aspect=t/n,fi.updateProjectionMatrix(),yn.position.set(0,0,0),xr.position.set(0,0,0),yn.rotation.set(i,0,0),xr.rotation.y=e,yn.scale.setScalar(s?gr/2.5:Math.min(gr/1.9,gr*t/n/2.3)),Ni.visible=!1,Ra.forEach(r=>r.visible=!1),zt.render(Tn,fi),_s.toDataURL("image/png"));var C0=new nr,Tu=i=>new Promise((e,t)=>C0.load(i,n=>{n.colorSpace=Lt,n.anisotropy=Cs?1:Math.min(8,zt.capabilities.getMaxAnisotropy()),e(n)},0,t));Promise.all([Tu("rotulo.jpg"),Tu("tampa.jpg")]).then(([i,e])=>{i.wrapS=wi,i.offset.x=.25,_a.map=i,Ca.map=e;for(let[t,n]of[[_a,i],[Ca,e]])t.emissive.set("#fff"),t.emissiveMap=n,t.emissiveIntensity=.2;_a.needsUpdate=Ca.needsUpdate=!0,yn.visible=!0,yr(),zt.compile(Tn,fi),kt.classList.add("pronto"),window.__parado?__passo(2):requestAnimationFrame(Nu)}).catch(()=>{kt.classList.add("sem3d"),Ou()});})();
