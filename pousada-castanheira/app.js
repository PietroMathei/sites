document.querySelectorAll('img').forEach(function(img){function some(){var f=img.closest('figure');if(f){f.hidden=true;var s=f.closest('section');if(s&&s.classList.contains('trab')&&!s.querySelector('figure:not([hidden])'))s.hidden=true;return}var c=img.closest('.capa,.foto,.selo');if(c)c.classList.add('sem');img.hidden=true}img.addEventListener('error',some);if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))some()});
(function(){
var $=function(i){return document.getElementById(i)},form=$('form'),grade=$('grade');
for(var i=0;i<90;i++)grade.appendChild(document.createElement('i'));
var hoje=new Date();hoje.setMinutes(hoje.getMinutes()-hoje.getTimezoneOffset());
$('ida').min=$('volta').min=hoje.toISOString().slice(0,10);
function br(d){return d.split('-').reverse().join('/')}
function pessoas(){var n=Math.round(Number($('pessoas').value))||1;return Math.min(90,Math.max(1,n))}
function texto(){
var tipo=form.querySelector('input[name=tipo]:checked').value,n=pessoas(),a=$('ida').value,b=$('volta').value,
usos=[].map.call(form.querySelectorAll('input[name=uso]:checked'),function(c){return c.value}),
nome=$('nome').value.trim(),obs=$('obs').value.trim(),
l=['Oi! Vim pelo site e queria um orçamento para um grupo.',(nome?'Meu nome: '+nome:''),'Tipo: '+tipo,'Pessoas: '+n];
if(a)l.push('Chegada: '+br(a));
if(b)l.push('Saída: '+br(b));
if(a&&b&&b>a){var no=Math.round((new Date(b)-new Date(a))/864e5);l.push('Noites: '+no)}
if(usos.length)l.push('Queremos usar: '+usos.join(', '));
if(obs)l.push('Dúvida: '+obs);
l.push('Tem disponibilidade? Qual o valor?');
return l.filter(Boolean).join('\n')}
function pinta(){var n=pessoas();if(document.activeElement!==$('qtd'))$('qtd').value=n;$('menos').disabled=n<=1;$('mais').disabled=n>=90;[].forEach.call(form.querySelectorAll('.rap button'),function(b){var s=Number(b.dataset.n)===n;b.className=s?'on':'';b.setAttribute('aria-pressed',s)});[].forEach.call(grade.children,function(d,i){d.className=i<n?'on':''});$('resumo').textContent=texto()}
function vai(n){$('pessoas').value=Math.min(90,Math.max(1,n));$('qtd').value=pessoas();pinta()}
$('menos').onclick=function(){vai(pessoas()-1)};$('mais').onclick=function(){vai(pessoas()+1)};
[].forEach.call(form.querySelectorAll('.rap button'),function(b){b.onclick=function(){vai(Number(b.dataset.n))}});
$('qtd').addEventListener('focus',function(){this.select()});
$('qtd').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'');var n=Number(this.value);if(n){$('pessoas').value=Math.min(90,n);if(n>90)this.value=90}});
$('qtd').addEventListener('blur',function(){vai(pessoas())});
$('qtd').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();this.blur()}});
form.addEventListener('input',function(){$('erro').textContent='';if($('ida').value)$('volta').min=$('ida').value;pinta()});
form.addEventListener('submit',function(e){e.preventDefault();var a=$('ida').value,b=$('volta').value;
if(!a||!b){$('erro').textContent='Escolha a data de chegada e a de saída.';return}
if(b<=a){$('erro').textContent='A saída precisa ser depois da chegada.';return}
window.open('https://wa.me/5547991912103?text='+encodeURIComponent(texto()),'_blank','noopener')});
pinta()})();
