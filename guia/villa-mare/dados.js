/* Tudo o que muda de um imovel para outro fica neste arquivo.
   Textos: [portugues, espanhol, ingles]. Fotos: arquivos .jpg desta pasta.
   NUNCA coloque aqui: senha da porta, do cofre ou do portao. */
const CASA = {
  nome: 'Villa Maré', lugar: 'Campeche, Florianópolis', capa: 'piscina.jpg',
  anfitria: 'Ana', whatsapp: '', /* vazio = demonstracao. Num cliente: 55 + DDD + numero */
  wifi: { rede: 'VillaMare', senha: 'ondaboa2027', foto: 'varanda.jpg' },
  entrada: 15, saida: 11,
  chegada: { foto: 'frente.jpg', mapa: 'Campeche, Florianópolis', passos: [
    [['A partir das 15h', 'Desde las 15 h', 'From 3 pm'], ['Vai chegar depois das 22h? Avisa a Ana no mesmo dia.', '¿Llegas después de las 22 h? Avisa a Ana ese mismo día.', 'Arriving after 10 pm? Let Ana know that day.']],
    [['Estaciona na vaga coberta', 'Estaciona en el lugar techado', 'Park under the carport'], ['Cabem dois carros, um atrás do outro.', 'Entran dos autos, uno detrás del otro.', 'It fits two cars, one behind the other.']],
    [['Abre com o código', 'Abre con el código', 'Open with your code'], ['A Ana manda no teu WhatsApp, na manhã da chegada.', 'Ana te lo envía por WhatsApp la mañana de tu llegada.', 'Ana sends it to your WhatsApp on arrival morning.']]
  ]},
  comodos: [
    ['piscina.jpg', ['Piscina', 'Piscina', 'Pool'], ['Das 8h às 22h. A cascata liga no botão ao lado do chuveiro de fora.', 'De 8 a 22 h. La cascada se enciende junto a la ducha exterior.', '8 am to 10 pm. The waterfall switch is by the outdoor shower.']],
    ['varanda.jpg', ['Varanda', 'Galería', 'Veranda'], ['Choveu? Baixa as cortinas pela corda da direita.', '¿Llueve? Baja las cortinas con la cuerda derecha.', 'Raining? Lower the blinds with the right-hand cord.']],
    ['quarto.jpg', ['Quarto do jardim', 'Cuarto del jardín', 'Garden bedroom'], ['Cama de casal. Toalhas de praia na gaveta de baixo.', 'Cama matrimonial. Toallas de playa en el cajón de abajo.', 'Double bed. Beach towels are in the bottom drawer.']],
    ['suite.jpg', ['Suíte', 'Suite', 'En-suite room'], ['Cama king e banheiro próprio. Cobertor extra no armário.', 'Cama king y baño propio. Hay otra manta en el armario.', 'King bed and private bathroom. Spare blanket in the wardrobe.']]
  ],
  usar: [
    [['Ar-condicionado', 'Aire acondicionado', 'Air conditioning'], ['Aperta COOL e deixa em 23 °C, com a janela fechada. O controle fica na mesinha.', 'Presiona COOL y déjalo en 23 °C, con la ventana cerrada. El control está en la mesita.', 'Press COOL and set 23 °C with the window shut. The remote is on the bedside table.']],
    [['Tomadas', 'Enchufes', 'Power sockets'], ['220 V na casa toda. Tem dois adaptadores na primeira gaveta da cozinha.', '220 V en toda la casa. Hay dos adaptadores en el primer cajón de la cocina.', '220 V throughout. Two adapters are in the top kitchen drawer.']],
    [['Água quente', 'Agua caliente', 'Hot water'], ['É a torneira da esquerda. Leva uns 30 segundos para esquentar.', 'Es la llave izquierda. Tarda unos 30 segundos.', 'It is the left tap. Give it about 30 seconds.']],
    [['Churrasqueira', 'Parrilla', 'Barbecue'], ['Carvão e acendedor no armário de baixo. Espera esfriar antes de limpar.', 'Carbón y encendedor en el mueble de abajo. Espera a que enfríe antes de limpiar.', 'Charcoal and lighter are in the lower cupboard. Let it cool before cleaning.']],
    [['Lixo', 'Basura', 'Rubbish'], ['Reciclável na lixeira azul, resto na preta. As duas ficam ao lado da garagem.', 'Reciclables en el cubo azul, lo demás en el negro, al lado del garaje.', 'Recycling in the blue bin, the rest in the black one, next to the carport.']]
  ],
  extras: [
    [['Café da manhã para dois', 'Desayuno para dos', 'Breakfast for two'], ['Entregue na varanda às 9h', 'Servido en la galería a las 9 h', 'Brought to the veranda at 9 am'], 90],
    [['Sair às 15h', 'Salir a las 15 h', 'Check out at 3 pm'], ['Se não chegar hóspede no dia', 'Si no llega otro huésped ese día', 'If nobody arrives that day'], 150],
    [['Limpeza no meio da estadia', 'Limpieza durante la estadía', 'Mid-stay cleaning'], ['Com troca de roupa de cama', 'Con cambio de sábanas', 'Fresh bed linen included'], 180],
    [['Transfer do aeroporto', 'Traslado del aeropuerto', 'Airport transfer'], ['Até 4 pessoas com mala', 'Hasta 4 personas con maletas', 'Up to 4 people with luggage'], 80]
  ],
  regras: [
    ['Silêncio das 22h às 8h, na piscina também', 'Silencio de 22 h a 8 h, también en la piscina', 'Quiet from 10 pm to 8 am, pool included'],
    ['Até 8 pessoas dormindo na casa', 'Hasta 8 personas para dormir', 'Up to 8 people sleeping over'],
    ['Cigarro só no quintal', 'Fumar solo en el patio', 'Smoking in the garden only'],
    ['Cachorro pode, fora das camas e da piscina', 'Se aceptan perros, fuera de las camas y la piscina', 'Dogs welcome, but not on beds or in the pool'],
    ['Criança na piscina só com um adulto junto', 'Niños en la piscina solo con un adulto', 'Children in the pool only with an adult']
  ],
  perto: [
    ['praia.jpg', 'Praia do Campeche', ['5 minutos a pé. O mar puxa: entra perto do posto de salva-vidas.', '5 minutos a pie. El mar tira: báñate cerca del guardavidas.', '5 minutes on foot. Strong currents, so swim near the lifeguards.']],
    ['mirante.jpg', 'Morro do Lampião', ['A vista de todo o bairro. Vai cedo, leva água e calçado fechado.', 'La vista de todo el barrio. Ve temprano, con agua y calzado cerrado.', 'A view over the whole area. Go early with water and proper shoes.']],
    ['trilha.jpg', 'Lagoinha do Leste', ['Praia só de trilha ou barco, no sul da Ilha. Reserva o dia todo.', 'Playa a la que se llega por sendero o barco. Reserva todo el día.', 'Reached only by trail or boat, in the south. Allow a full day.']]
  ],
  sair: [
    ['Ar e luzes desligados', 'Aire y luces apagados', 'AC and lights off'],
    ['Louça na máquina', 'Platos en el lavavajillas', 'Dishes in the dishwasher'],
    ['Lixo na lixeira da garagem', 'Basura en los cubos del garaje', 'Rubbish in the carport bins'],
    ['Janelas e cortinas fechadas', 'Ventanas y cortinas cerradas', 'Windows and blinds closed'],
    ['Porta batida, ela tranca sozinha', 'Puerta cerrada, se traba sola', 'Door pulled shut, it locks itself']
  ]
};
