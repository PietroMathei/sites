document.querySelectorAll('img').forEach(function(img){function some(){var f=img.closest('figure');if(f){f.hidden=true;var s=f.closest('section');if(s&&s.classList.contains('trab')&&!s.querySelector('figure:not([hidden])'))s.hidden=true;return}var c=img.closest('.capa,.foto,.selo');if(c)c.classList.add('sem');img.hidden=true}img.addEventListener('error',some);if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))some()});
(function(){
var $=function(i){return document.getElementById(i)},form=$('form'),lis=[].slice.call(document.querySelectorAll('.itens li'));
function qtd(li){var n=Math.round(Number(li.querySelector('output').textContent))||0;return Math.min(50,Math.max(0,n))}
function escolhidos(){return lis.filter(function(l){return qtd(l)>0}).map(function(l){var n=qtd(l);return n+' '+(n>1?l.dataset.varios:l.dataset.um)})}
function texto(){var it=escolhidos(),nome=$('nome').value.trim(),bairro=$('bairro').value.trim(),q=$('quando').value,obs=$('obs').value.trim(),
l=['Oi! Vim pelo site e queria um orçamento de limpeza.',nome?'Meu nome: '+nome:'','',it.length?'Peças:':'Peças: (marque acima)'].concat(it.map(function(i){return '- '+i}));
l.push('','Impermeabilização: '+($('imper').checked?'sim':'não'));
if(bairro)l.push('Bairro: '+bairro);
if(q)l.push('Melhor período: '+q.toLowerCase());
if(obs)l.push('Detalhes: '+obs);
return l.join('\n').replace(/\n{3,}/g,'\n\n')}
function pinta(){var t=0;lis.forEach(function(l){var n=qtd(l);t+=n;l.classList.toggle('on',n>0)});
$('total').textContent=t?escolhidos().join(', ').slice(0,70):'Nenhuma peça marcada';$('previa').textContent=texto()}
lis.forEach(function(l){l.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;l.querySelector('output').textContent=Math.min(50,Math.max(0,qtd(l)+Number(b.dataset.d)));pinta()})});
form.addEventListener('input',pinta);
form.addEventListener('submit',function(e){e.preventDefault();
if(!escolhidos().length){$('total').textContent='Marque pelo menos uma peça';$('orcamento').scrollIntoView();return}
window.open('https://wa.me/5547996313860?text='+encodeURIComponent(texto()),'_blank','noopener')});
pinta()})();
