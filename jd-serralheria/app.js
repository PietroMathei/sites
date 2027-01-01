'use strict';
document.querySelectorAll('img').forEach(function(i){function x(){(i.closest('[data-foto]')||i).classList.add('sem-foto')}i.addEventListener('error',x);if(i.complete&&!i.naturalWidth)x()});
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function marcado(n){var e=document.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
function marcados(n){return Array.prototype.map.call(document.querySelectorAll('input[name="'+n+'"]:checked'),function(e){return e.value})}
function dataBR(v){return v?v.split('-').reverse().join('/'):''}

var NS='http://www.w3.org/2000/svg',des=document.getElementById('des');
function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);des.appendChild(e);return e}
function ln(a,b,c,d,w){el('line',{x1:a,y1:b,x2:c,y2:d,stroke:'#fff','stroke-width':w||2})}
function txt(x,y,s,r){var e=el('text',{x:x,y:y,fill:'#fff','font-size':16,'text-anchor':'middle','font-family':'B,sans-serif'});if(r)e.setAttribute('transform','rotate(-90 '+x+' '+y+')');e.textContent=s}
function num(id,min,max){var n=Number(val(id).replace(',','.'));return n>=min&&n<=max?n:0}
function br(n){return String(n).replace('.',',')}
function desenha(){
 while(des.firstChild)des.removeChild(des.firstChild);
 var it=val('item'),l=num('larg',.3,30),a=num('alt',.3,10),i,x0,y0;
 var L=l||3,A=a||2.2,s=Math.min(320/L,220/A),w=L*s,h=A*s;x0=40+(340-w)/2;y0=20+(230-h)/2;
 el('rect',{x:x0,y:y0,width:w,height:h,fill:'none',stroke:'#fff','stroke-width':4});
 var n=Math.max(3,Math.min(30,Math.round(w/16)));
 if(/Escada/.test(it)){for(i=1;i<8;i++)ln(x0,y0+h*i/8,x0+w,y0+h*i/8)}
 else if(/pantogr/.test(it)){for(i=0;i<n;i++){var p=x0+w*i/n,q=x0+w*(i+1)/n;for(var j=0;j<4;j++){ln(p,y0+h*j/4,q,y0+h*(j+1)/4,1);ln(q,y0+h*j/4,p,y0+h*(j+1)/4,1)}}}
 else if(/Mezanino|Estrutura/.test(it)){ln(x0,y0+h*.22,x0+w,y0+h*.22,5);for(i=0;i<=3;i++)ln(x0+w*i/3,y0+h*.22,x0+w*i/3,y0+h,5);ln(x0,y0+h,x0+w/3,y0+h*.22,1)}
 else if(/Portas/.test(it)){ln(x0+w/2,y0,x0+w/2,y0+h,4);ln(x0,y0+h*.45,x0+w,y0+h*.45,1)}
 else if(/entulho/.test(it)){ln(x0,y0,x0+w*.18,y0+h);ln(x0+w,y0,x0+w*.82,y0+h);ln(x0+w*.18,y0+h,x0+w*.82,y0+h,4)}
 else{for(i=1;i<n;i++)ln(x0+w*i/n,y0,x0+w*i/n,y0+h)}
 var by=y0+h+16;ln(x0,by,x0+w,by,1);ln(x0,by-6,x0,by+6,1);ln(x0+w,by-6,x0+w,by+6,1);txt(x0+w/2,by+20,br(L)+' m');
 var lx=x0-14;ln(lx,y0,lx,y0+h,1);ln(lx-6,y0,lx+6,y0,1);ln(lx-6,y0+h,lx+6,y0+h,1);txt(lx-10,y0+h/2,br(A)+' m',1);
 var med=(l?br(l)+' m de largura':'largura a medir')+' e '+(a?br(a)+' m de altura':'altura a medir');
 document.getElementById('resumo').textContent=it+', '+med+'.';
 var m='Oi! Vim pelo site e queria um orçamento.\n\nPeça: '+it+'\nMedidas aproximadas: '+med+'\nÉ para: '+val('local')+'\nCidade: '+val('cidade')+(val('bairro')?'\nBairro: '+val('bairro'):'')+(val('obs')?'\nDetalhe: '+val('obs'):'');
 document.getElementById('zap').href='https://wa.me/5548984630894?text='+encodeURIComponent(m);
}
document.getElementById('f').addEventListener('input',desenha);document.getElementById('f').addEventListener('submit',function(e){e.preventDefault()});desenha();
