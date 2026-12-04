// Cozumel Trip: Mexican Spanish for Joyce's route, explained in English.
// Cancún airport → ADO bus → Playa del Carmen → ferry → Cozumel (resort, diving, downtown San Miguel) → back to Cancún (ruins).
window.COURSE_CFG = {
  name: 'Cozumel Trip', key: 'li-cozumel-v1', lang: 'es', tts: 'es-MX', base: 'en', zh: false, open: true, recall: true, listOrder: true,
  map: 'cz_main', preload: ['cz_plane', 'cz_airport', 'cz_playa', 'cz_pier', 'cz_resort', 'cz_dive', 'cz_town', 'cz_ruins'],
  huh: ['Perdón, no le entendí.', '¿Cómo dice?', '¿Mande?'],
  pool: ['playa', 'mañana', 'agua', 'hotel', 'boleto', 'noche', 'barco', 'cuarto', 'tarjeta', 'hielo', 'izquierda', 'grande'],
  tips: [
    [/\bvale\b/, '“Vale” is Spain. In Mexico people say “sale”, “va” or “está bien”.'],
    [/\bbillete/, '“Billete” is Spain (or a banknote). In Mexico a ticket is a “boleto”.'],
    [/\bgamba/, '“Gamba” is Spain. In Mexico shrimp is “camarón”.'],
    [/\bcoger\b|\bcojo\b/, 'Avoid “coger” in Mexico: it is a rude word there. Say “tomar” (tomar el autobús).'],
    [/\bvosotros\b|\bqueréis\b|\bteneis\b|\btenéis\b/, 'Mexico uses “ustedes” for “you all”, never “vosotros”.'],
    [/\bquiero\b/, '“Quiero…” is fine, but “¿Me da…?” or “…, por favor” sounds friendlier when ordering.'],
  ],
};

const GLOSS = {}; // filled in cz/gloss.js

const ITEMS = {
  adoTicket: { name: 'Bus tickets to Playa', icon: '🎫', from: 'ADO counter, Cancún airport' },
  bagTag: { name: 'Luggage tags (talones)', icon: '🏷️', from: 'ADO bus driver' },
  ferryTicket: { name: 'Ferry tickets to Cozumel', icon: '⛴️', from: 'Ferry booth, Playa del Carmen' },
};
const TOUR = [];

// a phrase kit: hear it, see what it means, then say it from memory. hear: true = you only need to understand it
const kit = (who, set, list) => ({ who, set, kit: list.map(([es, en, hear, tip, also]) => ({ es, en, hear: !!hear, tip, also })) });

const PLACES = [
  {
    id: 'plane', name: 'On the plane', short: 'Plane', color: '#5b6b7b', street: 'cz_plane',
    est: 'Before you land', story: 'Four short kits before landing: numbers and money, times, directions, and what to say when you get stuck. Every stop on this trip uses them. The Spanish here is Mexican Spanish, the kind you will hear in Quintana Roo.',
    blurb: 'Numbers, times, directions, getting unstuck.',
    intro: 'You are somewhere over the Gulf of Mexico. The flight attendant is coming down the aisle with the drinks cart.',
    goals: [{ t: 'Learn the four kits', f: 'k_num' }, { t: 'Times', f: 'k_time' }, { t: 'Directions', f: 'k_dir' }, { t: 'Getting unstuck', f: 'k_help' }],
    spots: [{ id: 'sofia', key: 'npc_sofia', name: 'Sofía', role: 'Flight attendant', intent: 'Ask for a drink', conv: 'drinks' }],
    convs: {
      num: kit('Numbers and money', ['k_num'], [
        ['quince', '15', 1], ['cincuenta', '50', 1], ['setenta y cinco', '75', 1], ['cien', '100', 1], ['doscientos', '200', 1], ['quinientos', '500', 1],
        ['Son trescientos cincuenta pesos.', 'That’s 350 pesos.', 1],
        ['¿Cuánto cuesta?', 'How much is it?', 0, 'Your most useful question in any shop.'],
        ['¿Aceptan tarjeta?', 'Do you take cards?', 0, 'Aceptan (they accept) asks the business. Acepta asks one person, like a taxi driver.', ['acepta tarjeta']],
        ['Solo efectivo.', 'Cash only.', 1],
      ]),
      time: kit('Times', ['k_time'], [
        ['¿A qué hora sale?', 'What time does it leave?', 0, 'Works for buses, ferries and tours.'],
        ['A las tres.', 'At three o’clock.', 1], ['A las tres y media.', 'At half past three.', 1], ['A las cuatro y cuarto.', 'At a quarter past four.', 1],
        ['En veinte minutos.', 'In twenty minutes.', 1],
        ['Ahorita.', 'Right now (or soon, or later).', 1, 'Ahorita is famously stretchy in Mexico. Ask “¿Como a qué hora?” (about what time?) if you need a real answer.'],
        ['¿Cuánto tiempo tarda?', 'How long does it take?', 0, '', ['cuanto tarda']],
        ['Como una hora.', 'About an hour.', 1],
      ]),
      dir: kit('Directions', ['k_dir'], [
        ['Disculpe, ¿dónde está ___?', 'Excuse me, where is ___?', 0, 'Disculpe gets someone’s attention politely.', ['donde esta']],
        ['¿Está lejos?', 'Is it far?'],
        ['Todo derecho.', 'Straight ahead.', 1], ['A la izquierda.', 'On the left.', 1], ['A la derecha.', 'On the right.', 1],
        ['A dos cuadras.', 'Two blocks away.', 1], ['En la esquina.', 'On the corner.', 1], ['Enfrente.', 'Across the street.', 1],
      ]),
      help: kit('Getting unstuck', ['k_help'], [
        ['¿Me lo repite, por favor?', 'Could you say that again, please?', 0, '', ['me lo puede repetir', 'repite por favor']],
        ['Más despacio, por favor.', 'Slower, please.'],
        ['No entendí.', 'I didn’t understand.', 0, '', ['no entiendo']],
        ['¿Habla inglés?', 'Do you speak English?'],
        ['¿Cómo se dice ___ en español?', 'How do you say ___ in Spanish?'],
        ['Hablo un poco de español.', 'I speak a little Spanish.'],
        ['¿Mande?', 'Sorry? / Pardon? (very Mexican)', 1, 'You will hear ¿Mande? when someone didn’t catch what you said.'],
      ]),
      drinks: { who: 'Sofía', set: ['drank'], turns: [
        { say: '¿Algo de tomar?', cue: 'You would like some water.', goal: 'Ask for water', answers: ['Un agua, por favor.', 'Agua, por favor.', '¿Me da un agua, por favor?'], any: ['agua'], alts: [{ any: ['cafe', 'jugo', 'refresco', 'coca', 'te'], reply: 'Claro. ¿Con hielo o sin hielo?' }], reply: 'Claro. ¿Con hielo o sin hielo?', note: '“Un agua” is right even though agua is feminine. It is a sound rule: words starting with a stressed “a” take un and el.' },
        { cue: 'You want it without ice.', goal: 'Say no ice', answers: ['Sin hielo, por favor.', 'Sin hielo, gracias.'], any: ['sin hielo', 'sin'], alts: [{ any: ['con hielo'], reply: 'Con hielo. Aquí tiene.' }], reply: 'Aquí tiene.' },
        { say: '¿Algo más? Tenemos cacahuates y galletas.', cue: 'You are hungry. Peanuts sound good.', goal: 'Ask for peanuts', answers: ['Unos cacahuates, por favor.', 'Cacahuates, por favor.'], any: ['cacahuate', 'galleta'], reply: 'Claro que sí. Aquí tiene.', note: 'Cacahuate is the Mexican word for peanut. In Spain it is cacahuete; in much of South America, maní.' },
        { cue: 'Thank her.', goal: 'Say thank you', answers: ['Muchas gracias.', 'Gracias.'], any: ['gracias'], reply: 'De nada. ¡Buen viaje!' },
      ] },
    },
  },
  {
    id: 'airport', name: 'Cancún airport', short: 'Airport', color: '#c0392b', street: 'cz_airport',
    est: 'Built from scratch in 1970', story: 'Cancún is a planned city. When work on the resort began in January 1970, the island had three residents, caretakers of a coconut plantation. The government picked the spot after studying beaches all over Mexico, and the first hotel opened in 1974. Today most visitors to the whole coast land here.',
    blurb: 'Sellers, the ADO counter, your bags.',
    intro: 'You walk out of arrivals. People with signs call out “¡Taxi! ¡Transporte!” The red ADO counter is on the right, and the buses wait outside.',
    goals: [{ t: 'Buy bus tickets to Playa del Carmen', f: 'ticket' }, { t: 'Get on the right bus', f: 'boarded' }],
    spots: [
      { id: 'seller', key: 'npc_seller', name: 'Seller', role: 'Transport seller', intent: 'Say no thanks', conv: 'sellers' },
      { id: 'clerk', key: 'npc_clerk', name: 'Lupita', role: 'ADO counter', intent: 'Buy bus tickets', conv: 'ticket' },
      { id: 'driver', key: 'npc_driver', name: 'Don Ramón', role: 'Bus driver', intent: 'Load your bags', conv: 'bags' },
    ],
    convs: {
      kit: kit('Airport phrases', ['k_air'], [
        ['No, gracias. Ya tengo transporte.', 'No thanks, I already have a ride.', 0, '', ['no gracias ya tenemos transporte']],
        ['Dos boletos a Playa del Carmen, por favor.', 'Two tickets to Playa del Carmen, please.'],
        ['Sencillo, por favor.', 'One-way, please.', 0, 'Round trip is redondo.'],
        ['¿Puedo pagar con tarjeta?', 'Can I pay by card?'],
        ['¿Dónde se toma el autobús?', 'Where do I catch the bus?'],
        ['¿Este va a Playa?', 'Does this one go to Playa?'],
        ['Sale en veinte minutos.', 'It leaves in twenty minutes.', 1],
        ['¿Efectivo o tarjeta?', 'Cash or card?', 1],
        ['Afuera, a la derecha.', 'Outside, on the right.', 1],
        ['Aquí está su talón.', 'Here’s your luggage tag.', 1],
      ]),
      sellers: { who: 'Seller', set: ['saidNo'], turns: [
        { say: '¡Hola, amiga! ¿Taxi? ¿Transporte? ¿A dónde va?', cue: 'You are taking the bus. Say no politely.', goal: 'Say no thanks, you already have a ride', answers: ['No, gracias. Ya tengo transporte.', 'No, gracias.', 'No, gracias. Ya tenemos transporte.'], any: ['no'], reply: '¿Seguro? Le hago buen precio.' },
        { cue: 'He keeps trying. Say no again, kindly, and say you are taking the bus.', goal: 'Say no, you are taking the bus', answers: ['No, gracias. Vamos en autobús.', 'No, gracias. Vamos en el ADO.'], any: ['no', 'autobus', 'ado', 'camion'], reply: 'Bueno, bueno. ¡Que les vaya bien!', note: 'Sellers in the arrivals hall are normal. A smile, “No, gracias” and walking on is enough. Camión is the casual Mexican word for bus.' },
      ] },
      ticket: { who: 'Lupita', set: ['ticket'], turns: [
        { say: 'Buenas tardes. ¿A dónde van?', cue: 'There are two of you, going to Playa del Carmen.', goal: 'Ask for two tickets to Playa del Carmen', answers: ['Dos boletos a Playa del Carmen, por favor.', 'Dos para Playa del Carmen, por favor.', 'A Playa del Carmen, dos personas.'], all: [['playa']], reply: '¿Sencillos o redondos?', note: '“Buenas tardes” is used from about noon until dark.' },
        { cue: 'You only need one-way.', goal: 'Say one-way', answers: ['Sencillos, por favor.', 'Solo ida.', 'Sencillo, por favor.'], any: ['sencillo', 'ida'], alts: [{ any: ['redondo'], reply: 'Muy bien, redondos.' }], reply: 'Muy bien.' },
        { cue: 'You want to know when the next bus leaves.', goal: 'Ask what time the next one leaves', answers: ['¿A qué hora sale el próximo?', '¿A qué hora sale el siguiente?', '¿Cuándo sale el próximo?'], any: ['a que hora', 'cuando', 'hora'], reply: 'Sale a las tres y media, en veinte minutos.' },
        { say: 'Son quinientos cuarenta pesos.', cue: 'You want to pay by card.', goal: 'Ask if you can pay by card', answers: ['¿Puedo pagar con tarjeta?', '¿Aceptan tarjeta?', 'Con tarjeta, por favor.'], any: ['tarjeta'], alts: [{ any: ['efectivo'], reply: 'Perfecto. Aquí está su cambio y sus boletos. Asientos catorce y quince.', give: false }], reply: 'Sí, claro. Aquí están sus boletos. Asientos catorce y quince.', give: 'adoTicket', note: 'Prices in this course are examples. Check the real fare at the counter.' },
        { cue: 'You are not sure where to catch the bus.', goal: 'Ask where you catch the bus', answers: ['¿Dónde se toma el autobús?', '¿De dónde sale el autobús?', '¿Dónde está el autobús?'], any: ['donde'], reply: 'Afuera, a la derecha. Busquen el letrero de ADO.', note: 'Busquen is the ustedes (you all) form: she is talking to both of you. Mexico uses ustedes, never vosotros.' },
      ] },
      bags: { who: 'Don Ramón', set: ['boarded'], turns: [
        { say: '¿Llevan maletas?', cue: 'You each have one suitcase: two in total.', goal: 'Say yes, two suitcases', answers: ['Sí, dos maletas.', 'Sí, estas dos.'], any: ['dos', 'maletas', 'si'], reply: 'Aquí están sus talones. No los pierdan.', give: 'bagTag', note: 'Keep the talón (tag): you show it to get your bag back.' },
        { cue: 'Check this is the right bus.', goal: 'Ask if this bus goes to Playa del Carmen', answers: ['¿Este va a Playa del Carmen?', '¿Este autobús va a Playa?', '¿Va a Playa del Carmen?'], any: ['playa'], reply: 'Sí, directo a Playa. Suban, por favor.' },
        { cue: 'Ask how long the ride takes.', goal: 'Ask how long it takes', answers: ['¿Cuánto tiempo tarda?', '¿Cuánto tarda?', '¿Cuánto se hace?'], any: ['cuanto', 'tarda', 'tiempo'], reply: 'Como una hora, si no hay tráfico.' },
      ] },
    },
  },
  {
    id: 'playa', name: 'Playa del Carmen', short: 'Playa', color: '#e08e1b', street: 'cz_playa',
    est: 'Where the ferry leaves', story: 'There is no ferry from Cancún to Cozumel: every boat leaves from Playa del Carmen. The bus station and the ferry pier are about three blocks apart, and the walk runs along Quinta Avenida (Fifth Avenue), Playa’s busy pedestrian street. Two companies run the crossing, Ultramar in yellow and blue and Winjet in orange.',
    blurb: 'Find the pier, buy ferry tickets, board.',
    intro: 'You step off the bus with your suitcases. The sea is somewhere ahead, but which street?',
    goals: [{ t: 'Find the pier', f: 'found' }, { t: 'Buy ferry tickets', f: 'ferryTix' }],
    spots: [
      { id: 'local', key: 'npc_local', name: 'Señora', role: 'On the street', intent: 'Ask for the ferry', conv: 'way' },
      { id: 'booth', key: 'npc_booth', name: 'Daniel', role: 'Ferry booth', intent: 'Buy ferry tickets', conv: 'ferry' },
      { id: 'crew', key: 'npc_crew', name: 'Crew', role: 'On board', intent: 'Find a seat', conv: 'board' },
    ],
    convs: {
      kit: kit('Ferry phrases', ['k_playa'], [
        ['Disculpe, ¿dónde está el muelle del ferry?', 'Excuse me, where is the ferry pier?', 0, '', ['donde esta el ferry']],
        ['¿Está lejos?', 'Is it far?'],
        ['Dos boletos a Cozumel, solo ida.', 'Two tickets to Cozumel, one-way.'],
        ['¿A qué hora sale el siguiente?', 'What time does the next one leave?', 0, '', ['a que hora sale el proximo']],
        ['¿Cuánto dura el viaje?', 'How long is the trip?', 0, '', ['cuanto tarda']],
        ['¿Podemos sentarnos afuera?', 'Can we sit outside?'],
        ['Todo derecho, hasta el mar.', 'Straight ahead, down to the sea.', 1],
        ['A tres cuadras.', 'Three blocks away.', 1],
        ['Está cerquita.', 'It’s really close.', 1, 'Mexicans add -ito / -ita to make things small or friendly: ahorita, cerquita, poquito.'],
        ['Llega en cuarenta minutos.', 'It gets there in forty minutes.', 1],
      ]),
      way: { who: 'Señora', set: ['found'], turns: [
        { cue: 'You are off the bus with your bags. Ask a woman where the ferry pier is.', goal: 'Ask where the ferry pier is', answers: ['Disculpe, ¿dónde está el muelle del ferry?', 'Perdón, ¿dónde se toma el ferry a Cozumel?', '¿Dónde está el ferry?'], any: ['ferry', 'muelle', 'barco'], reply: 'Todo derecho por esta calle, hasta el mar. Son tres cuadras.' },
        { cue: 'Three blocks with suitcases. Check it is not far.', goal: 'Ask if it is far', answers: ['¿Está lejos?', '¿Es lejos?'], any: ['lejos', 'cerca'], reply: 'No, está cerquita. Cinco minutos caminando.' },
        { cue: 'Thank her.', goal: 'Thank her', answers: ['Muchas gracias.', 'Gracias, muy amable.'], any: ['gracias'], reply: '¡De nada! Buen viaje.', note: 'Cerquita means “really close”. Mexicans add -ito / -ita to sound small or friendly: ahorita, cerquita, poquito.' },
      ] },
      ferry: { who: 'Daniel', set: ['ferryTix'], turns: [
        { say: 'Buenas tardes. ¿Cuántos boletos?', cue: 'Two people, going to Cozumel, one-way.', goal: 'Ask for two one-way tickets to Cozumel', answers: ['Dos boletos a Cozumel, solo ida.', 'Dos, solo ida, por favor.', 'Dos sencillos a Cozumel.'], all: [['dos', '2']], reply: 'Dos sencillos. Son seiscientos pesos.' },
        { cue: 'The next departure is not posted where you can see it.', goal: 'Ask what time the next one leaves', answers: ['¿A qué hora sale el siguiente?', '¿A qué hora sale el próximo?'], any: ['hora', 'cuando'], reply: 'Sale a las cuatro. Llega a Cozumel como a las cuatro cuarenta y cinco.', give: 'ferryTicket' },
        { cue: 'You want to know where to board.', goal: 'Ask where you get on', answers: ['¿Por dónde se sube?', '¿Dónde se aborda?', '¿De dónde sale?'], any: ['donde'], reply: 'Por aquel lado, en el muelle. Hagan fila ahí.', note: 'Hagan fila = line up (you all). Fila is a line of people.' },
      ] },
      board: { who: 'Crew', set: ['crossed'], turns: [
        { say: '¡Bienvenidos! Pasen, pasen.', cue: 'It is sunny. You would like to sit outside.', goal: 'Ask if you can sit outside', answers: ['¿Podemos sentarnos afuera?', '¿Se puede sentar afuera?'], any: ['afuera', 'arriba'], reply: 'Sí, arriba hay asientos afuera. Pero ahí se mueve más.' },
        { cue: 'Ask how long the crossing takes.', goal: 'Ask how long the trip is', answers: ['¿Cuánto dura el viaje?', '¿Cuánto tarda?'], any: ['dura', 'tarda', 'cuanto tiempo'], reply: 'Como cuarenta minutos.' },
        { cue: 'You get seasick easily.', goal: 'Say you get seasick', answers: ['Me mareo en los barcos.', 'Me mareo fácil.'], any: ['mareo', 'mareada', 'mareado'], reply: 'Entonces mejor siéntese abajo, en medio. Ahí se mueve menos.', note: 'Mareo is motion sickness. Me mareo = I get seasick (or carsick).' },
      ] },
    },
  },
  {
    id: 'pier', name: 'Cozumel pier', short: 'Pier', color: '#1f8a9a', street: 'cz_pier',
    est: 'Island of the swallows', story: 'Cozumel comes from the Maya word Cuzamil, the island of swallows. The island was sacred to Ixchel, the Maya moon goddess of fertility, and Maya women tried to make the trip to her shrines at least once in their lives. The ferry lands right in San Miguel, the island’s only town.',
    blurb: 'Taxi to the resort, and the ferry back.',
    intro: 'The ferry bumps into the pier. Straight ahead is a taxi stand with a board of fares, and the ferry ticket booths are on your left.',
    goals: [{ t: 'Take a taxi to the resort', f: 'taxi' }, { t: 'Ask about the ferry back', f: 'back' }],
    spots: [
      { id: 'taxi', key: 'npc_taxi', name: 'Taxista', role: 'Taxi stand', intent: 'Take a taxi', conv: 'taxi', more: ['pay'] },
      { id: 'back', key: 'npc_back', name: 'Ferry booth', role: 'Tickets back', intent: 'Ask about the last ferry', conv: 'back' },
    ],
    convs: {
      kit: kit('Taxi and ferry phrases', ['k_pier'], [
        ['Al hotel Arrecife, por favor.', 'To the Arrecife hotel, please.', 0, 'Swap in your own hotel’s name.', ['al hotel por favor']],
        ['¿Cuánto cuesta al hotel?', 'How much is it to the hotel?', 0, '', ['cuanto es', 'cuanto cuesta']],
        ['¿Acepta tarjeta?', 'Do you take cards?'],
        ['¿Tiene cambio?', 'Do you have change?'],
        ['Quédese con el cambio.', 'Keep the change.'],
        ['¿A qué hora sale el último ferry a Playa?', 'What time does the last ferry to Playa leave?', 0, '', ['a que hora sale el ultimo']],
        ['¿Tengo que comprar el boleto antes?', 'Do I have to buy the ticket in advance?', 0, '', ['hay que comprar el boleto antes']],
        ['¿A qué hotel van?', 'Which hotel are you going to?', 1],
        ['Solo efectivo.', 'Cash only.', 1],
        ['El último sale a las nueve.', 'The last one leaves at nine.', 1],
        ['Ya no hay.', 'There aren’t any more.', 1],
      ]),
      taxi: { who: 'Taxista', set: ['taxi'], turns: [
        { say: 'Buenas. ¿A dónde van?', cue: 'Your resort is the Hotel Arrecife, south of town.', goal: 'Say where you are going', answers: ['Al hotel Arrecife, por favor.', 'Vamos al hotel Arrecife.'], any: ['arrecife', 'hotel'], reply: 'Al Arrecife, zona sur.' },
        { cue: 'Agree the price before you get in.', goal: 'Ask how much it is', answers: ['¿Cuánto cuesta?', '¿Cuánto es?', '¿Cuánto nos cobra?'], any: ['cuanto', 'precio'], reply: 'Son trescientos pesos. Ahí está la tarifa.', note: 'Cozumel taxis have no meters. Fares are set by zone and posted at the stand.' },
        { cue: 'You would rather pay by card.', goal: 'Ask if he takes cards', answers: ['¿Acepta tarjeta?', '¿Puedo pagar con tarjeta?'], any: ['tarjeta'], reply: 'No, solo efectivo. Pero también aceptamos dólares.' },
        { cue: 'You have pesos, but only a 500 note. Ask if he has change.', goal: 'Ask if he has change', answers: ['¿Tiene cambio de quinientos?', '¿Tiene cambio?'], any: ['cambio'], reply: 'Sí, sí tengo. Súbanse.' },
      ] },
      pay: { who: 'Taxista', set: ['paid'], turns: [
        { scene: 'Fifteen minutes later, you pull up at the resort.', say: 'Ya llegamos. Son trescientos.', cue: 'Hand him the 500 note.', goal: 'Say here you go', answers: ['Aquí tiene.', 'Tenga.', 'Aquí está.'], any: ['aqui', 'tenga'], reply: 'Gracias. Su cambio, doscientos.' },
        { cue: 'He carried your suitcases. Thank him.', goal: 'Thank him for his help', answers: ['Muchas gracias por su ayuda.', 'Gracias, muy amable.'], any: ['gracias'], reply: '¡A sus órdenes! Disfruten Cozumel.', note: '“A sus órdenes” (at your service) is a very Mexican way to say you’re welcome.' },
      ] },
      back: { who: 'Ferry booth', set: ['back'], turns: [
        { scene: 'A few days later. You go back to Cancún tomorrow.', say: 'Buenos días.', cue: 'You want to know how late you can leave.', goal: 'Ask what time the last ferry to Playa leaves', answers: ['¿A qué hora sale el último ferry a Playa?', '¿A qué hora sale el último barco a Playa?'], any: ['ultimo'], reply: 'El último sale a las nueve de la noche.' },
        { cue: 'Ask if you have to buy the ticket in advance.', goal: 'Ask if you must buy tickets ahead', answers: ['¿Tengo que comprar el boleto antes?', '¿Hay que comprar los boletos antes?'], any: ['antes', 'comprar', 'reservar'], reply: 'No hace falta. Pueden comprarlo aquí mismo, media hora antes.' },
        { cue: 'You would rather go in the morning. Ask about the first boat.', goal: 'Ask what time the first one leaves', answers: ['¿A qué hora sale el primero?', '¿Y el primero de la mañana?'], any: ['primer', 'manana'], reply: 'El primero sale a las ocho.', note: 'The times here are examples. Ferry schedules change with the season, so ask at the booth the day before you leave.' },
      ] },
    },
  },
];

const SCENES = {
  plane: { num: { t: 'Numbers and money', s: 'Hear prices fast' }, time: { t: 'Times', s: 'When does it leave?' }, dir: { t: 'Directions', s: 'Left, right, straight ahead' }, help: { t: 'Getting unstuck', s: 'Repeat, slower, how do you say…' }, drinks: { t: 'Drinks on the plane', s: 'Sofía is coming with the cart.' } },
  airport: { kit: { t: 'Airport phrases', s: 'Learn these first.' }, sellers: { t: 'Say no to the sellers', s: 'Everyone wants to sell you a ride.' }, ticket: { t: 'Buy bus tickets to Playa', s: 'At the ADO counter.' }, bags: { t: 'Load your bags', s: 'The driver is outside.', need: ['ticket'] } },
  playa: { kit: { t: 'Ferry phrases', s: 'Learn these first.' }, way: { t: 'Find the ferry pier', s: 'Ask someone on the street.' }, ferry: { t: 'Buy ferry tickets', s: 'At the ferry booth.' }, board: { t: 'On board', s: 'Find a seat for the crossing.', need: ['ferryTix'] } },
  pier: { kit: { t: 'Taxi and ferry phrases', s: 'Learn these first.' }, taxi: { t: 'Take a taxi to the resort', s: 'Agree the fare first.' }, pay: { t: 'Pay the driver', s: 'At the resort.', need: ['taxi'] }, back: { t: 'Ask about the last ferry back', s: 'A few days later.' } },
};

// help when stuck: the same sentence with a blank, then a choice of words
const FRAMES = {
  'plane.drinks': ['Un ___, por favor. | agua | barco,cuarto,boleto', '___ hielo, por favor. | Sin | Para,Desde,Hasta', 'Unos ___, por favor. | cacahuates | boletos,cuartos,muelles', 'Muchas ___. | gracias | maletas,tardes,cuadras'],
  'airport.sellers': ['No, gracias. Ya tengo ___. | transporte | hambre,calor,sueño', 'No, gracias. Vamos en ___. | autobús | maleta,cuarto,playa'],
  'airport.ticket': ['Dos boletos a ___, por favor. | Playa del Carmen | la maleta,la tarjeta,el hielo', '___, por favor. | Sencillos | Grandes,Calientes,Cerrados', '¿A qué ___ sale el próximo? | hora | playa,maleta,cuadra', '¿Puedo pagar con ___? | tarjeta | maleta,cuarto,hielo', '¿Dónde se toma el ___? | autobús | agua,boleto,cambio'],
  'airport.bags': ['Sí, dos ___. | maletas | tardes,horas,cuadras', '¿Este va a ___? | Playa del Carmen | la derecha,la tarjeta,la maleta', '¿Cuánto ___ tarda? | tiempo | dinero,hielo,cambio'],
  'playa.way': ['Disculpe, ¿dónde está el ___ del ferry? | muelle | hielo,cambio,cuarto', '¿Está ___? | lejos | barato,caliente,lleno', 'Muchas ___. | gracias | maletas,cuadras,horas'],
  'playa.ferry': ['Dos boletos a Cozumel, solo ___. | ida | agua,hora,playa', '¿A qué hora sale el ___? | siguiente | muelle,cambio,hielo', '¿Por ___ se sube? | dónde | cuánto,qué,quién'],
  'playa.board': ['¿Podemos sentarnos ___? | afuera | caliente,barato,lleno', '¿Cuánto ___ el viaje? | dura | come,pica,cuesta', 'Me ___ en los barcos. | mareo | llamo,voy,sale'],
  'pier.taxi': ['Al hotel ___, por favor. | Arrecife | Derecha,Hielo,Cambio', '¿Cuánto ___? | cuesta | dura,pica,sale', '¿Acepta ___? | tarjeta | maleta,hielo,playa', '¿Tiene ___? | cambio | hambre,hielo,muelle'],
  'pier.pay': ['Aquí ___. | tiene | sale,dura,pica', 'Muchas gracias por su ___. | ayuda | maleta,hora,cuadra'],
  'pier.back': ['¿A qué hora sale el ___ ferry a Playa? | último | grande,caliente,lleno', '¿Tengo que comprar el boleto ___? | antes | arriba,afuera,enfrente', '¿A qué hora sale el ___? | primero | muelle,cambio,hielo'],
};
