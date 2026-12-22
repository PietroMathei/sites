/* Farmácia Vivaré: catálogo de exemplo, embalagens desenhadas e utilidades */
(function(){
var C={dor:['#e0452f','#a92c1b','#fde3de'],gripe:['#1b7fd1','#0f5795','#dcedfb'],est:['#0f9f8f','#08695f','#d6f3ef'],vit:['#f08a00','#ad5f00','#ffeccf'],pele:['#e6a100','#a06d00','#fff1c4'],hig:['#5a5fd6','#383c9e','#e3e4fb'],bebe:['#ef7fa8','#b84d76','#ffe3ed'],soc:['#d43b57','#972139','#fbe0e5']};
var CAT=[['dor','Dor e febre'],['gripe','Gripe e alergia'],['est','Estômago'],['vit','Vitaminas'],['pele','Sol e pele'],['hig','Higiene'],['bebe','Bebê'],['soc','Primeiros socorros']];
/* id, cat, nome, detalhe, preço, forma, [linha1, linha2], destaque, extra{med,de,un,cor,w,h,tag} */
var P=[
['paracetamol-500','dor','Paracetamol 500 mg','20 comprimidos',8.9,'box',['Paracetamol'],'500 mg',{med:1}],
['paracetamol-750','dor','Paracetamol 750 mg','20 comprimidos',11.5,'box',['Paracetamol'],'750 mg',{med:1,v:1}],
['dipirona-500','dor','Dipirona 500 mg','10 comprimidos',6.9,'box',['Dipirona'],'500 mg',{med:1,v:2,cor:['#c22f6b','#8c1c49','#fbdfea']}],
['dipirona-gotas','dor','Dipirona gotas 500 mg/ml','Frasco 20 ml',9.8,'gotas',['Dipirona'],'20 ml',{med:1,cor:['#c22f6b','#8c1c49','#fbdfea']}],
['ibuprofeno-400','dor','Ibuprofeno 400 mg','10 cápsulas',16.9,'box',['Ibuprofeno'],'400 mg',{med:1,v:3}],
['bolsa-termica','dor','Bolsa de gel quente e fria','1 unidade',32.9,'pack',['Bolsa','de gel'],'quente e fria',{cor:['#2f7fd6','#1c5597','#dcebfb']}],
['loratadina-10','gripe','Loratadina 10 mg','12 comprimidos',12.9,'box',['Loratadina'],'10 mg',{med:1,v:1}],
['carbocisteina','gripe','Carbocisteína xarope adulto','Frasco 100 ml',18.5,'xarope',['Carbocisteína'],'xarope 100 ml',{med:1}],
['soro-nasal','gripe','Solução nasal de soro 0,9%','Spray 100 ml',14.9,'nasal',['Soro','nasal'],'100 ml',{}],
['pastilha','gripe','Pastilhas de mel e limão','12 unidades',9.9,'box',['Mel e','limão'],'12 pastilhas',{v:2,cor:['#e8a400','#a57200','#fff0c2']}],
['vitamina-c-1g','gripe','Vitamina C 1 g efervescente','10 comprimidos',14.9,'tubinho',['Vitamina C'],'1 g',{med:1,cor:['#f36f1c','#b34a08','#ffe5d3']}],
['inalador','gripe','Inalador compacto','Bivolt, com máscaras',169.9,'inalador',['Inalador'],'',{de:199.9}],
['simeticona','est','Simeticona gotas 75 mg/ml','Frasco 15 ml',11.9,'gotas',['Simeticona'],'15 ml',{med:1}],
['antiacido-susp','est','Hidróxido de alumínio','Suspensão 150 ml',13.9,'xarope',['Hidróxido','de alumínio'],'150 ml',{med:1,claro:1}],
['antiacido-efer','est','Antiácido efervescente','10 envelopes de 5 g',15.9,'box',['Antiácido'],'efervescente',{med:1,v:3}],
['agua-coco','est','Água de coco','Caixinha 330 ml',7.5,'caixinha',['Água','de coco'],'330 ml',{cor:['#2f9e53','#1d6c37','#ddf3e3']}],
['vitamina-d','vit','Vitamina D3 2.000 UI','30 cápsulas',34.9,'pote',['Vitamina','D3'],'2.000 UI',{de:42.9}],
['polivitaminico','vit','Polivitamínico completo','60 comprimidos',49.9,'pote',['Poli A-Z'],'60 un.',{cor:['#7a3fc4','#532790','#ece0fb']}],
['omega-3','vit','Ômega 3','60 cápsulas',59.9,'pote',['Ômega 3'],'1.000 mg',{de:74.9,cor:['#1677b8','#0c5079','#daeefb']}],
['magnesio','vit','Magnésio','60 cápsulas',44.9,'pote',['Magnésio'],'60 un.',{cor:['#1f9a6b','#116246','#d9f3e8']}],
['zinco','vit','Zinco','30 comprimidos',24.9,'pote',['Zinco'],'30 un.',{cor:['#5c6b7a','#3a4652','#e4e9ee']}],
['colageno','vit','Colágeno em pó, neutro','Pote 300 g',69.9,'potao',['Colágeno'],'300 g',{de:84.9,cor:['#e2577e','#a93057','#fde1e9']}],
['protetor-50','pele','Protetor solar corporal FPS 50','Frasco 200 ml',54.9,'frasco',['Protetor','solar'],'FPS 50',{de:69.9}],
['protetor-70','pele','Protetor solar facial FPS 70','Bisnaga 50 g',62.9,'bisnaga',['Facial'],'FPS 70',{}],
['pos-sol','pele','Gel pós-sol com aloe vera','Frasco 200 ml',27.9,'pump',['Pós-sol'],'aloe vera',{cor:['#2f9e68','#1b6a43','#d9f3e4']}],
['repelente','pele','Repelente em spray','Frasco 100 ml',24.9,'spray',['Repelente'],'100 ml',{de:29.9,cor:['#2c8c4a','#195c2e','#dcf2e2']}],
['hidratante','pele','Hidratante corporal','Frasco 400 ml',29.9,'pump',['Hidratante'],'400 ml',{cor:['#6d8fd8','#4463a6','#e2eafb']}],
['agua-micelar','pele','Água micelar','Frasco 200 ml',26.9,'frasco',['Água','micelar'],'200 ml',{cor:['#d9688f','#a13f63','#fde4ec'],trans:1}],
['protetor-labial','pele','Protetor labial FPS 30','Bastão 4 g',15.9,'batom',['Labial'],'FPS 30',{cor:['#e35d6a','#a9343f','#fde1e4']}],
['shampoo','hig','Shampoo hidratação','Frasco 350 ml',22.9,'frasco',['Shampoo'],'hidratação',{}],
['condicionador','hig','Condicionador hidratação','Frasco 350 ml',24.9,'frasco',['Condicio-','nador'],'hidratação',{cor:['#8a55c9','#5c3390','#eee3fb'],inv:1}],
['sabonete-liq','hig','Sabonete líquido','Frasco 250 ml',14.9,'pump',['Sabonete'],'250 ml',{cor:['#19a0b8','#0c6a7b','#d6f1f6']}],
['desodorante-roll','hig','Desodorante roll-on','Sem perfume, 50 ml',12.9,'roll',['48h'],'50 ml',{}],
['desodorante-aero','hig','Desodorante aerossol','Frasco 150 ml',17.9,'spray',['Proteção','48h'],'150 ml',{cor:['#31435e','#1c2a3e','#e0e6ee']}],
['creme-dental','hig','Creme dental com flúor','Tubo 90 g',6.9,'dental',['Creme dental'],'menta 90 g',{cor:['#0d8fc7','#06618a','#d7f0fb']}],
['enxaguante','hig','Enxaguante bucal sem álcool','Frasco 500 ml',21.9,'frasco',['Enxaguante'],'500 ml',{de:27.9,cor:['#1aa79a','#0c6d64','#d5f3f0'],trans:1}],
['fralda-p','bebe','Fralda descartável P','36 unidades',39.9,'fralda',['Fralda'],'P',{}],
['fralda-m','bebe','Fralda descartável M','32 unidades',42.9,'fralda',['Fralda'],'M',{de:52.9,cor:['#3a9bd9','#22699a','#dff0fb']}],
['fralda-g','bebe','Fralda descartável G','28 unidades',44.9,'fralda',['Fralda'],'G',{cor:['#48ad72','#2b774b','#def3e6']}],
['lencos','bebe','Lenços umedecidos','48 unidades',11.9,'lenco',['Lenços','umedecidos'],'48 un.',{de:15.9,cor:['#5bb8c9','#34808e','#dff4f8']}],
['pomada','bebe','Creme para assaduras','Bisnaga 60 g',23.9,'bisnaga',['Assaduras'],'60 g',{}],
['shampoo-bebe','bebe','Shampoo infantil suave','Frasco 200 ml',18.9,'frasco',['Infantil'],'suave',{cor:['#f0a72e','#b27410','#fff0d2']}],
['curativos','soc','Curativos adesivos','40 unidades',9.9,'box',['Curativos'],'40 un.',{v:4}],
['gaze','soc','Gaze estéril 7,5 x 7,5 cm','10 unidades',4.9,'pack',['Gaze','estéril'],'10 un.',{cor:['#3d8fc9','#256390','#e0f0fa']}],
['algodao','soc','Algodão em bolas','Pacote 50 g',7.9,'pack',['Algodão'],'50 g',{cor:['#6ab7d8','#3f84a2','#e4f4fa']}],
['agua-oxi','soc','Água oxigenada 10 volumes','Frasco 100 ml',5.9,'frasquinho',['Água','oxigenada'],'10 vol.',{}],
['termometro','soc','Termômetro digital','Ponta flexível',24.9,'termo',[''],'36,5',{de:32.9}],
['medidor','soc','Medidor de pressão de braço','Automático, com memória',189.9,'pressao',[''],'',{de:229.9,cor:['#2f4a63','#1b2e40','#e3eaf0']}]
].map(function(a){var x=a[8]||{};return{id:a[0],cat:a[1],n:a[2],d:a[3],p:a[4],f:a[5],l:a[6],t:a[7],med:x.med||0,de:x.de||0,x:x,c:x.cor||C[a[1]]}});
/* sob prescrição: só texto, sem foto, preço ou destaque. tipo: r receita comum, a antibiótico, c controlado */
var RX=[['Losartana 50 mg','30 comprimidos','r'],['Metformina 850 mg','30 comprimidos','r'],['Sinvastatina 20 mg','30 comprimidos','r'],['Levotiroxina 50 mcg','30 comprimidos','r'],['Hidroclorotiazida 25 mg','30 comprimidos','r'],['Anlodipino 5 mg','30 comprimidos','r'],['Enalapril 10 mg','30 comprimidos','r'],['Atenolol 25 mg','30 comprimidos','r'],['Amoxicilina 500 mg','21 cápsulas','a'],['Azitromicina 500 mg','3 comprimidos','a'],['Cefalexina 500 mg','8 cápsulas','a'],['Clonazepam 2 mg','30 comprimidos','c'],['Sertralina 50 mg','30 comprimidos','c'],['Fluoxetina 20 mg','30 cápsulas','c']];

/* ---------- embalagens em SVG ---------- */
function T(s,x,y,max,size,fill,w,an){s=String(s);if(!s)return'';var z=Math.min(size,max/(s.length*.595));return'<text x="'+x+'" y="'+y+'" font-size="'+z.toFixed(1)+'" font-weight="'+(w||800)+'" fill="'+fill+'" text-anchor="'+(an||'start')+'" letter-spacing="-.3">'+s+'</text>'}
function R(x,y,w,h,r,f,e){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'" '+(e||'')+'/>'}
function G(x,y,w,h,r){return R(x,y,w,h,r,'url(#gC)')}
function Pth(d,f,e){return'<path d="'+d+'" fill="'+f+'" '+(e||'')+'/>'}
function mark(x,y,s,f){return'<path transform="translate('+x+' '+y+') scale('+s+')" d="M7 0h6v7h7v6h-7v7H7v-7H0V7h7z" fill="'+f+'"/>'}
function lin(p,x,y,max,s,f,lh,an){var L=Math.max.apply(0,p.l.map(function(t){return t.length})),z=Math.min(s,max/(L*.595));return p.l.map(function(t,i){return T(t,x,y+i*(lh||s*1.02)*Math.max(.86,z/s),999,z,f,900,an)}).join('')}
var F={
box:function(p){var c=p.c,w=140,h=86,d=17,x=20,y=134,v=p.x.v||0,o='';
 o+=Pth('M'+x+' '+y+'l'+d+' -12h'+w+'l-'+d+' 12z',c[2])+Pth('M'+(x+w)+' '+y+'l'+d+' -12v'+h+'l-'+d+' 12z',c[1]);
 o+='<clipPath id="k-'+p.id+'">'+R(x,y,w,h,0,'#000')+'</clipPath>'+R(x,y,w,h,0,'#fff')+'<g clip-path="url(#k-'+p.id+')">';
 if(v==0)o+=R(x,y+54,w,32,0,c[0])+'<circle cx="'+(x+w-14)+'" cy="'+(y+54)+'" r="30" fill="'+c[0]+'"/><circle cx="'+(x+w-14)+'" cy="'+(y+54)+'" r="18" fill="'+c[1]+'" opacity=".45"/>';
 if(v==1)o+=R(x,y,20,h,0,c[0])+R(x,y+62,w,24,0,c[0])+R(x+20,y+58,w,4,0,c[2]);
 if(v==2)o+=Pth('M'+x+' '+(y+60)+'Q'+(x+50)+' '+(y+38)+' '+(x+w)+' '+(y+56)+'V'+(y+h)+'H'+x+'z',c[0])+Pth('M'+x+' '+(y+70)+'Q'+(x+60)+' '+(y+50)+' '+(x+w)+' '+(y+74)+'V'+(y+h)+'H'+x+'z',c[1],'opacity=".5"');
 if(v==3)o+=Pth('M'+(x+92)+' '+y+'H'+(x+w)+'V'+(y+h)+'H'+(x+52)+'z',c[0])+Pth('M'+(x+112)+' '+y+'H'+(x+w)+'V'+(y+h)+'H'+(x+72)+'z',c[1],'opacity=".45"');
 if(v==4)o+=R(x,y,w,h,0,c[0])+'<g transform="rotate(-24 '+(x+104)+' '+(y+50)+')">'+R(x+66,y+38,80,25,12.5,'#f3c9a5')+R(x+93,y+38,26,25,2,'#e2ad83')+'</g>';
 o+='</g>';
 var dark=v==4;o+=T(p.l[0],x+(v==1?28:10),y+(p.l[1]?22:27),v==3?74:(v==1?104:122),23,dark?'#fff':'#14231f',900);
 if(p.l[1])o+=T(p.l[1],x+10,y+43,110,23,'#14231f',900);
 o+=v==3?T(p.t,x+10,y+75,66,15,c[1],800):T(p.t,x+(v==1?28:10),y+(v==4?48:79),v==4?56:76,v==4?14:17,dark?'#fff':'#fff',800);
 if(v!=4)o+=mark(x+w-19,y+h-19,.52,'rgba(255,255,255,.9)');
 return o+R(x,y,w,h,0,'url(#gB)')},
xarope:function(p){var c=p.c,g=p.x.claro;var b=g?'#eef4f3':'#7a3d12';
 return R(76,64,48,30,4,'#fff')+G(76,64,48,30,4)+'<g opacity=".22" stroke="#0b2a22" stroke-width="1.4">'+[82,88,94,100,106,112,118].map(function(x){return'<path d="M'+x+' 66v26"/>'}).join('')+'</g>'+R(82,93,36,12,0,b)+Pth('M82 103Q82 112 66 118Q56 122 56 134V212Q56 220 64 220H136Q144 220 144 212V134Q144 122 134 118Q118 112 118 103z',b)+G(56,112,88,108,8)+R(56,136,88,68,0,'#fff')+R(56,184,88,20,0,c[0])+R(56,136,88,5,0,c[0])+lin(p,100,p.l[1]?158:165,80,p.l[1]?16:19,'#14231f',16,'middle')+T(p.t,100,198,78,12.5,'#fff',800,'middle')+R(56,136,88,68,0,'url(#gC)','opacity=".55"')},
gotas:function(p){var c=p.c;return Pth('M90 78Q90 62 100 62Q110 62 110 78V92H90z','#fff')+R(82,90,36,30,4,c[0])+G(82,90,36,30,4)+R(64,122,72,98,12,'#fff')+Pth('M64 184H136V208Q136 220 124 220H76Q64 220 64 208z',c[0])+lin(p,100,154,64,17,'#14231f',17,'middle')+T('gotas',100,170,50,12,c[1],700,'middle')+T(p.t,100,207,60,15,'#fff',800,'middle')+G(64,122,72,98,12)},
nasal:function(p){var c=p.c;return Pth('M92 40Q100 32 108 40L112 82H88z','#fff')+Pth('M92 40Q100 32 108 40L112 82H88z','url(#gC)')+R(72,82,56,16,5,c[2])+G(72,82,56,16,5)+R(66,98,68,122,12,'#fff')+Pth('M66 146Q100 128 134 146V208Q134 220 122 220H78Q66 220 66 208z',c[0])+Pth('M66 172Q100 154 134 172V208Q134 220 122 220H78Q66 220 66 208z',c[1],'opacity=".35"')+lin(p,100,164,60,20,'#fff',20,'middle')+T(p.t,100,210,56,13,'#fff',700,'middle')+mark(94,110,.62,c[0])+G(66,98,68,122,12)},
tubinho:function(p){var c=p.c;return R(76,64,48,26,6,'#fff')+G(76,64,48,26,6)+R(79,88,42,132,5,c[0])+R(79,120,42,58,0,'#fff')+'<g transform="translate(106 172) rotate(-90)">'+T(p.l[0],0,0,50,13,'#14231f',900)+'</g>'+T(p.t,100,202,34,17,'#fff',900,'middle')+'<circle cx="100" cy="105" r="9" fill="#fff" opacity=".9"/><circle cx="100" cy="105" r="5.5" fill="'+c[1]+'" opacity=".6"/>'+G(79,88,42,132,5)},
pote:function(p){var c=p.c;return R(62,78,76,32,6,'#fff')+G(62,78,76,32,6)+'<g opacity=".16" stroke="#0b2a22" stroke-width="1.5">'+[68,75,82,89,96,103,110,117,124,131].map(function(x){return'<path d="M'+x+' 82v25"/>'}).join('')+'</g>'+R(54,112,92,108,13,c[0])+R(54,130,92,72,0,'#fff')+Pth('M54 178Q100 162 146 178V202H54z',c[2])+lin(p,100,p.l[1]?152:158,84,p.l[1]?19:23,'#14231f',19,'middle')+T(p.t,100,195,76,14,c[1],800,'middle')+G(54,112,92,108,13)},
potao:function(p){var c=p.c;return R(40,72,120,30,6,c[1])+G(40,72,120,30,6)+R(44,100,112,120,10,'#fff')+Pth('M44 158Q100 132 156 158V210Q156 220 146 220H54Q44 220 44 210z',c[0])+Pth('M44 184Q100 160 156 184V210Q156 220 146 220H54Q44 220 44 210z',c[1],'opacity=".35"')+lin(p,100,130,100,24,'#14231f',22,'middle')+T(p.t,100,196,80,24,'#fff',900,'middle')+G(44,100,112,120,10)},
frasco:function(p){var c=p.c,b=p.x.trans?c[2]:c[0],i=p.x.inv,o='';
 var body='M62 104Q62 86 80 86H120Q138 86 138 104V206Q138 220 124 220H76Q62 220 62 206z';
 o+=i?R(74,206,52,14,3,'#fff')+Pth('M62 76Q62 62 78 62H122Q138 62 138 76L134 196Q133 208 122 208H78Q67 208 66 196z',b)+Pth('M62 76Q62 62 78 62H122Q138 62 138 76L134 196Q133 208 122 208H78Q67 208 66 196z','url(#gC)'):R(80,58,40,29,5,p.x.trans?c[0]:'#fff')+G(80,58,40,29,5)+Pth(body,b)+(p.x.trans?Pth('M62 120H138V206Q138 220 124 220H76Q62 220 62 206z',c[0],'opacity=".35"'):'');
 var y=i?90:116;o+=R(70,y,60,78,8,'#fff')+lin(p,100,y+(p.l[1]?24:30),52,p.l[1]?17:18,'#14231f',17,'middle')+R(70,y+50,60,28,0,c[1])+Pth('M70 '+(y+50)+'H130V'+(y+70)+'Q130 '+(y+78)+' 122 '+(y+78)+'H78Q70 '+(y+78)+' 70 '+(y+70)+'z',c[1])+T(p.t,100,y+69,52,p.t.indexOf('FPS')==0?18:12.5,'#fff',900,'middle');
 return o+(i?'':Pth(body,'url(#gC)'))},
pump:function(p){var c=p.c;return Pth('M92 46H132Q138 46 138 52V56H108V72H92z',c[1])+R(96,70,8,14,0,'#cfd8d4')+R(80,82,40,16,4,c[1])+G(80,82,40,16,4)+R(58,98,84,122,16,c[0])+Pth('M58 170Q100 146 142 170V204Q142 220 126 220H74Q58 220 58 204z','#fff')+lin(p,100,136,74,21,'#fff',20,'middle')+T(p.t,100,200,66,15,c[1],800,'middle')+G(58,98,84,122,16)},
spray:function(p){var c=p.c;return R(78,56,44,40,8,'#fff')+G(78,56,44,40,8)+R(94,66,12,6,2,'#24352f')+Pth('M70 108Q70 96 84 96H116Q130 96 130 108V212Q130 220 122 220H78Q70 220 70 212z',c[0])+R(70,122,60,64,0,'#fff')+lin(p,100,p.l[1]?146:154,54,p.l[1]?16:17,'#14231f',17,'middle')+T(p.t,100,180,48,12,c[1],700,'middle')+R(70,186,60,8,0,c[1])+Pth('M70 108Q70 96 84 96H116Q130 96 130 108V212Q130 220 122 220H78Q70 220 70 212z','url(#gC)')},
bisnaga:function(p){var c=p.c;return Pth('M58 62H142L130 192H70z','#fff')+Pth('M58 62H142L140 82H60z',c[2])+Pth('M66.500 138Q100 122 133.500 138L130 192H70z',c[0])+R(58,56,84,10,2,c[1])+lin(p,100,112,72,20,'#14231f',20,'middle')+T(p.t,100,170,56,19,'#fff',900,'middle')+Pth('M58 62H142L130 192H70z','url(#gC)')+R(74,192,52,28,4,c[1])+G(74,192,52,28,4)},
roll:function(p){var c=p.c;return R(74,84,52,50,18,'#fff')+G(74,84,52,50,18)+Pth('M72 134H128L122 212Q121 220 112 220H88Q79 220 78 212z',c[0])+lin(p,100,176,44,25,'#fff',20,'middle')+T(p.t,100,196,38,12,'#fff',700,'middle')+Pth('M72 134H128L122 212Q121 220 112 220H88Q79 220 78 212z','url(#gC)')},
batom:function(p){var c=p.c;return R(80,96,40,58,8,c[0])+R(80,150,40,70,4,'#fff')+'<g transform="translate(106 214) rotate(-90)">'+T(p.l[0],0,0,58,18,'#14231f',900)+'</g>'+T('FPS',100,122,30,13,'#fff',800,'middle')+T('30',100,142,30,20,'#fff',900,'middle')+R(80,148,40,4,0,c[1])+G(80,96,40,124,6)},
dental:function(p){var c=p.c;return Pth('M12 176l12 -9h158l-12 9z',c[2])+Pth('M170 176l12 -9v44l-12 9z',c[1])+R(12,176,158,44,0,'#fff')+Pth('M104 176H170V220H84z',c[0])+Pth('M124 176H170V220H104z',c[1],'opacity=".4"')+T(p.l[0],20,200,78,17,'#14231f',900)+T(p.t,20,213,60,10,c[1],700)+mark(140,189,.9,'#fff')+R(12,176,158,44,0,'url(#gB)')},
caixinha:function(p){var c=p.c;return Pth('M62 92l12 -10h74l-12 10z','#e9efe9')+Pth('M136 92l12 -10v128l-12 10z',c[1])+R(62,92,74,128,0,'#fff')+Pth('M62 158Q99 134 136 158V220H62z',c[0])+lin(p,99,116,64,20,'#14231f',20,'middle')+T(p.t,99,208,56,14,'#fff',800,'middle')+'<circle cx="99" cy="176" r="15" fill="#6b4226"/><circle cx="99" cy="176" r="10.500" fill="#fff"/>'+'<path d="M112 84V54l14 -8" fill="none" stroke="#fff" stroke-width="5"/><path d="M112 84V54l14 -8" fill="none" stroke="'+c[0]+'" stroke-width="5" stroke-dasharray="5 5"/>'+R(62,92,74,128,0,'url(#gB)')},
frasquinho:function(p){var c=p.c;return R(84,84,32,24,4,c[0])+G(84,84,32,24,4)+Pth('M84 108H116Q134 112 134 128V210Q134 220 124 220H76Q66 220 66 210V128Q66 112 84 108z','#fff')+R(66,136,68,58,0,c[0])+lin(p,100,158,60,16,'#fff',16,'middle')+T(p.t,100,188,50,12.5,'#fff',700,'middle')+Pth('M84 108H116Q134 112 134 128V210Q134 220 124 220H76Q66 220 66 210V128Q66 112 84 108z','url(#gC)')},
pack:function(p){var c=p.c;var b='M36 104Q100 96 164 104L160 160L164 216Q100 224 36 216L40 160z';return Pth(b,c[2])+Pth('M36 104Q100 96 164 104L163 118Q100 110 37 118z',c[0])+Pth('M163 202L164 216Q100 224 36 216L37 202Q100 210 163 202z',c[0])+lin(p,100,p.l[1]?148:160,108,28,c[1],27,'middle')+T(p.t,100,194,90,14,c[1],700,'middle')+Pth(b,'url(#gB)')+Pth('M50 108Q60 160 50 212L60 212Q72 160 60 108z','#fff','opacity=".4"')},
lenco:function(p){var c=p.c;var b='M22 148Q100 138 178 148L174 182L178 216Q100 224 22 216L26 182z';return Pth(b,c[0])+'<ellipse cx="100" cy="146" rx="34" ry="8" fill="#fff"/>'+Pth('M82 146Q86 116 104 122Q122 108 118 146z','#fff')+Pth('M100 146Q102 126 112 118','none','stroke="#cfdfe2" stroke-width="2"')+lin(p,100,178,120,20,'#fff',19,'middle')+T(p.t,100,211,60,12,'#fff',700,'middle')+Pth(b,'url(#gB)')},
fralda:function(p){var c=p.c;var b='M32 84Q100 76 168 84L166 152L170 218Q100 224 30 218L34 152z';return Pth('M78 82Q100 50 122 82','none','stroke="'+c[1]+'" stroke-width="7"')+Pth(b,c[0])+'<circle cx="100" cy="140" r="40" fill="#fff"/>'+T(p.t,100,158,60,52,c[1],900,'middle')+T(p.l[0],100,206,110,21,'#fff',900,'middle')+'<circle cx="150" cy="104" r="7" fill="#fff" opacity=".5"/><circle cx="48" cy="188" r="9" fill="#fff" opacity=".35"/><circle cx="52" cy="108" r="5" fill="#fff" opacity=".5"/>'+Pth(b,'url(#gB)')+Pth('M42 90Q50 152 42 212L50 213Q62 152 52 89z','#fff','opacity=".28"')},
termo:function(p){return'<g transform="rotate(-38 100 160)">'+R(20,146,46,12,6,'#c9d2d7')+R(20,146,16,12,6,'#96a3ab')+Pth('M60 142H150Q172 142 172 158Q172 174 150 174H74Q60 166 60 142z','#fff')+Pth('M60 142H150Q172 142 172 158Q172 174 150 174H74Q60 166 60 142z','url(#gB)')+R(86,148,50,20,3,'#b9d8c5')+T('36,5',111,164,42,16,'#14312a',800,'middle')+'<circle cx="155" cy="158" r="7" fill="'+p.c[0]+'"/></g>'},
pressao:function(p){var c=p.c;return Pth('M118 118Q168 84 184 122Q190 168 150 186','none','stroke="#44525e" stroke-width="7"')+Pth('M122 70Q150 56 176 66L182 122Q154 112 128 126z',c[1])+Pth('M122 70Q150 56 176 66L177 78Q150 68 123.500 82z','#fff','opacity=".25"')+R(20,122,124,98,16,'#fff')+R(20,206,124,14,7,'#d2dadf')+R(32,134,72,64,6,'#c4dccb')+T('120',98,158,60,26,'#14312a',900,'end')+T('80',98,182,60,26,'#14312a',900,'end')+T('72',50,194,30,12,'#14312a',800,'middle')+Pth('M38 150l4 -4 4 4 -4 5z','#c23')+'<circle cx="124" cy="160" r="13" fill="'+c[0]+'"/>'+Pth('M124 152v8','none','stroke="#fff" stroke-width="3" stroke-linecap="round"')+R(112,184,24,8,4,'#b8c4cc')+R(20,122,124,98,16,'url(#gB)')},
inalador:function(p){var c=p.c;return Pth('M128 168Q176 176 168 132Q164 112 150 108','none','stroke="#d7e4ea" stroke-width="7"')+Pth('M126 92Q128 66 152 66Q176 68 172 96Q166 112 146 112Q128 108 126 92z',c[2])+Pth('M126 92Q128 66 152 66Q176 68 172 96Q166 112 146 112Q128 108 126 92z','url(#gB)')+R(138,108,22,24,5,'#fff')+Pth('M24 148Q24 124 48 124H116Q140 124 140 148V208Q140 220 128 220H36Q24 220 24 208z','#fff')+Pth('M24 176H140V208Q140 220 128 220H36Q24 220 24 208z',c[0])+'<g stroke="'+c[1]+'" stroke-width="3" opacity=".6">'+[190,197,204].map(function(y){return'<path d="M40 '+y+'H84"/>'}).join('')+'</g><circle cx="116" cy="198" r="9" fill="#fff"/>'+mark(36,140,1,c[0])+Pth('M24 148Q24 124 48 124H116Q140 124 140 148V208Q140 220 128 220H36Q24 220 24 208z','url(#gB)')}
};
function art(p,cls){return'<svg class="art '+(cls||'')+'" viewBox="0 26 200 200" role="img" aria-label="Embalagem de '+p.n+'"><ellipse cx="100" cy="220" rx="80" ry="5" fill="#0b2a22" opacity=".16"/>'+F[p.f](p)+'</svg>'}
var DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gC"><stop offset="0" stop-color="#04140f" stop-opacity=".3"/><stop offset=".12" stop-color="#04140f" stop-opacity=".04"/><stop offset=".24" stop-color="#fff" stop-opacity=".36"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/><stop offset=".74" stop-color="#04140f" stop-opacity=".04"/><stop offset="1" stop-color="#04140f" stop-opacity=".34"/></linearGradient><linearGradient id="gB" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#04140f" stop-opacity=".16"/></linearGradient></defs></svg>';

/* ---------- utilidades ---------- */
function agora(){return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}))}
var H=[['09:00','20:00']].concat(Array(6).fill(['08:00','22:00']));
function m(s){var a=s.split(':');return+a[0]*60+ +a[1]}
function hh(s){var a=s.split(':');return+a[0]+'h'+(a[1]=='00'?'':a[1])}
function status(){var n=agora(),d=n.getDay(),t=n.getHours()*60+n.getMinutes(),h=H[d];if(t>=m(h[0])&&t<m(h[1]))return{on:1,t:'Aberta agora, fecha às '+hh(h[1]),led:'ABERTA ATÉ '+hh(h[1]).toUpperCase()};if(t<m(h[0]))return{on:0,t:'Fechada agora, abre hoje às '+hh(h[0]),led:'ABRE ÀS '+hh(h[0]).toUpperCase()};var x=H[(d+1)%7];return{on:0,t:'Fechada agora, abre amanhã às '+hh(x[0]),led:'ABRE AMANHÃ ÀS '+hh(x[0]).toUpperCase()}}
var mem={};
window.V={P:P,RX:RX,CAT:CAT,C:C,art:art,DEFS:DEFS,H:H,agora:agora,status:status,min:m,
 by:function(id){return P.filter(function(p){return p.id==id})[0]},
 rs:function(v){return'R$\u00a0'+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')},
 z:function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()},
 esc:function(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})},
 get:function(k,d){try{var v=localStorage.getItem('vivare_'+k);return v?JSON.parse(v):(k in mem?mem[k]:d)}catch(e){return k in mem?mem[k]:d}},
 set:function(k,v){mem[k]=v;try{localStorage.setItem('vivare_'+k,JSON.stringify(v))}catch(e){}},
 p2:function(n){return('0'+n).slice(-2)}};
})();
