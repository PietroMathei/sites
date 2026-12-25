// Vitrine. forma: baixo | cano | plataforma | corrida
// cores: [nome, cabedal, sola, forro e cadarço, tiras, segunda cor da estampa, luz]
// estampa: 0 lisa, 1 degradê, 2 curvas de nível, 3 faixas, 4 respingo, 5 pixel, 6 refletivo
// facho (desenho da luz na sola): 0 linha, 1 pontos, 2 traços, 3 janela no calcanhar, 4 sola inteira
export const TENIS=[
{n:'Poste',forma:'baixo',preco:649.9,estampa:0,facho:0,brilho:.0,f:'O primeiro que acende na rua. Branco por fora, luz contínua em volta da sola.',
 cores:[['Branco','#F1EEE6','#FFFFFF','#B9B4A8','#F1EEE6','#F1EEE6','#FFF1CF'],['Petróleo','#0F4A52','#F2F0E8','#0A2A2F','#F2F0E8','#0F4A52','#8FF5FF'],['Preto','#17181B','#22242A','#0A0A0C','#4B4E57','#17181B','#FFFFFF']]},
{n:'Farol',forma:'corrida',preco:899.9,estampa:1,facho:3,brilho:.0,f:'Pra quem corre no escuro. O calcanhar acende mais forte quando você freia.',
 cores:[['Tangerina','#FF5A1F','#FFF4E6','#5A1406','#FFD9B8','#FFC21A','#FF7A2E'],['Limão','#D6F22B','#F7F9EC','#28330A','#0E1206','#35C46B','#D9FF4A'],['Grafite','#3A3D46','#D9DCE2','#15161A','#FF5A1F','#8D93A3','#FF4B2B']]},
{n:'Curto',forma:'cano',preco:949.9,estampa:5,facho:2,brilho:.1,f:'Cano alto com malha em pixel. A luz falha de propósito, igual letreiro velho.',
 cores:[['Violeta','#4B2BD6','#F3EFFF','#140A3C','#FFFFFF','#8E6BFF','#A98BFF'],['Rubi','#A80F2D','#FFF0EC','#2E0510','#FFD2C9','#E23A4F','#FF5C74'],['Gelo','#DCE6EE','#FFFFFF','#8496A6','#4B2BD6','#B7C9D8','#BFE6FF']]},
{n:'Vagalume',forma:'plataforma',preco:799.9,estampa:4,facho:1,brilho:.0,f:'Sola alta com trinta pontos de luz. De longe parece que tem bicho no mato.',
 cores:[['Mata','#24523A','#E9E7D3','#0D2417','#D8F26B','#C9F24E','#C8FF4D'],['Lilás','#C3A6F0','#FFFFFF','#5B3F8C','#FFFFFF','#FFFFFF','#E3B8FF'],['Areia','#D9C19A','#8A5A33','#5A3E22','#FFFFFF','#A9763F','#FFD27A']]},
{n:'Plantão',forma:'baixo',preco:699.9,estampa:6,facho:0,brilho:.25,f:'Preto até alguém apontar a luz. Aí o tênis inteiro responde.',
 cores:[['Carvão','#15161A','#101114','#08080A','#2B2D34','#15161A','#DDE6FF'],['Prata','#A9AFB8','#ECEFF2','#3A3E45','#ECEFF2','#A9AFB8','#FFFFFF'],['Marinho','#14224A','#F0EFE9','#080E22','#F0EFE9','#14224A','#7FA8FF']]},
{n:'Relâmpago',forma:'corrida',preco:949.9,estampa:3,facho:4,brilho:.05,f:'A sola inteira acende. Feito pra passar rápido e deixar rastro.',
 cores:[['Elétrico','#0B5BFF','#EAF4FF','#04184A','#FFFFFF','#43D0FF','#35B8FF'],['Rosa','#FF3F8E','#FFF0F6','#57092C','#FFFFFF','#FF93BF','#FF5FA8'],['Breu','#121317','#2A2D35','#08080A','#43D0FF','#2B2F3A','#43D0FF']]},
{n:'Brasa',forma:'cano',preco:999.9,estampa:1,facho:4,brilho:.0,f:'Esquenta de baixo pra cima, do vermelho ao preto, como carvão na grelha.',
 cores:[['Brasa','#C4200E','#FFB37A','#120605','#1A0A08','#170A09','#FF4A1C'],['Maré','#0A7C86','#D5FFF8','#04262A','#04262A','#062A3A','#2EF0D8'],['Osso','#EDE4D3','#FFFFFF','#8F8470','#C4200E','#C9B897','#FFE2B0']]},
{n:'Sinal',forma:'plataforma',preco:749.9,estampa:3,facho:2,brilho:.0,f:'Faixas de obra, sola de degrau e três segundos de coragem pra atravessar.',
 cores:[['Obra','#FFC400','#17181B','#17181B','#17181B','#17181B','#FFCB2E'],['Menta','#9FE3C6','#FFFFFF','#1F5A45','#1F5A45','#FFFFFF','#8CFFD2'],['Coral','#FF7A66','#FFF3EE','#5C1E16','#FFFFFF','#FFFFFF','#FF9D8A']]},
{n:'Lampião',forma:'baixo',preco:679.9,estampa:2,facho:3,brilho:.0,f:'Curvas de nível no cabedal e uma chama baixinha guardada no calcanhar.',
 cores:[['Terra','#7A3E22','#E9D3AE','#2C140A','#E9D3AE','#C98A52','#FFB347'],['Oliva','#6B6F3A','#EFE8CF','#24260F','#EFE8CF','#A9AC68','#FFE08A'],['Ardósia','#53616E','#E9EDF0','#1D242B','#E9EDF0','#93A3B1','#FFD9A0']]},
{n:'Eclipse',forma:'corrida',preco:1099.9,estampa:0,facho:0,brilho:.9,f:'Cromado de ponta a ponta. Reflete a cidade inteira e guarda um anel de luz.',
 cores:[['Cromo','#D4D8DE','#F6F7F9','#2A2C31','#D4D8DE','#D4D8DE','#FFFFFF'],['Cobre','#E08A5B','#FFE9DA','#4A1E0C','#E08A5B','#E08A5B','#FFC09A'],['Aurora','#7C8BFF','#EFFFFA','#1A1F5A','#7C8BFF','#7C8BFF','#9BFFE0']]}];
export const NOTAS={baixo:['Luz em volta da sola','Malha respirável','Alça pra calçar rápido'],cano:['Luz que sobe a sola','Malha que segura o peito do pé','Cano macio até o tornozelo'],plataforma:['Pontos de luz na espuma','Bico reforçado','Cinco centímetros a mais'],corrida:['Bico curvo que empurra','Malha fina de corrida','Calcanhar aberto que amortece']};
export const reais=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
