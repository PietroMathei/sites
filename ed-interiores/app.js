"use strict";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const VAZIO="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
$$("img").forEach(i=>{const f=()=>{if(i.dataset.f)return;i.dataset.f=1;i.removeAttribute("srcset");i.src=VAZIO};i.addEventListener("error",f);addEventListener("load",()=>{if(i.loading!=="lazy"&&i.complete&&!i.naturalWidth)f()})});
const val=n=>{const e=$('input[name="'+n+'"]:checked');return e?e.value:""},vals=n=>$$('input[name="'+n+'"]:checked').map(e=>e.value),txt=id=>$("#"+id).value.trim().slice(0,160);
const zap=(num,t)=>"https://wa.me/"+num+"?text="+encodeURIComponent(t);
const capa=$("#capa"),luz=$("#luz");function acende(v){capa.classList.toggle("off",!v);luz.setAttribute("aria-checked",v)}
luz.addEventListener("click",()=>acende(capa.classList.contains("off")));setTimeout(()=>acende(true),900);
function atualiza(){const b=txt("bairro"),t="Olá, Éder! Vi o site da E&D e queria um projeto.\n\nAmbiente: "+val("amb")+"\nEstilo: "+val("cara").toLowerCase()+"\nLuz embutida: "+val("luz").toLowerCase()+"\nImóvel: "+val("fase").toLowerCase()+(b?"\nBairro: "+b:"")+"\n\nComo funciona o orçamento?";$("#previa").textContent=t;$("#enviar").href=zap("5548988216101",t)}
$("#f").addEventListener("input",atualiza);$("#f").addEventListener("submit",e=>e.preventDefault());atualiza();
