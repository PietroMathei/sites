"use strict";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const VAZIO="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
$$("img").forEach(i=>{const f=()=>{if(i.dataset.f)return;i.dataset.f=1;i.removeAttribute("srcset");i.src=VAZIO};i.addEventListener("error",f);addEventListener("load",()=>{if(i.loading!=="lazy"&&i.complete&&!i.naturalWidth)f()})});
const val=n=>{const e=$('input[name="'+n+'"]:checked');return e?e.value:""},vals=n=>$$('input[name="'+n+'"]:checked').map(e=>e.value),txt=id=>$("#"+id).value.trim().slice(0,160);
const zap=(num,t)=>"https://wa.me/"+num+"?text="+encodeURIComponent(t);
function atualiza(){
 const c=txt("carro"),a=txt("ano"),k=txt("km"),s=vals("sint"),n=vals("manut"),r=val("roda");
 const L=["Olá, Auto Service! Preciso de ajuda com meu carro.",""];
 L.push("Carro: "+(c||"(a informar)")+(a?" "+a:"")+(k?", "+k+" km":""));
 if(s.length)L.push("O que percebi: "+s.join(", ").toLowerCase().replace("abs","ABS"));
 if(n.length)L.push("Manutenção: "+n.join(", ").toLowerCase());
 L.push("Situação: "+r.toLowerCase());
 L.push(val("leva")==="Eu levo"?"Eu levo até a oficina.":"Vocês conseguem buscar o carro?");
 L.push("","Quando posso trazer?");
 let t=L.join("\n");if(val("leva")!=="Eu levo")t=t.replace("Quando posso trazer?","Qual o melhor dia?");
 $("#previa").textContent=t;$("#enviar").href=zap("5548985010636",t);
 const grave=r==="Está parado"||s.includes("Gira e não anda")||s.includes("Falha no freio ABS"),q=$("#cuidado");
 q.hidden=!grave;q.textContent=grave?"Melhor não sair rodando. Mande a mensagem antes e combine como levar.":"";
}
$("#f").addEventListener("input",atualiza);$("#f").addEventListener("submit",e=>e.preventDefault());atualiza();
const ls=$$(".alav a"),alvo=ls.map(a=>$(a.getAttribute("href")));let marc=false;
function marca(){marc=false;$(".alav").classList.toggle("some",scrollY<innerHeight*.55);const y=innerHeight*.45;let on=-1;alvo.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y)on=i});ls.forEach((a,i)=>a.classList.toggle("on",i===on))}
addEventListener("scroll",()=>{if(!marc){marc=true;requestAnimationFrame(marca)}},{passive:true});marca();
