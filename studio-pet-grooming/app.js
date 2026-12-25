"use strict";
const $=id=>document.getElementById(id);
const CU=["Banho","Tosa","Tosa bebê","Tosa asiática","Penteado","Limpeza de ouvido","Escovação de dentes","Day care"];
const esc=new Set();let porte="",periodo="";
const pontos=[...document.querySelectorAll(".ponto")];
const chips=new Map();
function alterna(k){esc.has(k)?esc.delete(k):esc.add(k);atualiza()}
for(const k of CU){const b=document.createElement("button");b.type="button";b.textContent=k;b.addEventListener("click",()=>alterna(k));$("cuidados").appendChild(b);chips.set(k,b)}
for(const p of pontos){
  p.addEventListener("click",()=>alterna(p.dataset.k));
  p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();alterna(p.dataset.k)}});
}
function unico(id,lista,set){for(const n of lista){const b=document.createElement("button");b.type="button";b.textContent=n;b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>{for(const o of $(id).children)o.setAttribute("aria-pressed",String(o===b));set(n);atualiza()});$(id).appendChild(b)}}
unico("porte",["Pequeno","Médio","Grande"],v=>porte=v);
unico("periodo",["Manhã","Tarde"],v=>periodo=v);
const h=new Date();const iso=h.getFullYear()+"-"+String(h.getMonth()+1).padStart(2,"0")+"-"+String(h.getDate()).padStart(2,"0");
$("data").min=iso;
const br=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v);return m&&v>=iso?m[3]+"/"+m[2]+"/"+m[1]:""};
function linhas(){
  const l=[],nome=$("nome").value.trim(),raca=$("raca").value.trim(),obs=$("obs").value.trim(),d=br($("data").value);
  if(nome)l.push("Pet: "+nome);
  if(porte)l.push("Porte: "+porte);
  if(raca)l.push("Raça: "+raca);
  if(esc.size)l.push("Cuidados: "+CU.filter(k=>esc.has(k)).join(", "));
  if(d)l.push("Dia: "+d+(periodo?" ("+periodo.toLowerCase()+")":""));
  if(obs)l.push("Obs: "+obs);
  return l;
}
function atualiza(){
  for(const [k,b] of chips)b.setAttribute("aria-pressed",String(esc.has(k)));
  for(const p of pontos)p.setAttribute("aria-pressed",String(esc.has(p.dataset.k)));
  const l=linhas();$("resumo").textContent=l.length?l.join("\n"):"Seu pedido vai aparecendo aqui.";
  $("erro").textContent="";
}
for(const id of ["nome","raca","obs","data"])$(id).addEventListener("input",atualiza);
$("enviar").addEventListener("click",()=>{
  if(!esc.size){$("erro").textContent="Escolha pelo menos um cuidado.";return}
  if(!porte){$("erro").textContent="Escolha o porte.";return}
  if(!br($("data").value)){$("erro").textContent="Escolha o dia, a partir de hoje.";return}
  const msg="Oi! Quero marcar um horário.\n\n"+linhas().join("\n")+"\n\nTem vaga? Qual fica o valor?";
  window.open("https://wa.me/5548998548714?text="+encodeURIComponent(msg),"_blank","noopener");
});
atualiza();
