// Cozumel Trip, stops 4–7: the resort, diving, downtown San Miguel, Cancún and the ruins
Object.assign(ITEMS, {
  roomKey: { name: 'Room key, 214', icon: '🔑', from: 'Front desk, Hotel Arrecife' },
  wristband: { name: 'Marine park wristband', icon: '🪸', from: 'Dive shop' },
  plate: { name: 'Hand-painted plate', icon: '🍽️', from: 'Souvenir shop, San Miguel' },
  tourTicket: { name: 'Chichén Itzá tour', icon: '🎟️', from: 'Tour desk, Cancún' },
});

PLACES.push(
  {
    id: 'resort', name: 'The resort', short: 'Resort', color: '#8e5bb5', street: 'cz_resort',
    est: 'Your home base', story: 'Most of Cozumel’s hotels sit on the west coast, the calm side of the island that faces the mainland. The east coast is wild, windy and mostly empty. The Hotel Arrecife in this course is made up: swap in the name of your own resort when you practice.',
    blurb: 'Check in, fix problems, call a taxi.',
    intro: 'The lobby is open to the sea breeze. Mariana is at the front desk.',
    goals: [{ t: 'Check in', f: 'checkedIn' }],
    spots: [{ id: 'desk', key: 'npc_desk', name: 'Mariana', role: 'Front desk', intent: 'Check in', conv: 'checkin', more: ['problem', 'taxi'] }],
    convs: {
      kit: kit('Hotel phrases', ['k_resort'], [
        ['Tengo una reservación a nombre de ___.', 'I have a reservation under ___.', 0, '', ['reservacion a nombre de']],
        ['Aquí está mi pasaporte.', 'Here’s my passport.'],
        ['¿A qué hora es el desayuno?', 'What time is breakfast?'],
        ['¿Cuál es la contraseña del wifi?', 'What’s the wifi password?', 0, '', ['contrasena del wifi']],
        ['El aire acondicionado no funciona.', 'The air conditioning isn’t working.', 0, 'In Mexico you will also hear “no sirve” (it doesn’t work).', ['el aire no sirve', 'no funciona el aire']],
        ['¿Me puede traer más toallas?', 'Could you bring me more towels?'],
        ['¿Me puede pedir un taxi al centro?', 'Could you call me a taxi to town?'],
        ['¿Me permite su pasaporte?', 'May I have your passport?', 1],
        ['Firme aquí, por favor.', 'Sign here, please.', 1],
        ['Su habitación es la doscientos catorce.', 'Your room is 214.', 1],
      ]),
      checkin: { who: 'Mariana', set: ['checkedIn'], turns: [
        { say: 'Bienvenidos al hotel Arrecife. ¿Tienen reservación?', cue: 'The booking is under your name.', goal: 'Say you have a reservation under your name', answers: ['Sí, a nombre de ___.', 'Tengo una reservación a nombre de ___.'], free: 'name', reply: 'Perfecto, {name}. ¿Me permite su pasaporte?' },
        { goal: 'Hand it over: say here is your passport', cue: 'Hand her your passport.', answers: ['Aquí está mi pasaporte.', 'Sí, aquí está.', 'Aquí tiene.'], any: ['aqui', 'pasaporte', 'tenga'], reply: 'Gracias. Firme aquí, por favor. Su habitación es la doscientos catorce.', give: 'roomKey' },
        { cue: 'You will be up early for diving.', goal: 'Ask what time breakfast is', answers: ['¿A qué hora es el desayuno?', '¿A qué hora sirven el desayuno?'], any: ['desayuno'], reply: 'El desayuno es de siete a once, en el restaurante junto a la alberca.', note: 'Alberca is the Mexican word for a swimming pool (piscina in Spain).' },
        { cue: 'Ask for the wifi password.', goal: 'Ask for the wifi password', answers: ['¿Cuál es la contraseña del wifi?', '¿Me da la contraseña del wifi?'], any: ['contrasena', 'clave', 'wifi'], reply: 'Está en su tarjeta: arrecife dos catorce. ¡Bienvenidos!' },
      ] },
      problem: { who: 'Front desk', set: ['fixed'], turns: [
        { scene: 'That night, the room is hot. You call the front desk.', say: 'Recepción, buenas noches.', cue: 'The air conditioning is not working.', goal: 'Say the air conditioning isn’t working', answers: ['El aire acondicionado no funciona.', 'El aire no sirve.'], any: ['aire', 'no funciona', 'no sirve'], reply: 'Lo siento mucho. ¿Cuál es su número de habitación?', note: '“No sirve” (it doesn’t work) is very common in Mexico.' },
        { cue: 'Room 214.', goal: 'Say your room number', answers: ['La doscientos catorce.', 'Doscientos catorce.'], any: ['doscientos catorce', '214', 'dos catorce', 'dos uno cuatro'], reply: 'Ahorita le mando a alguien.' },
        { cue: 'You also need more towels for the dive boat.', goal: 'Ask for more towels', answers: ['¿Me puede traer más toallas?', '¿Nos pueden traer más toallas, por favor?'], any: ['toalla'], reply: 'Claro, se las llevamos.' },
      ] },
      taxi: { who: 'Mariana', set: ['taxiCalled'], turns: [
        { say: '¿En qué le puedo ayudar?', cue: 'You want to go into town tonight.', goal: 'Ask her to call a taxi to town', answers: ['¿Me puede pedir un taxi al centro?', '¿Nos pide un taxi al centro, por favor?'], any: ['taxi'], reply: 'Claro. ¿Para qué hora?' },
        { cue: 'In ten minutes.', goal: 'Say in ten minutes', answers: ['En diez minutos, por favor.', 'Para dentro de diez minutos.'], any: ['diez', '10', 'minutos', 'ahorita'], reply: 'Listo. Su taxi llega en diez minutos a la entrada.' },
      ] },
    },
  },
  {
    id: 'dive', name: 'Dive shop and boat', short: 'Diving', color: '#2462a8', street: 'cz_dive',
    est: 'Drift diving since the 1960s', story: 'Jacques Cousteau visited in the early 1960s and called Cozumel one of the finest dive spots on the planet. The reefs are a national marine park covering over 29,000 acres, so every diver pays a daily park fee, and the proof is a wristband. Most dives are drift dives along the reef, and sunscreen that isn’t biodegradable is banned in the water.',
    blurb: 'Check in, gear, the briefing, on the boat.',
    intro: 'The dive boat is tied up at the dock. Beto is checking names on a clipboard.',
    goals: [{ t: 'Check in for your dives', f: 'diveIn' }, { t: 'Understand the briefing', f: 'briefed' }],
    spots: [{ id: 'beto', key: 'npc_beto', name: 'Beto', role: 'Dive guide', intent: 'Check in', conv: 'checkin', more: ['gear', 'briefing', 'boat'] }],
    convs: {
      kit: kit('Diving phrases', ['k_dive'], [
        ['Tenemos una reservación para dos inmersiones.', 'We have a booking for two dives.', 0, '', ['tengo una reservacion para dos inmersiones']],
        ['Estoy certificada, Open Water.', 'I’m certified, Open Water.', 0, 'A man would say certificado.', ['estoy certificado open water']],
        ['Mi última inmersión fue hace un año.', 'My last dive was a year ago.'],
        ['Necesito un traje de neopreno, talla mediana.', 'I need a wetsuit, size medium.'],
        ['¿Cuánto plomo necesito?', 'How much weight do I need?'],
        ['No puedo compensar los oídos.', 'I can’t equalize my ears.'],
        ['Me siento mareada.', 'I feel seasick.', 0, 'A man would say mareado.', ['me siento mareado']],
        ['¿El brazalete del parque está incluido?', 'Is the marine park wristband included?', 0, '', ['esta incluido el brazalete']],
        ['¿Cuántas inmersiones tiene?', 'How many dives have you done?', 1],
        ['Vamos a bajar a veinte metros.', 'We’ll go down to twenty meters.', 1, '20 meters is about 65 feet.'],
        ['Hay corriente, es buceo a la deriva.', 'There’s current, it’s a drift dive.', 1],
        ['Parada de seguridad de tres minutos.', 'Three-minute safety stop.', 1],
        ['No toquen el coral.', 'Don’t touch the coral.', 1],
      ]),
      checkin: { who: 'Beto', set: ['diveIn'], turns: [
        { say: '¡Buenos días! ¿Tienen reservación?', cue: 'You booked two dives for today.', goal: 'Say you have a booking for two dives', answers: ['Sí, tenemos una reservación para dos inmersiones.', 'Sí, para dos inmersiones.'], any: ['reservacion', 'inmersion', 'dos', 'si'], reply: 'Perfecto. ¿Qué certificación tienen?' },
        { cue: 'You are Open Water certified.', goal: 'Say you’re Open Water certified', answers: ['Estoy certificada, Open Water.', 'Open Water.', 'Tengo Open Water.'], any: ['open water', 'certificad', 'open'], reply: '¿Y cuándo fue su última inmersión?' },
        { cue: 'Your last dive was a year ago.', goal: 'Say your last dive was a year ago', answers: ['Mi última inmersión fue hace un año.', 'Hace un año.'], any: ['hace', 'ano', 'año'], reply: 'Muy bien. Hoy es buceo a la deriva, nada difícil. Antes de subir al barco, firmen aquí.', note: 'Hace + time = ago: hace un año (a year ago), hace dos días (two days ago).' },
        { cue: 'Check whether the marine park wristband is included.', goal: 'Ask if the park wristband is included', answers: ['¿El brazalete del parque está incluido?', '¿Está incluido el brazalete?'], any: ['brazalete', 'pulsera', 'incluido', 'parque'], reply: 'No, es aparte. Se paga aquí, en efectivo o con tarjeta.', give: 'wristband', note: 'You need a new wristband for each day of diving in the marine park.' },
      ] },
      gear: { who: 'Beto', set: ['geared'], turns: [
        { say: 'Vamos con el equipo. ¿Qué talla de traje usa?', cue: 'You wear a medium wetsuit.', goal: 'Say medium', answers: ['Talla mediana.', 'Mediana, por favor.', 'Una M.'], any: ['mediana', 'mediano', 'm'], reply: 'Aquí tiene. ¿Trae su propia máscara?' },
        { cue: 'You don’t have your own mask. Ask to borrow one.', goal: 'Ask if they can lend you a mask', answers: ['No. ¿Me pueden prestar una?', '¿Me prestan una máscara?'], any: ['prest', 'mascara', 'visor'], reply: 'Claro, pruébese esta.' },
        { cue: 'Ask how much weight you need.', goal: 'Ask how much weight you need', answers: ['¿Cuánto plomo necesito?', '¿Cuántos kilos de plomo?'], any: ['plomo', 'peso', 'kilos'], reply: 'Con traje corto, unos cuatro kilos.', note: 'Weights are in kilos here: 4 kilos is about 9 pounds.' },
      ] },
      briefing: { who: 'Beto', set: ['briefed'], turns: [
        { say: 'Escuchen: vamos a bajar a dieciocho metros. Hay corriente, es buceo a la deriva.', cue: 'You missed the depth. Ask him to repeat it.', goal: 'Ask him to repeat that', answers: ['¿Me lo repite, por favor?', 'Perdón, ¿a cuántos metros?'], any: ['repite', 'repetir', 'cuantos', 'metros', 'perdon', 'mande'], reply: 'Dieciocho metros. Como sesenta pies.' },
        { say: 'Al final, parada de seguridad de tres minutos, a cinco metros.', cue: 'Show you understood: say how long the safety stop is.', goal: 'Say “three minutes”', answers: ['Tres minutos.', 'Tres minutos a cinco metros.'], any: ['tres', '3'], reply: 'Exacto. Y por favor, no toquen el coral.' },
        { cue: 'Ask what to do if you can’t equalize your ears.', goal: 'Ask what to do if your ears won’t equalize', answers: ['¿Y si no puedo compensar los oídos?', '¿Qué hago si no puedo compensar?'], any: ['compensar', 'oido'], reply: 'Sube un poquito, compensa despacio y me haces una señal.', note: 'Dive guides often switch to tú (friendly “you”), as Beto just did: sube, compensa, me haces.' },
      ] },
      boat: { who: 'Beto', set: ['dived'], turns: [
        { scene: 'Between dives, the boat rocks in the waves.', say: '¿Todo bien?', cue: 'You feel seasick.', goal: 'Say you feel seasick', answers: ['Me siento mareada.', 'Estoy un poco mareada.'], any: ['marea', 'mareo'], reply: 'Mira el horizonte y toma agua. ¿Quieres una pastilla?' },
        { cue: 'Yes, please.', goal: 'Accept the pill', answers: ['Sí, por favor.', 'Sí, gracias.'], any: ['si', 'gracias', 'por favor'], alts: [{ any: ['no'], reply: 'Está bien. Avísame si necesitas algo.' }], reply: 'Aquí tienes. Tómala con agua.' },
        { cue: 'The first dive was amazing. Say it was beautiful.', goal: 'Say the dive was beautiful', answers: ['¡Estuvo increíble!', '¡Qué bonito!', 'La inmersión estuvo muy bonita.'], any: ['bonit', 'increible', 'hermos', 'padre', 'genial', 'precios', 'linda'], reply: '¡Verdad que sí! ¿Vieron la tortuga?', note: '¡Qué padre! is Mexican slang for “how cool!”' },
      ] },
    },
  },
  {
    id: 'town', name: 'Downtown San Miguel', short: 'Town', color: '#d35a3a', street: 'cz_town',
    est: 'The island’s only town', story: 'San Miguel is Cozumel’s only town. The waterfront by the ferry pier is its center, and the streets behind it are full of taco stands, pharmacies and souvenir shops. Small places often prefer cash in pesos, and paying in pesos is usually better value than dollars.',
    blurb: 'Tacos, souvenirs, the pharmacy, a photo.',
    intro: 'The evening is warm. There is a taco stand on the corner, souvenir shops along the street, and the sea at the end of it.',
    goals: [{ t: 'Order tacos', f: 'ate' }, { t: 'Get someone to take your picture', f: 'photo' }],
    spots: [
      { id: 'lety', key: 'npc_lety', name: 'Doña Lety', role: 'Taco stand', intent: 'Order tacos', conv: 'tacos' },
      { id: 'shop', key: 'npc_shop', name: 'Vendor', role: 'Souvenir shop', intent: 'Look around', conv: 'souvenir' },
      { id: 'pharm', key: 'npc_pharm', name: 'Farmacia', role: 'Pharmacy', intent: 'Buy something', conv: 'pharmacy' },
      { id: 'man', key: 'npc_man', name: 'Señor', role: 'On the waterfront', intent: 'Ask for a photo', conv: 'photo' },
    ],
    convs: {
      kit: kit('Town phrases', ['k_town'], [
        ['Dos tacos de camarón, por favor.', 'Two shrimp tacos, please.', 0, 'Camarón is Mexican; gamba is Spain.'],
        ['Sin cebolla.', 'No onion.'],
        ['¿Pica?', 'Is it spicy?'],
        ['Para llevar.', 'To go.', 0, 'To eat here = para aquí.'],
        ['Solo estoy viendo, gracias.', 'I’m just looking, thanks.', 0, '', ['nada mas estoy viendo']],
        ['¿Me hace un descuento?', 'Can you give me a discount?'],
        ['Necesito algo para el mareo.', 'I need something for seasickness.'],
        ['¿Tiene bloqueador solar biodegradable?', 'Do you have biodegradable sunscreen?', 0, 'Mexicans usually say bloqueador; protector solar is understood too.'],
        ['¿Nos puede tomar una foto?', 'Could you take a picture of us?', 0, 'Tomar una foto is Mexican; Spain says hacer una foto.', ['nos toma una foto']],
        ['¿Dónde hay un cajero automático?', 'Where is there an ATM?'],
        ['¿Con todo?', 'With everything on it?', 1],
        ['Esa salsa pica mucho.', 'That salsa is very hot.', 1],
        ['Se lo dejo en doscientos.', 'I’ll let you have it for 200.', 1],
      ]),
      tacos: { who: 'Doña Lety', set: ['ate'], turns: [
        { say: '¡Pásenle! ¿Qué les doy?', cue: 'Order two shrimp tacos.', goal: 'Order two shrimp tacos', answers: ['Dos tacos de camarón, por favor.', 'Me da dos de camarón, por favor.'], all: [['camaron']], reply: '¿Con todo?' },
        { cue: 'You don’t like onion.', goal: 'Ask for no onion', answers: ['Sin cebolla, por favor.', 'Con todo, pero sin cebolla.'], any: ['sin cebolla', 'cebolla'], reply: 'Sin cebolla. Ahí están las salsas.' },
        { cue: 'The green salsa looks hot. Ask if it is spicy.', goal: 'Ask if it’s spicy', answers: ['¿Pica?', '¿Esta salsa pica?', '¿Pica mucho?'], any: ['pica', 'picante'], reply: 'La verde pica poquito. La roja sí pica mucho.' },
        { say: '¿Para aquí o para llevar?', cue: 'You will eat here.', goal: 'Say for here', answers: ['Para aquí.', 'Para comer aquí, por favor.'], any: ['aqui'], alts: [{ any: ['llevar'], reply: 'Para llevar. Ahorita se los preparo.' }], reply: 'Siéntense, ahorita se los traigo.' },
        { scene: 'You finish eating.', cue: 'Ask how much you owe.', goal: 'Ask how much it is', answers: ['¿Cuánto le debo?', '¿Cuánto es?'], any: ['cuanto'], reply: 'Son ciento veinte.', note: '¿Cuánto le debo? (how much do I owe you?) is the classic way to ask for the bill at a stand.' },
      ] },
      souvenir: { who: 'Vendor', set: ['bought'], turns: [
        { say: '¡Pásele, pásele! ¿Qué está buscando?', cue: 'You are just looking.', goal: 'Say you’re just looking', answers: ['Solo estoy viendo, gracias.', 'Nada más estoy viendo.'], any: ['viendo', 'mirando'], reply: 'Adelante, sin compromiso.' },
        { scene: 'You like a small hand-painted plate.', cue: 'Ask how much it costs.', goal: 'Ask how much it is', answers: ['¿Cuánto cuesta este plato?', '¿Cuánto cuesta?'], any: ['cuanto'], reply: 'Ese cuesta trescientos pesos.' },
        { cue: 'Ask for a discount.', goal: 'Ask for a discount', answers: ['¿Me hace un descuento?', '¿Me lo deja más barato?'], any: ['descuento', 'barato', 'menos', 'rebaja'], reply: 'Para usted, se lo dejo en doscientos cincuenta.' },
        { cue: 'Deal. Say you will take it.', goal: 'Say you’ll take it', answers: ['Me lo llevo.', 'Está bien, me lo llevo.'], any: ['llevo', 'va', 'sale', 'esta bien'], reply: '¡Gracias! Se lo envuelvo.', give: 'plate', note: 'Me lo llevo = I’ll take it. Asking politely for a discount is normal in souvenir shops.' },
      ] },
      pharmacy: { who: 'Farmacia', set: ['pharm'], turns: [
        { say: 'Buenas tardes. ¿Qué necesita?', cue: 'You take the ferry back tomorrow and you get seasick.', goal: 'Ask for something for seasickness', answers: ['Necesito algo para el mareo.', '¿Tiene algo para el mareo?'], any: ['mareo'], reply: 'Tenemos estas pastillas. Tómela media hora antes del barco.' },
        { cue: 'You also need reef-safe sunscreen.', goal: 'Ask for biodegradable sunscreen', answers: ['¿Tiene bloqueador solar biodegradable?', '¿Tiene bloqueador biodegradable?'], any: ['bloqueador', 'protector', 'biodegradable'], reply: 'Sí, este es biodegradable.' },
        { cue: 'Your ear hurts a little after diving.', goal: 'Ask for something for ear pain', answers: ['¿Tiene algo para el dolor de oído?', 'Me duele el oído.'], any: ['oido'], reply: 'Estas gotas le pueden ayudar. Si sigue el dolor, vaya al doctor.' },
      ] },
      photo: { who: 'Señor', set: ['photo'], turns: [
        { scene: 'Sunset on the waterfront. You want a photo of the two of you.', cue: 'Ask a man walking by.', goal: 'Ask him to take a picture of you', answers: ['Disculpe, ¿nos puede tomar una foto?', 'Perdón, ¿nos toma una foto, por favor?'], any: ['foto'], reply: '¡Claro! ¿Con el mar atrás?' },
        { cue: 'Yes, with the sea behind you.', goal: 'Say yes, with the sea behind', answers: ['Sí, con el mar atrás, por favor.', 'Sí, por favor.'], any: ['si', 'mar', 'por favor'], reply: 'Listo. ¡Sonrían! ¿Les tomo otra?' },
        { cue: 'One more, please.', goal: 'Ask for one more', answers: ['Sí, una más, por favor.', 'Otra, por favor.'], any: ['otra', 'una mas', 'mas'], reply: 'Ahí está. ¡Salieron muy bien!' },
        { cue: 'Thank him.', goal: 'Thank him', answers: ['¡Muchas gracias!', 'Gracias, muy amable.'], any: ['gracias'], reply: '¡De nada! Disfruten.' },
      ] },
    },
  },
  {
    id: 'ruins', name: 'Cancún and Chichén Itzá', short: 'Ruins', color: '#7a8a2f', street: 'cz_ruins',
    est: 'Two nights in Cancún', story: 'Chichén Itzá is about two hours’ drive from Cancún. It is a UNESCO World Heritage Site and the most visited of all the ruins in the Yucatán. Most people go on a day tour with a guide, so this stop covers booking the tour, talking with the guide, and dinner back in Cancún.',
    blurb: 'Book the tour, the guide, dinner.',
    intro: 'The pyramid rises out of the grass. Javier, your guide, has stopped the group in the shade.',
    goals: [{ t: 'Book the tour', f: 'booked' }, { t: 'Talk with the guide', f: 'guided' }],
    spots: [{ id: 'javier', key: 'npc_javier', name: 'Javier', role: 'Tour guide', intent: 'Talk with the guide', conv: 'guide' }],
    convs: {
      kit: kit('Tour and dinner phrases', ['k_ruins'], [
        ['Queremos hacer el tour a Chichén Itzá.', 'We’d like to do the Chichén Itzá tour.', 0, '', ['quiero hacer el tour a chichen itza']],
        ['¿Incluye la entrada?', 'Does it include the entrance fee?'],
        ['¿A qué hora pasan por nosotros?', 'What time do you pick us up?', 0, 'Pasar por alguien = to pick someone up.'],
        ['¿Qué significa ___?', 'What does ___ mean?'],
        ['¿Podemos tomar fotos aquí?', 'Can we take photos here?'],
        ['¿Nos puede tomar una foto?', 'Could you take a picture of us?'],
        ['Una mesa para dos, por favor.', 'A table for two, please.'],
        ['¿Qué nos recomienda?', 'What do you recommend?', 0, '', ['que me recomienda']],
        ['La cuenta, por favor.', 'The bill, please.'],
        ['¿Está incluida la propina?', 'Is the tip included?'],
        ['Pasamos por ustedes a las siete.', 'We’ll pick you up at seven.', 1],
        ['Tienen una hora libre.', 'You have an hour on your own.', 1],
        ['¡Provecho!', 'Enjoy your meal!', 1],
      ]),
      book: { who: 'Karla', set: ['booked'], turns: [
        { scene: 'Back in Cancún. The hotel has a tour desk in the lobby.', say: 'Buenas tardes. ¿En qué les puedo ayudar?', cue: 'You want the Chichén Itzá tour tomorrow, for two.', goal: 'Say you’d like the Chichén Itzá tour for two', answers: ['Queremos hacer el tour a Chichén Itzá, para dos.', 'El tour a Chichén Itzá para mañana, dos personas.'], any: ['chichen', 'tour'], reply: 'Muy bien. Sale mañana temprano.' },
        { cue: 'Ask if the entrance fee is included.', goal: 'Ask if it includes the entrance fee', answers: ['¿Incluye la entrada?', '¿La entrada está incluida?'], any: ['entrada', 'incluye', 'incluida'], reply: 'Sí, incluye la entrada, la comida y el guía.' },
        { cue: 'Ask what time they pick you up.', goal: 'Ask what time they pick you up', answers: ['¿A qué hora pasan por nosotros?', '¿A qué hora nos recogen?'], any: ['pasan', 'recogen', 'hora'], reply: 'Pasamos por ustedes a las siete, aquí en la entrada del hotel.', note: 'Pasar por alguien = to pick someone up. Very common in Mexico.' },
        { cue: 'Ask if you can pay by card.', goal: 'Ask if you can pay by card', answers: ['¿Puedo pagar con tarjeta?', '¿Aceptan tarjeta?'], any: ['tarjeta'], reply: 'Sí, claro. Aquí están sus boletos.', give: 'tourTicket' },
      ] },
      guide: { who: 'Javier', set: ['guided'], turns: [
        { say: 'Bienvenidos a Chichén Itzá. Después del recorrido, tienen una hora libre.', cue: 'He talks fast. Ask him to speak more slowly.', goal: 'Ask him to speak more slowly', answers: ['Más despacio, por favor.', '¿Puede hablar más despacio?'], any: ['despacio'], reply: 'Claro. Después del recorrido... tienen... una hora libre.' },
        { cue: 'He keeps saying “cenote”. Ask what it means.', goal: 'Ask what “cenote” means', answers: ['¿Qué significa cenote?', '¿Qué es un cenote?'], any: ['significa', 'que es', 'cenote'], reply: 'Un cenote es un pozo natural de agua, como una alberca en la roca.' },
        { cue: 'Ask if you can take photos here.', goal: 'Ask if photos are allowed', answers: ['¿Podemos tomar fotos aquí?', '¿Se pueden tomar fotos?'], any: ['foto'], reply: 'Sí, fotos sí. Pero no se puede subir a la pirámide.' },
        { cue: 'Ask him to take a picture of the two of you with the pyramid.', goal: 'Ask him to take a picture of you', answers: ['¿Nos puede tomar una foto?', '¿Nos toma una foto con la pirámide?'], any: ['foto'], reply: '¡Claro! A ver, digan “whisky”.', note: 'Mexicans say “whisky” (not “cheese”) to make you smile in a photo.' },
      ] },
      dinner: { who: 'Mesero', set: ['dined'], turns: [
        { scene: 'Your last night in Cancún.', say: 'Buenas noches. ¿Mesa para cuántos?', cue: 'Two people.', goal: 'Ask for a table for two', answers: ['Para dos, por favor.', 'Una mesa para dos, por favor.'], any: ['dos', '2'], reply: 'Pásenle por aquí. ¿Algo de tomar?' },
        { cue: 'Order two limeades (limonadas).', goal: 'Order two limeades', answers: ['Dos limonadas, por favor.'], any: ['limonada'], alts: [{ any: ['agua', 'cerveza', 'refresco', 'jugo', 'michelada'], reply: 'Ahorita se las traigo.' }], reply: 'Ahorita se las traigo.', note: 'A Mexican limonada is made with green limes.' },
        { cue: 'You want to try something local. Ask what he recommends.', goal: 'Ask what he recommends', answers: ['¿Qué nos recomienda?', '¿Qué me recomienda?'], any: ['recomienda'], reply: 'La cochinita pibil: cerdo marinado con achiote y cocinado despacio. Es típica de Yucatán.' },
        { cue: 'Sounds good. Order two.', goal: 'Order two cochinita pibil', answers: ['Dos de cochinita, por favor.', 'Queremos dos cochinitas.'], any: ['cochinita', 'dos'], reply: 'Excelente. ¡Provecho!' },
        { scene: 'Dinner is over.', cue: 'Ask for the bill.', goal: 'Ask for the bill', answers: ['La cuenta, por favor.', '¿Nos trae la cuenta?'], any: ['cuenta'], reply: 'Con gusto. Aquí tiene.' },
        { cue: 'Ask if the tip is included.', goal: 'Ask if the tip is included', answers: ['¿Está incluida la propina?', '¿La propina está incluida?'], any: ['propina'], reply: 'No, la propina no está incluida.', note: 'In Mexican restaurants the tip is usually not on the bill; 10–15% is common.' },
      ] },
    },
  },
);
for (const p of PLACES) p.extras = p.extras || [];

Object.assign(SCENES, {
  resort: { kit: { t: 'Hotel phrases', s: 'Learn these first.' }, checkin: { t: 'Check in', s: 'Mariana is at the front desk.' }, problem: { t: 'The air conditioning is broken', s: 'Call the front desk.', need: ['checkedIn'] }, taxi: { t: 'Call a taxi to town', s: 'Ask at the desk.' } },
  dive: { kit: { t: 'Diving phrases', s: 'Learn these first.' }, checkin: { t: 'Check in for your dives', s: 'Beto has the clipboard.' }, gear: { t: 'Get your gear', s: 'Wetsuit, mask, weights.' }, briefing: { t: 'The dive briefing', s: 'Listen closely.' }, boat: { t: 'On the boat', s: 'Between dives.', need: ['briefed'] } },
  town: { kit: { t: 'Town phrases', s: 'Learn these first.' }, tacos: { t: 'Order shrimp tacos', s: 'At Doña Lety’s stand.' }, souvenir: { t: 'Buy a souvenir', s: 'Look, ask, get a discount.' }, pharmacy: { t: 'At the pharmacy', s: 'Seasickness, sunscreen, ear drops.' }, photo: { t: 'Ask someone to take your picture', s: 'Sunset on the waterfront.' } },
  ruins: { kit: { t: 'Tour and dinner phrases', s: 'Learn these first.' }, book: { t: 'Book the Chichén Itzá tour', s: 'At the hotel tour desk.' }, guide: { t: 'Talk with the guide', s: 'At the pyramid.' }, dinner: { t: 'Dinner in Cancún', s: 'Your last night.' } },
});

Object.assign(FRAMES, {
  'resort.checkin': ['Tengo una reservación a ___ de Joyce. | nombre | hora,mesa,playa', 'Aquí está mi ___. | pasaporte | desayuno,muelle,cambio', '¿A qué hora es el ___? | desayuno | pasaporte,muelle,cambio', '¿Cuál es la ___ del wifi? | contraseña | maleta,cuadra,toalla'],
  'resort.problem': ['El aire acondicionado no ___. | funciona | pica,dura,llega', 'La ___ catorce. | doscientos | cebolla,tarjeta,maleta', '¿Me puede traer más ___? | toallas | cuadras,horas,muelles'],
  'resort.taxi': ['¿Me puede pedir un ___ al centro? | taxi | hielo,plato,coral', 'En ___ minutos, por favor. | diez | lejos,abajo,afuera'],
  'dive.checkin': ['Tenemos una reservación para dos ___. | inmersiones | maletas,toallas,tacos', 'Estoy ___, Open Water. | certificada | mareada,cansada,perdida', 'Mi última inmersión fue ___ un año. | hace | para,sin,hasta', '¿El ___ del parque está incluido? | brazalete | muelle,taxi,desayuno'],
  'dive.gear': ['Talla ___. | mediana | caliente,lejos,abajo', '¿Me pueden ___ una máscara? | prestar | picar,durar,llegar', '¿Cuánto ___ necesito? | plomo | hielo,cambio,tiempo'],
  'dive.briefing': ['¿Me lo ___, por favor? | repite | pica,dura,cobra', 'Tres ___. | minutos | maletas,cuadras,toallas', '¿Y si no puedo compensar los ___? | oídos | tacos,boletos,platos'],
  'dive.boat': ['Me siento ___. | mareada | barata,lejana,cerrada', 'Sí, por ___. | favor | hora,playa,mar', '¡Estuvo ___! | increíble | cerrado,lejos,abajo'],
  'town.tacos': ['Dos tacos de ___, por favor. | camarón | hielo,toalla,boleto', 'Sin ___, por favor. | cebolla | tarjeta,maleta,muelle', '¿___? | Pica | Dura,Llega,Cobra', 'Para ___. | aquí | ayer,nunca,arriba', '¿Cuánto le ___? | debo | pica,llevo,sale'],
  'town.souvenir': ['Solo estoy ___, gracias. | viendo | picando,durando,llegando', '¿Cuánto ___ este plato? | cuesta | dura,pica,sale', '¿Me hace un ___? | descuento | taco,muelle,hielo', 'Me lo ___. | llevo | pico,duro,mareo'],
  'town.pharmacy': ['Necesito algo para el ___. | mareo | muelle,taco,cambio', '¿Tiene ___ solar biodegradable? | bloqueador | boleto,muelle,taco', '¿Tiene algo para el dolor de ___? | oído | taco,muelle,plato'],
  'town.photo': ['Disculpe, ¿nos puede tomar una ___? | foto | mesa,toalla,cuenta', 'Sí, con el ___ atrás, por favor. | mar | hielo,plomo,taco', 'Sí, una ___, por favor. | más | sin,lejos,abajo', 'Muchas ___. | gracias | maletas,toallas,tardes'],
  'ruins.book': ['Queremos hacer el ___ a Chichén Itzá. | tour | hielo,plomo,mareo', '¿Incluye la ___? | entrada | cebolla,toalla,maleta', '¿A qué hora ___ por nosotros? | pasan | pican,duran,llevan', '¿Puedo pagar con ___? | tarjeta | maleta,toalla,cebolla'],
  'ruins.guide': ['Más ___, por favor. | despacio | caliente,barato,lleno', '¿Qué ___ cenote? | significa | cuesta,pica,dura', '¿Podemos tomar ___ aquí? | fotos | tacos,toallas,maletas', '¿Nos puede tomar una ___? | foto | mesa,cuenta,toalla'],
  'ruins.dinner': ['Una mesa para ___, por favor. | dos | lejos,abajo,afuera', 'Dos ___, por favor. | limonadas | maletas,toallas,boletos', '¿Qué nos ___? | recomienda | pica,dura,cobra', 'Dos de ___, por favor. | cochinita | maleta,toalla,muelle', 'La ___, por favor. | cuenta | maleta,hora,playa', '¿Está incluida la ___? | propina | cebolla,maleta,toalla'],
});

// signs you will read along the way: arrow, Spanish, English, pictogram
const SIGNS = {
  airport: { who: 'Airport signs', set: ['k_signs1'], signs: [
    { cue: 'You just got off the plane. Follow the way to immigration.', board: [['l', 'Migración', 'Immigration', '🛂'], ['r', 'Conexiones', 'Connecting flights', '✈️'], ['u', 'Sanitarios', 'Restrooms', '🚻']], ans: 0 },
    { cue: 'Passport stamped. Now find your suitcase.', board: [['l', 'Vuelos nacionales', 'Domestic flights', '✈️'], ['u', 'Reclamo de equipaje', 'Baggage claim', '🧳'], ['r', 'Salida de emergencia', 'Emergency exit', '🚪']], ans: 1, note: 'Equipaje = luggage. You may also see Recolección de equipaje.' },
    { cue: 'You have your bags. Customs is next.', board: [['l', 'Objetos perdidos', 'Lost and found', ''], ['u', 'Aduana', 'Customs', '🛃'], ['r', 'Solo personal autorizado', 'Authorized staff only', '⛔']], ans: 1 },
    { cue: 'Through customs. Find the way out.', board: [['l', 'Prohibido el paso', 'No entry', '⛔'], ['u', 'Sala de espera', 'Waiting area', '🪑'], ['r', 'Salida', 'Exit', '🚪']], ans: 2, note: 'Salida = exit (and also departure, as in the bus “sale”). Entrada = entrance.' },
    { cue: 'You are outside. You need the buses to Playa del Carmen.', board: [['l', 'Taxis', 'Taxis', '🚕'], ['r', 'Transporte terrestre · Autobuses', 'Ground transportation · Buses', '🚌'], ['u', 'Estacionamiento', 'Parking', '🅿️']], ans: 1, note: 'Transporte terrestre = ground transportation: buses, shuttles and taxis.' },
    { cue: 'At the end of the trip you fly home: an international flight. Which way?', board: [['l', 'Vuelos nacionales', 'Domestic flights', '✈️'], ['r', 'Vuelos internacionales', 'International flights', '🌎'], ['u', 'Llegadas', 'Arrivals', '🛬']], ans: 1, note: 'Nacional = domestic, internacional = international. Llegadas = arrivals, salidas = departures.' },
    { cue: 'You need to check your bag for the flight home.', board: [['u', 'Puertas 1–10', 'Gates 1–10', ''], ['l', 'Documentación', 'Check-in', '🧳'], ['r', 'Llegadas', 'Arrivals', '🛬']], ans: 1, note: 'In Mexico, check-in is documentación, and to check a bag is documentar una maleta.' },
  ] },
  playa: { who: 'Station and pier signs', set: ['k_signs2'], signs: [
    { cue: 'Your bus pulls into the station in Playa. Find the way out.', board: [['l', 'Andenes', 'Bus bays', '🚌'], ['r', 'Salida', 'Exit', '🚪'], ['u', 'Taquilla', 'Ticket office', '🎫']], ans: 1, note: 'Andén = the bay where a bus parks. Taquilla = ticket window.' },
    { cue: 'On the street. You want the ferry to Cozumel.', board: [['l', 'Quinta Avenida', '5th Avenue', ''], ['u', 'Muelle · Ferry a Cozumel', 'Pier · Ferry to Cozumel', '⛴️'], ['r', 'Estacionamiento', 'Parking', '🅿️']], ans: 1 },
    { cue: 'At the pier. You need to buy tickets first.', board: [['l', 'Sala de abordar', 'Boarding area', ''], ['r', 'Taquilla · Boletos', 'Ticket office · Tickets', '🎫'], ['u', 'Sanitarios', 'Restrooms', '🚻']], ans: 1, note: 'Sanitarios and baños both mean restrooms.' },
    { cue: 'Tickets in hand. Where do you wait for the boat?', board: [['l', 'Sala de abordar', 'Boarding area', '⛴️'], ['u', 'No pasar', 'Do not enter', '⛔'], ['r', 'Salida', 'Exit', '🚪']], ans: 0, note: 'Abordar = to board. You will also hear “¡Pasajeros a bordo!” (passengers on board).' },
  ] },
  pier: { who: 'Pier signs', set: ['k_signs3'], signs: [
    { cue: 'The ferry has landed in Cozumel. Head out to the taxis.', board: [['l', 'Embarque', 'Boarding', '⛴️'], ['u', 'Salida · Taxis', 'Exit · Taxis', '🚕'], ['r', 'Solo tripulación', 'Crew only', '⛔']], ans: 1 },
    { cue: 'Days later, going back. Where do you buy the return ticket?', board: [['l', 'Taquilla', 'Ticket office', '🎫'], ['r', 'Llegadas', 'Arrivals', ''], ['u', 'Área de espera', 'Waiting area', '🪑']], ans: 0 },
    { cue: 'The ferry leaves soon. A sign over the line says something about the boat.', board: [['u', 'Próxima salida: 9:00', 'Next departure: 9:00', '🕘'], ['l', 'Cerrado', 'Closed', ''], ['r', 'Fuera de servicio', 'Out of service', '']], ans: 0, note: 'Próxima salida = next departure. Fuera de servicio = out of order.' },
  ] },
};
for (const id in SIGNS) { const pl = PLACES.find((p) => p.id === id); pl.convs = { kit: pl.convs.kit, signs: SIGNS[id], ...pl.convs }; SCENES[id].signs = { t: id === 'airport' ? 'Follow the signs' : id === 'playa' ? 'Follow the signs to the pier' : 'Read the pier signs', s: 'Pick which way to go.' }; }
for (const id in SCENES) { const o = SCENES[id]; if (o.signs) SCENES[id] = { kit: o.kit, signs: o.signs, ...o }; }

// the About card in Spanish
const ABOUT_ES = {
  plane: ['Cuatro kits cortos antes de aterrizar: números y dinero, horas, direcciones y qué decir cuando no entiendes algo. Todas las paradas de este viaje los usan. El español de aquí es el de México, el que vas a oír en Quintana Roo.', 'Vas en algún lugar sobre el Golfo de México. La sobrecargo viene por el pasillo con el carrito de bebidas.'],
  airport: ['Cancún es una ciudad planeada. Cuando empezó la construcción del centro turístico, en enero de 1970, la isla tenía tres habitantes, los cuidadores de una plantación de cocos. El gobierno escogió el lugar después de estudiar playas en todo México, y el primer hotel abrió en 1974. Hoy, la mayoría de los visitantes de toda la costa llegan aquí.', 'Sales de la zona de llegadas. Hay gente con letreros que grita: “¡Taxi! ¡Transporte!”. El mostrador rojo de ADO está a la derecha, y los autobuses esperan afuera.'],
  playa: ['No hay ferry de Cancún a Cozumel: todos los barcos salen de Playa del Carmen. La terminal de autobuses y el muelle están a unas tres cuadras, y el camino pasa por la Quinta Avenida, la calle peatonal más concurrida de Playa. Dos compañías hacen el cruce: Ultramar, amarilla y azul, y Winjet, naranja.', 'Te bajas del autobús con tus maletas. El mar está en algún lugar adelante, pero ¿por qué calle?'],
  pier: ['Cozumel viene de la palabra maya Cuzamil, la isla de las golondrinas. La isla era sagrada para Ixchel, la diosa maya de la luna y la fertilidad, y las mujeres mayas intentaban viajar a sus santuarios por lo menos una vez en la vida. El ferry llega justo a San Miguel, el único pueblo de la isla.', 'El ferry llega al muelle. Enfrente hay un sitio de taxis con un tablero de tarifas, y las taquillas del ferry están a tu izquierda.'],
  resort: ['La mayoría de los hoteles de Cozumel están en la costa oeste, el lado tranquilo de la isla, frente al continente. La costa este es salvaje, con mucho viento y casi vacía. El hotel Arrecife de este curso es inventado: cuando practiques, usa el nombre de tu propio hotel.', 'El lobby está abierto a la brisa del mar. Mariana está en la recepción.'],
  dive: ['Jacques Cousteau vino a principios de los años sesenta y dijo que Cozumel era uno de los mejores lugares para bucear del planeta. Los arrecifes son un parque marino nacional de más de 29,000 acres, así que cada buzo paga una cuota diaria del parque, y la prueba es un brazalete. Casi todas las inmersiones son a la deriva a lo largo del arrecife, y el bloqueador solar que no es biodegradable está prohibido en el agua.', 'El barco de buceo está amarrado en el muelle. Beto revisa los nombres en su lista.'],
  town: ['San Miguel es el único pueblo de Cozumel. El malecón, junto al muelle del ferry, es el centro, y las calles de atrás están llenas de puestos de tacos, farmacias y tiendas de artesanías. Los lugares pequeños muchas veces prefieren efectivo en pesos, y pagar en pesos casi siempre sale mejor que en dólares.', 'La tarde está templada. Hay un puesto de tacos en la esquina, tiendas de recuerdos por la calle y el mar al final.'],
  ruins: ['Chichén Itzá está a unas dos horas en carro desde Cancún. Es Patrimonio de la Humanidad de la UNESCO y la zona arqueológica más visitada de Yucatán. Casi todos van en un tour de un día con guía, así que esta parada incluye reservar el tour, hablar con el guía y cenar de regreso en Cancún.', 'La pirámide se levanta sobre el pasto. Javier, tu guía, detuvo al grupo en la sombra.'],
};
for (const p of PLACES) if (ABOUT_ES[p.id]) [p.storyEs, p.introEs] = ABOUT_ES[p.id];
