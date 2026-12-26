var $=function(i){return document.getElementById(i)};
// [nome, preço publicado (0 = sob avaliação), horas]
var S=[['Lavação premium',100,1],['Higienização interna',450,4],['Detalhamento automotivo',900,8],['Polimento e proteção',1200,8],['Vitrificação da pintura',1500,8],['Descontaminação de pintura',280,2],['Vitrificação de rodas',600,2],['Polimento técnico',800,6],['Proteção de couro',500,2],['Película nano cerâmica',1800,4],['Película nano carbon',1200,4],['PPF frontal',6000,8],['PPF capô e para-choque',4500,6],['PPF áreas críticas',1500,4],['PPF no carro todo',0,0],['Envelopamento',0,0]];
var grupos=[['Lavar e renovar',[0,1,2,5,8]],['Brilho e proteção da pintura',[7,3,4,6]],['PPF e envelopamento',[13,12,11,14,15]],['Película nos vidros',[9,10]]];
var reais=function(n){return 'R$ '+n.toLocaleString('pt-BR')};
var caixas=[];
grupos.forEach(function(g){
  var fs=document.createElement('fieldset'),lg=document.createElement('legend');lg.textContent=g[0];fs.append(lg);
  g[1].forEach(function(i){
    var l=document.createElement('label');l.className='s';
    var c=document.createElement('input');c.type='checkbox';c.value=i;caixas[i]=c;
    var n=document.createElement('span');n.textContent=S[i][0];
    var p=document.createElement('strong');p.textContent=S[i][1]?reais(S[i][1]):'sob avaliação';
    l.append(c,n,p);fs.append(l);
  });
  $('lista').append(fs);
});
function marcados(){return caixas.filter(function(c){return c.checked}).map(function(c){return Number(c.value)})}
var zonas=[].slice.call(document.querySelectorAll('.z'));
function grupoDe(s){return s===12?[12,11]:s===9?[9,10]:[s]}
zonas.forEach(function(z){
  var s=Number(z.dataset.s);
  z.setAttribute('tabindex','0');z.setAttribute('role','button');z.setAttribute('aria-label',S[s][0]);
  function troca(){var g=grupoDe(s),tem=g.some(function(i){return caixas[i].checked});
    if(tem)g.forEach(function(i){caixas[i].checked=false});else caixas[s].checked=true;atualiza()}
  z.addEventListener('click',troca);
  z.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();troca()}});
});
var hoje=new Date();hoje.setMinutes(hoje.getMinutes()-hoje.getTimezoneOffset());
$('dia').min=hoje.toISOString().slice(0,10);
function horas(){
  var v=$('dia').value,fim=v&&new Date(v+'T12:00').getDay()===6?14:18,ant=$('hora').value;
  $('hora').textContent='';
  for(var m=450;m<fim*60;m+=30)$('hora').add(new Option(Math.floor(m/60)+':'+(m%60?'30':'00')));
  if([].some.call($('hora').options,function(o){return o.value===ant}))$('hora').value=ant;
}
function data(v){var p=v.split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:''}
function soma(){return marcados().reduce(function(a,i){return a+S[i][1]},0)}
function msg(){
  var m=marcados(),t='Oi, Glória Detail! Quero agendar um horário.\n\nServiços:\n';
  t+=m.length?m.map(function(i){return '- '+S[i][0]+' ('+(S[i][1]?reais(S[i][1]):'sob avaliação')+')'}).join('\n'):'- (a escolher)';
  t+='\n';
  if(soma())t+='Soma dos valores do site: '+reais(soma())+'\n';
  t+='Carro: '+($('modelo').value.trim()||'(a informar)')+'\n';
  t+='Dia: '+(data($('dia').value)||'(a combinar)')+' às '+$('hora').value+'\n';
  if($('nome').value.trim())t+='Meu nome: '+$('nome').value.trim()+'\n';
  return t+'\nPode confirmar o valor para o meu carro e se tem horário?';
}
function atualiza(){
  horas();
  var m=marcados();
  zonas.forEach(function(z){z.classList.toggle('on',grupoDe(Number(z.dataset.s)).some(function(i){return caixas[i].checked}))});
  var h=m.reduce(function(a,i){return a+S[i][2]},0),av=m.some(function(i){return !S[i][1]});
  $('soma').textContent=reais(soma());
  $('info').textContent=m.length?m.length+(m.length>1?' serviços':' serviço')+', cerca de '+h+' h de trabalho'+(av?', mais o que é sob avaliação':''):'Nada marcado ainda';
  $('previa').textContent=msg();$('aviso').textContent='';
}
function problema(){
  if(!marcados().length)return 'Marque pelo menos um serviço.';
  if(!$('modelo').value.trim())return 'Falta o modelo do carro.';
  if(!$('nome').value.trim())return 'Falta o seu nome.';
  var v=$('dia').value;if(!v)return 'Escolha o dia.';
  if(v<$('dia').min)return 'Esse dia já passou. Escolha outro.';
  if(new Date(v+'T12:00').getDay()===0)return 'Domingo a loja fecha. Escolha de segunda a sábado.';
  return '';
}
$('f').addEventListener('input',atualiza);
$('f').addEventListener('change',atualiza);
$('f').addEventListener('submit',function(e){
  e.preventDefault();var p=problema();$('aviso').textContent=p;
  if(!p)window.open('https://wa.me/5547997417022?text='+encodeURIComponent(msg()),'_blank','noopener');
});
atualiza();
