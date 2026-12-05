// 舊金山之旅: American English for a first trip to San Francisco, explained in Traditional Chinese.
window.COURSE_CFG = {
  name: '舊金山之旅', key: 'li-sf-v1', lang: 'en', tts: 'en-US', langName: 'English', base: 'zh', zh: false, open: true, recall: true, listOrder: true,
  map: 'sf_main', aboutTabs: ['中文', 'English'], preload: ['sf_plane', 'sf_airport', 'sf_hotel'],
  huh: ["Sorry, I didn't catch that.", 'Sorry, come again?', 'Hmm?'],
  pool: ['water', 'ticket', 'left', 'towel', 'bridge', 'bike', 'chicken', 'check', 'window', 'card', 'map', 'key'],
  tips: [
    [/\bgive me\b/, '「Give me…」聽起來像在命令。點東西時說「Can I get…」或「I\'d like…」比較客氣。'],
    [/\bi want\b/, '「I want…」文法沒錯，但聽起來比較直接。「Can I get…」或「I\'d like…」更有禮貌。'],
    [/\bhow much money\b/, '問價錢說「How much is it?」就好，不用加 money。'],
    [/\bopen the (ac|air|light|lights|tv)\b/, '開冷氣、開燈要用「turn on」：Turn on the AC。'],
    [/\btake ?away\b/, '美國說「to go」（外帶），比較少說 take away。'],
    [/\btoilet\b|\bwc\b/, '問廁所說「restroom」或「bathroom」比較自然，toilet 通常指馬桶本身。'],
    [/\bvery delicious\b/, 'delicious 本身就很強，美國人比較常說「really good」或「so good」。'],
  ],
  ui: {
    s: {
      Help: '提示', 'More help': '更多提示', 'Another way': '換個說法', 'Type it myself': '我自己打', 'Show answer': '看答案', Menu: '菜單', 'You can say': '你可以說', 'Say this': '就說這句',
      'Other natural ways': '其他自然說法', Finish: '完成', Back: '返回', Done: '完成', 'Try again': '再試一次', 'Not quite. Here is a natural way to say it.': '不太對。這是一個自然的說法。',
      'Play the whole conversation': '播放整段對話', 'Play this conversation': '播放這段對話', 'Natural ways': '自然說法', 'You said:': '你說：', 'answer shown': '看了答案', Tip: '小提醒', 'Good to know': '小知識',
      Leave: '離開', 'Back to the chat': '回到對話', About: '介紹', Conversations: '對話', Lessons: '課程', 'Save all to My words': '全部存到我的單字', 'Mark done': '標記完成', 'Start over': '重新開始', 'Saved all to My words': '已全部存到我的單字',  'Words you will likely meet here. Tap one to see it, tap the speaker to hear it.': '在這裡可能會遇到的單字。點字看意思，點喇叭聽發音。', 'the step before': '前一課', 'Got it': '知道了', Places: '地點', 'Other islands': '其他島嶼', 'My bag': '我的包包', 'My words': '我的單字', Learned: '已學會',
      Remove: '刪除', 'Move back': '移回', 'Match quiz': '配對測驗', 'Another quiz': '再測一次', 'My phrases': '我的句型', Words: '單字', 'Where to next?': '接下來去哪裡？', 'Tap a sign to visit that place.': '點地圖上的標示前往那個地點。',
      "You'll hear": '你會聽到', Listen: '聽', 'Listen again': '再聽一次', Slower: '慢一點', Next: '下一個', 'Check yourself': '自我檢查', 'What did they say?': '對方說了什麼？', 'Say it in English': '用英文說說看', 'Type it in English': '用英文輸入',
      'Practice again': '再練一次', 'Right.': '答對了。', 'Got it.': '這次對了。', 'Not quite. Try again.': '不太對，再試一次。', 'Here it is. Say it out loud once.': '答案在這裡。大聲唸一次吧。', 'Not quite. The right meaning is highlighted.': '不太對。正確的意思已經標出來了。',
      'You have these down.': '這些你都會了。', 'The ones you missed will feel easier the second time.': '答錯的那幾句，第二次會比較容易。', "You'll use them in the conversations here.": '等一下在這裡的對話會用到。',
      'Tap the way you would go.': '點選你要走的方向。', 'Right way.': '方向正確。', 'Not that way. The right sign is highlighted.': '不是這邊。正確的標示已經標出來了。', 'Next sign': '下一個標示', 'See how you did': '看看結果',
      'Tap a word on the sign to see it; hold it to save it.': '點標示上的字可以看意思，長按可以存起來。', 'You read every sign.': '每個標示都看懂了。', 'The signs you missed are worth one more look.': '答錯的標示值得再看一次。', "You'll see these words on the real signs.": '這些字在真正的標示上都會看到。',
      'Save to my words': '存到我的單字', 'Save it to keep it in My words.': '存起來，就會出現在「我的單字」。', 'Save this word to look up later.': '存起來，之後再查。', 'Saved to My words': '已存到我的單字', 'No translation yet.': '還沒有翻譯。', 'Already in your list': '已經在清單裡了',
      Phrases: '短句', Signs: '標示', Continue: '繼續', 'Coming soon': '即將推出', 'Learn these first.': '先學這些。', 'Pick which way to go.': '選擇要走的方向。', 'Added to your bag': '已放進包包',
      'Stay here': '留在這裡', 'Back to the island': '回到地圖', 'Place complete': '這個地點完成了', 'Done again': '又完成一次', 'Mute voices': '關閉語音', 'Turn voices on': '開啟語音', 'Voices on': '語音開啟', 'Voices off': '語音關閉', 'Stop the voice': '停止播放', Stop: '停止',
      'Learned words': '已學會的單字', 'Back to learning': '回到學習中', 'Back to words you are learning': '回到學習中的單字', 'Save at least 2 words for a quiz': '至少存兩個單字才能測驗',
      'Words you match correctly in 3 quizzes land here.': '在三次測驗中都配對正確的單字，會出現在這裡。', 'No words to learn yet. In any conversation, sign or menu, hold a word to save it here.': '還沒有單字。在對話或標示裡長按一個字，就會存到這裡。',
      'Your bag is empty.': '包包是空的。', 'Look at the shop': '看看店裡', 'Hide the chat to look at the shop': '收起對話，看看店裡', Close: '關閉', 'Say it': '送出', 'Check': '檢查', 'Type what you would say': '輸入你要說的話', 'Back to the street': '回到街上', 'You are here': '你在這裡', 'Leave': '離開',
    },
    r: [
      [/^(\d+) of (\d+) places done$/, '已完成 $1/$2 個地點'], [/^(\d+) of (\d+) conversations done$/, '已完成 $1/$2 段對話'], [/^(\d+) of (\d+) lessons done$/, '已完成 $1/$2 堂課'], [/^(.+) · lessons$/, '$1 · 課程'], [/^First: (.+)$/, '先完成：$1'], [/^(\d+) words you will meet here$/, '這裡會遇到的 $1 個單字'], [/^(\d+) words$/, '$1 個單字'], [/^With (.+)$/, '對象：$1'], [/^(\d+) of (\d+) done$/, '完成 $1/$2'], [/^Check · (\d+) of (\d+)$/, '自我檢查 · $1/$2'],
      [/^(\d+) of (\d+) right$/, '答對 $1/$2'], [/^(\d+) of (\d+) matched · tap a word, then its meaning$/, '已配對 $1/$2 · 先點單字，再點意思'], [/^(\d+) of (\d+)$/, '$1/$2'], [/^All (\d+) matched$/, '$1 個全部配對完成'],
      [/^Match quiz · (\d+) words$/, '配對測驗 · $1 個單字'], [/^Match quiz, (\d+) words$/, '配對測驗，$1 個單字'], [/^Saved “(.+)”$/, '已儲存「$1」'], [/^(\d+) without a mistake, (\d+) to practice:$/, '$1 個全對，$2 個要再練習：'], [/^(\d+) without a mistake\.$/, '$1 個全部答對。'],
      [/^words moved to Learned\.$/, '個單字移到「已學會」。'], [/^word moved to Learned\.$/, '個單字移到「已學會」。'], [/^(.+) · conversations$/, '$1 · 對話'], [/^(\d+) tries$/, '試了 $1 次'],
      [/^You did everything here\. (\d+) of (\d+) places in (.+) are done\.$/, '這裡的內容都完成了。$3已完成 $1/$2 個地點。'], [/^That was the last one\. You finished all of (.+)\.$/, '這是最後一個！你完成了整個$1。'], [/^(.+) complete$/, '$1 完成'],
    ],
  },
};

const GLOSS = {};
const ITEMS = {
  clipper: { name: 'BART 車票（感應刷卡）', icon: '🚆', from: 'SFO 機場 BART 站' },
  roomKey: { name: '1204 號房卡', icon: '🔑', from: '飯店櫃台' },
  cableTicket: { name: '叮叮車單程票', icon: '🎫', from: 'Powell 街售票亭' },
  chowder: { name: '麵包碗巧達湯', icon: '🥣', from: '漁人碼頭' },
  bike: { name: '租來的腳踏車', icon: '🚲', from: '金門大橋 租車店' },
  burrito: { name: '雞肉墨西哥捲餅', icon: '🌯', from: 'Mission 區' },
};
const TOUR = [];
const kit = (who, set, list) => ({ who, set, kit: list.map(([es, en, hear, tip, also]) => ({ es, en, hear: !!hear, tip, also })) });

const PLACES = [
  {
    id: 'plane', name: '飛機上', short: '飛機', color: '#5b6b7b', street: 'sf_plane',
    est: '降落之前', story: '降落前先學四組基本句：數字和錢、時間、方向，還有聽不懂的時候該怎麼說。美國人講話快，字跟字會連在一起，聽不懂很正常，敢開口請對方再說一次就好。',
    blurb: '數字、時間、方向、聽不懂時怎麼辦。',
    intro: '你在飛往舊金山的班機上。空服員推著餐車走過來。',
    goals: [{ t: '數字和錢', f: 'k_num' }, { t: '時間', f: 'k_time' }, { t: '方向', f: 'k_dir' }, { t: '聽不懂的時候', f: 'k_help' }],
    spots: [{ id: 'emily', key: 'npc_emily', name: 'Emily', role: '空服員', intent: '點餐', conv: 'meal' }],
    convs: {
      num: kit('數字和錢', ['k_num'], [
        ["It's $4.50.", '4 塊 50。', 1, '美國人講價錢常省略 dollars 和 cents，直接說「four fifty」。'],
        ["That'll be $12.", '一共 12 塊。', 1],
        ['How much is it?', '多少錢？'],
        ['Can I pay by card?', '可以刷卡嗎？', 0, '', ['Do you take cards?', 'Do you take credit cards?']],
        ['Cash only.', '只收現金。', 1],
        ['Do you take Apple Pay?', '可以用 Apple Pay 嗎？'],
        ['Is tax included?', '有含稅嗎？', 0, '美國的標價通常不含銷售稅，結帳時才會加上去，所以付的錢會比標價多一點。'],
      ]),
      time: kit('時間', ['k_time'], [
        ['What time does it leave?', '幾點出發？'],
        ['At three.', '三點。', 1], ['At three thirty.', '三點半。', 1], ['In ten minutes.', '十分鐘後。', 1],
        ['How long does it take?', '要多久？'],
        ['About an hour.', '大約一個小時。', 1],
        ["When's the next one?", '下一班是幾點？', 0, '', ['When is the next one?', 'What time is the next one?']],
      ]),
      dir: kit('方向', ['k_dir'], [
        ['Excuse me, where is ___?', '不好意思，＿＿在哪裡？', 0, '「Excuse me」用來叫住陌生人，非常好用。', ['Where is']],
        ['Is it far?', '很遠嗎？'],
        ['Is it near here?', '在這附近嗎？', 0, '', ['Is it close?', 'Is it nearby?']],
        ['Go straight.', '直走。', 1], ['Turn right.', '右轉。', 1], ['Turn left.', '左轉。', 1], ["It's over there.", '在那邊。', 1],
        ["It's two blocks down.", '再走兩個路口就到了。', 1, '美國人常用 block（街區）來講距離。'],
      ]),
      help: kit('聽不懂的時候', ['k_help'], [
        ['Could you say that again?', '可以再說一次嗎？', 0, '', ['Can you say that again?', 'Say that again, please.']],
        ['Could you speak more slowly?', '可以說慢一點嗎？', 0, '', ['Can you speak slowly?', 'Slower, please.']],
        ["Sorry, I don't understand.", '抱歉，我聽不懂。'],
        ['What does ___ mean?', '＿＿是什麼意思？'],
        ['How do you say ___ in English?', '＿＿英文怎麼說？'],
        ["My English isn't very good.", '我的英文不太好。', 0, '說了這句，大部分的人會自動放慢。', ['My English is not very good.']],
        ['Sorry?', '什麼？（沒聽清楚）', 1, '美國人沒聽清楚時常說「Sorry?」或「Come again?」，語調往上揚。'],
      ]),
      meal: { who: 'Emily', set: ['ate'], turns: [
        { say: 'Would you like chicken or pasta?', cue: '你想吃雞肉。', goal: '選雞肉', answers: ['Chicken, please.', "I'll have the chicken."], any: ['chicken'], alts: [{ any: ['pasta'], reply: 'Pasta it is. Anything to drink?' }], reply: 'Here you go. Anything to drink?' },
        { cue: '你想要一杯柳橙汁。', goal: '點柳橙汁', answers: ['Orange juice, please.', 'Can I get an orange juice?'], any: ['orange'], alts: [{ any: ['water', 'coffee', 'tea', 'coke', 'soda', 'apple'], reply: 'Sure. Ice?' }], reply: 'Sure. Ice?' },
        { cue: '不要冰塊。', goal: '說不要冰', answers: ['No ice, please.', 'No, thanks.'], any: ['no'], alts: [{ any: ['yes', 'sure'], reply: 'Here you go.' }], reply: 'Here you go.' },
        { cue: '問還要多久降落。', goal: '問多久降落', answers: ['How long until we land?', 'When do we land?'], any: ['land', 'arrive', 'how long'], reply: "About two hours. We land at 10:40 local time.", note: '「local time」＝當地時間。' },
        { cue: '謝謝她。', goal: '道謝', answers: ['Thank you!', 'Thanks so much.'], any: ['thank', 'thanks'], reply: "You're welcome. Enjoy your meal!" },
      ] },
    },
  },
  {
    id: 'airport', name: '舊金山機場', short: '機場', color: '#c0392b', street: 'sf_airport',
    est: '入境、搭 BART 進市區', story: '從舊金山國際機場（SFO）進市區，最方便的是搭 BART 捷運。國際航廈裡就有 BART 站，到市中心的 Powell Street 站大約 30 分鐘。從 2025 年起，BART 的閘門可以直接用有感應功能的信用卡、金融卡或手機錢包刷進站，不一定要買 Clipper 卡。進出站要用同一張卡或同一支手機。入境審查時，海關人員通常會問你來做什麼、待多久、住哪裡。',
    blurb: '入境審查、看懂標示、搭 BART 進市區。',
    intro: '你下了飛機，排在入境審查的隊伍裡。',
    goals: [{ t: '通過入境審查', f: 'passed' }, { t: '搭上進市區的 BART', f: 'bart' }],
    spots: [
      { id: 'garcia', key: 'npc_officer', name: 'Officer Garcia', role: '入境審查', intent: '回答入境問題', conv: 'passport' },
      { id: 'mike', key: 'npc_agent', name: 'Mike', role: 'BART 站務員', intent: '問怎麼進市區', conv: 'bart' },
    ],
    convs: {
      kit: kit('機場短句', ['k_air'], [
        ["I'm here on vacation.", '我來度假。', 0, '', ["I'm here for vacation.", 'Vacation.', 'For vacation.']],
        ["I'm staying for a week.", '我待一個禮拜。', 0, '', ['One week.', 'A week.']],
        ["I'm staying at a hotel downtown.", '我住在市中心的飯店。'],
        ["What's the purpose of your visit?", '你來的目的是什麼？', 1],
        ['How long are you staying?', '你要待多久？', 1],
        ['Where are you staying?', '你住哪裡？', 1],
        ['Anything to declare?', '有東西要申報嗎？', 1, '沒有的話就說「No, nothing.」。帶了食物要老實說。'],
        ['How do I get downtown?', '要怎麼去市中心？'],
        ['Which train goes to Powell Street?', '哪一班車到 Powell Street？'],
        ['Can I pay with my card at the gate?', '閘門可以直接刷卡嗎？'],
      ]),
      passport: { who: 'Officer Garcia', set: ['passed'], turns: [
        { say: "Next! Passport, please. What's the purpose of your visit?", cue: '你來舊金山度假。', goal: '說來度假', answers: ["I'm here on vacation.", 'Vacation.', "I'm here for vacation."], any: ['vacation', 'holiday', 'tourism', 'travel', 'sightseeing', 'visit', 'visiting'], reply: 'How long are you staying?' },
        { cue: '待一個禮拜。', goal: '說待多久', answers: ['One week.', "I'm staying for a week."], any: ['week', 'seven', 'days'], reply: 'Where are you staying?' },
        { cue: '你住在 Union Square 附近的飯店。', goal: '說住哪裡', answers: ['At a hotel near Union Square.', "I'm staying at a hotel downtown."], any: ['hotel', 'union', 'downtown'], reply: 'Are you bringing any food into the country?', note: 'Union Square 是舊金山市中心的購物區，很多飯店在附近。' },
        { cue: '你只帶了幾包餅乾。', goal: '說只帶了餅乾', answers: ['Just some cookies.', 'Only some packaged snacks.'], any: ['cookie', 'cookies', 'snack', 'snacks', 'just', 'only'], alts: [{ any: ['no', 'nothing'], reply: "Alright. Welcome to the United States." }], reply: "That's fine. Welcome to the United States.", note: '入境時食物要申報。包裝好的零食通常沒問題，新鮮水果和肉類大多不能帶。' },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thank you.', 'Thanks.'], any: ['thank', 'thanks'], reply: 'Enjoy your stay.' },
      ] },
      bart: { who: 'Mike', set: ['bart'], turns: [
        { say: 'Hi there, need some help?', cue: '你要搭 BART 去市中心的 Powell Street。', goal: '說要去 Powell Street', answers: ['How do I get to Powell Street?', "I'd like to go to Powell Street."], any: ['powell', 'downtown'], reply: 'Any train from this platform goes to the city. Powell is about thirty minutes.' },
        { cue: '問要怎麼付車錢。', goal: '問怎麼付錢', answers: ['How do I pay?', 'Do I need a ticket?'], any: ['pay', 'ticket', 'buy', 'card', 'clipper'], reply: 'Just tap your credit card or your phone at the gate. Use the same one when you exit.', note: '用信用卡或手機感應就能進站，出站時一定要用同一張卡（同一支手機）刷。' },
        { cue: '問大概多少錢。', goal: '問多少錢', answers: ['How much is it?', 'How much does it cost?'], any: ['how much', 'cost', 'price'], reply: "A little over eleven dollars to Powell.", note: '票價會調整，這只是大概。' },
        { cue: '問下一班車什麼時候來。', goal: '問下一班車', answers: ["When's the next train?", 'When is the next one?'], any: ['next', 'when'], reply: 'In about five minutes. Have a good trip!', give: 'clipper' },
        { cue: '謝謝他。', goal: '道謝', answers: ['Thanks for your help!', 'Thank you so much.'], any: ['thank', 'thanks'], reply: 'No problem!' },
      ] },
    },
  },
  {
    id: 'hotel', name: '飯店', short: '飯店', color: '#8e5bb5', street: 'sf_hotel',
    est: '先寄放行李', story: '美國飯店的入住時間通常是下午三點或四點，太早到可以先請櫃台寄放行李。入住時會刷一筆信用卡預授權（incidentals），用來付房間裡的雜費，退房後才會解除。不少市中心的飯店還會另收「設施費」（destination fee），訂房時看清楚總價。',
    blurb: '寄放行李、辦入住、房間出問題。',
    intro: '你提早到了飯店，櫃台的 Jordan 跟你打招呼。',
    goals: [{ t: '辦好入住', f: 'checkedIn' }],
    spots: [{ id: 'jordan', key: 'npc_jordan', name: 'Jordan', role: '櫃台', intent: '寄放行李、入住', conv: 'checkin', more: ['problem'] }],
    convs: {
      kit: kit('飯店短句', ['k_hotel'], [
        ["I'd like to check in.", '我要辦入住。', 0, '', ['Check in, please.', 'Checking in, please.']],
        ['I have a reservation under ___.', '我用＿＿的名字訂了房。', 0, '', ['reservation']],
        ['Can I leave my bags here?', '可以把行李寄放在這裡嗎？', 0, '', ['Could you hold my bags?', 'Can you keep my luggage?']],
        ["What's the Wi-Fi password?", 'Wi-Fi 密碼是什麼？'],
        ['What time is breakfast?', '早餐幾點？'],
        ['Could I get an extra towel?', '可以多給我一條毛巾嗎？'],
        ["The AC isn't working.", '冷氣壞了。', 0, '冷氣常說「AC」（念 A-C），也可以說 air conditioning。'],
        ['Can I see your ID?', '可以看一下你的證件嗎？', 1],
        ['Check-in is at three.', '三點開始入住。', 1],
        ["You're in room 1204.", '你的房間是 1204。', 1, '房號常兩位兩位念：twelve-oh-four。'],
      ]),
      checkin: { who: 'Jordan', set: ['checkedIn'], turns: [
        { say: 'Hi, welcome! Checking in?', cue: '才中午，還不能入住。你想先寄放行李。', goal: '請他寄放行李', answers: ['Can I leave my bags here?', 'Could you hold my luggage until check-in?'], any: ['bag', 'bags', 'luggage', 'leave', 'hold'], reply: "Of course. What's the name on the reservation?" },
        { cue: '說你的名字（例如：Joyce Huang）。', goal: '說你的名字', answers: ['Joyce Huang.'], free: 'any', reply: "Thanks. Here's your claim ticket. Check-in is at three." },
        { scene: '下午三點，你回到飯店。', cue: '說要辦入住。', goal: '說要辦入住', answers: ["I'd like to check in.", 'Hi, checking in, please.'], any: ['check in', 'checking'], reply: 'Sure. Can I see your ID and a credit card for incidentals?', note: '「incidentals」是押金預授權，用來付房間裡的雜費，退房後會解除。' },
        { cue: '把護照和信用卡交給他。', goal: '說「給你」', answers: ['Here you go.', 'Here it is.'], any: ['here', 'sure'], reply: "Thanks. You're in room 1204, on the twelfth floor.", give: 'roomKey' },
        { cue: '問 Wi-Fi 密碼。', goal: '問 Wi-Fi 密碼', answers: ["What's the Wi-Fi password?", 'Is there Wi-Fi?'], any: ['wifi', 'wi fi', 'password', 'internet'], reply: "It's on the card with your key. Enjoy your stay!" },
      ] },
      problem: { who: '櫃台', set: ['fixed'], turns: [
        { scene: '晚上，房間的冷氣不會動。你打電話到櫃台。', say: 'Front desk, this is Jordan.', cue: '說冷氣壞了。', goal: '說冷氣壞了', answers: ["Hi, the AC isn't working.", "The air conditioning in my room doesn't work."], any: ['ac', 'air', 'conditioning', 'conditioner', 'heater', 'heat'], reply: "I'm so sorry about that. What room are you in?" },
        { cue: '房號是 1204。', goal: '說房號', answers: ['Room 1204.', "I'm in 1204."], any: ['1204', 'twelve'], reply: "I'll send someone up right away." },
        { cue: '順便多要一條毛巾。', goal: '要一條毛巾', answers: ['Could I also get an extra towel?', 'Can I get another towel?'], any: ['towel', 'towels'], reply: "Sure thing. We'll bring one up." },
      ] },
    },
  },
];

const SCENES = {
  plane: { num: { t: '數字和錢', s: '聽懂價錢' }, time: { t: '時間', s: '幾點出發？' }, dir: { t: '方向', s: '左、右、直走' }, help: { t: '聽不懂的時候', s: '再說一次、慢一點' }, meal: { t: '在飛機上點餐', s: 'Emily 推著餐車過來了。' } },
  airport: { kit: { t: '機場短句', s: '先學這些。' }, passport: { t: '入境審查', s: '回答海關的問題。' }, bart: { t: '搭 BART 進市區', s: '問站務員。' } },
  hotel: { kit: { t: '飯店短句', s: '先學這些。' }, checkin: { t: '寄放行李、辦入住', s: '在櫃台。' }, problem: { t: '冷氣壞了', s: '打電話到櫃台。' } },
};
const FRAMES = {};
