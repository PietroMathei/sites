(function(){
var NS='http://www.w3.org/2000/svg',svg=document.getElementById('planta');
function $(i){return document.getElementById(i)}
function v(n){return document.querySelector('input[name='+n+']:checked').value}
function num(i,max){var n=Number($(i).value);return n>=10&&n<=max?Math.round(n):0}
function el(t,a,txt){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(txt)e.textContent=txt;svg.appendChild(e)}
function tudo(){
 var l=num('larg',2000),a=num('alt',600),peca=v('peca'),vidro=v('vidro'),perfil=v('perfil');
 svg.replaceChildren();
 if(l&&a){var k=Math.min(320/l,230/a),w=l*k,h=a*k,x=(400-w)/2+14,y=(250-h)/2+12;
  var cor={'Incolor':'#bfe6ea','Fumê':'#5d6b70','Verde':'#8cc9a8'}[vidro]||'#bfe6ea';
  var al={'Preto':'#14181a','Branco':'#cfd6d8','Natural':'#98a2a6'}[perfil]||'#0d2b33';
  el('rect',{x:x,y:y,width:w,height:h,fill:peca==='Espelho'?'#d5dde0':cor,'fill-opacity':.8,stroke:al,'stroke-width':7});
  var f=peca==='Sacada'?Math.min(8,Math.max(2,Math.round(l/60))):(peca==='Box de banheiro'||peca==='Janela ou porta de vidro'||peca==='Porta automática')?2:peca.indexOf('Portão')===0?Math.min(24,Math.round(l/14)):1;
  for(var i=1;i<f;i++)el('line',{x1:x+w*i/f,y1:y,x2:x+w*i/f,y2:y+h,stroke:al,'stroke-width':4});
  el('text',{x:x+w/2,y:y+h+26,'text-anchor':'middle','font-size':17,'font-weight':700,fill:'#0d2b33'},l+' cm');
  el('text',{x:x-12,y:y+h/2,'text-anchor':'middle','font-size':17,'font-weight':700,fill:'#0d2b33',transform:'rotate(-90 '+(x-12)+' '+(y+h/2)+')'},a+' cm');
 }else el('text',{x:200,y:150,'text-anchor':'middle','font-size':17,fill:'#0d2b33'},'Coloque a largura e a altura');
 var m='Oi! Queria um orçamento.\nPeça: '+peca+'\nMedida aproximada: '+(l&&a?l+' cm de largura x '+a+' cm de altura':'ainda não medi')+'\nVidro: '+vidro+'\nAlumínio: '+perfil;
 var b=$('local').value.trim(),n=$('nome').value.trim();
 if(b)m+='\nLocal: '+b;if(n)m+='\nMeu nome: '+n;
 $('previa').textContent=m;$('enviar').href='https://wa.me/5547991601577?text='+encodeURIComponent(m)}
document.addEventListener('input',tudo);document.addEventListener('change',tudo);tudo()})();