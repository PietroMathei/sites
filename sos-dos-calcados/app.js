(function(){
var NS='http://www.w3.org/2000/svg';
var itens={
 'Calçado':{vb:'0 0 420 250',p:[
  ['Cabedal ou costura','M50 170 C38 115 52 62 95 55 L150 62 C175 108 212 126 272 135 L265 175 Z'],
  ['Bico','M272 135 C335 142 388 155 393 185 L265 185 L265 175 Z'],
  ['Sola','M130 175 L265 175 L265 185 L393 185 C396 201 383 209 362 209 L250 207 C225 190 180 189 130 196 Z'],
  ['Salto','M50 170 L130 175 L130 220 L58 220 Z'],
  ['Palmilha ou forro','M95 55 C108 36 141 40 150 62 C135 74 108 72 95 55 Z']]},
 'Bolsa':{vb:'0 0 420 270',p:[
  ['Alça','M130 90 C130 0 290 0 290 90 L262 90 C262 35 158 35 158 90 Z'],
  ['Zíper','M70 90 L350 90 L352 115 L68 115 Z'],
  ['Couro ou costura','M68 115 L352 115 L372 245 L48 245 Z'],
  ['Fecho','M185 130 L235 130 L235 170 L185 170 Z']]},
 'Mala':{vb:'0 0 420 290',p:[
  ['Puxador','M160 70 L160 15 L260 15 L260 70 L240 70 L240 35 L180 35 L180 70 Z'],
  ['Zíper','M100 70 L320 70 L320 100 L100 100 Z'],
  ['Casco ou tecido','M100 100 L320 100 L320 245 L100 245 Z'],
  ['Rodinhas','M115 245 h50 v30 h-50 Z M255 245 h50 v30 h-50 Z']]}};
var atual='Calçado',marcados=[];
function $(i){return document.getElementById(i)}
function botao(t,on,fn){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',on);b.onclick=fn;return b}
function alterna(n){var i=marcados.indexOf(n);if(i<0)marcados.push(n);else marcados.splice(i,1);desenha()}
function desenha(){
 $('abas').replaceChildren.apply($('abas'),Object.keys(itens).map(function(k){return botao(k,k===atual,function(){atual=k;marcados=[];desenha()})}));
 var d=itens[atual],s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',d.vb);s.setAttribute('role','img');s.setAttribute('aria-label','Desenho: '+atual+'. Toque na parte com problema.');
 d.p.forEach(function(x){var p=document.createElementNS(NS,'path');p.setAttribute('d',x[1]);p.setAttribute('class','parte'+(marcados.indexOf(x[0])>=0?' on':''));p.onclick=function(){alterna(x[0])};s.appendChild(p)});
 $('desenho').replaceChildren(s);
 $('lista').replaceChildren.apply($('lista'),d.p.map(function(x){return botao(x[0],marcados.indexOf(x[0])>=0,function(){alterna(x[0])})}));
 texto()}
function texto(){
 var n=$('nome').value.trim(),o=$('obs').value.trim();
 var m='Oi! Queria um orçamento de conserto.\nPeça: '+atual+'\nProblema em: '+(marcados.length?marcados.join(', '):'ainda não sei, vou mandar foto');
 if(o)m+='\nDetalhe: '+o;
 if(n)m+='\nMeu nome: '+n;
 m+='\nVou mandar a foto em seguida.';
 $('previa').textContent=m;$('enviar').href='https://wa.me/5547999466470?text='+encodeURIComponent(m)}
$('nome').oninput=texto;$('obs').oninput=texto;desenha()})();