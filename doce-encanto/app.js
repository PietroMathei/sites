var $=function(i){return document.getElementById(i)};
var sabores=['Torta Belga','3 Leites com morango','Amor de ninho','Strudel de maçã','Encantada','Siria','ZAZA','Quero uma sugestão'];
sabores.forEach(function(s,i){
  var l=document.createElement('label');l.className='sabor';
  var b=document.createElement('b');b.textContent=s;
  var r=document.createElement('input');r.type='radio';r.name='sabor';r.value=s;if(!i)r.checked=true;
  l.append(b,r);$('sabores').append(l);
});
for(var h=11;h<=19;h++)['00','30'].forEach(function(m){$('hora').add(new Option(h+':'+m))});
$('hora').add(new Option('20:00'));
var hoje=new Date();hoje.setMinutes(hoje.getMinutes()-hoje.getTimezoneOffset());
$('dia').min=hoje.toISOString().slice(0,10);
function qtd(){var n=Math.floor(Number($('pessoas').value));return n>=2&&n<=200?n:0}
function torta(){
  var n=Math.min(qtd()||8,40),svg=$('torta'),ns='http://www.w3.org/2000/svg';
  svg.textContent='';
  function el(t,a){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);svg.append(e)}
  el('circle',{r:106,fill:'#f6fbf4'});el('circle',{r:92,fill:'#ffd35c'});
  for(var i=0;i<28;i++){var a=i/28*Math.PI*2;el('circle',{cx:(Math.cos(a)*86).toFixed(1),cy:(Math.sin(a)*86).toFixed(1),r:9,fill:'#f6fbf4'})}
  el('circle',{r:74,fill:'#c81e50'});
  for(var j=0;j<n;j++){var b=j/n*Math.PI*2-Math.PI/2;el('line',{x1:0,y1:0,x2:(Math.cos(b)*96).toFixed(1),y2:(Math.sin(b)*96).toFixed(1),stroke:'#3a0f3d','stroke-width':1.6})}
  $('fatias').textContent=qtd()?(qtd()>40?'Mais de 40 pessoas: combine o tamanho no WhatsApp':n+' fatias, uma para cada pessoa'):'';
}
function data(v){var p=v.split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:''}
function msg(){
  var s=document.querySelector('input[name=sabor]:checked').value;
  var t='Oi, Doce Encanto! Quero fazer uma encomenda.\n\n';
  t+='Torta: '+s+'\n';
  t+='Para: '+(qtd()||'(a combinar)')+' pessoas\n';
  t+='Retirada: '+(data($('dia').value)||'(dia a combinar)')+' às '+$('hora').value+'\n';
  [['ocasiao','Ocasião'],['escrita','Escrever na torta'],['obs','Observações'],['nome','Meu nome']].forEach(function(c){
    var v=$(c[0]).value.trim();if(v)t+=c[1]+': '+v+'\n'});
  return t+'\nPode me passar o valor e confirmar se dá para esse dia?';
}
function problema(){
  if(!qtd())return 'Coloque de 2 a 200 pessoas.';
  var v=$('dia').value;if(!v)return 'Escolha o dia da retirada.';
  if(v<$('dia').min)return 'Esse dia já passou. Escolha outro.';
  if(new Date(v+'T12:00').getDay()===0)return 'Domingo a confeitaria fecha. Escolha de segunda a sábado.';
  if(!$('nome').value.trim())return 'Falta o seu nome.';
  return '';
}
function atualiza(){$('previa').textContent=msg();$('aviso').textContent=''}
$('f').addEventListener('input',function(){atualiza();torta()});
$('f').addEventListener('submit',function(e){
  e.preventDefault();var p=problema();$('aviso').textContent=p;
  if(!p)window.open('https://wa.me/554730336007?text='+encodeURIComponent(msg()),'_blank','noopener');
});
atualiza();torta();
