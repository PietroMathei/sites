(function(){
var E=window.ESTOQUE,LOJA='5548999191582',OFI='554832443837',PX='https://s3.amazonaws.com/altimus2.arquivos.prod/1ea0d5c0-8037-4a03-820a-5863f83c5f6c/fotos/veiculo/';
function $(i){return document.getElementById(i)}
function each(l,f){[].forEach.call(l,f)}
function wa(n,t){return 'https://wa.me/'+n+'?text='+encodeURIComponent(t)}
function brl(v){return 'R$ '+v.toLocaleString('pt-BR')}
function km(c){return c.k===null?'Km a consultar':c.k===0?'0 km':c.k.toLocaleString('pt-BR')+' km'}
function foto(p,w){return 'https://wsrv.nl/?url='+encodeURIComponent(PX+p)+'&w='+w+'&output=webp&q=78'}
function img(p,w,alt,x){return '<img src="'+foto(p,w)+'" data-o="'+PX+p+'" alt="'+alt+'" '+(x||'')+'>'}
document.addEventListener('error',function(e){var t=e.target;if(t.tagName=='IMG'&&t.dataset.o){var o=t.dataset.o;delete t.dataset.o;t.src=o}},true);
function nome(c){return c.b+' '+c.m}
function full(c){return nome(c)+' '+c.v+' '+c.a}
each(document.querySelectorAll('[data-l]'),function(a){a.href=wa(LOJA,'Olá! Vim pelo site da Garage 345 e quero falar sobre um veículo.');a.target='_blank';a.rel='noopener'});
each(document.querySelectorAll('[data-o]'),function(a){a.href=wa(OFI,'Olá! Vim pelo site da Garage 345 e quero falar com a oficina.');a.target='_blank';a.rel='noopener'});

/* vitrine */
var V=['ferrari-california','porsche-911','porsche-cayenne','porsche-panamera'].map(function(s){return E.filter(function(c){return c.u.indexOf(s)==0})[0]});
$('pick').innerHTML=V.map(function(c,i){return '<button type="button" aria-pressed="false" data-i="'+i+'"><b>'+nome(c)+'</b><span>'+brl(c.p)+'</span></button>'}).join('')+'<a class="ver" href="#" id="vv"></a>';
var vi=-1;function vit(i){if(i==vi)return;vi=i;var c=V[i],n=new Image();n.alt=full(c)+' no salão da Garage 345';n.dataset.o=PX+c.g[0];n.src=foto(c.g[0],1800);
 $('ph').appendChild(n);var ok=function(){requestAnimationFrame(function(){if(vi!=i)return n.remove();each($('ph').children,function(x){if(x!=n){x.classList.remove('on');setTimeout(function(){x.remove()},700)}});n.classList.add('on')})};n.onload=ok;
 each($('pick').querySelectorAll('button'),function(b,k){b.setAttribute('aria-pressed',k==i)});$('vv').textContent='Ver fotos e detalhes, '+c.a+', '+km(c)}
each($('pick').querySelectorAll('button'),function(b){b.onclick=function(){vit(+b.dataset.i)}});$('vv').onclick=function(e){e.preventDefault();abre(V[vi])};vit(0);

/* estoque */
var TP=[['','Todos',function(){return 1}],['esportivo','Esportivos'],['suv','SUVs'],['picape','Picapes'],['carro','Sedãs e hatches'],['ele','Híbridos e elétricos',function(c){return c.f=='Híbrido'||c.f=='Elétrico'}],['zero','0 km',function(c){return c.k===0}],['moto','Motos'],['trabalho','Trabalho']];
TP.forEach(function(t){if(!t[2])t[2]=function(c){return c.t==t[0]}});
var tipo='',lim=12,cmp=[];
$('tipos').innerHTML=TP.map(function(t){return '<button type="button" aria-pressed="'+(t[0]=='')+'" data-t="'+t[0]+'">'+t[1]+'<i>'+E.filter(t[2]).length+'</i></button>'}).join('');
each($('tipos').children,function(b){b.onclick=function(){tipo=b.dataset.t;lim=12;draw()}});
var mk={};E.forEach(function(c){mk[c.b]=(mk[c.b]||0)+1});Object.keys(mk).sort().forEach(function(m){$('fm').add(new Option(m+' ('+mk[m]+')',m))});
function sem(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
E.forEach(function(c){c.s=sem([c.b,c.m,c.v,c.a,c.f,c.c,c.o,c.x.join(' ')].join(' '))});
function lista(){var q=sem($('q').value).split(/\s+/).filter(Boolean),m=$('fm').value,p=+$('fp').value,an=+$('fa').value,kk=$('fk').value,o=$('fo').value,t=TP.filter(function(x){return x[0]==tipo})[0][2];
 return E.filter(function(c){return t(c)&&(!m||c.b==m)&&(!p||c.p<=p)&&(!an||c.a>=an)&&(!kk||c.k!==null&&c.k<=+kk)&&q.every(function(w){return c.s.indexOf(w)>-1})}).sort(function(a,b){return o=='p'?a.p-b.p:o=='a'?b.a-a.a||b.p-a.p:o=='k'?(a.k===null?9e9:a.k)-(b.k===null?9e9:b.k)||b.p-a.p:b.p-a.p})}
function card(c){var i=E.indexOf(c),on=cmp.indexOf(c)>-1;return '<article class="cd"><button type="button" class="im" data-a="'+i+'" aria-label="Ver fotos do '+nome(c)+'">'+img(c.g[0],640,full(c),'loading="lazy" width="640" height="427"')+(c.k===0?'<em>0 km</em>':'')+'</button><div class="tx"><h3>'+nome(c)+'</h3><p class="ve">'+c.v+'</p><p class="fx">'+[c.a,km(c),c.f,c.c].filter(Boolean).join(', ')+'</p><div class="pr">'+brl(c.p)+'</div><div class="ac"><button type="button" class="b" data-a="'+i+'">Ver detalhes</button><button type="button" class="cmp" data-c="'+i+'" aria-pressed="'+on+'">'+(on?'Na lista':'Comparar')+'</button></div></div></article>'}
function draw(){var l=lista();each($('tipos').children,function(b){b.setAttribute('aria-pressed',b.dataset.t==tipo)});
 $('ct').textContent=l.length==1?'1 veículo':l.length+' veículos';$('gr').innerHTML=l.slice(0,lim).map(card).join('')||'<p class="vaz" style="grid-column:1/-1">Nenhum veículo com esses filtros. Mude um deles ou toque em limpar filtros.</p>';
 $('mais').parentNode.hidden=l.length<=lim;$('mais').textContent='Mostrar mais '+Math.min(12,l.length-lim);$('lim').hidden=!(tipo||$('q').value||$('fm').value||$('fp').value||$('fa').value||$('fk').value)}
$('q').oninput=$('fm').onchange=$('fp').onchange=$('fa').onchange=$('fk').onchange=$('fo').onchange=function(){lim=12;draw()};
$('mais').onclick=function(){lim+=12;draw()};$('lim').onclick=function(){tipo='';$('q').value=$('fm').value=$('fp').value=$('fa').value=$('fk').value='';lim=12;draw()};
$('gr').onclick=function(e){var a=e.target.closest('[data-a]'),c=e.target.closest('[data-c]');if(a)abre(E[+a.dataset.a]);if(c)toggle(E[+c.dataset.c])};

/* detalhe */
function pare(c){var l=E.filter(function(x){return x!=c&&x.t==c.t}).sort(function(a,b){return Math.abs(a.p-c.p)-Math.abs(b.p-c.p)}).slice(0,3);return l.length?'<div class="sim"><h3>Veja também</h3><div>'+l.map(function(x){return '<button type="button" data-s="'+E.indexOf(x)+'">'+img(x.g[0],480,'','loading="lazy"')+'<b>'+nome(x)+'</b><span>'+x.a+', '+km(x)+'</span><strong>'+brl(x.p)+'</strong></button>'}).join('')+'</div></div>':''}
function abre(c){var g=c.g,n=nome(c);
 $('db').innerHTML='<div class="gal" id="gal" tabindex="0" aria-label="Fotos">'+g.map(function(p,i){return img(p,1280,n+', foto '+(i+1),i>1?'loading="lazy"':'')}).join('')+'</div><div class="gn"><button type="button" id="ga" aria-label="Foto anterior">‹</button><button type="button" id="gp" aria-label="Próxima foto">›</button><span id="gc">1 de '+g.length+'</span></div><div class="dn"><h2 id="dt">'+n+'</h2><p class="lead">'+c.v+'</p></div><div class="di"><div><dl class="sp">'+[['Ano',c.a],['Rodagem',km(c)],['Combustível',c.f],['Câmbio',c.c],['Cor',c.o]].filter(function(x){return x[1]}).map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>'+(c.x.length?'<h3 style="font-size:30px">O que ele tem</h3><ul class="it">'+c.x.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')+'</div><aside><div class="pr">'+brl(c.p)+'</div><div class="bt"><a class="b" target="_blank" rel="noopener" href="'+wa(LOJA,'Olá! Tenho interesse no '+full(c)+', de '+brl(c.p)+'. Ainda está disponível?')+'">Quero esse carro</a><button type="button" class="b c" id="dtr">Dar meu usado na troca</button><button type="button" class="b c" id="dcm"></button><button type="button" class="b c" id="dsh">Copiar link pra enviar</button></div><p class="nota">A oficina fica no mesmo endereço da loja. Pergunte pela revisão deste veículo.</p></aside></div>'+pare(c);
 if(c.t=='moto')$('db').querySelector('.bt a').textContent='Quero essa moto';
 var G=$('gal'),at=function(){return Math.round(G.scrollLeft/G.clientWidth)};G.onscroll=function(){$('gc').textContent=(at()+1)+' de '+g.length};
 $('ga').onclick=function(){G.scrollTo({left:((at()-1+g.length)%g.length)*G.clientWidth,behavior:'smooth'})};$('gp').onclick=function(){G.scrollTo({left:((at()+1)%g.length)*G.clientWidth,behavior:'smooth'})};
 G.onkeydown=function(e){if(e.key=='ArrowRight'){e.preventDefault();$('gp').click()}if(e.key=='ArrowLeft'){e.preventDefault();$('ga').click()}};
 function lb(){$('dcm').textContent=cmp.indexOf(c)>-1?'Tirar da comparação':'Colocar na comparação'}lb();$('dcm').onclick=function(){toggle(c);lb()};
 $('dtr').onclick=function(){$('dc').close();$('tq').value=String(E.indexOf(c));$('troca').scrollIntoView();setTimeout(function(){$('tn').focus({preventScroll:true})},500)};
 $('dsh').onclick=function(){var u=location.href.split('#')[0]+'#'+c.u,b=this;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent='Link copiado'},function(){prompt('Copie o link:',u)})};
 each($('db').querySelectorAll('[data-s]'),function(b){b.onclick=function(){abre(E[+b.dataset.s])}});
 if($('dc').open)history.replaceState({v:1},'','#'+c.u);else{history.pushState({v:1},'','#'+c.u);$('dc').showModal()}$('dc').scrollTop=0;G.scrollLeft=0}
$('dc').addEventListener('close',function(){if(history.state&&history.state.v)history.back();$('db').innerHTML=''});
addEventListener('popstate',function(){if($('dc').open&&!(history.state&&history.state.v))$('dc').close()});
each(document.querySelectorAll('dialog'),function(d){d.querySelector('.fx-x button').onclick=function(){d.close()};d.addEventListener('click',function(e){if(e.target==d)d.close()})});

/* comparar */
function toggle(c){var i=cmp.indexOf(c);if(i>-1)cmp.splice(i,1);else if(cmp.length>2){$('bt').textContent='Só cabem 3. Tire um pra trocar.';return}else cmp.push(c);bar();draw()}
function bar(){$('bar').hidden=!cmp.length;$('bt').textContent=cmp.length==1?'1 escolhido. Pegue mais um.':cmp.length+' escolhidos'}
$('bc').onclick=function(){tab();$('dx').showModal()};
function tab(){if(!cmp.length){$('dx').close();return}
 var L=[['Preço',function(c){return brl(c.p)}],['Ano',function(c){return c.a}],['Rodagem',km],['Combustível',function(c){return c.f}],['Câmbio',function(c){return c.c||'Não informado'}],['Cor',function(c){return c.o}],['Itens',function(c){return c.x.slice(0,8).join(', ')||'A consultar'}]];
 $('xb').innerHTML='<h2 id="xt">Lado a lado</h2><div class="tw"><table><thead><tr><th></th>'+cmp.map(function(c,i){return '<th scope="col">'+img(c.g[0],480,'')+nome(c)+'<br><button type="button" class="rm" data-r="'+i+'">Tirar</button></th>'}).join('')+'</tr></thead><tbody>'+L.map(function(l){return '<tr><th scope="row">'+l[0]+'</th>'+cmp.map(function(c){return '<td>'+l[1](c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div><a class="b" target="_blank" rel="noopener" href="'+wa(LOJA,'Olá! Estou em dúvida entre estes veículos:\n\n'+cmp.map(function(c){return '• '+full(c)+', '+brl(c.p)}).join('\n')+'\n\nPode me ajudar a escolher?')+'">Pedir ajuda pra escolher</a>';
 each($('xb').querySelectorAll('.rm'),function(b){b.onclick=function(){cmp.splice(+b.dataset.r,1);bar();draw();tab()}})}

/* formularios */
E.map(function(c,i){return [full(c),i]}).sort().forEach(function(x){$('tq').add(new Option(x[0],x[1]))});
$('ft').onsubmit=function(e){e.preventDefault();var n=$('tn').value.trim(),c=$('tc').value.trim();if(!n||!c){$('te').textContent='Escreva seu nome e o veículo que você tem.';(n?$('tc'):$('tn')).focus();return}$('te').textContent='';var q=$('tq').value,w=/^\d+$/.test(q)?E[+q]:null;
 open(wa(LOJA,'Olá! Quero avaliar meu usado na troca.\n\nNome: '+n+'\nTenho: '+c+($('ta').value?', '+$('ta').value:'')+($('tk').value?', '+$('tk').value+' km':'')+'\nQuero: '+(w?full(w)+', '+brl(w.p):'ainda estou escolhendo')),'_blank')};
each(document.querySelectorAll('.sv li'),function(l){$('os').add(new Option(l.textContent))});$('os').add(new Option('Não sei, preciso de ajuda'));
var d=new Date();$('od').min=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$('fo-o').onsubmit=function(e){e.preventDefault();var n=$('on').value.trim(),c=$('oc').value.trim(),v=$('od').value,m='';if(!n||!c||!v)m='Preencha nome, carro e dia.';else if(new Date(v+'T12:00').getDay()==0)m='A oficina não abre aos domingos. Escolha outro dia.';$('oe').textContent=m;if(m)return;
 open(wa(OFI,'Olá! Quero agendar na oficina.\n\nNome: '+n+'\nCarro: '+c+'\nServiço: '+$('os').value+'\nDia: '+v.split('-').reverse().join('/')+', '+$('op').value.toLowerCase()),'_blank')};
draw();
var h=location.hash.slice(1);if(h){history.replaceState(null,'',location.pathname+location.search);var c=E.filter(function(x){return x.u==h})[0];if(c)abre(c)}
})();
