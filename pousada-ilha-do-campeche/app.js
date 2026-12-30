(function(){
var f=document.getElementById('f'),p=document.getElementById('previa'),a=document.getElementById('enviar'),av=document.getElementById('aviso'),sel=document.getElementById('studio'),portas=document.querySelectorAll('.porta');
function data(x){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(x);return m?m[3]+'/'+m[2]+'/'+m[1]:''}
function monta(){var i=f.querySelector('#ida').value,v=f.querySelector('#volta').value,n=f.querySelector('#nome').value.trim(),noites=0,erro='';
if(i&&v){noites=Math.round((Date.parse(v)-Date.parse(i))/864e5);if(!(noites>0)){erro='A saída precisa ser depois da chegada.';noites=0}}
av.textContent=erro;av.hidden=!erro;
var t=['Oi! Quero consultar uma reserva na Pousada Ilha do Campeche.'];
if(n)t.push('Nome: '+n);
t.push('Chegada: '+(data(i)||'a combinar'),'Saída: '+(data(v)&&!erro?data(v):'a combinar'));
if(noites)t.push('Noites: '+noites);
t.push('Pessoas: '+f.querySelector('input[name="pessoas"]:checked').value,'Studio: '+sel.value);
var x=[].map.call(f.querySelectorAll('input[name="extra"]:checked'),function(e){return e.value});
if(x.length)t.push('Também quero: '+x.join(', '));
t.push('Tem vaga? Qual o valor?');
var s=t.join('\n');p.textContent=s;a.href='https://wa.me/5548988807981?text='+encodeURIComponent(s);
[].forEach.call(portas,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===sel.value)})}
[].forEach.call(portas,function(b){b.addEventListener('click',function(){sel.value=b.getAttribute('data-s');monta();document.getElementById('reserva').scrollIntoView()})});
f.addEventListener('input',monta);f.addEventListener('change',monta);f.addEventListener('submit',function(e){e.preventDefault()});monta();
})();
