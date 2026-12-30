(function(){
var f=document.getElementById('f'),p=document.getElementById('previa'),a=document.getElementById('enviar');
function v(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
function data(x){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(x);return m?m[3]+'/'+m[2]+'/'+m[1]:''}
function monta(){var n=f.querySelector('#nome').value.trim(),d=data(f.querySelector('#dia').value);
var t=['Oi! Quero marcar uma aula na Campeche Surf School.'];
if(n)t.push('Nome: '+n);
t.push('Experiência: '+v('nivel'),'Treino: '+v('treino'),'Pessoas: '+v('pessoas'),'Período: '+v('periodo'),'Material: '+v('material'));
if(d)t.push('Dia: '+d);
t.push('Tem vaga? Qual o valor?');
var s=t.join('\n');p.textContent=s;a.href='https://wa.me/5548996806449?text='+encodeURIComponent(s)}
f.addEventListener('input',monta);f.addEventListener('change',monta);f.addEventListener('submit',function(e){e.preventDefault()});monta();
})();
