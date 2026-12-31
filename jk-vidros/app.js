(function(){
'use strict';
var FONE='554833721573',NS='http://www.w3.org/2000/svg';
var T='Trocar o quebrado',C='Consertar',N='Fazer novo';
// p: pontos do vidro na casa; t: posição do nome; a: folga do toque
var P={
 telhado:{n:'Telhado de vidro',r:'Telhado',o:[N,C,T],m:['Largura','Comprimento'],p:[[176,27],[292,94],[282,112],[166,45]],t:[262,58,'start'],a:6},
 espelho:{n:'Espelho',o:[N,T],m:['Largura','Altura'],e:['Borda lisa','Borda bisotada'],p:[[36,130],[86,130],[86,180],[36,180]],t:[61,160]},
 cuba:{n:'Tampo de cuba',r:'Cuba',o:[N,T],m:['Largura','Profundidade'],p:[[32,202],[92,202],[92,211],[32,211]],t:[62,198],a:12},
 box:{n:'Box de banheiro',r:'Box',o:[N,C,T],m:['Largura','Altura'],p:[[102,138],[162,138],[162,239],[102,239]],t:[132,193],d:132},
 janela:{n:'Janela',o:[T,C],m:['Largura','Altura'],p:[[186,130],[272,130],[272,192],[186,192]],t:[229,166],d:229},
 sacada:{n:'Fechamento de sacada',r:'Sacada',o:[N,T],m:['Largura','Altura'],p:[[292,132],[390,132],[390,236],[292,236]],t:[341,189],d:[325,357]},
 prateleira:{n:'Prateleira de vidro',r:'Prateleira',o:[N,T],m:['Largura','Profundidade'],p:[[36,302],[102,302],[102,309],[36,309]],t:[69,324],a:18},
 tampo:{n:'Tampo de mesa',r:'Tampo',o:[N,T],m:['Largura','Comprimento'],p:[[94,330],[208,330],[208,339],[94,339]],t:[151,325],a:18},
 porta:{n:'Porta',o:[T,C],m:['Largura','Altura'],p:[[232,272],[280,272],[280,388],[232,388]],t:[256,334]},
 muro:{n:'Muro de vidro',r:'Muro',o:[N,T],m:['Largura','Altura'],p:[[298,322],[394,322],[394,388],[298,388]],t:[346,360],d:346},
 portao:{n:'Portão',o:[C],m:['Largura','Altura']}
};
var G=[['Dentro de casa',['box','espelho','cuba','tampo','prateleira']],['Fora de casa',['sacada','muro','telhado']],['Troca e conserto',['janela','porta','portao']]];
var lista=[];
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function s(t,a,pai,x){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(x)e.textContent=x;pai.appendChild(e);return e}
function acha(id){return lista.filter(function(i){return i.id===id})[0]}

Object.keys(P).forEach(function(id){
 var d=P[id];if(!d.p)return;
 var g=s('g',{'class':'peca',id:'v-'+id,role:'button',tabindex:0,'aria-pressed':'false','aria-label':d.n},$('casa'));
 var xs=d.p.map(function(q){return q[0]}),ys=d.p.map(function(q){return q[1]});
 var a=d.a||0,x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 if(id==='telhado')s('polygon',{points:'176,18 300,90 282,122 156,48',fill:'transparent'},g);
 else s('rect',{x:x0-2,y:y0-a,width:x1-x0+4,height:y1-y0+2*a,fill:'transparent'},g);
 s('polygon',{'class':'v',points:d.p.join(' ')},g);
 if(y1-y0>40&&id!=='telhado'){s('line',{'class':'r',x1:x0+8,y1:y0+26,x2:x0+26,y2:y0+8},g)}
 [].concat(d.d||[]).forEach(function(x){s('line',{x1:x,y1:y0,x2:x,y2:y1,stroke:'#14705c','stroke-width':2},g)});
 var fino=y1-y0<20,cx=x1-13,cy=(y0+y1)/2,f=fino?11:0;
 var c=id==='telhado'?[[214,49,244,90],[206,72,252,68]]:fino?[[cx-f,cy-f,cx+f,cy+f],[cx+f,cy-f,cx-f,cy+f]]:[[x0+5,y0+5,x1-5,y1-5],[x1-5,y0+5,x0+5,y1-5]];
 c.forEach(function(l){s('line',{'class':'x',x1:l[0],y1:l[1],x2:l[2],y2:l[3],pathLength:1},g)});
 s('text',{x:d.t[0],y:d.t[1],'text-anchor':d.t[2]||'middle',stroke:fino||id==='telhado'?'none':'#e8fbf8','stroke-width':5,'paint-order':'stroke','stroke-linejoin':'round'},g,d.r||d.n);
 g.addEventListener('click',function(){alterna(id)});
 g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();alterna(id)}});
});
G.forEach(function(g){
 var d=h('div'),u=h('ul');d.appendChild(h('h3','',g[0]));
 g[1].forEach(function(id){var li=h('li'),b=h('button');b.type='button';b.id='l-'+id;b.appendChild(h('span','',P[id].n));b.appendChild(h('b','','Adicionar'));b.addEventListener('click',function(){alterna(id)});li.appendChild(b);u.appendChild(li)});
 d.appendChild(u);$('grupos').appendChild(d);
});
function alterna(id){
 var i=acha(id);
 if(i){lista.splice(lista.indexOf(i),1);var e=$('i-'+id);if(e)e.remove()}
 else{i={id:id,o:P[id].o[0],e:P[id].e?P[id].e[0]:'',l:0,a:0};lista.push(i);$('itens').appendChild(cartao(i))}
 pinta();
}
function escolhas(i,campo,ops,rot){
 var d=h('div','op');d.setAttribute('role','radiogroup');d.setAttribute('aria-label',rot);
 ops.forEach(function(o){var l=h('label'),r=h('input');r.type='radio';r.name=i.id+'-'+campo;r.checked=i[campo]===o;r.addEventListener('change',function(){i[campo]=o;pinta()});l.appendChild(r);l.appendChild(h('span','',o));d.appendChild(l)});
 return d;
}
function cartao(i){
 var d=P[i.id],f=h('div','item');f.id='i-'+i.id;
 var c=h('div','cab');c.appendChild(h('strong','',d.n));var t=h('button','tirar','Tirar');t.type='button';t.setAttribute('aria-label','Tirar '+d.n);t.addEventListener('click',function(){alterna(i.id)});c.appendChild(t);f.appendChild(c);
 f.appendChild(escolhas(i,'o',d.o,'O que fazer'));
 if(d.e)f.appendChild(escolhas(i,'e',d.e,'Borda'));
 var m=h('div','med');
 ['l','a'].forEach(function(k,n){var l=h('label','',d.m[n]+' em cm'),p=h('input','campo');p.type='number';p.inputMode='numeric';p.min=1;p.max=2000;p.placeholder='Se souber';p.addEventListener('input',function(){var v=Number(p.value);i[k]=v>=1&&v<=2000?Math.round(v):0;pinta()});l.appendChild(p);m.appendChild(l)});
 f.appendChild(m);return f;
}
function limpa(id){return $(id).value.replace(/\s+/g,' ').trim().slice(0,60)}
function texto(){
 var r=['Oi, JK Vidros! Queria um orçamento:',''];
 lista.forEach(function(i,n){
  var d=P[i.id],m=[];if(i.l)m.push(d.m[0].toLowerCase()+' '+i.l+' cm');if(i.a)m.push(d.m[1].toLowerCase()+' '+i.a+' cm');
  r.push((n+1)+'. '+d.n+': '+i.o.toLowerCase()+(i.e&&i.o?', '+i.e.toLowerCase():'')+(m.length?', '+m.join(' e '):', ainda sem medida'));
 });
 var b=limpa('bairro'),o=limpa('nome');r.push('');
 if(b)r.push('Bairro: '+b);if(o)r.push('Nome: '+o);
 if($('foto').checked)r.push('Já mando a foto aqui.');
 return r.join('\n').trim();
}
function pinta(){
 var n=lista.length;
 Object.keys(P).forEach(function(id){var on=!!acha(id),v=$('v-'+id),l=$('l-'+id);if(v){v.classList.toggle('on',on);v.setAttribute('aria-pressed',on)}l.setAttribute('aria-pressed',on);l.lastChild.textContent=on?'Tirar':'Adicionar'});
 $('vazio').hidden=n>0;$('grade').hidden=!n;
 $('caco').hidden=!lista.some(function(i){return i.o===T});
 var m=texto();$('previa').textContent=m;$('enviar').href='https://wa.me/'+FONE+'?text='+encodeURIComponent(m);
 document.querySelectorAll('.acao').forEach(function(a){
  if(n){a.textContent='Ver meu pedido ('+n+(n>1?' itens)':' item)');a.href='#pedido';a.removeAttribute('target')}
  else{a.textContent='Chamar no WhatsApp';a.href='https://wa.me/'+FONE+'?text='+encodeURIComponent('Oi, JK Vidros! Queria um orçamento.');a.target='_blank';a.rel='noopener'}
 });
}
['nome','bairro'].forEach(function(i){$(i).addEventListener('input',pinta)});$('foto').addEventListener('change',pinta);
if('IntersectionObserver' in window)new IntersectionObserver(function(e){$('barra').classList.toggle('fora',e[0].isIntersecting&&lista.length>0)},{rootMargin:'0px 0px -45% 0px'}).observe($('pedido'));
pinta();
})();
