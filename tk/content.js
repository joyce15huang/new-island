// 東京之旅: Japanese for a first trip to Tokyo, explained in Traditional Chinese.
// Japanese is written as 漢字[かな] with spaces between words; JA.walk() turns it into plain text + readings.
window.COURSE_CFG = {
  name: '東京之旅', key: 'li-tokyo-v1', lang: 'ja', tts: 'ja-JP', langName: 'Japanese', base: 'zh', zh: false, open: true, recall: true, listOrder: true,
  map: 'tk_main', aboutTabs: ['中文', '日本語'], preload: ['tk_plane', 'tk_airport', 'tk_station'],
  huh: ['すみません、 よく わかりません。', 'え？ もう 一度[いちど] お願[ねが]いします。', 'はい？'].map(JA.prep),
  pool: ['電車', '切符', 'お茶', '右', '左', '駅', '袋', 'お箸', '写真', '塩', '水', '部屋'],
  tips: [
    [/あなた|anata/, '日文很少直接說「あなた」（你）。叫對方的名字，或乾脆省略主詞，聽起來比較自然。'],
    [/ちょうだい|choudai/, '「ちょうだい」是很親近的說法。在店裡說「ください」或「お願いします」比較有禮貌。'],
    [/^(おい|oi)\b/, '「おい」是很不客氣的叫人方式。叫店員時說「すみません」就好。'],
  ],
  ui: {
    s: {
      Help: '提示', 'More help': '更多提示', 'Another way': '換個說法', 'Type it myself': '我自己打', 'Show answer': '看答案', Menu: '菜單', 'You can say': '你可以說', 'Say this': '就說這句',
      'Other natural ways': '其他自然說法', Finish: '完成', Back: '返回', Done: '完成', 'Try again': '再試一次', 'Not quite. Here is a natural way to say it.': '不太對。這是一個自然的說法。',
      'Play the whole conversation': '播放整段對話', 'Play this conversation': '播放這段對話', 'Natural ways': '自然說法', 'You said:': '你說：', 'answer shown': '看了答案', Tip: '小提醒', 'Good to know': '小知識',
      Leave: '離開', 'Back to the chat': '回到對話', About: '介紹', Conversations: '對話', Lessons: '課程', 'Save all to My words': '全部存到我的單字', 'Mark done': '標記完成', 'Start over': '重新開始', 'Saved all to My words': '已全部存到我的單字', 'Already in your list': '已經在清單裡了', 'Words you will likely meet here. Tap one to see it, tap the speaker to hear it.': '在這裡可能會遇到的單字。點字看意思，點喇叭聽發音。', 'the step before': '前一課', 'Got it': '知道了', Places: '地點', 'Other islands': '其他島嶼', 'My bag': '我的包包', 'My words': '我的單字', Learned: '已學會',
      Remove: '刪除', 'Move back': '移回', 'Match quiz': '配對測驗', 'Another quiz': '再測一次', 'My phrases': '我的句型', Words: '單字', 'Where to next?': '接下來去哪裡？', 'Tap a sign to visit that place.': '點地圖上的標示前往那個地點。',
      "You'll hear": '你會聽到', Listen: '聽', 'Listen again': '再聽一次', Slower: '慢一點', Next: '下一個', 'Check yourself': '自我檢查', 'What did they say?': '對方說了什麼？', 'Say it in Japanese': '用日文說說看', 'Type it in Japanese': '用日文輸入（假名或羅馬拼音）',
      'Practice again': '再練一次', 'Right.': '答對了。', 'Got it.': '這次對了。', 'Not quite. Try again.': '不太對，再試一次。', 'Here it is. Say it out loud once.': '答案在這裡。大聲唸一次吧。', 'Not quite. The right meaning is highlighted.': '不太對。正確的意思已經標出來了。',
      'You have these down.': '這些你都會了。', 'The ones you missed will feel easier the second time.': '答錯的那幾句，第二次會比較容易。', "You'll use them in the conversations here.": '等一下在這裡的對話會用到。',
      'Tap the way you would go.': '點選你要走的方向。', 'Right way.': '方向正確。', 'Not that way. The right sign is highlighted.': '不是這邊。正確的標示已經標出來了。', 'Next sign': '下一個標示', 'See how you did': '看看結果',
      'Tap a word on the sign to see it; hold it to save it.': '點標示上的字可以看意思，長按可以存起來。', 'You read every sign.': '每個標示都看懂了。', 'The signs you missed are worth one more look.': '答錯的標示值得再看一次。', "You'll see these words on the real signs.": '這些字在真正的標示上都會看到。',
      'Save to my words': '存到我的單字', 'Save it to keep it in My words.': '存起來，就會出現在「我的單字」。', 'Saved to My words': '已存到我的單字', 'No translation yet.': '還沒有翻譯。', 'Already in your list': '已經在清單裡了',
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
  skyTicket: { name: '往上野的特快車票', icon: '🎫', from: '成田機場 售票處' },
  suica: { name: 'Welcome Suica 交通卡', icon: '💳', from: '成田機場 服務台' },
  roomKey: { name: '805 號房卡', icon: '🔑', from: '飯店櫃台' },
  ramenTicket: { name: '豚骨拉麵食券', icon: '🍜', from: '拉麵店 食券機' },
  ningyo: { name: '人形燒（5 個入）', icon: '🧁', from: '淺草 仲見世通' },
  taxBag: { name: '退稅商品袋', icon: '🛍️', from: '藥妝店' },
};
const TOUR = [];
const kit = (who, set, list) => ({ who, set, kit: list.map(([es, en, hear, tip, also]) => ({ es, en, hear: !!hear, tip, also })) });

const PLACES = [
  {
    id: 'plane', name: '飛機上', short: '飛機', color: '#5b6b7b', street: 'tk_plane',
    est: '降落之前', story: '降落前先學四組基本句：數字和錢、時間、方向，還有聽不懂的時候該說什麼。每一站都會用到。這座島的日文都用旅客最常聽到的禮貌體（です・ます）。',
    blurb: '數字、時間、方向、聽不懂時怎麼辦。',
    intro: '你在飛往東京的班機上。空服員推著飲料車走過來。',
    goals: [{ t: '數字和錢', f: 'k_num' }, { t: '時間', f: 'k_time' }, { t: '方向', f: 'k_dir' }, { t: '聽不懂的時候', f: 'k_help' }],
    spots: [{ id: 'sakura', key: 'npc_sakura', name: 'さくら', role: '空服員', intent: '點飲料', conv: 'drinks' }],
    convs: {
      num: kit('數字和錢', ['k_num'], [
        ['百[ひゃく]', '100', 1], ['五百[ごひゃく]', '500', 1], ['千[せん]', '1,000', 1], ['三千[さんぜん]', '3,000', 1], ['五千[ごせん]', '5,000', 1], ['一万[いちまん]', '10,000', 1],
        ['千二百[せんにひゃく] 円[えん] です。', '一共 1,200 日圓。', 1],
        ['いくら ですか？', '多少錢？', 0, '在任何店都最好用的一句。'],
        ['カード で 払[はら]えますか？', '可以刷卡嗎？', 0, '', ['カード 使[つか]えますか？']],
        ['現金[げんきん] のみ です。', '只收現金。', 1],
      ]),
      time: kit('時間', ['k_time'], [
        ['何時[なんじ] に 出[で]ますか？', '幾點出發？', 0, '問電車、巴士都可以用。'],
        ['三時[さんじ] です。', '三點。', 1], ['三時半[さんじはん] です。', '三點半。', 1], ['十分後[じゅっぷんご] です。', '十分鐘後。', 1],
        ['どの くらい かかりますか？', '要多久？'],
        ['一時間[いちじかん] ぐらい です。', '大約一個小時。', 1],
        ['次[つぎ] の 電車[でんしゃ] は 何時[なんじ] ですか？', '下一班電車幾點？'],
      ]),
      dir: kit('方向', ['k_dir'], [
        ['すみません、 ___ は どこ ですか？', '不好意思，＿＿在哪裡？', 0, '「すみません」可以用來叫住人，也可以表示「不好意思」。', ['どこ ですか']],
        ['遠[とお]い ですか？', '很遠嗎？'],
        ['この 近[ちか]く ですか？', '在這附近嗎？'],
        ['まっすぐ です。', '直走。', 1], ['右[みぎ] です。', '右邊。', 1], ['左[ひだり] です。', '左邊。', 1], ['あそこ です。', '在那邊。', 1],
        ['二[ふた]つ目[め] の 角[かど] を 右[みぎ] です。', '第二個路口右轉。', 1],
      ]),
      help: kit('聽不懂的時候', ['k_help'], [
        ['もう 一度[いちど] お願[ねが]いします。', '請再說一次。'],
        ['ゆっくり お願[ねが]いします。', '請說慢一點。'],
        ['わかりません。', '我不懂／我不知道。'],
        ['英語[えいご] は 話[はな]せますか？', '你會說英文嗎？'],
        ['日本語[にほんご] で ___ は 何[なん] ですか？', '＿＿用日文怎麼說？'],
        ['日本語[にほんご] が 少[すこ]し わかります。', '我懂一點日文。'],
        ['ええと…', '嗯……（想一下）', 1, '日本人想事情時常說「ええと」，聽到不用緊張。'],
      ]),
      drinks: { who: 'さくら', set: ['drank'], turns: [
        { say: 'お飲[の]み物[もの] は いかが ですか？', cue: '你想喝綠茶。', goal: '點綠茶', answers: ['お茶[ちゃ] を お願[ねが]いします。', '緑茶[りょくちゃ] を ください。'], any: ['ocha', 'ryokucha'], alts: [{ any: ['mizu', 'kohi', 'jusu', 'biru'], reply: 'はい、 どうぞ。 温[あたた]かい の と 冷[つめ]たい の、 どちら が いい ですか？' }], reply: 'はい。 温[あたた]かい の と 冷[つめ]たい の、 どちら が いい ですか？' },
        { cue: '你想要冰的。', goal: '說要冰的', answers: ['冷[つめ]たい の を お願[ねが]いします。', '冷[つめ]たい ほう で。'], any: ['tsumetai'], alts: [{ any: ['atatakai'], reply: '温[あたた]かい の ですね。 どうぞ。' }], reply: 'はい、 どうぞ。' },
        { say: '何[なに] か 召[め]し上[あ]がりますか？ おつまみ も ございます。', cue: '你有點餓，想要點心。', goal: '說要點心', answers: ['おつまみ を お願[ねが]いします。', 'はい、 お願[ねが]いします。'], any: ['otsumami', 'onegai', 'hai'], reply: 'かしこまりました。 どうぞ。', note: '「かしこまりました」是店員很常說的「好的，明白了」，非常客氣。' },
        { cue: '謝謝她。', goal: '道謝', answers: ['ありがとう ございます。', 'どうも。'], any: ['arigato', 'domo'], reply: 'どう いたしまして。 よい ご旅行[りょこう] を。' },
      ] },
    },
  },
  {
    id: 'airport', name: '成田機場', short: '機場', color: '#c0392b', street: 'tk_airport',
    est: '從機場進市區', story: '從成田機場進東京，最快的是京成 Skyliner，到上野大約 41 分鐘。JR 的成田特快（N\'EX）則直達東京車站、新宿和澀谷。這兩種特快車都要另外買指定席車票，只有 IC 卡不夠。短期旅客可以買 Welcome Suica，購買後 28 天內可以用來搭車和購物。',
    blurb: '看懂標示、買特快車票、買交通卡。',
    intro: '你剛領完行李走出入境大廳。往下走就是車站，售票處前面排著隊。',
    goals: [{ t: '買到進市區的車票', f: 'ticket' }, { t: '買交通卡', f: 'suica' }],
    spots: [
      { id: 'tanaka', key: 'npc_tanaka', name: '田中', role: '售票處', intent: '買特快車票', conv: 'ticket' },
      { id: 'suzuki', key: 'npc_suzuki', name: '鈴木', role: '服務台', intent: '買交通卡', conv: 'suica' },
    ],
    convs: {
      kit: kit('機場短句', ['k_air'], [
        ['上野[うえの] まで 二枚[にまい] お願[ねが]いします。', '兩張到上野。'],
        ['片道[かたみち] です。', '單程。', 0, '來回是「往復[おうふく]」。'],
        ['次[つぎ] の 電車[でんしゃ] は 何時[なんじ] ですか？', '下一班電車幾點？'],
        ['カード で 払[はら]えますか？', '可以刷卡嗎？'],
        ['Suica を 買[か]いたい です。', '我想買 Suica。'],
        ['チャージ したい です。', '我想儲值。', 0, 'IC 卡加值，日文叫「チャージ」。'],
        ['何番線[なんばんせん] ですか？', '幾號月台？'],
        ['指定席[していせき] です。', '是對號座。', 1],
        ['一番線[いちばんせん] から です。', '從一號月台出發。', 1],
        ['四十分[よんじゅっぷん] ぐらい です。', '大約四十分鐘。', 1],
      ]),
      ticket: { who: '田中', set: ['ticket'], turns: [
        { say: 'いらっしゃいませ。 どちら まで ですか？', cue: '你們兩個人要搭 Skyliner 到上野。', goal: '說要兩張到上野', answers: ['上野[うえの] まで 二枚[にまい] お願[ねが]いします。', '上野[うえの] まで、 大人[おとな] 二枚[にまい] です。'], all: [['ueno']], reply: '上野[うえの] まで 二枚[にまい] ですね。 片道[かたみち] ですか？' },
        { cue: '只要單程。', goal: '說單程', answers: ['はい、 片道[かたみち] です。', '片道[かたみち] で お願[ねが]いします。'], any: ['katamichi', 'hai'], alts: [{ any: ['ofuku'], reply: '往復[おうふく] ですね。 かしこまりました。' }], reply: 'かしこまりました。 次[つぎ] は 十時[じゅうじ] 二十分[にじゅっぷん] です。' },
        { cue: '問可不可以刷卡。', goal: '問能不能刷卡', answers: ['カード で 払[はら]えますか？', 'カード は 使[つか]えますか？'], any: ['kado'], reply: 'はい、 大丈夫[だいじょうぶ] です。 こちら に タッチ して ください。', give: 'skyTicket' },
        { cue: '問從幾號月台出發。', goal: '問幾號月台', answers: ['何番線[なんばんせん] ですか？', 'ホーム は どこ ですか？'], any: ['nanban', 'homu', 'doko'], reply: '一番線[いちばんせん] です。 改札[かいさつ] を 入[はい]って、 まっすぐ です。', note: '「ホーム」是月台，「改札」是剪票口。' },
      ] },
      suica: { who: '鈴木', set: ['suica'], turns: [
        { say: 'こんにちは。 どう されましたか？', cue: '你想買給旅客用的 IC 交通卡。', goal: '說想買 Suica', answers: ['Suica を 買[か]いたい です。', 'IC カード は どこ で 買[か]えますか？'], any: ['suica', 'ic', 'kado', 'suika'], reply: 'ウェルカム スイカ ですね。 あちら の 機械[きかい] で 買[か]えます。' },
        { cue: '機器上的字你看不懂，請她幫忙。', goal: '請她幫忙', answers: ['手伝[てつだ]って もらえますか？', 'すみません、 教[おし]えて ください。'], any: ['tetsuda', 'oshie', 'onegai'], reply: 'はい、 もちろん。 まず、 英語[えいご] か 中国語[ちゅうごくご] を 選[えら]んで ください。' },
        { cue: '你想先加值三千日圓。', goal: '說要加值三千日圓', answers: ['三千円[さんぜんえん] チャージ したい です。', '三千円[さんぜんえん] お願[ねが]いします。'], any: ['sanzen', '3000'], reply: '三千円[さんぜんえん] ですね。 お札[さつ] を 入[い]れて ください。', give: 'suica' },
        { cue: '謝謝她。', goal: '道謝', answers: ['ありがとう ございました。', '助[たす]かりました。'], any: ['arigato', 'tasuka'], reply: 'いい 旅[たび] を！', note: '「助かりました」＝「幫了大忙」，是很自然的道謝。' },
      ] },
    },
  },
  {
    id: 'station', name: '新宿車站', short: '車站', color: '#2e8b57', street: 'tk_station',
    est: '出口多到會迷路', story: '新宿車站以人潮最多的車站聞名，出口也多到容易迷路，所以要看清楚「東口」「西口」「南口」。東京大部分的電車可以直接用 IC 卡刷進站，不用另外買票。',
    blurb: '找月台、閘門卡住、問路。',
    intro: '你在新宿車站，想搭 JR 山手線去澀谷。人潮從四面八方湧過來。',
    goals: [{ t: '找到往澀谷的月台', f: 'platform' }, { t: '找到東口', f: 'exit' }],
    spots: [
      { id: 'sato', key: 'npc_sato', name: '佐藤', role: '站務員', intent: '問月台', conv: 'platform', more: ['gate'] },
      { id: 'woman', key: 'npc_woman', name: '路人', role: '在通道上', intent: '問東口', conv: 'lost' },
    ],
    convs: {
      kit: kit('車站短句', ['k_sta'], [
        ['渋谷[しぶや] に 行[い]きたい ん です が。', '我想去澀谷。', 0, '「〜たいんですが」語氣很客氣，常用來開口求助。', ['渋谷[しぶや] に 行[い]きたい です']],
        ['何線[なにせん] ですか？', '是哪一條線？'],
        ['何番線[なんばんせん] ですか？', '幾號月台？'],
        ['この 電車[でんしゃ] は 渋谷[しぶや] に 行[い]きますか？', '這班電車有到澀谷嗎？'],
        ['東口[ひがしぐち] は どこ ですか？', '東口在哪裡？'],
        ['カード が 使[つか]えません。', '卡片不能用。'],
        ['山手線[やまのてせん] です。', '山手線。', 1, '山手線是繞著東京市中心一圈的 JR 環狀線。'],
        ['残高[ざんだか] が 足[た]りません。', '餘額不足。', 1],
        ['乗[の]り換[か]え です。', '要轉車。', 1],
        ['次[つぎ] は 渋谷[しぶや]、 渋谷[しぶや]。', '下一站，澀谷。', 1, '車上的廣播都是這樣報站名的。'],
      ]),
      platform: { who: '佐藤', set: ['platform'], turns: [
        { say: 'はい、 どう されましたか？', cue: '你想去澀谷，但不知道要搭哪一條線。', goal: '說你想去澀谷', answers: ['渋谷[しぶや] に 行[い]きたい ん です が。', '渋谷[しぶや] は 何線[なにせん] ですか？'], any: ['shibuya'], reply: '渋谷[しぶや] なら、 山手線[やまのてせん] です。' },
        { cue: '問幾號月台。', goal: '問幾號月台', answers: ['何番線[なんばんせん] ですか？', 'ホーム は どこ ですか？'], any: ['nanban', 'homu', 'doko'], reply: '十四番線[じゅうよんばんせん] です。 あちら の 階段[かいだん] を 上[あ]がって ください。', note: '月台號碼只是範例，實際請看站內的標示。' },
        { cue: '問大概要多久。', goal: '問要多久', answers: ['どの くらい かかりますか？', '何分[なんぷん] ぐらい ですか？'], any: ['kakari', 'nanpun', 'dono'], reply: '七分[ななふん] ぐらい です。' },
        { cue: '謝謝他。', goal: '道謝', answers: ['ありがとう ございます。', '助[たす]かりました。'], any: ['arigato', 'tasuka', 'domo'], reply: 'いいえ。 お気[き]を つけて。', note: '「お気をつけて」＝「路上小心」。' },
      ] },
      gate: { who: '站務員', set: ['gate'], turns: [
        { scene: '你刷卡進站，閘門「嗶嗶」叫，關起來了。', say: 'お客様[きゃくさま]、 残高[ざんだか] が 足[た]りない よう です。', cue: '你聽不太懂，請他說慢一點。', goal: '請他說慢一點', answers: ['ゆっくり お願[ねが]いします。', 'すみません、 もう 一度[いちど] お願[ねが]いします。'], any: ['yukkuri', 'ichido'], reply: '残高[ざんだか] が… 足[た]りません。 チャージ が 必要[ひつよう] です。' },
        { cue: '問哪裡可以加值。', goal: '問在哪裡加值', answers: ['どこ で チャージ できますか？', 'チャージ は どこ ですか？'], any: ['chaji', 'doko'], reply: 'あちら の 券売機[けんばいき] で できます。', note: '「券売機」是售票機，也可以用來加值。' },
        { cue: '你想確定加值完就能通過。', goal: '問加值後就能通過嗎', answers: ['チャージ したら 通[とお]れますか？', 'その あと は 大丈夫[だいじょうぶ] ですか？'], any: ['tore', 'daijobu'], reply: 'はい、 大丈夫[だいじょうぶ] です。' },
      ] },
      lost: { who: '路人', set: ['exit'], turns: [
        { scene: '你出了月台，想從東口出去找餐廳。', cue: '問路人東口在哪裡。', goal: '問東口在哪裡', answers: ['すみません、 東口[ひがしぐち] は どこ ですか？', '東口[ひがしぐち] に 行[い]きたい ん です が。'], any: ['higashi'], reply: 'ああ、 東口[ひがしぐち] なら、 この まま まっすぐ 行[い]って、 左[ひだり] です。' },
        { cue: '確認一下：直走，然後左轉？', goal: '確認方向', answers: ['まっすぐ 行[い]って、 左[ひだり] です ね？', 'まっすぐ、 左[ひだり] ですね。'], all: [['massugu'], ['hidari']], reply: 'はい、 そう です。 黄色[きいろ] の 看板[かんばん] が 見[み]えます よ。' },
        { cue: '謝謝她。', goal: '道謝', answers: ['ありがとう ございます！', 'どうも ありがとう。'], any: ['arigato', 'domo', 'tasuka'], reply: 'いえいえ。' },
      ] },
    },
  },
];

const SCENES = {
  plane: { num: { t: '數字和錢', s: '聽懂價錢' }, time: { t: '時間', s: '幾點出發？' }, dir: { t: '方向', s: '左、右、直走' }, help: { t: '聽不懂的時候', s: '再說一次、慢一點' }, drinks: { t: '在飛機上點飲料', s: 'さくら推著飲料車過來了。' } },
  airport: { kit: { t: '機場短句', s: '先學這些。' }, ticket: { t: '買往上野的特快車票', s: '在售票處。' }, suica: { t: '買交通卡', s: '在服務台。' } },
  station: { kit: { t: '車站短句', s: '先學這些。' }, platform: { t: '找往澀谷的月台', s: '問站務員。' }, gate: { t: '閘門卡住了', s: '餘額不足。' }, lost: { t: '找東口', s: '問路人。' } },
};

const FRAMES = {
  'plane.drinks': ['お茶[ちゃ] を ___ 。 | お願[ねが]いします | 行[い]きます,あります,来[き]ます', '___ の を お願[ねが]いします。 | 冷[つめ]たい | 遠[とお]い,早[はや]い,安[やす]い', 'おつまみ を ___ 。 | お願[ねが]いします | 降[お]ります,乗[の]ります,売[う]ります', '___ ございます。 | ありがとう | おはよう,すみません,どうぞ'],
  'airport.ticket': ['___ まで 二枚[にまい] お願[ねが]いします。 | 上野[うえの] | 切符[きっぷ],右[みぎ],荷物[にもつ]', 'はい、 ___ です。 | 片道[かたみち] | 階段[かいだん],出口[でぐち],水[みず]', 'カード で ___ か？ | 払[はら]えます | 食[た]べます,降[お]ります,寝[ね]ます', '何番線[なんばんせん] ___ ？ | ですか | ください,ません,でした'],
  'airport.suica': ['Suica を ___ です。 | 買[か]いたい | 食[た]べたい,寝[ね]たい,泳[およ]ぎたい', '___ もらえますか？ | 手伝[てつだ]って | 食[た]べて,寝[ね]て,泳[およ]いで', '三千円[さんぜんえん] ___ したい です。 | チャージ | タクシー,ラーメン,シャワー', '___ ございました。 | ありがとう | おはよう,すみません,おやすみ'],
  'station.platform': ['___ に 行[い]きたい ん です が。 | 渋谷[しぶや] | 切符[きっぷ],荷物[にもつ],お茶[ちゃ]', '___ ですか？ | 何番線[なんばんせん] | 何円[なんえん],何人[なんにん],何歳[なんさい]', 'どの くらい ___ か？ | かかります | 食[た]べます,払[はら]います,泳[およ]ぎます', '___ ございます。 | ありがとう | おはよう,すみません,どうぞ'],
  'station.gate': ['___ お願[ねが]いします。 | ゆっくり | まっすぐ,たくさん,すぐ', 'どこ で ___ できますか？ | チャージ | ラーメン,シャワー,タクシー', 'チャージ したら ___ か？ | 通[とお]れます | 食[た]べます,泳[およ]げます,寝[ね]られます'],
  'station.lost': ['すみません、 ___ は どこ ですか？ | 東口[ひがしぐち] | お茶[ちゃ],切符[きっぷ],天気[てんき]', 'まっすぐ 行[い]って、 ___ です ね？ | 左[ひだり] | 上野[うえの],三時[さんじ],千円[せんえん]', '___ ございます！ | ありがとう | おはよう,すみません,おやすみ'],
};
