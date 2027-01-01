'use strict';
document.querySelectorAll('img').forEach(function(i){function x(){(i.closest('[data-foto]')||i).classList.add('sem-foto')}i.addEventListener('error',x);if(i.complete&&!i.naturalWidth)x()});
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function marcado(n){var e=document.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
function marcados(n){return Array.prototype.map.call(document.querySelectorAll('input[name="'+n+'"]:checked'),function(e){return e.value})}
function dataBR(v){return v?v.split('-').reverse().join('/'):''}

var f=document.getElementById('ficha');
function monta(){
 var q=marcados('q'),m='Oi! Vim pelo site e queria levar o carro na oficina.';
 if(val('nome'))m+='\nNome: '+val('nome');
 var c=[val('marca'),val('modelo'),val('ano')].filter(Boolean).join(' ');
 if(c)m+='\nCarro: '+c;
 if(val('km'))m+='\nKm: '+val('km');
 if(q.length)m+='\nPreciso ver:\n- '+q.join('\n- ');
 if(val('obs'))m+='\nDetalhe: '+val('obs');
 if(val('dia'))m+='\nDia que quero levar: '+dataBR(val('dia'));
 document.getElementById('previa').textContent=m;
 document.getElementById('zap').href='https://wa.me/5548999674906?text='+encodeURIComponent(m);
}
f.addEventListener('input',monta);f.addEventListener('submit',function(e){e.preventDefault()});monta();
