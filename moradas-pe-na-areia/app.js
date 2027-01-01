'use strict';
document.querySelectorAll('img').forEach(function(i){function x(){(i.closest('[data-foto]')||i).classList.add('sem-foto')}i.addEventListener('error',x);if(i.complete&&!i.naturalWidth)x()});
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function marcado(n){var e=document.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
function marcados(n){return Array.prototype.map.call(document.querySelectorAll('input[name="'+n+'"]:checked'),function(e){return e.value})}
function dataBR(v){return v?v.split('-').reverse().join('/'):''}

var casas=Array.prototype.slice.call(document.querySelectorAll('.casa'));
function monta(){
 var n=Math.floor(Number(val('qtd')))||0,pet=document.getElementById('pet').checked,de=val('de'),ate=val('ate'),vis=0;
 casas.forEach(function(c){var ok=n<=Number(c.dataset.max)&&(!pet||c.dataset.pet==='1');c.classList.toggle('fora',!ok);if(ok)vis++;else c.querySelector('input').checked=false});
 var noites=de&&ate?Math.round((Date.parse(ate)-Date.parse(de))/864e5):0;
 var av=vis?(vis===1?'1 hospedagem serve':vis+' hospedagens servem')+' para o seu grupo.':'Passa de 14 pessoas ou não há opção assim. Fale no WhatsApp para dividir o grupo.';
 if(de&&ate&&noites<1)av='A saída precisa ser depois da chegada.';else if(noites>0)av+=' '+noites+(noites===1?' noite.':' noites.');
 document.getElementById('aviso').textContent=av;
 var m='Oi, Júnior! Vim pelo site e queria consultar uma hospedagem na Pinheira.';
 if(val('nome'))m+='\nNome: '+val('nome');
 m+='\nOpção: '+(marcado('casa')||'quero uma sugestão');
 if(noites>0)m+='\nChegada: '+dataBR(de)+'\nSaída: '+dataBR(ate)+' ('+noites+(noites===1?' noite)':' noites)');else m+='\nDatas: a combinar';
 if(n>0)m+='\nPessoas: '+n;
 if(pet)m+='\nLevo um pet de pequeno porte';
 document.getElementById('previa').textContent=m;
 document.getElementById('zap').href='https://wa.me/5548999307245?text='+encodeURIComponent(m);
}
document.addEventListener('input',monta);document.addEventListener('change',monta);document.getElementById('f').addEventListener('submit',function(e){e.preventDefault()});monta();
