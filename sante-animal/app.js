(function(){
var f=document.getElementById('f'),$=function(i){return document.getElementById(i)};
function v(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
var d=new Date(),p=function(n){return('0'+n).slice(-2)};$('dia').min=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
function up(){
 var pet=$('pet').value.trim(),tag=$('tag');
 tag.textContent=pet?(pet.length>12?pet.slice(0,11)+'…':pet):'seu pet';
 tag.setAttribute('font-size',pet.length>7?18:28);
 var serv=Array.prototype.map.call(f.querySelectorAll('input[name="serv"]:checked'),function(e){return e.value.toLowerCase()});
 var dia=$('dia').value,dt='',aviso='';
 if(dia){var x=new Date(dia+'T12:00:00');if(x.getDay()===0)aviso='Domingo não está no horário de atendimento. Escolha de segunda a sábado.';else if(dia<$('dia').min)aviso='Essa data já passou. Escolha outra.';else dt=['domingo','segunda','terça','quarta','quinta','sexta','sábado'][x.getDay()]+', '+p(x.getDate())+'/'+p(x.getMonth()+1)}
 $('aviso').textContent=aviso;
 var tutor=$('tutor').value.trim(),obs=$('obs').value.trim();
 var t='Oi! '+(tutor?'Aqui é '+tutor+'. ':'')+'Vim pelo site e quero marcar um horário.\n\nPet: '+(pet?pet+', ':'')+v('bicho').toLowerCase()+' de porte '+v('porte').toLowerCase()+'\nServiço: '+(serv.length?serv.join(', '):'quero uma orientação')+'\nDia: '+(dt||'a combinar')+'\nPeríodo: '+v('per').toLowerCase();
 if(obs)t+='\nCuidado: '+obs;
 t+='\n\nTem horário?';
 $('previa').textContent=t;$('enviar').href='https://wa.me/554732244787?text='+encodeURIComponent(t)}
f.addEventListener('input',up);f.addEventListener('change',up);f.addEventListener('submit',function(e){e.preventDefault()});up()})();
