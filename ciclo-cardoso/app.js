(function(){
var f=document.getElementById('f'),$=function(i){return document.getElementById(i)};
function v(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
var antes='Adulto';
function aro(q,h){
 if(q==='Criança'){if(h<100)return 'Aro 12';if(h<115)return 'Aro 16';if(h<130)return 'Aro 20';if(h<145)return 'Aro 24';return 'Aro 26'}
 var quadro=h<165?'quadro 15 a 16':h<175?'quadro 17':h<185?'quadro 18 a 19':'quadro 20 ou maior';
 return (h<160?'Aro 26 ou 27,5, ':'Aro 29, ')+quadro}
function up(){
 var q=v('quem'),r=$('altura');
 if(q!==antes){r.value=q==='Criança'?120:172;antes=q}
 var h=Number(r.value),res=aro(q,h),m=(h/100).toFixed(2).replace('.',',')+' m';
 $('alt-v').textContent=m;$('res').textContent=res;
 var nome=$('nome').value.trim(),obs=$('obs').value.trim();
 var ex=Array.prototype.map.call(f.querySelectorAll('input[name="extra"]:checked'),function(e){return e.value.toLowerCase()});
 var t='Oi! '+(nome?'Aqui é '+nome+'. ':'')+'Vim pelo site e quero ver uma bicicleta.\n\nPara: '+q.toLowerCase()+'\nAltura: '+m+'\nUso: '+v('uso').toLowerCase()+'\nReferência que o site mostrou: '+res.toLowerCase();
 if(ex.length)t+='\nTambém quero ver: '+ex.join(', ');
 if(obs)t+='\nObs.: '+obs;
 t+='\n\nO que vocês têm?';
 $('previa').textContent=t;$('enviar').href='https://wa.me/554733411839?text='+encodeURIComponent(t)}
f.addEventListener('input',up);f.addEventListener('change',up);f.addEventListener('submit',function(e){e.preventDefault()});up()})();
