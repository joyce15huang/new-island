// 舊金山之旅: cable car, Fisherman's Wharf, Golden Gate Bridge, Mission taqueria, sit-down dinner, drugstore; signs; About in English; help frames
PLACES.push(
  {
    id: 'cable', name: '叮叮車', short: '叮叮車', color: '#b5443a', street: 'sf_cable',
    est: '會移動的國家地標', story: '叮叮車（cable car）1873 年開始在舊金山營運，是全世界最後一套還在用人工操作的纜車系統，也是會移動的美國國家歷史地標。現在有三條路線，Powell 街和 Market 街口的轉盤前常常大排長龍。單程票 9 美元，不能轉乘；在 Powell 和 Market 起站，白天要先在售票亭買好票再上車。',
    blurb: '買票、問站、請人幫忙拍照。',
    intro: '你在 Powell 街和 Market 街口，看著叮叮車在轉盤上被人推著掉頭。',
    goals: [{ t: '買票', f: 'cableTicket' }, { t: '搭到 Lombard Street', f: 'rode' }],
    spots: [
      { id: 'kim', key: 'npc_booth', name: 'Kim', role: '售票亭', intent: '買票', conv: 'ticket' },
      { id: 'ray', key: 'npc_conductor', name: 'Ray', role: '車掌', intent: '問站', conv: 'ride' },
      { id: 'sam', key: 'npc_local', name: 'Sam', role: '排隊的人', intent: '請他拍照', conv: 'photo' },
    ],
    convs: {
      kit: kit('叮叮車短句', ['k_cable'], [
        ["Does this go to Fisherman's Wharf?", '這班有到漁人碼頭嗎？'],
        ['One single ride, please.', '一張單程票，謝謝。', 0, '', ['One ticket, please.', 'One, please.']],
        ['Can I pay by card?', '可以刷卡嗎？'],
        ['Could you tell me when to get off?', '到站可以提醒我嗎？'],
        ['This is my stop.', '我在這站下車。'],
        ['Could you take a picture of us?', '可以幫我們拍張照嗎？'],
        ['Hold on tight!', '抓緊！', 1],
        ['Step back, please.', '請往後退。', 1],
        ['Fares, please!', '請出示車票！', 1, '車掌來收票時會這樣喊。'],
        ['Next stop, Lombard.', '下一站，Lombard。', 1],
      ]),
      ticket: { who: 'Kim', set: ['cableTicket'], turns: [
        { say: 'Next, please!', cue: '你要買一張叮叮車單程票。', goal: '說要一張單程票', answers: ['One single ride, please.', 'One ticket, please.'], any: ['one', 'single', 'ticket'], reply: "That's nine dollars." },
        { cue: '問可不可以刷卡。', goal: '問能不能刷卡', answers: ['Can I pay by card?', 'Do you take cards?'], any: ['card', 'cards', 'credit', 'phone', 'apple'], reply: 'Sure, tap right here. Keep your ticket, the conductor will check it.', give: 'cableTicket' },
        { cue: '問哪一條線到漁人碼頭。', goal: '問哪條線到漁人碼頭', answers: ["Which line goes to Fisherman's Wharf?", "Does this go to Fisherman's Wharf?"], any: ['fisherman', 'wharf'], reply: 'Both Powell lines go near the Wharf. Take the Powell-Hyde for Lombard Street.', note: 'Powell-Hyde 線會經過 Lombard Street，那段是有名的「最彎的街」。' },
      ] },
      ride: { who: 'Ray', set: ['rode'], need: ['cableTicket'], turns: [
        { scene: '你上了車，抓著柱子站在外側踏板上。', say: 'Fares, please!', cue: '把票給他看。', goal: '說「給你」', answers: ['Here you go.', 'Here it is.'], any: ['here', 'ticket'], reply: 'Thanks. Hold on tight, we go up a big hill!' },
        { cue: '請他到 Lombard Street 時提醒你。', goal: '請他到站提醒你', answers: ['Could you tell me when we get to Lombard?', 'Can you tell me when to get off for Lombard Street?'], any: ['lombard'], reply: "Sure, I'll call it out." },
        { scene: '車子爬上陡坡。', say: 'Next stop, Lombard!', cue: '跟他說你在這站下車。', goal: '說這站下車', answers: ['This is my stop.', "I'm getting off here."], any: ['stop', 'off', 'here'], reply: 'Watch your step!' },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thanks!', 'Thank you so much!'], any: ['thank', 'thanks'], reply: 'Enjoy the view!' },
      ] },
      photo: { who: 'Sam', set: ['photo'], turns: [
        { cue: '你想請旁邊的人幫你和叮叮車拍照。', goal: '請他幫忙拍照', answers: ['Excuse me, could you take a picture of us?', 'Would you mind taking a photo for us?'], any: ['picture', 'photo', 'pic'], reply: 'Sure! Just tap here?' },
        { cue: '對，按那個按鈕就好。', goal: '說按那個按鈕', answers: ['Yes, just press that button.', 'Yeah, just tap the button.'], any: ['button', 'tap', 'press', 'yes', 'yeah'], reply: "Okay, say cheese! Want me to take one more?" },
        { cue: '好，再拍一張直的。', goal: '說再拍一張直的', answers: ['Sure, one more vertical one, please.', 'Yes, could you take a vertical one?'], any: ['vertical', 'one more', 'another'], reply: 'Got it. There you go!', note: '直的照片叫 vertical，橫的叫 horizontal。' },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thank you so much!', 'Thanks a lot!'], any: ['thank', 'thanks'], reply: 'No problem. Have fun!' },
      ] },
    },
  },
  {
    id: 'wharf', name: '漁人碼頭', short: '碼頭', color: '#1f86b8', street: 'sf_wharf',
    est: '巧達湯和海獅', story: '漁人碼頭最有名的，是裝在酸種麵包碗裡的蛤蜊巧達湯（clam chowder in a sourdough bread bowl）。舊金山的酸種麵包帶著特別的酸味，從淘金熱時代就很有名。走到 39 號碼頭（Pier 39），還能看到一大群海獅躺在浮台上曬太陽，牠們是 1989 年大地震之後才開始聚集到這裡的。要去惡魔島（Alcatraz）的船從 33 號碼頭出發，船票常常提早好幾天賣完。',
    blurb: '點巧達湯、問惡魔島的船和海獅。',
    intro: '你走到碼頭邊的攤子，空氣裡都是海水和麵包的味道。',
    goals: [{ t: '買到巧達湯', f: 'chowder' }, { t: '問到去惡魔島的船', f: 'alcatraz' }],
    spots: [
      { id: 'rosa', key: 'npc_rosa', name: 'Rosa', role: '巧達湯攤', intent: '點巧達湯', conv: 'chowder' },
      { id: 'dana', key: 'npc_dana', name: 'Dana', role: '遊客服務站', intent: '問惡魔島和海獅', conv: 'alcatraz' },
    ],
    convs: {
      kit: kit('碼頭短句', ['k_wharf'], [
        ['Can I get a clam chowder in a bread bowl?', '我要一份麵包碗巧達湯。'],
        ["What do you recommend?", '你推薦什麼？'],
        ['For here or to go?', '內用還是外帶？', 1],
        ['For here, please.', '內用。'],
        ['To go, please.', '外帶。'],
        ['Can I get some napkins?', '可以給我一些紙巾嗎？'],
        ['Anything else?', '還需要什麼嗎？', 1],
        ['Is this the line for ___?', '這是排＿＿的隊伍嗎？'],
        ['Where do I catch the ferry?', '船要在哪裡搭？'],
        ['Sold out', '賣完了', 1],
      ]),
      chowder: { who: 'Rosa', set: ['chowder'], turns: [
        { say: 'Hi! What can I get you?', cue: '你要一份麵包碗巧達湯。', goal: '點麵包碗巧達湯', answers: ['Can I get a clam chowder in a bread bowl?', "I'll have a clam chowder bread bowl, please."], any: ['chowder', 'bread bowl'], reply: 'Sure thing. Anything to drink?' },
        { cue: '你要一瓶水。', goal: '點一瓶水', answers: ['Just a water, please.', 'A bottle of water, please.'], any: ['water'], alts: [{ any: ['no', 'nothing'], reply: 'No problem. For here or to go?' }], reply: 'For here or to go?' },
        { cue: '你要在這裡吃。', goal: '說內用', answers: ['For here.', 'For here, please.'], any: ['here'], alts: [{ any: ['to go'], reply: "To go. That's $17.50." }], reply: "That's $17.50." },
        { cue: '問可不可以刷卡。', goal: '問能不能刷卡', answers: ['Can I pay by card?', 'Do you take cards?'], any: ['card', 'cards', 'credit', 'apple', 'phone'], reply: "Yep, just tap. Here's your chowder!", give: 'chowder', note: '在櫃台點餐的店，刷卡機上常跳出小費選項（像 15%、18%、20%）。可以選「No tip」或自己輸入金額，外帶不給也沒關係。' },
        { cue: '謝謝她。', goal: '道謝', answers: ['Thanks!', 'Thank you!'], any: ['thank', 'thanks'], reply: 'Enjoy! Watch out for the seagulls!' },
      ] },
      alcatraz: { who: 'Dana', set: ['alcatraz'], turns: [
        { say: 'Hi, how can I help?', cue: '你想去惡魔島，問船在哪裡搭。', goal: '問去惡魔島的船', answers: ['Where do I catch the ferry to Alcatraz?', 'How do I get to Alcatraz?'], any: ['alcatraz'], reply: "The Alcatraz ferry leaves from Pier 33. It's about a ten-minute walk that way." },
        { cue: '問現場還買得到票嗎。', goal: '問買不買得到票', answers: ['Can I buy tickets there?', 'Are there tickets for today?'], any: ['ticket', 'tickets', 'buy', 'today'], reply: "They usually sell out, so it's best to book online ahead of time.", note: '惡魔島的船票常常提早好幾天就賣完，最好先上官方網站訂。' },
        { cue: '問 Pier 39 的海獅在哪裡。', goal: '問海獅在哪裡', answers: ['Where can I see the sea lions?', 'Where are the sea lions?'], any: ['sea lion', 'sea lions', 'seals', 'seal'], reply: "Go to the end of Pier 39, on the left side. You'll hear them first!" },
        { cue: '謝謝她。', goal: '道謝', answers: ['Thanks so much!', 'Thank you!'], any: ['thank', 'thanks'], reply: 'Have fun!' },
      ] },
    },
  },
  {
    id: 'bridge', name: '金門大橋', short: '大橋', color: '#d35a3a', street: 'sf_bridge',
    est: '騎腳踏車過橋', story: '金門大橋 1937 年通車，橋的顏色叫「國際橘」（International Orange），這個顏色在霧裡也看得清楚。很多遊客租腳踏車從碼頭一路騎過橋，到對岸的小鎮 Sausalito 吃午餐，再帶著腳踏車搭渡輪回來。舊金山的夏天常常起霧，風也很大，記得帶外套。',
    blurb: '租腳踏車、問路，跟當地人聊天氣。',
    intro: '你在大橋附近的租車店，牆上掛滿了腳踏車和安全帽。',
    goals: [{ t: '租到腳踏車', f: 'bike' }, { t: '跟當地人聊幾句', f: 'chat' }],
    spots: [
      { id: 'chris', key: 'npc_chris', name: 'Chris', role: '租車店', intent: '租腳踏車', conv: 'bike' },
      { id: 'pat', key: 'npc_pat', name: 'Pat', role: '在觀景台', intent: '聊天', conv: 'fog' },
    ],
    convs: {
      kit: kit('大橋短句', ['k_bridge'], [
        ["I'd like to rent a bike.", '我想租一台腳踏車。'],
        ['For how long?', '要租多久？', 1],
        ['For four hours.', '租四個小時。'],
        ['Does it come with a helmet?', '有附安全帽嗎？'],
        ['Can I return it in Sausalito?', '可以在 Sausalito 還車嗎？'],
        ['Which way to the bridge?', '往橋要走哪邊？'],
        ["It's so windy!", '風好大！'],
        ['Where are you visiting from?', '你從哪裡來玩的？', 1],
        ["I'm from Taiwan.", '我從台灣來。'],
        ['Have a good one!', '祝你有美好的一天！', 1, '美國人很常用的道別，回「You too!」就好。'],
      ]),
      bike: { who: 'Chris', set: ['bike'], turns: [
        { say: 'Hey! Looking to rent?', cue: '你想租一台腳踏車。', goal: '說要租腳踏車', answers: ["I'd like to rent a bike.", 'Yes, one bike, please.'], any: ['rent', 'bike', 'bicycle'], reply: 'Sure. For how long?' },
        { cue: '租四個小時。', goal: '說租多久', answers: ['Four hours.', 'For four hours, please.'], any: ['four', '4', 'hours'], alts: [{ any: ['all day', 'day'], reply: "All day, got it. That's fifty-five dollars, helmet included." }], reply: "Okay. That's forty dollars, helmet included.", note: '價錢只是範例。' },
        { cue: '問可不可以在 Sausalito 還車。', goal: '問能不能在 Sausalito 還', answers: ['Can I return it in Sausalito?', 'Can I drop it off in Sausalito?'], any: ['sausalito'], reply: "No, but you can bring it back on the ferry. Just return it here by six." },
        { cue: '問往橋怎麼走。', goal: '問往橋的路', answers: ['Which way to the bridge?', 'How do I get to the bridge?'], any: ['bridge', 'way'], reply: "Follow the bike path along the water, then up the hill. You can't miss it.", give: 'bike' },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thanks!', 'Thank you!'], any: ['thank', 'thanks'], reply: 'Have fun, and bring a jacket. It gets windy up there!' },
      ] },
      fog: { who: 'Pat', set: ['chat'], turns: [
        { scene: '你騎到橋頭的觀景台，霧一下子把整座橋都蓋住了。', say: 'Wow, the fog just rolled in, huh?', cue: '同意，說好冷。', goal: '說好冷', answers: ["Yeah, it's so cold!", "I know, it's freezing!"], any: ['cold', 'freezing', 'chilly', 'yeah', 'yes'], reply: 'Classic San Francisco summer. Where are you visiting from?' },
        { cue: '說你從台灣來。', goal: '說從哪裡來', answers: ["I'm from Taiwan."], free: 'any', reply: 'Oh, nice! First time in the city?' },
        { cue: '對，第一次來。', goal: '說第一次來', answers: ["Yes, it's my first time.", 'Yeah, first time here!'], any: ['yes', 'yeah', 'first'], reply: 'Welcome! When the fog clears, the view from here is amazing.' },
        { cue: '問他推薦附近什麼地方。', goal: '問推薦', answers: ['Any recommendations around here?', 'What do you recommend nearby?'], any: ['recommend', 'recommendation', 'recommendations', 'suggest'], reply: 'Ride down to Sausalito and grab lunch by the water. Then take the ferry back.', note: '「grab lunch」＝隨便吃個午餐，口語很常用。' },
        { cue: '謝謝他，跟他道別。', goal: '道謝、道別', answers: ['Thanks! Have a good one!', 'Thank you, have a nice day!'], any: ['thank', 'thanks', 'good one', 'nice day'], reply: 'You too! Enjoy the ride.', note: '「Have a good one」是美國人很常用的道別。' },
      ] },
    },
  },
  {
    id: 'taqueria', name: '墨西哥捲餅店', short: '捲餅', color: '#2e8b57', street: 'sf_taqueria',
    est: 'Mission 區的招牌', story: 'Mission 區是舊金山的拉丁社區，「Mission 式墨西哥捲餅」（Mission burrito）就是從這裡來的：大大一條，裡面包著飯、豆子、肉和莎莎醬，外面用錫箔紙包好。點餐時店員會沿著櫃台一路問你：要什麼肉？什麼豆子？要多辣？要不要加起司、酪梨醬？',
    blurb: '一路點到底：肉、豆子、辣度、配料。',
    intro: '你走進 Mission 街上的墨西哥捲餅店，玻璃櫃後面一排鐵盤裝著各種肉。',
    goals: [{ t: '點好一條捲餅', f: 'burrito' }],
    spots: [{ id: 'luis', key: 'npc_luis', name: 'Luis', role: '櫃台', intent: '點捲餅', conv: 'burrito' }],
    convs: {
      kit: kit('捲餅店短句', ['k_taq'], [
        ['Can I get a burrito?', '我要一條捲餅。'],
        ['What kind of meat?', '要什麼肉？', 1],
        ['Chicken, please.', '雞肉，謝謝。'],
        ['Black beans or pinto beans?', '黑豆還是斑豆？', 1],
        ['Mild, medium, or hot?', '小辣、中辣還是大辣？', 1],
        ['Not too spicy, please.', '不要太辣。'],
        ['Everything on it?', '配料全部都要嗎？', 1],
        ['Can I get guac on that?', '可以加酪梨醬嗎？', 0, '酪梨醬 guacamole 常簡稱 guac，加的話通常要另外付錢。'],
        ['No sour cream, please.', '不要酸奶油。'],
        ["That's extra.", '那個要另外加錢。', 1],
      ]),
      burrito: { who: 'Luis', set: ['burrito'], turns: [
        { say: 'Hey, what can I get for you?', cue: '你要一條捲餅。', goal: '點捲餅', answers: ['Can I get a burrito?', "I'll have a burrito, please."], any: ['burrito'], reply: 'What kind of meat?' },
        { cue: '你要雞肉。', goal: '選雞肉', answers: ['Chicken, please.', 'Chicken.'], any: ['chicken'], alts: [{ any: ['steak', 'carne asada', 'pork', 'carnitas', 'beef', 'veggie'], reply: 'Good choice. Black beans or pinto?' }], reply: 'Chicken. Black beans or pinto?' },
        { cue: '你要黑豆。', goal: '選黑豆', answers: ['Black beans, please.', 'Black.'], any: ['black'], alts: [{ any: ['pinto'], reply: 'Pinto. Mild, medium, or hot salsa?' }], reply: 'Mild, medium, or hot salsa?' },
        { cue: '你不太能吃辣。', goal: '選小辣', answers: ['Mild, please.', 'Not too spicy, please.'], any: ['mild', 'not too spicy', 'not spicy'], alts: [{ any: ['hot', 'medium'], reply: 'Okay! Everything on it? Cheese, sour cream, guac?' }], reply: 'Everything on it? Cheese, sour cream, guac?' },
        { cue: '你要起司和酪梨醬，但不要酸奶油。', goal: '說要哪些配料', answers: ['Cheese and guac, but no sour cream.', 'Everything except sour cream, please.'], any: ['no sour cream', 'except', 'without', 'guac', 'cheese'], reply: "Guac is two fifty extra. That okay?" },
        { cue: '說可以。', goal: '說可以', answers: ["Sure, that's fine.", "Yeah, that's okay."], any: ['sure', 'fine', 'okay', 'ok', 'yes', 'yeah'], reply: 'For here or to go?' },
        { cue: '你要外帶。', goal: '說外帶', answers: ['To go, please.', 'To go.'], any: ['to go', 'go'], alts: [{ any: ['here'], reply: 'Cool. Pay at the register, and grab a table!' }], reply: 'Cool. Pay at the register. Enjoy!', give: 'burrito' },
      ] },
    },
  },
  {
    id: 'diner', name: '餐廳', short: '餐廳', color: '#c98a2b', street: 'sf_diner',
    est: '坐下來吃，要給小費', story: '在美國的餐廳坐下來吃飯，會有一位服務生負責你這一桌，想找他時舉手或用眼神示意就好，不要大聲喊。帳單不會自己送來，要說「Can we get the check?」。小費通常是稅前金額的 18% 到 20%，刷卡簽單時寫在 Tip 那一欄。有些餐廳會在帳單上另外加一筆服務費或員工福利費，看清楚再決定小費要給多少。',
    blurb: '等位子、點餐、結帳和小費。',
    intro: '晚上你走進一家餐廳，門口立著「Please wait to be seated」的牌子。',
    goals: [{ t: '入座', f: 'seated' }, { t: '點餐', f: 'ordered' }, { t: '結帳', f: 'paid' }],
    spots: [
      { id: 'taylor', key: 'npc_host', name: 'Taylor', role: '帶位', intent: '等位子', conv: 'seat' },
      { id: 'jamie', key: 'npc_server', name: 'Jamie', role: '服務生', intent: '點餐、結帳', conv: 'order', more: ['check'], need: ['seated'] },
    ],
    convs: {
      kit: kit('餐廳短句', ['k_diner'], [
        ['Table for two, please.', '兩位，謝謝。'],
        ['Do you have a reservation?', '有訂位嗎？', 1],
        ["How long is the wait?", '要等多久？'],
        ["We're ready to order.", '我們可以點餐了。'],
        ["I'll have the ___.", '我要＿＿。'],
        ['How would you like that cooked?', '牛排要幾分熟？', 1],
        ['Medium rare, please.', '三分熟。'],
        ['How is everything?', '餐點還可以嗎？', 1, '服務生常來問，回答「Great, thanks!」就好。'],
        ['Can we get the check, please?', '可以幫我們結帳嗎？'],
        ['Can we split the check?', '可以分開付嗎？'],
      ]),
      seat: { who: 'Taylor', set: ['seated'], turns: [
        { say: 'Hi, welcome! How many?', cue: '你們兩個人，沒有訂位。', goal: '說兩位、沒訂位', answers: ["Two, please. We don't have a reservation.", 'Table for two, please.'], any: ['two', '2'], reply: "Okay, it'll be about fifteen minutes. Can I get a name?" },
        { cue: '說你的名字。', goal: '說名字', answers: ['Joyce.'], free: 'any', reply: "Great. We'll text you when your table's ready. Inside or on the patio?" },
        { cue: '你想坐裡面。', goal: '選裡面', answers: ['Inside, please.', "Inside's good."], any: ['inside', 'indoor', 'indoors'], alts: [{ any: ['patio', 'outside', 'outdoor'], reply: 'Patio, got it. It gets chilly, so bring a jacket!' }], reply: 'Perfect. See you soon.' },
      ] },
      order: { who: 'Jamie', set: ['ordered'], turns: [
        { say: "Hi, I'm Jamie. I'll be taking care of you tonight. Can I start you off with something to drink?", cue: '你們先要水就好。', goal: '說先要水', answers: ['Just water for now, thanks.', 'Two waters, please.'], any: ['water', 'waters'], reply: 'Sure. Are you ready to order, or do you need a few minutes?' },
        { cue: '你們還要再看幾分鐘。', goal: '說還要幾分鐘', answers: ['We need a few more minutes.', 'Can we have a few minutes?'], any: ['few', 'minutes', 'minute', 'not yet'], alts: [{ any: ['ready'], reply: 'Great, what can I get you?' }], reply: 'No problem, take your time.' },
        { scene: '幾分鐘後，Jamie 回來了。', say: 'Ready to order?', cue: '你要牛排。', goal: '點牛排', answers: ["I'll have the steak, please.", 'Can I get the steak?'], any: ['steak'], reply: 'How would you like that cooked?' },
        { cue: '三分熟。', goal: '說三分熟', answers: ['Medium rare, please.', 'Medium rare.'], any: ['medium rare', 'medium', 'rare', 'well done'], reply: 'And for you?', note: 'rare 一分熟，medium rare 三分熟，medium 五分熟，well done 全熟。' },
        { cue: '幫朋友點：她要鮭魚。', goal: '幫朋友點鮭魚', answers: ["She'll have the salmon.", 'And the salmon for her, please.'], any: ['salmon', 'fish'], reply: "Great choice. I'll put that in." },
      ] },
      check: { who: 'Jamie', set: ['paid'], need: ['ordered'], turns: [
        { scene: '吃完了，Jamie 過來收盤子。', say: 'How was everything?', cue: '說很好吃。', goal: '說很好吃', answers: ['It was great, thank you!', 'Really good, thanks!'], any: ['great', 'good', 'delicious', 'amazing'], reply: 'So glad to hear it! Any dessert tonight?' },
        { cue: '不用了，跟他要帳單。', goal: '要帳單', answers: ['No, thanks. Can we get the check?', 'Just the check, please.'], any: ['check', 'bill'], reply: 'Sure thing. Together or separate?' },
        { cue: '分開付。', goal: '說分開付', answers: ['Separate, please.', 'Can we split it?'], any: ['separate', 'split'], alts: [{ any: ['together', 'one'], reply: "One check, got it. I'll be right back." }], reply: "No problem. I'll be right back.", note: '簽單時先在 Tip 欄寫小費，再把總額寫在 Total。一般給 18% 到 20%。' },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thank you!', 'Thanks, have a good night!'], any: ['thank', 'thanks'], reply: 'Have a great night!' },
      ] },
    },
  },
  {
    id: 'drug', name: '藥局', short: '藥局', color: '#e05a8a', street: 'sf_drug',
    est: '什麼都賣的藥局', story: '美國的連鎖藥局除了藥，也賣零食、飲料、日用品和紀念品。感冒藥、止痛藥這類成藥直接在架上拿；處方藥要到店裡後面的「Pharmacy」櫃台，那裡的藥師也可以回答用藥問題。舊金山有些常被偷的商品會鎖在透明櫃子裡，要按鈴請店員來開。',
    blurb: '找東西、請店員開櫃子、問藥師。',
    intro: '你走進街角的藥局，想買頭痛藥和防曬乳。',
    goals: [{ t: '買到防曬乳', f: 'found' }, { t: '問藥師', f: 'advice' }],
    spots: [
      { id: 'andre', key: 'npc_andre', name: 'Andre', role: '店員', intent: '找防曬乳', conv: 'find' },
      { id: 'grace', key: 'npc_grace', name: 'Grace', role: '藥師', intent: '問頭痛藥', conv: 'advice' },
    ],
    convs: {
      kit: kit('藥局短句', ['k_drug'], [
        ['Where can I find ___?', '＿＿在哪裡？'],
        ['Do you have sunscreen?', '有防曬乳嗎？'],
        ['Do you have anything for a headache?', '有治頭痛的藥嗎？'],
        ['I have a cold.', '我感冒了。'],
        ['I have a sore throat.', '我喉嚨痛。'],
        ['Could you open this case?', '可以幫我打開這個櫃子嗎？'],
        ["It's in aisle five.", '在第五排走道。', 1, '店裡的走道叫 aisle，s 不發音，念起來像「I\'ll」。'],
        ["It's locked up.", '它鎖在櫃子裡。', 1],
        ['Do you have any allergies?', '你有對什麼過敏嗎？', 1],
        ['Follow the directions on the box.', '照盒子上的說明吃。', 1],
      ]),
      find: { who: 'Andre', set: ['found'], turns: [
        { say: 'Hey, finding everything okay?', cue: '你想找防曬乳。', goal: '問防曬乳在哪', answers: ['Where can I find sunscreen?', 'Do you have sunscreen?'], any: ['sunscreen', 'sun screen', 'sunblock'], reply: "Aisle five, next to the first aid stuff." },
        { scene: '防曬乳鎖在透明櫃子裡。', cue: '請他幫忙打開。', goal: '請他開櫃子', answers: ['Could you open this case for me?', 'Can you unlock this, please?'], any: ['open', 'unlock', 'case', 'key'], reply: 'Sure, give me one sec.', note: '「one sec」＝one second，「等一下」。' },
        { cue: '問有沒有比較小罐的。', goal: '問有沒有小罐的', answers: ['Do you have a smaller one?', 'Is there a smaller size?'], any: ['small', 'smaller', 'size', 'travel'], reply: "This travel size is right here." },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thanks!', 'Thank you!'], any: ['thank', 'thanks'], reply: 'You got it. You can pay up front.', note: '「You got it」＝「沒問題」。' },
      ] },
      advice: { who: 'Grace', set: ['advice'], turns: [
        { say: 'Hi, how can I help you?', cue: '你頭痛，問有沒有藥。', goal: '說頭痛、問藥', answers: ['Do you have anything for a headache?', 'I have a headache. What should I take?'], any: ['headache', 'head'], reply: 'Sure. Do you have any allergies?' },
        { cue: '你沒有過敏。', goal: '說沒有過敏', answers: ['No, no allergies.', "No, I don't."], any: ['no', 'none'], reply: 'Okay, this one is fine. Follow the directions on the box.' },
        { cue: '問這個會不會想睡。', goal: '問會不會想睡', answers: ['Will it make me sleepy?', 'Does it make you drowsy?'], any: ['sleepy', 'drowsy', 'tired'], reply: "No, this one won't." },
        { cue: '謝謝她。', goal: '道謝', answers: ['Thank you!', 'Thanks for your help.'], any: ['thank', 'thanks'], reply: 'Feel better!', note: '「Feel better!」＝祝你早日康復，生病時很常聽到。' },
      ] },
    },
  }
);
Object.assign(SCENES, {
  cable: { kit: { t: '叮叮車短句', s: '先學這些。' }, ticket: { t: '買叮叮車票', s: '在售票亭。' }, ride: { t: '搭到 Lombard Street', s: '車掌來收票了。', need: ['cableTicket'] }, photo: { t: '請人幫忙拍照', s: '排隊的時候。' } },
  wharf: { kit: { t: '碼頭短句', s: '先學這些。' }, chowder: { t: '點麵包碗巧達湯', s: '在攤子前。' }, alcatraz: { t: '問惡魔島和海獅', s: '在遊客服務站。' } },
  bridge: { kit: { t: '大橋短句', s: '先學這些。' }, bike: { t: '租腳踏車', s: '在租車店。' }, fog: { t: '跟當地人聊天氣', s: '在觀景台。' } },
  taqueria: { kit: { t: '捲餅店短句', s: '先學這些。' }, burrito: { t: '點一條捲餅', s: '沿著櫃台一路點。' } },
  diner: { kit: { t: '餐廳短句', s: '先學這些。' }, seat: { t: '等位子', s: '在門口。' }, order: { t: '點餐', s: 'Jamie 來點餐了。', need: ['seated'] }, check: { t: '結帳和小費', s: '吃完了。', need: ['ordered'] } },
  drug: { kit: { t: '藥局短句', s: '先學這些。' }, find: { t: '找防曬乳', s: '問店員。' }, advice: { t: '問藥師', s: '在後面的 Pharmacy 櫃台。' } },
});

// signs you will read along the way: arrow, English, meaning in Chinese, pictogram
const SIGNS = {
  airport: { who: '機場標示', set: ['k_signs1'], signs: [
    { cue: '下飛機了，先去入境審查。', board: [['l', 'Passport Control', '入境審查', '🛂'], ['r', 'Connecting Flights', '轉機', '✈️'], ['u', 'Restrooms', '洗手間', '🚻']], ans: 0 },
    { cue: '蓋好章了，去領行李。', board: [['l', 'Departures', '出境', '🛫'], ['u', 'Baggage Claim', '行李提領', '🧳'], ['r', 'Authorized Personnel Only', '非工作人員禁止進入', '⛔']], ans: 1 },
    { cue: '拿到行李，接下來是海關。', board: [['l', 'Customs', '海關', '🛃'], ['r', 'Lost and Found', '失物招領', ''], ['u', 'Information', '服務台', 'ℹ️']], ans: 0 },
    { cue: '出了海關，你要搭 BART 進市區。', board: [['l', 'Taxis & Rideshare', '計程車、叫車', '🚕'], ['u', 'Parking', '停車場', '🅿️'], ['r', 'AirTrain to BART', '機場輕軌往 BART', '🚆']], ans: 2, note: '「Rideshare」是 Uber、Lyft 這類叫車服務的上車處。' },
    { cue: '回程要搭國際線。', board: [['l', 'Domestic Terminals', '國內線航廈', '✈️'], ['r', 'International Terminal', '國際航廈', '🌏'], ['u', 'Arrivals', '入境', '🛬']], ans: 1 },
  ] },
  cable: { who: '街上的標示', set: ['k_signs2'], signs: [
    { cue: '你要找叮叮車的起站。', board: [['l', 'BART / Muni', '捷運／市公車', '🚇'], ['u', 'Cable Car Turnaround', '叮叮車轉盤（起站）', '🚋'], ['r', 'Union Square', '聯合廣場', '']], ans: 1 },
    { cue: '你要排隊買票。', board: [['l', 'Exit Only', '只能出不能進', '🚫'], ['r', 'Line Starts Here', '從這裡開始排隊', '⬅️'], ['u', 'No Smoking', '禁止吸菸', '🚭']], ans: 1 },
    { cue: '你要過馬路。', board: [['u', 'Walk', '可以走', '🚶'], ['l', "Don't Walk", '不要走', '✋'], ['r', 'One Way', '單行道', '➡️']], ans: 0, note: '美國的行人號誌常常直接寫字：WALK 可以走，DON\'T WALK 不要走。' },
    { cue: '你要找附近的廁所。', board: [['l', 'Restrooms', '洗手間', '🚻'], ['r', 'Employees Only', '僅限員工', '⛔'], ['u', 'Wet Floor', '小心地滑', '⚠️']], ans: 0 },
  ] },
};
for (const id in SIGNS) { const pl = PLACES.find((p) => p.id === id); pl.convs = { kit: pl.convs.kit, signs: SIGNS[id], ...pl.convs }; SCENES[id] = { kit: SCENES[id].kit, signs: { t: id === 'airport' ? '跟著機場標示走' : '看懂街上的標示', s: '選擇要走的方向。' }, ...SCENES[id] }; }

// the About card in English
const ABOUT_EN = {
  plane: ['Before you land, practice four basic sets: numbers and money, time, directions, and what to say when you do not understand. You will use them everywhere.', 'You are on a flight to San Francisco. A flight attendant is coming down the aisle with the meal cart.'],
  airport: ['The easiest way from SFO to the city is BART. The station is inside the International Terminal, and downtown is about thirty minutes away. You can tap a contactless bank card or your phone at the gate. Use the same card to tap out.', 'You just got off the plane and you are in line for passport control.'],
  hotel: ['Check-in at most American hotels is at 3 or 4 p.m. If you arrive early, the front desk can hold your bags. They will put a hold on your credit card for incidentals.', 'You arrived at the hotel early. Jordan at the front desk says hello.'],
  cable: ['San Francisco cable cars started running in 1873. They are the last manually operated cable car system in the world and a moving National Historic Landmark. A single ride costs nine dollars.', 'You are at Powell and Market. People are pushing a cable car around on the turntable.'],
  wharf: ["Fisherman's Wharf is famous for clam chowder in a sourdough bread bowl. At Pier 39, sea lions have been lying on the docks since after the 1989 earthquake. Ferries to Alcatraz leave from Pier 33 and often sell out.", 'You walk up to a stand by the water. The air smells like the ocean and fresh bread.'],
  bridge: ['The Golden Gate Bridge opened in 1937. Its color is called International Orange, and it is easy to see even in fog. Many visitors bike across the bridge to Sausalito and take the ferry back.', 'You are at a bike rental shop near the bridge. Bikes and helmets hang on the wall.'],
  taqueria: ['The Mission burrito comes from the Mission District: a big burrito with rice, beans, meat and salsa, wrapped in foil. You order down the line: meat, beans, salsa, toppings.', 'You walk into a taqueria on Mission Street. Trays of meat sit behind the glass.'],
  diner: ['At a sit-down restaurant, one server takes care of your table. Ask for the check when you are ready. A tip of 18 to 20 percent before tax is normal.', 'You walk into a restaurant. A sign at the door says "Please wait to be seated."'],
  drug: ['American drugstores sell snacks, drinks and souvenirs along with medicine. For questions about medicine, go to the pharmacy counter in the back. Some items are locked in cases, so ask a clerk to open them.', 'You walk into the drugstore on the corner. You need something for a headache and some sunscreen.'],
};
for (const p of PLACES) if (ABOUT_EN[p.id]) [p.storyEs, p.introEs] = ABOUT_EN[p.id];

// help frames: blank the key word of each natural answer, with three wrong words to choose from
{ const POOL = ['water', 'ticket', 'left', 'towel', 'bridge', 'bike', 'chicken', 'check', 'window', 'card', 'map', 'key', 'tomorrow', 'pier', 'blue', 'sleep', 'swim', 'dance', 'shoes', 'radio', 'garden', 'piano', 'yellow', 'rain'];
  const reE = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const p of PLACES) for (const id in p.convs) { const c = p.convs[id]; if (!c.turns) continue;
    FRAMES[p.id + '.' + id] = c.turns.map((t, ti) => { if (t.free) return null; const keys = [...(t.any || []), ...((t.all || []).flat())];
      return t.answers.slice(0, 2).map((a, ai) => { let key = null;
        const toks = a.match(/[A-Za-z0-9$'-]+/g) || [];
        for (const k of keys) { if (k.includes(' ')) continue; const w = toks.find((x) => x.toLowerCase().replace(/[-']/g, '').startsWith(k.replace(/[-' ]/g, ''))); if (w) { key = w.replace(/'s$/, ''); break; } }
        if (!key) key = ((a.match(/[A-Za-z']+/g) || []).filter((w) => w.length > 3).sort((x, y) => y.length - x.length)[0]) || a.split(' ')[0];
        const i = a.search(new RegExp('\\b' + reE(key) + '\\b')), pre = a.slice(0, i), post = a.slice(i + key.length);
        let h = ti * 7 + ai * 3 + id.length; const ds = []; while (ds.length < 3) { const w = POOL[h++ % POOL.length]; const w2 = /^[A-Z]/.test(key) ? w[0].toUpperCase() + w.slice(1) : w; if (w !== key.toLowerCase() && !ds.includes(w2)) ds.push(w2); }
        return `${pre}___${post} | ${key} | ${ds.join(',')}`; }); }); } }
