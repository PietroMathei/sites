(function(){
var L=[
['Não quer pegar','Bateria, arranque ou alternador','M3 8h18v11H3z M6 8V5h3v3 M15 8V5h3v3 M6 13h4 M14 13h4 M16 11v4'],
['Freio ou suspensão','Freio ou suspensão fazendo barulho ou estranho','M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M12 9v4 M12 16h.01 M3 6a11 11 0 0 0 0 12 M21 6a11 11 0 0 1 0 12'],
['Óleo','Troca de óleo ou luz do óleo acesa','M3 11h4l3 2h4l6-3-4 8H7v-5 M10 13V9 M8 9h5 M21 15v2'],
['Ar não gela','Ar condicionado não está gelando','M12 3v18 M4 7.5l16 9 M20 7.5l-16 9 M9 4l3 3 3-3 M9 20l3-3 3 3'],
['Luz do motor','Luz do motor ou da injeção acesa','M4 10h3V8h4V6H9 M11 8h4l3 3h2V9h2v9h-2v-2h-2l-2 3h-7l-3-3H4z M2 11v5 M2 13h2'],
['Revisão','Revisão geral (correia, óleo, freios)','M15 4a5 5 0 0 0-5 7l-7 7 3 3 7-7a5 5 0 0 0 7-6l-3 3-3-1-1-3z']];
var NS='http://www.w3.org/2000/svg',on=[];
function $(i){return document.getElementById(i)}
L.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
 var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');var p=document.createElementNS(NS,'path');p.setAttribute('d',x[2]);s.appendChild(p);
 b.appendChild(s);b.appendChild(document.createTextNode(x[0]));
 b.onclick=function(){on[i]=!on[i];b.setAttribute('aria-pressed',on[i]?'true':'false');texto()};$('luzes').appendChild(b)});
function texto(){
 var sel=L.filter(function(x,i){return on[i]}).map(function(x){return '- '+x[1]});
 var m='Oi! Queria marcar um horário na oficina.\nCarro: '+($('carro').value.trim()||'vou informar')+'\nO que está acontecendo:\n'+(sel.length?sel.join('\n'):'- quero explicar na conversa')+'\nQuando: '+$('quando').value+', '+$('periodo').value.toLowerCase();
 var o=$('obs').value.trim(),n=$('nome').value.trim();
 if(o)m+='\nDetalhe: '+o;if(n)m+='\nMeu nome: '+n;
 $('previa').textContent=m;$('enviar').href='https://wa.me/5547999925213?text='+encodeURIComponent(m)}
document.addEventListener('input',texto);document.addEventListener('change',texto);texto()})();