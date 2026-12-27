(function(){
var f=document.getElementById('f'),$=function(i){return document.getElementById(i)},NS='http://www.w3.org/2000/svg';
function v(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
function el(n,a,t){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;$('plano').appendChild(e);return e}
function m(c){return (c/100).toFixed(2).replace('.',',')+' m'}
function up(){
 var fmt=v('fmt'),L=fmt==='Em L',c=Number($('comp').value),l=Number($('larg').value),o=Math.max(Number($('perna').value),l+5);
 $('box-perna').hidden=!L;
 $('comp-v').textContent=m(c);$('larg-v').textContent=m(l);$('perna-v').textContent=m(o);
 var svg=$('plano');svg.textContent='';
 var H=L?o:l,W=Math.max(c,l),fs=Math.max(W,H)/22,pad=fs*2.6;
 svg.setAttribute('viewBox',(-pad)+' '+(-pad)+' '+(W+pad*1.4)+' '+(H+pad*1.6));
 var pts=L?[[0,0],[c,0],[c,l],[l,l],[l,o],[0,o]]:[[0,0],[c,0],[c,l],[0,l]];
 el('polygon',{points:pts.join(' '),fill:'#2c5247',stroke:'#c9a45c','stroke-width':fs/7});
 var rec=Array.prototype.map.call(f.querySelectorAll('input[name="rec"]:checked'),function(e){return e.value});
 var st={fill:'none',stroke:'#eceeea','stroke-width':fs/8},x0=L?l:0,livre=c-x0;
 rec.forEach(function(r,i){
  var w=Math.min(r==='Cuba'?50:58,livre/rec.length*.8),h=Math.min(r==='Cuba'?40:48,l*.7),cx=x0+livre*(i+.5)/rec.length;
  var a={x:cx-w/2,y:(l-h)/2,width:w,height:h,rx:r==='Cuba'?8:2};for(var k in st)a[k]=st[k];el('rect',a);
  if(r==='Cooktop')[[-.22,-.2],[.22,-.2],[-.22,.2],[.22,.2]].forEach(function(q){var b={cx:cx+q[0]*w,cy:l/2+q[1]*h,r:Math.min(w,h)*.12};for(var k in st)b[k]=st[k];el('circle',b)})});
 var tx={'font-size':fs,fill:'#18211e','text-anchor':'middle','font-family':'B, sans-serif'};
 el('text',Object.assign({x:c/2,y:-fs},tx),m(c));
 var yy=(L?o:l)/2;el('text',Object.assign({x:-fs,y:yy,transform:'rotate(-90 '+(-fs)+' '+yy+')'},tx),m(L?o:l));
 var area=(c*l+(L?(o-l)*l:0))/10000,a=area.toFixed(2).replace('.',',');
 $('area').textContent='Cerca de '+a+' m²';
 var nome=$('nome').value.trim(),loc=$('local').value.trim();
 var t='Oi! '+(nome?'Aqui é '+nome+'. ':'')+'Vim pelo site e quero um orçamento.\n\nPeça: '+v('amb').toLowerCase()+', formato '+(L?'em L':'reto')+'\nComprimento: '+m(c)+(L?'\nOutro lado do L: '+m(o):'')+'\nProfundidade: '+m(l)+'\nÁrea aproximada: '+a+' m²\nRecortes: '+(rec.length?rec.join(' e ').toLowerCase():'nenhum')+'\nMaterial: '+(v('mat')==='Quero ajuda pra escolher'?'quero ajuda pra escolher':v('mat').toLowerCase());
 if(loc)t+='\nLocal: '+loc;
 t+='\n\nComo a gente faz para medir?';
 $('previa').textContent=t;$('enviar').href='https://wa.me/5547984119842?text='+encodeURIComponent(t)}
f.addEventListener('input',up);f.addEventListener('change',up);f.addEventListener('submit',function(e){e.preventDefault()});up()})();
