/* Conta, armazenamento no navegador e pequenas ajudas de tela */
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const ls={le(k,p=null){try{return JSON.parse(localStorage.getItem('spv-'+k))??p}catch{return p}},poe(k,v){try{localStorage.setItem('spv-'+k,JSON.stringify(v))}catch{}},tira(k){try{localStorage.removeItem('spv-'+k)}catch{}}};
function aviso(t,c=''){let b=$('avisos');if(!b){b=document.createElement('div');b.id='avisos';b.setAttribute('role','status');document.body.append(b)}const e=document.createElement('div');e.className=c;e.textContent=t;b.append(e);setTimeout(()=>e.remove(),c?9000:3800)}
async function copia(t,m='Copiado'){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}aviso(m)}
const Conta={atual(){const e=ls.le('sessao');const c=e&&ls.le('conta-'+e);return c&&PLANOS[c.plano]?c:null},
 entra(email,plano,nome){const a=ls.le('conta-'+email,{});const c={zap:'',marca:'',logo:'',...a,email,plano:plano||a.plano,nome:a.nome||nome||email.split('@')[0]};ls.poe('conta-'+email,c);ls.poe('sessao',email);return c},
 salva(c){ls.poe('conta-'+c.email,c)},sai(){ls.tira('sessao');location.href='entrar.html'},
 exige(){const c=this.atual();if(!c)location.replace('entrar.html');return c},
 mes(){const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)},
 uso(c){return ls.le('uso-'+this.mes()+'-'+c.email,{p:[],f:[]})},
 /* conta cada site uma vez por mes; devolve false quando o limite acabou */
 gasta(c,t,id){const u=this.uso(c),l=PLANOS[c.plano][t=='p'?'previas':'finais'];if(u[t].includes(id))return true;if(u[t].length>=l)return false;u[t].push(id);ls.poe('uso-'+this.mes()+'-'+c.email,u);return true},
 pode(c,id){return PLANOS[c.plano].versoes.includes(id.includes('-')?id.split('-')[1]:'especial')}};
const Banco=(()=>{let p;const abre=()=>p??=new Promise((ok,no)=>{const r=indexedDB.open('site-pronto',1);r.onupgradeneeded=()=>r.result.createObjectStore('sites',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const faz=async(m,f)=>{const d=await abre();return new Promise((ok,no)=>{const t=d.transaction('sites',m),r=f(t.objectStore('sites'));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})};
 return{le:id=>faz('readonly',s=>s.get(id)),poe:o=>faz('readwrite',s=>s.put(o)),tira:id=>faz('readwrite',s=>s.delete(id)),todos:async e=>(await faz('readonly',s=>s.getAll())).filter(x=>x.dono==e).sort((a,b)=>b.ed-a.ed)}})();
const nomeModelo=id=>{const[r,v]=id.split('-'),R=RAMOS.find(x=>x.id==r);return v?R.n+', '+VERSOES.find(x=>x[0]==v)[1]:ESPECIAIS.find(x=>x.id==r).n+', especial'};
async function criaSite(c,modelo,nome){const s={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),dono:c.email,modelo,st:nome?{n:nome}:{},cr:Date.now(),ed:Date.now(),ab:[]};await Banco.poe(s);return s}
/* estado dentro do link: comprimido, sem as fotos enviadas */
const Link={async poe(o){const s=JSON.parse(JSON.stringify(o,(k,v)=>typeof v=='string'&&v.startsWith('data:')?undefined:v)),b=new Uint8Array(await new Response(new Blob([JSON.stringify(s)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
 async le(t){const b=Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text())}};
const temFoto=st=>JSON.stringify(st).includes('"data:');
/* avisa em qualquer aba do sistema quando uma previa e aberta */
function escutaAberturas(c,f){addEventListener('storage',e=>{if(e.key!='spv-abriu'||!e.newValue)return;const a=JSON.parse(e.newValue);if(a.dono!=c.email)return;if(PLANOS[c.plano].aviso)aviso(a.nome+' abriu a prévia agora. Boa hora pra chamar!','am');f&&f(a)})}
document.addEventListener('click',e=>{const x=e.target.closest('[data-fecha]');if(x)x.closest('dialog').close()});
/* diminui a imagem antes de guardar; isso tambem tira a localizacao da foto */
async function imagem(f,max=1500,transparente=0){if(!f)throw new Error('Nenhuma imagem escolhida.');if(!/^image\/(png|jpe?g|webp|gif|heic|heif|avif)$/i.test(f.type))throw new Error('Use uma foto JPG, PNG ou WebP.');let b;try{b=await createImageBitmap(f)}catch{throw new Error('Não consegui abrir essa imagem. Tente em JPG ou PNG.')}const k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL(transparente?'image/png':'image/jpeg',.82)}
