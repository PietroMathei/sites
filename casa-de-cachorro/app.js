(function(){
var f=document.getElementById('f'),p=document.getElementById('previa'),a=document.getElementById('enviar'),tit=document.getElementById('titulo');
function v(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
function campo(id){return f.querySelector('#'+id).value.trim()}
function monta(){var c=campo('cao'),q=campo('quando'),n=campo('nome');
tit.textContent=c||'Seu cão';
var j=[].map.call(f.querySelectorAll('input[name="jeito"]:checked'),function(e){return e.value.toLowerCase()});
var t=['Oi! Quero saber sobre '+v('servico').toLowerCase()+' na A Casa de Cachorro.'];
if(n)t.push('Meu nome: '+n);
if(c)t.push('Nome do cão: '+c);
t.push('Porte: '+v('porte'),'Idade: '+v('idade'),'Castrado: '+v('castrado'));
if(j.length)t.push('Jeito dele: '+j.join(', '));
if(q)t.push('Quando: '+q);
t.push('Tem vaga? Qual o valor?');
var s=t.join('\n');p.textContent=s;a.href='https://wa.me/5548991514320?text='+encodeURIComponent(s)}
f.addEventListener('input',monta);f.addEventListener('change',monta);f.addEventListener('submit',function(e){e.preventDefault()});monta();
})();
