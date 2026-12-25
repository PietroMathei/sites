"use strict";
const OC=["Aniversário","Romântico","Agradecimento","Formatura","Maternidade","Homenagem"];
const IT=[
["Buquê Mix Branco","",139],["Arranjo Girassol Boa Tarde","",138],["Buquê Formei","Para formatura",159],
["Buquê Noivinha","",159],["Alegria!","Arranjo de flores do campo",179],["Cesta Samara","",189],
["Cesta Zamioc","Mini zamioculcas, café gourmet e Ferrero Rocher",195],["Caseirinha","Flores calandivas e queijos",195],
["Baldinho Kitsu Corona","3 cervejas e petiscos (só para maiores de 18)",299],["Lírios para o Meu Delírio","",348],
["Coroa de flores","Para homenagem",0],["Quero uma sugestão","A loja indica",0]];
const $=id=>document.getElementById(id);
let oc="",item=null;
function botao(pai,classe,aoClicar){
  const b=document.createElement("button");b.type="button";b.className=classe;b.setAttribute("aria-pressed","false");
  b.addEventListener("click",()=>{for(const o of pai.children)o.setAttribute("aria-pressed","false");b.setAttribute("aria-pressed","true");aoClicar();atualiza();});
  pai.appendChild(b);return b;
}
for(const n of OC)botao($("ocasioes"),"",()=>{oc=n}).textContent=n;
for(const it of IT){
  const b=botao($("itens"),"item",()=>{item=it});
  const i=document.createElement("i"),d=document.createElement("div"),t=document.createElement("b"),s=document.createElement("small"),p=document.createElement("span");
  t.textContent=it[0];s.textContent=it[1];d.append(t,s);p.className="p";p.textContent=it[2]?"R$ "+it[2]:"";b.append(i,d,p);
}
const hoje=new Date();hoje.setHours(0,0,0,0);
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
$("data").min=iso(hoje);
const br=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v);return m?m[3]+"/"+m[2]+"/"+m[1]:""};
function dias(){const v=$("data").value;if(!br(v))return null;return Math.round((new Date(v+"T00:00:00")-hoje)/864e5)}
function linhas(){
  const l=[];
  if(oc)l.push("Ocasião: "+oc);
  if(item)l.push("Presente: "+item[0]+(item[2]?" (R$ "+item[2]+" no site)":""));
  const para=$("para").value.trim(),bairro=$("bairro").value.trim(),c=$("cartao").value.trim(),d=br($("data").value);
  if(para)l.push("Para: "+para);
  if(bairro)l.push("Entrega em: "+bairro);
  if(d)l.push("Dia: "+d);
  if(c)l.push("Cartão: "+c);
  return l;
}
function atualiza(){
  $("previa").textContent=$("cartao").value||"Sua mensagem aparece aqui.";
  const n=dias();
  $("prazo").textContent=n===null?"":n<0?"Escolha um dia a partir de hoje.":n<2?"Pedido para hoje ou amanhã é urgente: a loja confirma no WhatsApp se dá tempo.":"";
  const l=linhas();$("resumo").textContent=l.length?l.join("\n"):"Seu pedido vai aparecendo aqui.";
  $("erro").textContent="";
}
for(const id of ["cartao","para","bairro","data"])$(id).addEventListener("input",atualiza);
$("enviar").addEventListener("click",()=>{
  const n=dias();
  if(!item){$("erro").textContent="Escolha o presente primeiro.";return}
  if(!$("bairro").value.trim()){$("erro").textContent="Diga o bairro e a cidade da entrega.";return}
  if(n===null||n<0){$("erro").textContent="Escolha o dia da entrega.";return}
  const msg="Oi! Quero fazer um pedido.\n\n"+linhas().join("\n")+"\n\nPode confirmar o valor com a entrega?";
  window.open("https://wa.me/5548998310602?text="+encodeURIComponent(msg),"_blank","noopener");
});
atualiza();
