// Language Island · Main Street · course content (edit this file to change the course)
// Each place: where it is, who is there, what you can tap, and the conversations.
// A turn: say (their line) · goal (what the learner wants to say) · answers (natural ways)
//         all / any (keywords that count as right) · reply · note (culture or usage)

const THANKS = ['thank', 'thanks', 'appreciate', 'cheers'];

const GLOSS = {
  "pick it up": "come and get something that is ready for you",
  "i'm afraid": "a polite way to give bad news",
  "batch": "all the bread baked at one time",
  "allergic": "your body reacts badly to a food",
  "allergy": "when your body reacts badly to a food",
  "save me": "keep it for me so nobody else buys it",
  "instead": "in place of the other thing",
  "ribbon": "a long, thin piece of cloth for tying a gift",
  "tongs": "a tool with two arms for picking up food",
  "flavor": "the taste of a food, like chocolate or lemon",
  "savory": "salty or spicy, not sweet",
  "sweet": "tasting like sugar",
  "marine layer": "the low cloud and fog that rolls in from the ocean",
  "cioppino": "a tomato and seafood stew from San Francisco",
  "clam chowder": "a thick, creamy soup made with clams",
  "tang": "a sharp, slightly sour taste",
  "fog season": "the time of year when it is often foggy",
  "gold rush": "the years after 1848 when people rushed to California to look for gold",
  "ferry": "a boat that carries people across the water on a regular route",
  "dock": "the place where boats stop to let people on and off",
  "sold out": "none left to buy",
  "you can't miss it": "it is very easy to find",
  "headed": "going",
  "warmed up": "made warm again",
  "you guys": "a casual way to say \"you\" to a group or a shop",
  "bagels": "round bread rolls with a hole in the middle",
  "mom-and-pop shop": "a small business run by a family",
  "sells out": "all of it gets sold",
  "regulars": "customers who come often",
  "roast": "cook with dry heat, in an oven or over a fire",
  "sourdough starter": "the living mix of flour and water used to make sourdough rise",
  "orchard": "a farm of fruit trees",
  "streetcar": "an old electric city train that ran on tracks in the street",
  "more or less": "about, not exactly",
  "by accident": "not planned",
  "booth": "a very small building for one person to work in",
  "pier": "a walkway built out over the water for boats",
  "workbench": "a strong table for doing repairs",
  "brass": "a yellow metal",
  "handwriting": "the way a person writes by hand",
  "last night's score": "the result of yesterday evening's game",
  'hi there': 'a friendly, casual hello',
  'sure thing': 'yes, of course (casual)',
  'here you go': 'said when you hand something to someone',
  'in line': 'waiting your turn. British English says "in the queue"',
  "you can't go wrong": 'it is a safe, good choice',
  'homemade': 'made at home or by hand, not in a factory',
  'you got it': 'yes, I will do that (casual)',
  'for here or to go': 'eat in the restaurant, or take the food away',
  'to go': 'to take away and eat somewhere else',
  'grab any table': 'sit at any table you like',
  'bring it out': 'carry the food from the kitchen to your table',
  'check': 'look at something to make sure; also the paper that shows what you owe at a restaurant',
  'no rush': 'take your time',
  'a box': 'a container to take leftover food home',
  'all set': 'I have everything I need',
  'have a good one': 'have a nice day (casual goodbye)',
  "how's it going": 'a greeting, like "how are you?"',
  'get started': 'begin making',
  'oat milk': 'a milk made from oats, not from cows',
  'tap': 'touch lightly; also pay by touching your card or phone to the reader',
  'pickup counter': 'the place where finished orders are handed out',
  'napkins': 'paper squares for wiping your hands and mouth',
  'toppings': 'extras added to a drink or food',
  'stamp card': 'a card that gets a stamp each visit, for a free item later',
  'fresh': 'made or picked very recently',
  "what'll it be": 'what would you like? (casual)',
  'loaf': 'one whole bread',
  'sliced': 'cut into thin pieces',
  'that comes to': 'the total price is',
  'next, please': 'said to call the next person in line',
  'global stamp': 'a stamp for mail going to another country',
  'drop': 'let something fall; put something down or in',
  'in particular': 'one special thing',
  'take your time': 'no need to hurry',
  'sure do': 'yes, I do (casual)',
  'all together': 'the total for everything',
  'break a twenty': 'give smaller bills and coins for a $20 bill',
  'picked': 'chosen; also taken from a tree or plant',
  'a pound': 'a unit of weight, about 450 grams. Written "lb"',
  'ripe': 'ready to eat',
  'downtown': 'the central business area of a city',
  'every fifteen minutes': 'four times an hour',
  'fare': 'the price of a bus or train ride',
  'exact change': 'the precise amount in coins or bills. The driver gives no change',
  'after you': 'please go first',
  'you bet': "at any time; also a casual \"you're welcome\"",
  'take care': 'a warm goodbye',
  "isn't it": 'a tag question. The speaker expects you to agree',
  'up the street': 'a short way along this street',
  'neighborhood': 'the area around where you live',
  'so far': 'until now',
  'get going': 'leave',
  'see you around': 'goodbye. We will probably meet again',
  'leash': 'a rope or strap for walking a dog',
  'dusk': 'the time just after sunset',
  'across the square': 'on the other side of the square',
  'get lost': 'not know where you are',
  'anytime': 'at any time; also a casual way to say you are welcome',
  'ketchup': 'red tomato sauce for fries and burgers',
  'glad to hear it': 'I am happy about that',
  'browsing': 'looking at things with no plan to buy',
  'gum': 'chewing gum',
};

// ---------- the diner menu: every item can be ordered by name ----------
// [id, name, price(s), description, words that mean this item, how staff say it back]
const DINER_MENU = { title: 'Diner', sub: 'Main St at Ferry St · Since 1954', foot: 'Order at the counter or at the screen. All burgers and sandwiches come with fries.', sections: [
  { id: 'soups', name: 'Soups', cols: ['Cup', 'Bowl'], note: 'Made fresh every morning.', items: [
    { id: 'chowder', n: 'Clam chowder', p: ['6', '9'], d: 'Creamy, with potatoes and bacon', k: ['clam chowder', 'chowder'], soup: 1 },
    { id: 'tomato', n: 'Tomato soup', p: ['5', '7'], d: 'With a little basil', k: ['tomato soup', 'tomato'], soup: 1 },
    { id: 'sotd', n: 'Soup of the day', p: ['5', '7'], d: 'Ask your server', k: ['soup of the day', 'todays soup', 'soup'], soup: 1, a: 'the soup of the day' },
    { id: 'breadbowl', n: 'Chowder in a sourdough bowl', p: ['', '11'], d: 'The house favorite', k: ['sourdough bowl', 'bread bowl', 'sourdough bread bowl'], a: 'a chowder in a sourdough bowl' },
  ] },
  { id: 'bay', name: 'From the Bay', items: [
    { id: 'cioppino', n: 'Cioppino', p: '18', d: 'Tomato seafood stew, garlic toast', k: ['cioppino'], a: 'the cioppino' },
    { id: 'fishchips', n: 'Fish & chips', p: '15', d: 'Beer-battered cod, tartar sauce', k: ['fish and chips', 'fish chips', 'fish n chips', 'fish'], a: 'fish and chips', fries: 1 },
    { id: 'crab', n: 'Crab cake sandwich', p: '16', d: 'On a toasted roll, with fries', k: ['crab cake sandwich', 'crab cake', 'crab sandwich', 'crab'], a: 'a crab cake sandwich', fries: 1 },
  ] },
  { id: 'burgers', name: 'Burgers & Sandwiches', note: 'Served with fries. Onion rings instead, add 1.', items: [
    { id: 'cheeseburger', n: 'Cheeseburger', p: '11', d: 'Cheddar, lettuce, tomato, pickles', k: ['cheeseburger', 'cheese burger'], a: 'a cheeseburger', fries: 1 },
    { id: 'hamburger', n: 'Hamburger', p: '10', d: 'Lettuce, tomato, pickles', k: ['hamburger', 'burger'], a: 'a hamburger', fries: 1 },
    { id: 'veggieburger', n: 'Veggie burger', p: '11', d: 'Black bean patty, avocado', k: ['veggie burger', 'vegetarian burger', 'veggie'], a: 'a veggie burger', fries: 1 },
    { id: 'pattymelt', n: 'Patty melt', p: '12', d: 'Rye bread, Swiss, grilled onions', k: ['patty melt'], a: 'a patty melt', fries: 1 },
    { id: 'grilledcheese', n: 'Grilled cheese', p: '8', d: 'Sourdough and cheddar', k: ['grilled cheese'], a: 'a grilled cheese', fries: 1 },
    { id: 'blt', n: 'BLT', p: '10', d: 'Bacon, lettuce, tomato on toast', k: ['blt'], a: 'a BLT', fries: 1 },
    { id: 'club', n: 'Turkey club', p: '12', d: 'Turkey, bacon, three slices of toast', k: ['turkey club', 'club sandwich', 'club', 'turkey sandwich'], a: 'a turkey club', fries: 1 },
  ] },
  { id: 'salads', name: 'Salads', items: [
    { id: 'house', n: 'House salad', p: '7', d: 'Greens, tomato, cucumber', k: ['house salad', 'side salad', 'salad'], a: 'a house salad' },
    { id: 'caesar', n: 'Caesar salad', p: '9', d: 'Romaine, parmesan, croutons', k: ['caesar salad', 'caesar'], a: 'a Caesar salad' },
    { id: 'chickensalad', n: 'Grilled chicken salad', p: '12', d: 'Greens, avocado, lemon dressing', k: ['grilled chicken salad', 'chicken salad'], a: 'a grilled chicken salad' },
    { id: 'cobb', n: 'Cobb salad', p: '13', d: 'Chicken, bacon, egg, blue cheese', k: ['cobb salad', 'cobb'], a: 'a Cobb salad' },
  ] },
  { id: 'breakfast', name: 'Breakfast All Day', items: [
    { id: 'eggs', n: 'Two eggs, any style', p: '9', d: 'Toast and hash browns', k: ['two eggs', 'eggs', 'scrambled eggs', 'fried eggs'], a: 'two eggs' },
    { id: 'pancakes', n: 'Pancakes', p: '8', d: 'Stack of three, maple syrup', k: ['pancakes', 'pancake'], a: 'pancakes' },
    { id: 'frenchtoast', n: 'French toast', p: '9', d: 'Sourdough, powdered sugar', k: ['french toast'], a: 'French toast' },
    { id: 'omelet', n: 'Veggie omelet', p: '11', d: 'Peppers, onion, mushroom, cheddar', k: ['veggie omelet', 'omelet', 'omelette'], a: 'a veggie omelet' },
  ] },
  { id: 'sides', name: 'Sides', items: [
    { id: 'fries', n: 'Fries', p: '4', k: ['french fries', 'fries'], a: 'fries', fries: 1 },
    { id: 'rings', n: 'Onion rings', p: '5', k: ['onion rings', 'rings'], a: 'onion rings' },
    { id: 'slaw', n: 'Coleslaw', p: '3', k: ['coleslaw', 'slaw'], a: 'coleslaw' },
  ] },
  { id: 'desserts', name: 'Desserts', items: [
    { id: 'pie', n: 'Apple pie', p: '5', d: 'With ice cream, add 2', k: ['apple pie', 'pie'], a: 'a slice of apple pie' },
    { id: 'cheesecake', n: 'Cheesecake', p: '6', k: ['cheesecake'], a: 'a slice of cheesecake' },
    { id: 'shake', n: 'Milkshake', p: '6', d: 'Vanilla, chocolate or strawberry', k: ['milkshake', 'milk shake', 'shake'], a: 'a milkshake', drink: 1 },
  ] },
  { id: 'drinks', name: 'Drinks', items: [
    { id: 'lemonade', n: 'Homemade lemonade', p: '4', k: ['lemonade'], a: 'a lemonade', drink: 1 },
    { id: 'icedtea', n: 'Iced tea', p: '3', k: ['iced tea', 'ice tea', 'tea'], a: 'an iced tea', drink: 1 },
    { id: 'coffee', n: 'Coffee', p: '3', d: 'Free refills', k: ['coffee'], a: 'a coffee', drink: 1 },
    { id: 'soda', n: 'Soda', p: '3', d: 'Cola, diet cola, lemon-lime', k: ['soda', 'coke', 'cola', 'sprite', 'pop'], a: 'a soda', drink: 1 },
    { id: 'oj', n: 'Orange juice', p: '4', k: ['orange juice', 'juice', 'oj'], a: 'an orange juice', drink: 1 },
    { id: 'water', n: 'Water', p: 'free', k: ['water'], a: 'a water', drink: 1 },
  ] },
] };
// ---------- the bakery case: every bread has a card with its name and price, and can be ordered by name ----------
const BAKERY_CASE = { title: 'Starter & Crumb', sections: [
  { id: 'sweet', name: 'Sweet', items: [
    { id: 'croissant', n: 'Butter croissant', p: '3.50', d: 'Flaky, baked this morning', k: ['butter croissant', 'plain croissant', 'croissant'], a: 'a butter croissant', pl: 'butter croissants' },
    { id: 'choc', n: 'Chocolate croissant', p: '4', d: 'Sweet: two sticks of dark chocolate inside', k: ['chocolate croissant', 'pain au chocolat'], a: 'a chocolate croissant', pl: 'chocolate croissants' },
    { id: 'cinnamon', n: 'Cinnamon roll', p: '4', d: 'Sweet: soft, with cream cheese icing', k: ['cinnamon roll', 'cinnamon bun', 'cinnamon'], a: 'a cinnamon roll', pl: 'cinnamon rolls' },
    { id: 'muffin', n: 'Blueberry muffin', p: '3', d: 'Sweet: fresh blueberries, sugar on top', k: ['blueberry muffin', 'muffin'], a: 'a blueberry muffin', pl: 'blueberry muffins' },
    { id: 'tart', n: 'Egg tart', p: '2.50', d: 'Sweet: a Chinatown favorite, custard in a small crust', k: ['egg tart', 'tart'], a: 'an egg tart', pl: 'egg tarts' },
    { id: 'cookie', n: 'Chocolate chip cookie', p: '2.50', d: 'Sweet: big, soft in the middle', k: ['chocolate chip cookie', 'cookie'], a: 'a chocolate chip cookie', pl: 'chocolate chip cookies' },
  ] },
  { id: 'savory', name: 'Savory and bread', items: [
    { id: 'hamcheese', n: 'Ham & cheese croissant', p: '5', d: 'Savory: ham and melted cheese inside', k: ['ham and cheese croissant', 'ham cheese croissant', 'ham and cheese', 'ham croissant', 'ham'], a: 'a ham and cheese croissant', pl: 'ham and cheese croissants' },
    { id: 'quiche', n: 'Spinach quiche', p: '5', d: 'Savory: a slice of egg pie with spinach and cheese', k: ['spinach quiche', 'quiche'], a: 'a slice of spinach quiche', pl: 'slices of spinach quiche' },
    { id: 'sourdough', n: 'Sourdough loaf', p: '7', d: 'Round, with a thick crust and a little tang', k: ['sourdough loaf', 'loaf of sourdough', 'sourdough bread', 'sourdough'], a: 'a sourdough loaf', pl: 'sourdough loaves', loaf: 1 },
    { id: 'baguette', n: 'Baguette', p: '4', d: 'Long and thin, crisp outside', k: ['baguette'], a: 'a baguette', pl: 'baguettes' },
    { id: 'wheat', n: 'Whole wheat loaf', p: '6', d: 'Made with whole grain flour and seeds', k: ['whole wheat loaf', 'whole wheat bread', 'wheat loaf', 'wheat bread', 'whole wheat'], a: 'a whole wheat loaf', pl: 'whole wheat loaves', loaf: 1 },
    { id: 'rolls', n: 'Dinner rolls', p: '5', d: 'A bag of six soft rolls', k: ['dinner roll', 'bag of rolls', 'roll'], a: 'a bag of dinner rolls', pl: 'bags of dinner rolls' },
    { id: 'white', n: 'Sliced white bread', p: '5', d: 'A soft sandwich loaf, already sliced', k: ['sliced white bread', 'white bread', 'white loaf', 'sandwich bread', 'sandwich loaf', 'toast'], a: 'a loaf of white bread', pl: 'loaves of white bread' },
  ] },
] };
const PLACES = [
  {
    id: 'info', name: 'Visitor Information', short: 'Info', color: '#1f9a80', street: 'info',
    est: 'Gold Rush town', story: "In 1848 about a thousand people lived in San Francisco. Then gold was found in the hills, and by the end of 1849 there were twenty-five thousand. Newcomers have been getting off boats and asking for directions ever since. Maya's first tip is free: bring a jacket, because summer here is fog season.",
    blurb: 'Start here. Maya shows you around.',
    intro: 'You just got off the boat. A woman in a black coat is standing next to the visitor kiosk. She looks friendly.',
    goals: [{ t: 'Say hello to Maya and get a map', f: 'met' }],
    extras: [{ t: 'Ask Maya about the ferry', f: 'busInfo' }],
    spots: [
      { id: 'maya', key: 'npc_maya', name: 'Maya', role: 'Island guide', intent: 'Say hi and ask for help', conv: 'hello', more: ['bus'], after: 'Maya waves. "Enjoy Main Street!"' },
      { id: 'board', key: 'obj_info', name: 'Map board', intent: 'Read the map', card: 'map' },
    ],
    convs: {
      hello: { who: 'Maya', set: ['met'], turns: [
        { say: 'Hi there! Welcome to Main Street. Is this your first time here?', goal: 'Say yes, it is your first time', answers: ["Yes, it's my first time.", "Yeah, it's my first time here.", 'Yes, I just got here.'], any: ['yes', 'yeah', 'yep', 'first time', 'just got here', 'just arrived', 'it is', 'hi', 'hello', 'hey', 'good morning', 'good afternoon', 'nice to meet you'], reply: 'Wonderful! You picked a good day.', note: '"Hi there" is a casual, friendly hello. You will hear it in shops all the time.' },
        { say: "I'm Maya. What's your name?", goal: 'Tell her your name', answers: ["I'm ___.", 'My name is ___.'], free: 'name', reply: 'Nice to meet you, {name}! How can I help you?' },
        { goal: 'Ask for a map', answers: ['Can I get a map?', 'Could I have a map, please?', 'Do you have a map?'], all: [['map']], reply: 'Sure thing. Here you go. Everything is around this square.', give: 'map' },
        { say: "Anything else you're looking for?", goal: 'Ask where you can get something to eat', answers: ['Where can I get something to eat?', 'Is there a good place to eat around here?', "Where's a good place for lunch?"], all: [['eat', 'food', 'lunch', 'restaurant', 'dinner', 'breakfast', 'hungry', 'bite', 'diner', 'cafe']], alts: [{ any: ['yes', 'yeah', 'yep', 'actually', 'one more'], part: true, reply: 'Sure. What do you need?' }], reply: 'Try the diner on the corner of Ferry Street. The burgers are great.' },
        { say: 'Have fun out there!', goal: 'Thank her and say goodbye', answers: ['Thanks for your help!', 'Thank you so much. Bye!', 'Thanks, have a good one!'], any: THANKS, alts: [{ any: ['bye', 'goodbye', 'see you', 'you too', 'will do', 'i will', 'ok', 'okay'] }], reply: 'Anytime! Come back if you get lost.', note: '"Have a good one" is a casual way to say "have a nice day".' },
      ] },
    },
    xconvs: {
      bus: { who: 'Maya', title: 'Ask about the ferry', set: ['busInfo'], turns: [
        { scene: 'You want to visit another island later.', goal: 'Ask where the ferry leaves from', answers: ["Where does the ferry leave from?", 'Excuse me, where is the ferry dock?', 'How do I get to the ferry?'], all: [['ferry', 'boat', 'dock']], reply: "From the dock at the end of Ferry Street. You can't miss it." },
        { say: 'Where are you headed?', goal: 'Say you want to see the next island', answers: ['I want to see the next island.', "I'm headed to the next island.", 'The next island.'], any: ['island'], reply: 'Good choice. The ferry goes there a few times a day.' },
        { goal: 'Ask if you can pay with a card', answers: ['Can I pay with a card?', 'Do they take cards?', 'Can I pay by card on the ferry?'], all: [['card', 'cards', 'credit', 'tap']], reply: 'Yes, just tap when you get on.' },
        { say: 'Anything else?', goal: 'Say no, and thank her', answers: ["No, that's it. Thanks!", "That's all, thank you.", 'Nope, thanks so much!'], any: THANKS, alts: [{ any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'im fine', 'im okay', 'thats it', 'thats all', 'nothing'] }], reply: 'Have a good trip!' },
      ] },
    },
    cards: { map: { title: 'Main Street', rows: [['Diner', 'chowder, burgers, lunch'], ['Marine Layer Coffee', 'coffee to go'], ['Pearl & Leaf', 'boba tea'], ['Starter & Crumb', 'fresh sourdough'], ['Post office', 'stamps, mail'], ['Newsstand', 'magazines, gum'], ['Fruit stand', 'picked today'], ['Bus stop', 'Route 12 downtown'], ['Park', 'benches, pond']], foot: 'You are here: Visitor Information' } },
  },
  {
    id: 'diner', name: 'Diner', short: 'Diner', color: '#1f6fd0', street: 'diner', inside: 'in_diner',
    est: 'Since 1954', story: "A corner diner since 1954. The first owner was a fisherman's daughter, and the menu still starts with the bay: clam chowder in a sourdough bowl, and cioppino, the fishermen's stew this city is known for. The cheeseburger and the homemade lemonade came later. So did the line at lunch.",
    blurb: 'Line up, order, sit down, pay.',
    intro: 'It is lunchtime and the diner is busy. You order at the counter or at the screen, then sit down. A server brings your food. First, find out where the line starts.',
    goals: [{ t: 'Find out where the line starts', f: 'lineKnown' }, { t: 'Order lunch', f: 'ordered' }, { t: 'Sit down and eat', f: 'ate' }, { t: 'Ask for the check and pay', f: 'paid' }],
    spots: [
      { id: 'sam', key: 'sam', name: 'Sam', role: 'Customer', intent: 'Check where the line starts', conv: 'line', after: 'Sam nods. "Get the cheeseburger!"' },
      { id: 'menu', key: 'menu', name: 'Menu', intent: 'Read the menu', card: 'menu' },
      { id: 'dana', key: 'cashier', name: 'Dana', role: 'Cashier', intent: 'Place an order', conv: 'order', need: ['lineKnown'], lock: 'Dana smiles. "The line starts back there, hon." Ask the man near the counter first.', hideIf: 'ordered', after: 'Dana is helping the next customer.' },
      { id: 'kiosk', key: 'kiosk', name: 'Order screen', intent: 'Order on the screen', pick: 'kiosk', hideIf: 'ordered' },
      { id: 'table', key: 'table', name: 'Table', intent: 'Sit down', need: ['ordered'], lock: 'Order first. Then you can sit down.', hideIf: 'seated', act: { text: 'You sit down at the round table. A few minutes later, Leo walks over with a plate.', set: ['seated'], then: 'meal' } },
      { id: 'leo', key: 'leo', name: 'Leo', role: 'Server', intent: 'Ask for the check', conv: 'check', need: ['ate'], lock: 'Leo is busy with another table. Order and eat first.', after: 'Leo waves. "Thanks for coming in!"' },
    ],
    convs: {
      line: { who: 'Sam', set: ['lineKnown'], turns: [
        { scene: 'A man is standing a few steps from the counter, looking at his phone.', goal: 'Get his attention and ask if this is the line', answers: ['Excuse me, is this the line?', 'Excuse me, are you in line?', 'Hi, is this the end of the line?'], all: [['line', 'queue', 'waiting']], reply: "Oh, yeah. I'm the end of it. You're right behind me.", note: 'In the U.S. people stand "in line". "Queue" is understood but sounds British.' },
        { say: 'First time here?', goal: 'Say yes, and ask what is good here', answers: ["Yeah. What's good here?", 'Yes, what do you recommend?', 'It is. What should I get?'], all: [['what', 'which', 'any'], ['good', 'recommend', 'should', 'best', 'favorite', 'get', 'order', 'try']], alts: [{ any: ['yes', 'yeah', 'yep', 'yup', 'it is', 'first time', 'first'], part: true, reply: 'Welcome! You picked a good place.' }, { any: ['no', 'nope', 'been here'], part: true, reply: 'Oh, a regular! Then you know the menu better than I do.' }], reply: "Get the cheeseburger. You can't go wrong." },
        { say: 'Oh, and the lemonade is homemade.', goal: 'Thank him for the tip', answers: ['Good to know, thanks!', 'Thanks for the tip!', 'Sounds great, thank you.'], any: [...THANKS, 'good to know', 'sounds good', 'sounds great'], alts: [{ any: ['ok', 'okay', 'great', 'nice', 'cool', 'good', 'awesome', 'perfect', 'i will', 'ill try'] }], reply: 'No problem. Enjoy!' },
      ] },
      order: { who: 'Dana', set: ['ordered'], end: 'Dana hands you a number. Now find a table.', turns: [
        { say: 'Hi! What can I get for you?', goal: 'Order anything on the menu', answers: ['Can I get a cheeseburger?', "I'd like the clam chowder, please.", "I'll have the turkey club."], take: 'order', menu: 'menu', reply: (v) => v.last.charAt(0).toUpperCase() + v.last.slice(1) + '. You got it.' },
        { say: 'Anything to drink?', goal: 'Order a drink, or say no thanks', answers: ['A lemonade, please.', 'Can I get an iced tea?', "No thanks, I'm good."], take: 'drink', menu: 'menu', any: ['no thank', 'no thanks', 'im good', 'im fine', 'nothing', 'thats it', 'thats all', 'no'], skipIf: (v) => v.drink, reply: (v) => v.last ? v.last.charAt(0).toUpperCase() + v.last.slice(1) + '. Good choice.' : 'No problem.' },
        { say: 'For here or to go?', goal: 'Say you will eat here', answers: ['For here, please.', 'For here.', "I'll eat here."], any: ['for here', 'eat here', 'eating here', 'stay', 'dine in', 'here'], alts: [{ any: ['to go', 'takeout', 'take out', 'take away', 'takeaway'], part: true, reply: "We can do that. But there's a free table by the window, if you'd like to stay.", then: ['ok', 'okay', 'sure', 'yes', 'yeah', 'ill stay', 'stay', 'fine', 'sounds good', 'why not'] }], reply: "Perfect. Grab any table and we'll bring it out.", give: 'number', note: '"To go" means you take the food with you. In the UK you would hear "take away".' },
      ] },
      meal: { who: 'Leo', set: ['ate'], end: 'Your plate is empty. When you are ready, ask Leo for the check.', turns: [
        { say: 'Here you go: {order}. Can I get you anything else?', goal: 'Ask for something small you need', answers: ['Could I get some ketchup?', 'Can I have some ketchup, please?', 'Some ketchup, please.'], all: [['ketchup', 'napkin', 'napkins', 'hot sauce', 'mustard', 'mayo', 'salt', 'pepper', 'fork', 'spoon', 'knife', 'straw', 'water', 'refill']], alts: [{ any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'im fine', 'im okay', 'thats it', 'thats all', 'nothing'], reply: 'All right. Enjoy!' }], reply: 'Sure, here you go. Enjoy!',
          dyn: (v) => v.fries ? { cue: 'Your fries need ketchup.' } : { cue: 'Your hands are messy, and there are no napkins on the table.', answers: ['Could I get some napkins?', 'Can I have a few napkins, please?', 'Some extra napkins, please.'], fr: ['Could I get some ___? | napkins | forks,menus,straws', 'Can I have a few ___, please? | napkins | forks,menus,straws', 'Some extra ___, please. | napkins | forks,menus,straws'] } },
        { scene: 'A few minutes later, Leo stops by your table again.', say: 'How is everything?', goal: 'Say the food is great', answers: ["It's great, thanks.", "Everything's delicious, thank you.", 'Really good, thanks!'], any: ['great', 'good', 'delicious', 'amazing', 'perfect', 'wonderful', 'tasty', 'love it', 'excellent', 'awesome', 'fine', 'nice', 'yummy', 'not bad', 'like it', 'fantastic', 'ok', 'okay'], reply: 'Glad to hear it.', note: 'Servers in the U.S. check on your table once or twice. A short, friendly answer is all they expect.' },
      ] },
      check: { who: 'Leo', set: ['paid'], turns: [
        { scene: 'You are done eating. Leo walks by.', goal: 'Ask for the check', answers: ['Could I get the check, please?', 'Can I have the check?', 'Check, please.'], all: [['check', 'bill']], reply: 'Of course. Here you go, no rush.', note: 'Americans say "check". At a sit-down restaurant, a tip of 18 to 20 percent is normal.' },
        { say: 'Are you paying with cash or card?', goal: 'Say you will pay by card', answers: ['Card, please.', "I'll pay by card.", 'Card.'], any: ['card', 'credit', 'debit'], alts: [{ any: ['cash'], reply: "Sounds good. I'll be right back with your change." }], reply: 'Great, you can tap right here.' },
        { say: 'Do you need a box for the leftovers?', goal: 'Say no thanks, you are all set', answers: ["No thanks, I'm all set.", "I'm good, thanks.", 'No, thank you.'], any: ['no thank', 'no thanks', 'im good', 'all set', 'im fine', 'im okay', 'im ok', 'no need', 'no'], alts: [{ any: ['yes', 'yeah', 'yep', 'sure', 'please', 'box'], reply: "Here's a box. Thanks for coming in. Have a good one!" }], reply: 'Thanks for coming in. Have a good one!', give: 'receipt' },
      ] },
    },
    picks: { kiosk: { title: 'Diner · Order here', menu: 'menu', set: ['ordered'], steps: [
      { q: 'What would you like?', o: ['Cheeseburger · $11', 'Clam chowder, bowl · $9', 'Turkey club · $12', 'Grilled chicken salad · $12'] },
      { q: 'Add a drink?', o: ['Lemonade · $4', 'Iced tea · $3', 'No, thanks'] },
      { q: 'For here or to go?', o: ['For here', 'To go'] },
    ], done: 'Order placed. Take a seat and we will bring it to you.' } },
    cards: { menu: DINER_MENU },
  },
  {
    id: 'coffee', name: 'Marine Layer Coffee', short: 'Coffee', color: '#12877c', street: 'coffee', inside: 'in_coffee',
    est: 'Since 2017', story: "San Francisco has roasted coffee for sale since 1850, and in the 1950s its Italian cafes filled up with poets. Jo opened Marine Layer in an old shoe repair shop and named it after the fog that rolls in off the ocean. They roast every Tuesday, and the whole block smells like it.",
    blurb: 'Order a drink your way.',
    intro: 'A small coffee shop. You order at the register, give your name, and wait at the pickup counter until they call it.',
    goals: [{ t: 'Order an iced latte', f: 'ordered' }, { t: 'Pick up your drink', f: 'picked' }],
    extras: [{ t: 'Ask if they still have bagels', f: 'bagel' }, { t: 'Get a sandwich warmed up', f: 'sandwich' }],
    spots: [
      { id: 'jo', key: 'staff', name: 'Jo', role: 'Barista', intent: 'Order a drink', conv: 'order', more: ['bagel', 'sandwich'], after: 'Jo is steaming milk. "Yours will be right up!"' },
      { id: 'board', key: 'board', name: 'Menu', intent: 'Read the menu', card: 'menu' },
      { id: 'pickup', key: 'counter', name: 'Pickup counter', intent: 'Pick up your drink', conv: 'pickup', need: ['ordered'], lock: 'Nothing here for you yet. Order first.', after: 'The counter is empty.' },
    ],
    convs: {
      order: { who: 'Jo', set: ['ordered'], end: 'Wait by the pickup counter on the right.', turns: [
        { say: "Hey, how's it going? What can I get started for you?", goal: 'Order a small iced latte', answers: ['Can I get a small iced latte?', "I'd like a small iced latte, please.", 'A small iced latte, please.'], all: [['iced'], ['latte']], alts: [{ any: ['latte'], part: true, reply: 'Sure. Hot or iced?', then: ['iced', 'ice', 'cold'] }, { any: ['good', 'fine', 'great', 'not bad', 'pretty good', 'doing well', 'hi', 'hello', 'hey'], part: true, reply: 'Glad to hear it. What can I get you?' }], reply: 'Small iced latte, sure.', note: '"How\'s it going?" is a greeting. Say "Good, thanks" or go straight to your order.' },
        { say: 'What kind of milk?', goal: 'Ask for oat milk', answers: ['Oat milk, please.', 'Can I do oat milk?', 'Oat, please.'], all: [['oat']], alts: [{ any: ['almond'], v: { milk: 'almond' } }, { any: ['whole', 'regular', 'normal', 'dairy', 'cow'], v: { milk: 'whole milk' } }, { any: ['skim', 'nonfat', 'non fat', 'fat free'], v: { milk: 'skim' } }], v: { milk: 'oat' }, reply: 'You got it.' },
        { say: 'Can I get a name for the order?', goal: 'Tell him your name', answers: ["It's ___.", '___.'], free: 'name', reply: 'Got it, {name}.' },
        { say: "That's five dollars. Tap whenever you're ready. Your drink will be at the pickup counter.", goal: 'Thank him', answers: ['Thanks!', 'Thank you.', 'Great, thanks.'], any: THANKS, alts: [{ any: ['ok', 'okay', 'sure', 'great', 'got it', 'perfect', 'sounds good'] }], reply: 'Thank you!' },
      ] },
      pickup: { who: 'Jo', set: ['picked'], turns: [
        { say: 'Small iced {milk} latte for {name}!', goal: 'Say that it is yours', answers: ["That's me, thanks!", "That's mine, thank you.", 'Right here, thanks!'], any: ['thats me', 'thats mine', 'right here', 'over here', 'mine', 'its me', 'me', 'here', 'yes', 'thank', 'thanks'], reply: 'Here you go.', give: 'latte' },
        { goal: 'Ask where the straws are', answers: ['Where are the straws?', 'Excuse me, where can I find a straw?', 'Do you have straws?'], all: [['straw', 'straws']], reply: 'Right behind you, next to the napkins. Have a good one!', note: 'You can answer "Have a good one" with "You too!"' },
      ] },
    },
    xconvs: {
      bagel: { who: 'Jo', title: 'Ask if they still have bagels', set: ['bagel'], turns: [
        { scene: 'It is three in the afternoon. The pastry case looks half empty.', goal: 'Ask if they still have bagels', answers: ['Do you still have bagels?', 'Are there any bagels left?', 'Do you guys still have bagels at this time?'], all: [['bagel', 'bagels']], reply: 'Sorry, we sold out around noon.', note: '"You guys" is a casual way to say "you" to a shop or a group.' },
        { say: 'We still have muffins and banana bread, though.', goal: 'Ask what kind of muffins they have', answers: ['What kind of muffins do you have?', 'What kinds of muffins?', 'Which muffins do you have?'], all: [['muffin', 'muffins'], ['what', 'which']], alts: [{ any: ['muffin', 'muffins'], reply: 'Sure. We have blueberry and lemon poppy seed.' }], reply: 'Blueberry and lemon poppy seed.' },
        { goal: 'Ask for a blueberry muffin', answers: ["I'll take a blueberry muffin.", 'Can I get a blueberry one?', 'A blueberry muffin, please.'], all: [['blueberry', 'lemon', 'poppy']], reply: "You got it. That's three fifty.", give: 'muffin' },
      ] },
      sandwich: { who: 'Jo', title: 'Get a sandwich warmed up', set: ['sandwich'], turns: [
        { say: 'Hi! What can I get for you?', goal: 'Ask for a turkey sandwich', answers: ['Can I get a turkey sandwich?', "I'll have the turkey sandwich, please.", 'One turkey sandwich, please.'], all: [['turkey'], ['sandwich']], reply: 'Sure.' },
        { say: 'Would you like that warmed up?', goal: 'Say yes, please', answers: ['Yes, please.', "That'd be great, thanks.", 'Sure, thank you.'], any: ['yes', 'sure', 'yeah', 'please', 'great'], alts: [{ any: ['no', 'nope', 'no thanks', 'no thank', 'its fine', 'im good', 'cold'], reply: 'No problem.' }], reply: 'It will take about a minute.', note: 'You can also ask for this yourself: "Could you heat this up?"' },
        { say: 'Anything to drink with that?', goal: 'Say no thanks, just the sandwich', answers: ['No thanks, just the sandwich.', "No, that's it.", "I'm good, thanks."], any: ['no thanks', 'no thank', 'just the sandwich', 'thats it', 'thats all', 'im good', 'nothing'], alts: [{ any: ['coffee', 'latte', 'americano', 'cappuccino', 'tea', 'water', 'juice', 'yes', 'yeah'], reply: "Sure. I'll bring it all over when it's ready." }], reply: "That's eight fifty. I'll bring it over when it's ready." },
      ] },
    },
    cards: { menu: { title: 'Coffee', rows: [['Drip coffee', '$3'], ['Americano', '$3.50'], ['Latte', '$4.50'], ['Cappuccino', '$4.50'], ['Iced latte', '$5']], foot: 'Sizes: small, medium, large. Milk: whole, skim, oat, almond.' } },
  },
  {
    id: 'boba', name: 'Pearl & Leaf', short: 'Boba', color: '#d83f7a', street: 'boba', inside: 'in_boba',
    est: 'Since 2016', story: "Boba tea came to California from Taiwan, and this city, home to the oldest Chinatown in North America, took to it fast. Mei's family ran a tea shop in Tainan for forty years. She cooks her grandmother's brown sugar syrup fresh every morning. The line is longest at three o'clock, when school gets out.",
    blurb: 'Sugar level, ice level, toppings.',
    intro: 'A boba tea shop. Every drink is made to order, so they ask how sweet you want it, how much ice, and which toppings.',
    goals: [{ t: 'Order a milk tea the way you like it', f: 'ordered' }],
    spots: [
      { id: 'mei', key: 'staff', name: 'Mei', role: 'Tea maker', intent: 'Order a milk tea', conv: 'order', after: 'Mei is shaking a drink. "See you next time!"' },
      { id: 'board', key: 'board', name: 'Menu', intent: 'Read the menu', card: 'menu' },
    ],
    convs: {
      order: { who: 'Mei', set: ['ordered'], turns: [
        { say: 'Hi! Welcome to Pearl & Leaf. What would you like?', goal: 'Order a brown sugar milk tea', answers: ['Can I get a brown sugar milk tea?', "I'll have a brown sugar milk tea, please.", 'One brown sugar milk tea, please.'], all: [['brown sugar'], ['tea']], alts: [{ any: ['taro'], reply: 'Taro milk tea. Great pick.' }, { any: ['jasmine', 'green tea'], reply: 'Jasmine green tea. Great pick.' }, { any: ['mango', 'slush'], reply: 'Mango slush. Great pick.' }, { any: ['milk tea', 'boba', 'bubble tea'], part: true, reply: 'Sure. Brown sugar or taro?', then: ['brown sugar', 'brown'] }], reply: 'Brown sugar milk tea. Great pick.' },
        { say: 'How sweet would you like it?', goal: 'Ask for half sweet', answers: ['Half sweet, please.', 'Fifty percent, please.', 'Half sugar, please.'], any: ['half', 'fifty', '50'], alts: [{ any: ['25', '75', '100', '0', 'zero', 'no sugar', 'full', 'regular', 'normal', 'less', 'quarter', 'not too sweet', 'little', 'twenty five', 'seventy five', 'hundred', 'extra'], reply: 'Got it.' }], reply: 'Half sweet.', note: 'Boba shops ask for a sugar level and an ice level. "Half sweet" and "fifty percent" mean the same thing.' },
        { say: 'And how much ice?', goal: 'Ask for less ice', answers: ['Less ice, please.', 'Light ice, please.', 'Just a little ice.'], any: ['less ice', 'light ice', 'little ice', 'easy on the ice', 'easy ice', 'less'], alts: [{ any: ['no ice', 'none', 'regular', 'normal', 'extra', 'more', 'lot', 'full'], reply: 'Got it.' }], reply: 'Less ice, got it.' },
        { say: 'Any toppings?', goal: 'Ask to add boba', answers: ['Boba, please.', 'Can I add boba?', 'Yes, with boba.'], any: ['boba', 'pearl', 'pearls', 'tapioca'], alts: [{ any: ['grass jelly', 'jelly', 'pudding'], reply: 'Good choice.' }, { any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'im fine', 'im okay', 'thats it', 'thats all', 'nothing'], reply: 'No toppings. Okay.' }], reply: 'With boba.' },
        { say: "That's six fifty. Do you have our stamp card?", goal: 'Say no, and ask to get one', answers: ['No, can I get one?', 'Not yet. Could I have one?', "No, I don't. Can I get one?"], all: [['no', 'not', 'dont', 'havent'], ['can i', 'could i', 'get one', 'have one', 'id like', 'sign up', 'please', 'may i']], alts: [{ any: ['no', 'nope', 'not yet', 'i dont', 'dont', 'what is', 'whats'], part: true, reply: "Would you like one? It's free.", then: ['yes', 'yeah', 'sure', 'ok', 'okay', 'please', 'why not'] }], reply: 'Of course! Buy nine drinks and the tenth is free.', give: 'stampcard' },
      ] },
    },
    cards: { menu: { title: 'Milk tea', rows: [['Brown sugar milk tea', '$6'], ['Taro milk tea', '$6'], ['Jasmine green tea', '$5'], ['Mango slush', '$6.50']], foot: 'Sugar: 0, 25, 50, 75, 100%. Ice: none, less, regular. Toppings: boba, grass jelly, pudding.' } },
  },
  {
    id: 'bakery', name: 'Starter & Crumb', short: 'Bakery', color: '#e0792a', street: 'bakery', inside: 'in_bakery',
    est: 'Since 1920', story: "A mom-and-pop shop that has been baking since 1920. Gold Rush miners carried sourdough starter with them, and the bacteria that give the local bread its tang are named after San Francisco. Otto is the fourth baker in his family to use this oven, and his starter has a name: Greta.",
    blurb: 'Buy something sweet and something savory.',
    shelf: 'case', intro: 'The bakery smells like warm bread. Every bread in the case has a little card with its name and price. Otto, the baker, is behind the counter.',
    goals: [{ t: 'Buy something sweet and something savory', f: 'bought' }],
    spots: [
      { id: 'otto', key: 'staff', name: 'Otto', role: 'Baker', intent: 'Buy something from the case', conv: 'buy', after: 'Otto is taking a tray out of the oven.' },
    ],
    convs: {
      buy: { who: 'Otto', set: ['bought'], turns: [
        { say: 'Good morning! What can I get you?', goal: 'Order something sweet from the case', answers: ['Can I get a cinnamon roll?', "I'll take two egg tarts, please.", 'One blueberry muffin, please.'], take: 'order', from: 'case', alts: [{ any: ['good morning', 'morning', 'hi', 'hello', 'hey'], part: true, reply: 'What can I get you today?' }], reply: (v) => v.last.charAt(0).toUpperCase() + v.last.slice(1) + '. Good choice.' },
        { say: 'Anything else? Something savory, maybe?', goal: 'Order something savory, or say no thanks', answers: ["I'll take a ham and cheese croissant, too.", 'A slice of spinach quiche, please.', 'And a sourdough loaf, please.'], take: 'add', from: 'case', any: ['no', 'nope', 'no thanks', 'no thank you', 'thats all', 'thats it', 'im good', 'nothing else'], reply: (v) => v.last ? v.last.charAt(0).toUpperCase() + v.last.slice(1) + ', sure.' : 'No problem.' },
        { say: 'Would you like the loaf sliced?', goal: 'Say yes, please', answers: ['Yes, please.', "Sure, that'd be great.", 'Yes, sliced, please.'], any: ['yes', 'sure', 'yeah', 'please', 'that would be great', 'thatd be great', 'sliced'], skipIf: (v) => !v.items.some((i) => i.loaf), alts: [{ any: ['no', 'nope', 'no thanks', 'no thank', 'whole', 'its fine'], reply: "No problem. I'll leave it whole." }], reply: 'Coming right up.' },
        { say: 'Anything else?', goal: 'Say that is all', answers: ["That's all, thanks.", "That's it, thank you.", "No, that's everything."], take: 'add', from: 'case', any: ['thats all', 'thats it', 'thats everything', 'no thanks', 'no thank you', 'nothing else', 'im good', 'all set', 'no', 'nope'], reply: (v) => (v.last ? v.last.charAt(0).toUpperCase() + v.last.slice(1) + ', sure. ' : '') + 'That comes to ' + money(v.total) + '. Enjoy!', give: 'bread' },
      ] },
      cake: { who: 'Otto', title: 'Order a birthday cake for Saturday', set: ['cake'], end: 'Your cake is ordered. Pick it up on Saturday morning.', turns: [
        { scene: "Your friend Mia's birthday is on Saturday.", say: 'Hi there! What can I do for you?', cue: 'You need a birthday cake for Saturday.', goal: 'Say you want to order a birthday cake', answers: ["I'd like to order a birthday cake.", 'Can I order a cake for Saturday?', 'I need a birthday cake for Saturday.'], all: [['cake']], alts: [{ any: ['hi', 'hello', 'hey', 'good morning'], part: true, reply: 'What can I do for you today?' }], reply: 'Sure! We make chocolate, vanilla and lemon. Which flavor would you like?' },
        { cue: 'Mia loves chocolate.', goal: 'Choose chocolate', answers: ['Chocolate, please.', "I'll go with chocolate.", 'Chocolate sounds good.'], all: [['chocolate']], alts: [{ any: ['vanilla'], reply: 'Vanilla, good choice. How many people is it for?' }, { any: ['lemon'], reply: 'Lemon, good choice. How many people is it for?' }], reply: 'Chocolate, good choice. How many people is it for?', note: '"I\'ll go with ..." is a natural way to say which one you choose.' },
        { cue: 'About ten people are coming.', goal: 'Say it is for ten people', answers: ["It's for ten people.", 'About ten.', 'Ten people.'], any: ['ten', '10'], alts: [{ any: ['five', 'six', 'eight', 'twelve', 'fifteen', 'twenty', 'people', '5', '6', '8', '12', '15', '20'], reply: 'Okay, a medium cake should be enough. Would you like a message on it?' }], reply: 'Ten people, so a medium cake. Would you like a message on it?' },
        { cue: 'You want it to say "Happy Birthday, Mia".', goal: 'Ask him to write "Happy Birthday, Mia"', answers: ['Yes. "Happy Birthday, Mia", please.', 'Could you write "Happy Birthday, Mia"?', 'Yes, please write "Happy Birthday, Mia" on it.'], all: [['happy birthday', 'birthday']], alts: [{ any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'im fine', 'thats it', 'thats all', 'nothing'], reply: 'No message, got it. When would you like to pick it up?' }, { any: ['yes', 'yeah', 'sure', 'please'], part: true, reply: 'Sure. What should it say?' }], reply: '"Happy Birthday, Mia". Got it. When would you like to pick it up?' },
        { cue: 'The party is on Saturday afternoon, so the morning is best.', goal: 'Say Saturday morning', answers: ['Saturday morning, please.', 'Can I pick it up on Saturday morning?', 'On Saturday, around ten.'], all: [['saturday']], reply: "Saturday morning works. That's forty-five dollars. You can pay when you pick it up.", note: 'To "pick up" an order is to come and get it. "Pickup" is also the place or the time.' },
        { say: 'Can I get a name for the order?', cue: 'He needs a name to write on the box.', goal: 'Tell him your name', answers: ["It's ___.", 'My name is ___.'], free: 'name', reply: 'Thanks, {name}. See you Saturday!' },
      ] },
      nuts: { who: 'Otto', title: 'Ask what is in it', set: ['nuts'], turns: [
        { scene: 'You cannot eat nuts. The muffins look good.', say: 'Hi! What can I get you?', cue: 'You need to check before you buy one.', goal: 'Ask if the muffins have nuts', answers: ['Does the blueberry muffin have nuts in it?', 'Are there nuts in the muffins?', 'Do the muffins have nuts?'], all: [['nut', 'nuts']], alts: [{ any: ['hi', 'hello', 'hey'], part: true, reply: 'What can I get you today?' }], reply: 'No nuts in the muffins. But the cinnamon rolls have walnuts on top.', note: '"Does it have ... in it?" is the simplest way to ask about what is in food.' },
        { say: 'Do you have an allergy?', cue: 'You are allergic to nuts.', goal: 'Say you are allergic to nuts', answers: ["Yes, I'm allergic to nuts.", 'Yes, I have a nut allergy.', "Yes. I can't eat nuts."], any: ['allergic', 'allergy', 'cant eat', 'cannot eat', 'yes', 'yeah', 'yep'], reply: "Thanks for telling me. I'll use clean tongs and a new bag." },
        { cue: 'You also wonder what the egg tart is made of.', goal: 'Ask what is in the egg tart', answers: ["What's in the egg tart?", 'What is the egg tart made of?', 'What does the egg tart have in it?'], all: [['egg tart', 'tart'], ['what', 'whats']], reply: 'Eggs, milk, sugar and a butter crust. No nuts.' },
        { say: 'So, what would you like?', cue: 'The muffin and the egg tart are both safe. Pick what you like.', goal: 'Order something without nuts', answers: ["I'll take an egg tart, please.", 'Can I get a blueberry muffin?', 'Two egg tarts, please.'], take: 'order', from: 'case', reply: (v) => v.last.charAt(0).toUpperCase() + v.last.slice(1) + '. Coming right up.' },
      ] },
      soldout: { who: 'Otto', title: 'They are sold out', set: ['soldout'], turns: [
        { scene: 'It is late afternoon. Some trays in the case are empty.', say: 'Hi! What can I get you?', cue: 'You came for a sourdough loaf.', goal: 'Ask for a sourdough loaf', answers: ['Can I get a sourdough loaf?', "I'd like a sourdough loaf, please.", 'One sourdough loaf, please.'], all: [['sourdough']], reply: "I'm sorry, we just sold the last one." },
        { cue: 'You wonder if more is coming today.', goal: 'Ask if there will be more today', answers: ['Will you have more today?', 'Are you making any more today?', 'When will you have more?'], all: [['more']], any: ['another batch', 'later today', 'any left'], reply: "Not today, I'm afraid. The next batch comes out tomorrow at seven.", note: '"I\'m afraid" is a polite way to give bad news. It does not mean the person is scared.' },
        { say: 'I do have whole wheat and baguettes left.', cue: 'A baguette will do for tonight.', goal: 'Take a baguette', answers: ["I'll take a baguette, then.", 'A baguette is fine.', 'Okay, one baguette, please.'], all: [['baguette']], alts: [{ any: ['wheat'], reply: 'One whole wheat loaf. Here you go.' }, { any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'im fine', 'thats it', 'thats all', 'nothing'], reply: 'No problem.' }], reply: 'One baguette. Here you go.' },
        { cue: "You want tomorrow's sourdough, and you don't want to miss it again.", goal: 'Ask him to save you a loaf for tomorrow', answers: ['Can you save me a loaf for tomorrow?', 'Could you hold one for me tomorrow?', 'Can I reserve a sourdough for tomorrow?'], all: [['save', 'hold', 'reserve', 'keep', 'set aside', 'put aside']], reply: "Sure. I'll put your name on one. Come by any time after seven.", note: '"Save me one" and "hold one for me" both mean: keep it so nobody else buys it.' },
        { say: "That's four dollars for the baguette.", cue: 'He is doing you a favor.', goal: 'Thank him', answers: ['Thanks, I appreciate it.', 'Thank you so much. See you tomorrow!', 'Great, thanks a lot.'], any: THANKS, alts: [{ any: ['ok', 'okay', 'sure', 'here you go', 'see you'] }], reply: 'See you tomorrow!' },
      ] },
      box: { who: 'Otto', title: 'Ask for a box', set: ['box'], turns: [
        { scene: "You are bringing pastries to a friend's house.", say: 'Hi! What can I get you?', cue: 'You want a few pastries to share. Pick any.', goal: 'Order a few pastries', answers: ['Can I get six egg tarts?', "I'd like four croissants and two cinnamon rolls.", 'Half a dozen cookies, please.'], take: 'order', from: 'case', reply: (v) => v.last.charAt(0).toUpperCase() + v.last.slice(1) + '. Sure.' },
        { say: 'Do you need a bag?', cue: 'A bag would crush them. A box is better.', goal: 'Ask for a box instead', answers: ['Could I get a box instead?', 'Can you put them in a box?', 'A box, please.'], all: [['box']], alts: [{ any: ['yes', 'yeah', 'sure', 'bag', 'please'], reply: 'Here you go, one bag.' }], reply: 'Of course. One box.', note: '"Instead" means in place of the other thing: a box, not a bag.' },
        { cue: 'It is a gift. A ribbon would be nice.', goal: 'Ask for a ribbon', answers: ['Could you tie it with a ribbon?', 'Can I get a ribbon on it?', 'Could you add a ribbon, please?'], all: [['ribbon', 'bow', 'gift wrap', 'wrap', 'wrapped']], reply: "Sure. I'll tie it with a red ribbon." },
        { say: 'Would you like a receipt?', cue: "You don't need the receipt.", goal: 'Say no, thanks', answers: ["No thanks, I'm good.", 'No, thank you.', "I don't need one, thanks."], any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'dont need', 'its fine'], alts: [{ any: ['yes', 'yeah', 'sure', 'please'], reply: (v) => "Here's your receipt. That comes to " + money(v.total) + '. Enjoy!' }], reply: (v) => 'No problem. That comes to ' + money(v.total) + '. Enjoy!' },
      ] },
    },
    cards: { case: BAKERY_CASE },
  },
  {
    id: 'post', name: 'Post Office', short: 'Post', color: '#1f3f8a', street: 'post', inside: 'in_post',
    est: 'After 1906', story: "After the 1906 earthquake and fire, the city's post office took letters with no stamps at all, written on whatever people could find. One was written on a shirt collar, and it was delivered. Pat has worked this counter for twenty-two years and still likes a letter with a good story.",
    blurb: 'Send a postcard home.',
    intro: 'You wrote a postcard to a friend in Taiwan. Pat, the clerk, is at the counter. You need a stamp, and you want to know when it will arrive.',
    goals: [{ t: 'Mail your postcard', f: 'mailed' }],
    spots: [
      { id: 'pat', key: 'staff', name: 'Pat', role: 'Clerk', intent: 'Mail a postcard', conv: 'mail', after: 'Pat is weighing a box.' },
      { id: 'board', key: 'board', name: 'Prices', intent: 'Read the prices', card: 'rates' },
      { id: 'box', key: 'prop', name: 'Mailbox', intent: 'Look at the mailbox', card: 'box' },
    ],
    convs: {
      mail: { who: 'Pat', set: ['mailed'], end: 'You drop the postcard in the blue box.', turns: [
        { say: 'Next, please! How can I help you?', goal: 'Say you want to send a postcard to Taiwan', answers: ["I'd like to send this postcard to Taiwan.", 'I need to mail a postcard to Taiwan.', 'Can I send this postcard to Taiwan?'], all: [['send', 'mail', 'post'], ['taiwan']], reply: 'Sure. An international postcard needs one global stamp. A dollar seventy.', note: 'In the U.S. you "mail" a letter. "Post" is British.' },
        { goal: 'Ask how long it will take', answers: ['How long will it take?', 'How long does it take to get there?', 'When will it arrive?'], any: ['how long', 'when will', 'how many days', 'when does', 'how soon'], reply: 'About seven to ten days.' },
        { say: 'Do you need anything else?', goal: 'Ask for three stamps', answers: ['Can I get three stamps?', 'Three stamps, please.', "I'd like three stamps."], all: [['three', '3'], ['stamp', 'stamps']], alts: [{ any: ['stamp', 'stamps'], reply: 'Here you go.' }, { any: ['no', 'nope', 'no thanks', 'no thank', 'im good', 'im fine', 'im okay', 'thats it', 'thats all', 'nothing'], reply: 'All right.', give: false }], reply: 'Three global stamps. That comes to five ten.', give: 'stamps' },
        { say: 'You can drop the postcard in the blue box by the door.', goal: 'Say you understand, and thank her', answers: ['Got it, thank you!', 'Okay, thanks so much.', 'Will do. Thanks!'], any: [...THANKS, 'got it', 'will do', 'okay', 'ok'], reply: 'Have a nice day!' },
      ] },
    },
    cards: { rates: { title: 'Mail it', rows: [['Postcard stamp, U.S.', '$0.61'], ['Postcard stamp, international', '$1.70'], ['Book of 20 stamps', '$15'], ['Small box, 2 to 3 days', '$10']], foot: 'Tracking is included on boxes.' }, box: { title: 'Mailbox', rows: [['Letters and postcards', 'here'], ['Pickup time', '5:00 p.m.'], ['Boxes', 'at the counter']], foot: 'Mail dropped after 5:00 p.m. goes out the next day.' } },
  },
  {
    id: 'news', name: 'Newsstand', short: 'News', color: '#2a4a3e', street: 'news',
    est: 'Since 1962', story: "Gus's father started selling newspapers from this green stand in 1962. Gus has opened it at 5:30 every morning since he was nineteen. He will tell you the weather, last night's score, and which magazine you actually want.",
    blurb: 'Browse, ask prices, get change.',
    intro: 'A green newsstand with rows of magazines. Gus runs it. You want a magazine and some gum, and you only have a twenty-dollar bill.',
    goals: [{ t: 'Buy a magazine and gum from Gus', f: 'bought' }],
    spots: [
      { id: 'gus', key: 'npc_gus', name: 'Gus', role: 'Newsstand owner', intent: 'Browse and buy something', conv: 'buy', after: 'Gus is reading the paper. "See you tomorrow!"' },
      { id: 'rack', key: 'obj_news', name: 'Magazines', intent: 'Look at the magazines', card: 'rack' },
    ],
    convs: {
      buy: { who: 'Gus', set: ['bought'], turns: [
        { say: 'Morning! Looking for anything in particular?', goal: 'Say you are just looking', answers: ['Just looking, thanks.', "I'm just browsing, thanks.", 'Not really, just looking around.'], any: ['just looking', 'just browsing', 'looking around', 'browsing', 'having a look', 'not really'], reply: 'Take your time.', note: '"Just looking" is the polite way to say you do not need help yet.' },
        { scene: 'You pick up a travel magazine.', goal: 'Ask how much the magazine is', answers: ['How much is this magazine?', 'How much for this one?', "What's the price of this magazine?"], any: ['how much', 'price', 'cost'], reply: "That one's six dollars." },
        { say: 'Anything else?', goal: 'Ask if he has gum', answers: ['Do you have any gum?', 'Do you sell gum?', 'Got any gum?'], all: [['gum']], reply: 'Sure do. Mint or cinnamon?' },
        { goal: 'Choose mint', answers: ['Mint, please.', "I'll take the mint.", 'Mint.'], any: ['mint'], reply: 'Seven fifty all together.' },
        { scene: 'You only have a twenty-dollar bill.', goal: 'Ask if he can give change for a twenty', answers: ['Can you break a twenty?', 'Do you have change for a twenty?', 'Sorry, I only have a twenty.'], all: [['twenty', '20']], reply: "No problem. Here's twelve fifty back. Have a good one!", give: 'magazine', note: '"Break a twenty" means give smaller bills and coins for a $20 bill.' },
      ] },
    },
    cards: { rack: { title: 'Newsstand', rows: [['Daily newspaper', '$2'], ['Travel magazine', '$6'], ['Cooking magazine', '$5'], ['Gum, mint or cinnamon', '$1.50'], ['Bottle of water', '$2']], foot: 'Cash or card.' } },
  },
  {
    id: 'fruit', name: 'Fruit Stand', short: 'Fruit', color: '#d8452a', street: 'fruit',
    est: 'Family orchard', story: "Lena's family has an orchard twenty minutes up the hill. She drives down before sunrise with whatever was ripe that morning: peaches in summer, apples and pears in the fall. Nothing on the table is more than a day off the tree, and she always lets you taste first.",
    blurb: 'Buy fruit by the pound.',
    intro: 'A fruit stand under a striped roof. Lena picked everything this morning. Fruit here is sold by weight, in pounds.',
    goals: [{ t: 'Buy two pounds of peaches', f: 'bought' }],
    spots: [
      { id: 'lena', key: 'npc_lena', name: 'Lena', role: 'Fruit seller', intent: 'Ask about the peaches', conv: 'buy', after: 'Lena is stacking apples. "Enjoy the peaches!"' },
      { id: 'crates', key: 'obj_fruit', name: 'Price signs', intent: 'Read the prices', card: 'prices' },
    ],
    convs: {
      buy: { who: 'Lena', set: ['bought'], turns: [
        { say: 'Hi! Everything was picked this morning.', goal: 'Ask how much the peaches are', answers: ['How much are the peaches?', 'How much for the peaches?', 'What do the peaches cost?'], all: [['how much', 'cost', 'price'], ['peach', 'peaches']], reply: 'Three dollars a pound.', note: 'Fruit is sold by the pound (lb). One pound is about 450 grams.' },
        { goal: 'Ask if they are ripe', answers: ['Are they ripe?', 'Are these ripe?', 'Are they ready to eat?'], any: ['ripe', 'ready to eat', 'sweet'], reply: 'Ripe and sweet. Here, try a slice.' },
        { say: 'Good, right?', goal: 'Agree, and ask for two pounds', answers: ["So good! I'll take two pounds.", 'Delicious. Can I get two pounds?', 'Really sweet. Two pounds, please.'], all: [['two', '2'], ['pound', 'pounds', 'lbs', 'lb']], reply: 'Two pounds of peaches. Need a bag?' },
        { goal: 'Say you have your own bag', answers: ['No thanks, I have my own.', 'I brought my own bag, thanks.', "No, I've got a bag."], any: ['my own', 'have a bag', 'got a bag', 'brought', 'have one', 'got one', 'no thanks', 'no thank you'], reply: "Love it. That's six dollars.", give: 'peaches' },
      ] },
    },
    cards: { prices: { title: 'Picked today', rows: [['Peaches', '$3 / lb'], ['Apples', '$2 / lb'], ['Pears', '$2.50 / lb'], ['Lemons', '3 for $2']], foot: 'lb = pound, about 450 grams.' } },
  },
  {
    id: 'bus', name: 'Bus Stop', short: 'Bus', color: '#2a5fb0', street: 'bus',
    est: 'Route 12', story: "Route 12 has run from this stop to downtown since the old streetcar tracks were pulled up in 1949. The bus comes every fifteen minutes, more or less. Locals say the best conversations on Main Street happen right here, while waiting.",
    blurb: 'Ask a stranger about the bus.',
    intro: 'A man is waiting at the bus stop. You want to go downtown, but you are not sure this is the right bus.',
    goals: [{ t: 'Find out about the bus to downtown', f: 'asked' }],
    spots: [
      { id: 'ben', key: 'npc_ben', name: 'Ben', role: 'Waiting for the bus', intent: 'Ask about the bus', conv: 'ask', after: 'Ben is looking down the road for the bus.' },
      { id: 'sign', key: 'obj_bussign', name: 'Bus sign', intent: 'Read the timetable', card: 'times' },
    ],
    convs: {
      ask: { who: 'Ben', set: ['asked'], turns: [
        { scene: 'A man in a blue shirt is waiting by the shelter.', goal: 'Ask if this bus goes downtown', answers: ['Excuse me, does this bus go downtown?', 'Hi, is this the bus to downtown?', 'Does the 12 go downtown?'], all: [['downtown']], reply: 'Yep, the 12 goes straight downtown.' },
        { goal: 'Ask how often it comes', answers: ['How often does it come?', 'How often does the bus run?', "When's the next one?"], any: ['how often', 'how frequent', 'next one', 'next bus', 'when does', 'what time', 'whens'], reply: "Every fifteen minutes. The next one's in about five." },
        { goal: 'Ask how much the fare is', answers: ['How much is the fare?', 'How much does it cost?', 'How much is a ticket?'], any: ['how much', 'fare', 'cost', 'price'], reply: 'Two fifty. You need exact change, or you can tap your card.', note: '"Exact change" means the driver cannot give you money back.' },
        { say: 'Here it comes. After you.', goal: 'Thank him', answers: ['Thanks so much!', 'Thank you, have a good day!', 'Thanks for your help.'], any: THANKS, reply: 'You bet. Take care!' },
      ] },
    },
    cards: { times: { title: 'Route 12 · Downtown', rows: [['Weekdays', 'every 15 minutes'], ['Weekends', 'every 30 minutes'], ['First bus', '6:00 a.m.'], ['Last bus', '11:30 p.m.'], ['Fare', '$2.50']], foot: 'Exact change or tap your card.' } },
  },
  {
    id: 'park', name: 'Park', short: 'Park', color: '#3f8a3a', street: 'park',
    est: 'Since 1934', story: "The town planted these linden trees in 1934, one for each family on Main Street. The pond came later, by accident, when a water pipe broke and nobody wanted to fix it. Walter has taken his morning walk here for thirty years.",
    blurb: 'Small talk with a neighbor.',
    intro: 'A quiet park with a pond. A man in a hat is standing by the water. He smiles when he sees you. This is a good moment for small talk.',
    goals: [{ t: 'Chat with Walter', f: 'chatted' }],
    spots: [
      { id: 'walter', key: 'npc_walter', name: 'Walter', role: 'Neighbor', intent: 'Make small talk', conv: 'chat', after: 'Walter tips his hat.' },
      { id: 'sign', key: 'park', name: 'Park sign', intent: 'Read the park rules', card: 'rules' },
    ],
    convs: {
      chat: { who: 'Walter', set: ['chatted'], turns: [
        { say: "Beautiful day, isn't it?", goal: 'Agree with him', answers: ['It really is.', "Yeah, it's gorgeous.", 'It is! Perfect weather.'], any: ['it is', 'it really is', 'gorgeous', 'beautiful', 'lovely', 'perfect', 'sure is', 'yeah', 'yes', 'so nice', 'really nice', 'great'], reply: 'Days like this, I come down here every morning.', note: 'Talking about the weather is an easy way to start. You only need to agree.' },
        { say: "I don't think we've met. I'm Walter. I live just up the street.", goal: 'Introduce yourself and say you just moved here', answers: ["I'm {name}. I just moved here.", "Nice to meet you, Walter. I'm new here.", "I'm {name}. I'm new in town."], any: ['just moved', 'new here', 'new in town', 'im new', 'just got here', 'just arrived', 'moved here'], reply: 'Well, welcome to the neighborhood!' },
        { say: 'How do you like it so far?', goal: 'Say you like it and people are friendly', answers: ["I love it. Everyone's so friendly.", 'I really like it. People are very nice.', "It's great so far. Everyone is friendly."], any: ['love it', 'like it', 'its great', 'its nice', 'really nice', 'friendly', 'so far so good', 'enjoying'], reply: 'That it is. Good people around here.' },
        { say: 'Well, I should get going. It was nice meeting you.', goal: 'Say goodbye warmly', answers: ['Nice meeting you too. See you around!', 'You too, Walter. Take care!', 'Nice to meet you too!'], any: ['you too', 'meeting you', 'meet you', 'see you', 'take care', 'bye'], reply: 'See you around!', note: 'Say "Nice to meet you" at hello and "Nice meeting you" at goodbye.' },
      ] },
    },
    cards: { rules: { title: 'Main Street Park', rows: [['Dogs', 'on a leash'], ['Pond', 'no swimming'], ['Hours', 'sunrise to dusk']], foot: 'Please keep the park clean.' } },
  },
];

// extra dialogues live beside the main ones
for (const p of PLACES) { Object.assign(p.convs, p.xconvs || {}); p.extras = p.extras || []; }

// things people hand you. They go into the bag.
const ITEMS = {
  map: { name: 'Island map', icon: '🗺️', from: 'Maya, Visitor Information', pic: true },
  number: { name: 'Order number 14', icon: '🔢', from: 'Diner' },
  receipt: { name: 'Diner receipt', icon: '🧾', from: 'Diner' },
  latte: { name: 'Iced oat latte', icon: '🥤', from: 'Marine Layer Coffee' },
  muffin: { name: 'Blueberry muffin', icon: '🧁', from: 'Marine Layer Coffee' },
  stampcard: { name: 'Stamp card', icon: '🎟️', from: 'Pearl & Leaf' },
  bread: { name: 'Bag from the bakery', icon: '🥖', from: 'Starter & Crumb' },
  stamps: { name: 'Three global stamps', icon: '✉️', from: 'Post Office' },
  magazine: { name: 'Travel magazine and gum', icon: '📰', from: 'Newsstand' },
  peaches: { name: 'Two pounds of peaches', icon: '🍑', from: 'Fruit Stand' },
};
// the welcome you get at Visitor Information the first time you land
const TOUR = [
  { kick: 'Welcome', title: 'Main Street', text: 'Main Street is a made-up corner of San Francisco, at the edge of the bay. The city around it is real. In 1848 it had about a thousand people. Gold was found, and a year later it had twenty-five thousand. It burned in 1906 and was built again in painted wood. The ferry at the end of Ferry Street is how you will reach the other islands.' },
  { kick: 'Your first task', title: 'Meet Maya', text: 'Maya is the island guide, and she is standing right by this booth. Say hello, tell her your name, and get a map. After that, every door on Main Street is open to you.' },
];

// the situation shown above the answer box: what you need or feel, never the sentence itself. The full task only appears as a hint.
const CUES = {
  'info.hello': ['You have never been here before.', 'She wants to know what to call you.', "You don't know your way around yet, and she has maps.", "You're hungry and want lunch.", "She was a big help, and you're leaving."],
  'info.bus': ["You don't know where the ferry leaves from.", 'Your plan is to visit the next island.', 'You have no cash, only a card.', "That's everything you needed. She helped a lot."],
  'diner.line': ["You can't tell if he is waiting in line.", "It's your first time, and you don't know what to order.", 'That was a useful tip.'],
  'diner.order': ["You're hungry. Order whatever looks good on the menu.", "You could use a drink too. Sam said the lemonade is homemade.", 'You plan to eat here, not take it with you.'],
  'diner.meal': ['Your fries need ketchup.', 'The food is delicious.'],
  'diner.check': ["You're ready to pay.", 'You have no cash, only a card.', "You don't need a box. You have everything."],
  'coffee.order': ["It's hot out. You feel like a small iced latte.", "You don't drink dairy. You like oat milk.", 'He needs a name to call out.', "You've paid, and he was friendly."],
  'coffee.pickup': ["That's your drink he just called.", "Your iced drink needs a straw, and you don't see any."],
  'coffee.bagel': ["You'd love a bagel, but it's late in the day.", 'Muffins sound fine. You wonder which flavors.', 'Blueberry sounds good.'],
  'coffee.sandwich': ["You're hungry, and the turkey sandwich looks good.", 'A warm sandwich sounds better than a cold one.', 'You only want the sandwich, nothing to drink.'],
  'boba.order': ['You feel like a brown sugar milk tea.', "You don't like it too sweet. Half is enough.", 'You only want a little ice.', 'You love the chewy boba pearls.', "You don't have a stamp card yet, but you'd like one."],
  'bakery.buy': ['You feel like something sweet. Pick one from the case.', 'You also want something savory for lunch.', 'Sliced bread is easier for toast.', 'You have everything you need.'],
  'post.mail': ["You're holding a postcard for a friend in Taiwan.", 'You wonder when your friend will get it.', "You'll write more postcards. Three stamps should do.", 'Now you know where the postcard goes.'],
  'news.buy': ["You're only browsing for now.", 'The travel magazine has no price on it.', "You'd like some gum too.", 'You prefer mint.', 'All you have is a twenty-dollar bill.'],
  'fruit.buy': ["The peaches look good, but you don't see a price.", 'You want to eat them today, so they need to be ripe.', "It's delicious. Two pounds would be perfect.", 'You brought your own bag.'],
  'bus.ask': ["You're going downtown, and you're not sure this is the right bus.", "You wonder how long you'll wait between buses.", "You don't know what a ride costs.", 'He was helpful, and the bus is here.'],
  'park.chat': ['The weather really is lovely today.', 'He told you his name. You just moved here.', 'You like it here, and everyone has been friendly.', "He's leaving. It was nice to meet him."],
};
for (const p of PLACES) for (const id in p.convs) p.convs[id].turns.forEach((t, i) => { t.cue = (CUES[p.id + '.' + id] || [])[i] || t.cue || ''; });

// ---- stashed for now: newsstand, fruit stand, bus stop, park. Their scripts stay in this file; delete this block to bring them back.
const STASHED = ['news', 'fruit', 'bus', 'park'];
const STASH = PLACES.filter((p) => STASHED.includes(p.id));
for (const p of STASH) PLACES.splice(PLACES.indexOf(p), 1);
{ const m = PLACES.find((p) => p.id === 'info').cards.map; m.rows = m.rows.filter((r) => !/Newsstand|Fruit stand|Bus stop|Park/.test(r[0])); }

// ---------- the conversations offered in each place: title, one-line situation, what must come first ----------
const SCENES = {
  info: { hello: { t: 'Say hi and get a map', s: 'You just got off the boat. Maya is at the kiosk.' }, bus: { t: 'Ask about the ferry', s: 'You want to visit another island later.' },
    soon: ['Ask how to get to the post office', 'Ask what there is to do today', 'Ask someone to take your photo'] },
  diner: { line: { t: 'Find the end of the line', s: 'It is lunchtime and the diner is busy.' }, order: { t: 'Order lunch', s: 'Order anything on the menu from Dana.', need: ['lineKnown'] }, meal: { t: 'When the food arrives', s: 'You sit down, and Leo brings your plate.', need: ['ordered'], pre: ['seated'] }, check: { t: 'Pay the check', s: 'You are done eating.', need: ['ate'] },
    soon: ['Ask for a table for two', 'Your order is wrong', 'Order dessert and coffee', 'Ask about an allergy', 'Get your food to go'] },
  coffee: { order: { t: 'Order a drink', s: 'Order at the register and give your name.' }, pickup: { t: 'Pick up your drink', s: 'Jo calls your name.', need: ['ordered'] }, bagel: { t: 'Ask if they still have bagels', s: 'It is three in the afternoon.' }, sandwich: { t: 'Get a sandwich warmed up', s: 'You are hungry, not thirsty.' },
    soon: ['They made the wrong drink', 'Ask for the Wi-Fi password', 'Order for a friend too', 'Ask what they recommend'] },
  boba: { order: { t: 'Order a milk tea your way', s: 'Choose the drink, sugar, ice and toppings.' },
    soon: ['Ask what is popular', 'Change your order', 'Your drink is too sweet', 'Use your stamp card'] },
  bakery: { buy: { t: 'Buy something sweet and something savory', s: 'Everything in the case has a price card.' }, cake: { t: 'Order a birthday cake for Saturday', s: "Your friend Mia's birthday is coming." }, nuts: { t: 'Ask what is in it', s: 'You cannot eat nuts.' }, soldout: { t: 'They are sold out', s: 'It is late afternoon, and trays are empty.' }, box: { t: 'Ask for a box', s: "You are bringing pastries to a friend's house." } },
  post: { mail: { t: 'Mail a postcard', s: 'You wrote a postcard to a friend in Taiwan.' },
    soon: ['Send a package home', 'Pick up a package', 'Buy a box and tape', 'Ask about a lost package'] },
};

// ---------- sentence frames for each turn: "sentence with ___ | the word | three wrong choices" ----------
// Turns that order from a menu or ask for a name build their frames themselves, so they are null here.
const FRAMES = {
  'info.hello': [
    ["Yes, it's my ___ time. | first | last,next,best", 'Yeah, I just got ___. | here | home,up,back'],
    null,
    ['Can I get a ___? | map | menu,ticket,receipt', 'Could I have a ___, please? | map | menu,ticket,receipt', 'Do you have a ___? | map | menu,ticket,receipt'],
    ['Where can I get something to ___? | eat | read,wear,drive', 'Is there a good place to ___ around here? | eat | sleep,swim,park', "Where's a good place for ___? | lunch | stamps,shoes,books"],
    ['___ for your help! | Thanks | Sorry,Please,Hello', 'Thank you so much. ___! | Bye | Hi,Sorry,Please', 'Thanks, have a good ___! | one | two,time,thing'],
  ],
  'info.bus': [
    ['Where does the ___ leave from? | ferry | bus,train,plane', 'Excuse me, where is the ferry ___? | dock | stop,station,gate', 'How do I get to the ___? | ferry | bus,train,plane'],
    ['I want to see the next ___. | island | street,shop,city', "I'm ___ to the next island. | headed | walking,driving,flying"],
    ['Can I pay with a ___? | card | stamp,ticket,map', 'Do they take ___? | cards | stamps,maps,photos', 'Can I pay ___ card on the ferry? | by | on,in,at'],
    ["No, that's ___. Thanks! | it | them,there,then", "That's ___, thank you. | all | every,whole,much", 'Nope, ___ so much! | thanks | sorry,please,hello'],
  ],
  'diner.line': [
    ['Excuse me, is this the ___? | line | menu,table,door', 'Excuse me, are you ___ line? | in | on,at,by', 'Hi, is this the ___ of the line? | end | top,side,middle'],
    ["Yeah. What's ___ here? | good | bad,late,far", 'Yes, what do you ___? | recommend | remember,repeat,return', 'It is. What should I ___? | get | go,sit,pay'],
    ['Good to ___, thanks! | know | go,do,be', 'Thanks for the ___! | tip | trip,tap,top', 'Sounds ___, thank you. | great | late,loud,long'],
  ],
  'diner.order': [null, null, ['For ___, please. | here | there,now,me', "I'll ___ here. | eat | pay,wait,stand"]],
  'diner.meal': [
    ['Could I get some ___? | ketchup | lemonade,chowder,pancakes', 'Can I have some ___, please? | ketchup | lemonade,chowder,pancakes', 'Some ___, please. | ketchup | lemonade,chowder,pancakes'],
    ["It's ___, thanks. | great | cold,late,wrong", "Everything's ___, thank you. | delicious | expensive,different,difficult", 'Really ___, thanks! | good | slow,small,salty'],
  ],
  'diner.check': [
    ['Could I get the ___, please? | check | menu,table,line', 'Can I have the ___? | check | menu,table,line', '___, please. | Check | Menu,Table,Line'],
    ['___, please. | Card | Stamp,Ticket,Receipt', "I'll pay ___ card. | by | on,in,at"],
    ["No thanks, I'm all ___. | set | sit,sat,seat", "I'm ___, thanks. | good | bad,sad,late", 'No, ___ you. | thank | think,take,tell'],
  ],
  'coffee.order': [
    ['Can I get a small iced ___? | latte | bagel,muffin,sandwich', "I'd like a small ___ latte, please. | iced | fried,baked,sliced", 'A ___ iced latte, please. | small | short,little,low'],
    ['___ milk, please. | Oat | Hot,Old,Out', 'Can I do ___ milk? | oat | hot,old,out'],
    null,
    ['___! | Thanks | Sorry,Please,Hello', 'Thank ___. | you | me,him,them', 'Great, ___. | thanks | sorry,please,hello'],
  ],
  'coffee.pickup': [
    ["That's ___, thanks! | me | he,you,it", "That's ___, thank you. | mine | my,me,I", 'Right ___, thanks! | here | there,now,then'],
    ['Where are the ___? | straws | stairs,stamps,stores', 'Excuse me, where can I find a ___? | straw | stair,stamp,store', 'Do you have ___? | straws | stairs,stamps,stores'],
  ],
  'coffee.bagel': [
    ['Do you ___ have bagels? | still | yet,already,ever', 'Are there any bagels ___? | left | right,last,lost', 'Do you still have ___? | bagels | baskets,badges,bottles'],
    ['What ___ of muffins do you have? | kind | size,price,time', '___ muffins do you have? | Which | Where,When,Who'],
    ["I'll take a ___ muffin. | blueberry | bagel,butter,turkey", 'Can I get a blueberry ___? | one | two,once,only'],
  ],
  'coffee.sandwich': [
    ['Can I get a turkey ___? | sandwich | latte,muffin,bagel', "I'll ___ the turkey sandwich, please. | have | has,had,having", '___ turkey sandwich, please. | One | Once,Only,On'],
    ['Yes, ___. | please | sorry,hello,welcome', "That'd be ___, thanks. | great | late,cold,wrong", '___, thank you. | Sure | Sorry,Never,Maybe'],
    ['No thanks, ___ the sandwich. | just | also,even,ever', "No, that's ___. | it | them,there,then", "I'm ___, thanks. | good | bad,sad,late"],
  ],
  'boba.order': [
    ['Can I get a ___ milk tea? | brown sugar | white sugar,brown rice,black pepper', "I'll have a brown sugar milk ___, please. | tea | toast,soup,juice", '___ brown sugar milk tea, please. | One | Once,Only,On'],
    ['___ sweet, please. | Half | Have,Help,Hard', '___ percent, please. | Fifty | Fifteen,Five,Fifth', 'Half ___, please. | sugar | salt,milk,tea'],
    ['___ ice, please. | Less | Last,Lost,Late', 'Light ___, please. | ice | rice,eyes,nice', 'Just a ___ ice. | little | few,small,short'],
    ['___, please. | Boba | Bottle,Butter,Banana', 'Can I ___ boba? | add | and,at,any', 'Yes, ___ boba. | with | when,what,will'],
    ['No, can I ___ one? | get | go,give,grow', 'Not ___. Could I have one? | yet | now,still,already', "No, I ___. Can I get one? | don't | do,did,does"],
  ],
  'bakery.buy': [null, null, ['Yes, ___. | please | sorry,hello,welcome', "Sure, that'd be ___. | great | late,cold,wrong", 'Yes, ___, please. | sliced | slid,sleepy,salty'],
    ["That's ___, thanks. | all | every,whole,much", "That's ___, thank you. | it | them,there,then", "No, that's ___. | everything | everyone,anything,every"]],
  'bakery.cake': [
    ["I'd like to order a birthday ___. | cake | card,candle,song", 'Can I ___ a cake for Saturday? | order | open,offer,own', 'I need a birthday cake ___ Saturday. | for | at,in,to'],
    ['___, please. | Chocolate | Chicken,Cheese,Coffee', "I'll go ___ chocolate. | with | to,for,on", 'Chocolate ___ good. | sounds | sees,says,sings'],
    ["It's for ___ people. | ten | tin,then,ton", 'About ___. | ten | tin,then,ton', '___ people. | Ten | Tin,Then,Ton'],
    ['Yes. "Happy ___, Mia", please. | Birthday | Holiday,Monday,Morning', 'Could you ___ "Happy Birthday, Mia"? | write | read,ride,right', 'Yes, please write "Happy Birthday, Mia" ___ it. | on | at,in,to'],
    ['___ morning, please. | Saturday | Yesterday,Someday,Birthday', 'Can I pick it ___ on Saturday morning? | up | on,in,out', 'On Saturday, ___ ten. | around | among,along,across'],
    null,
  ],
  'bakery.nuts': [
    ['Does the blueberry muffin have ___ in it? | nuts | nets,notes,knots', 'Are ___ nuts in the muffins? | there | they,their,these', 'Do the muffins ___ nuts? | have | has,had,having'],
    ["Yes, I'm ___ to nuts. | allergic | electric,athletic,angry", 'Yes, I have a nut ___. | allergy | energy,alley,gallery', "Yes. I ___ eat nuts. | can't | can,could,will"],
    ["What's ___ the egg tart? | in | on,at,by", 'What is the egg tart made ___? | of | off,on,at', 'What does the egg tart ___ in it? | have | has,had,having'],
    null,
  ],
  'bakery.soldout': [
    ['Can I get a ___ loaf? | sourdough | sunflower,Saturday,sandwich', "I'd like a sourdough ___, please. | loaf | leaf,life,laugh", '___ sourdough loaf, please. | One | Once,Only,On'],
    ['Will you have ___ today? | more | most,many,much', 'Are you ___ any more today? | making | taking,waking,shaking', '___ will you have more? | When | Where,Who,What'],
    ["I'll take a baguette, ___. | then | than,them,there", 'A baguette is ___. | fine | fire,five,find', 'Okay, ___ baguette, please. | one | once,only,on'],
    ['Can you ___ me a loaf for tomorrow? | save | sell,send,show', 'Could you ___ one for me tomorrow? | hold | help,hear,hide', 'Can I ___ a sourdough for tomorrow? | reserve | return,repeat,remember'],
    ['Thanks, I ___ it. | appreciate | apologize,appear,approve', 'Thank you so much. See you ___! | tomorrow | yesterday,nowhere,never', 'Great, thanks a ___. | lot | bit,few,many'],
  ],
  'bakery.box': [
    null,
    ['Could I get a ___ instead? | box | bag,cup,tray', 'Can you ___ them in a box? | put | push,pull,pick', 'A ___, please. | box | bag,cup,tray'],
    ['Could you ___ it with a ribbon? | tie | try,tell,take', 'Can I get a ___ on it? | ribbon | robot,rabbit,river', 'Could you ___ a ribbon, please? | add | and,at,any'],
    ["No thanks, I'm ___. | good | bad,sad,late", 'No, ___ you. | thank | think,take,tell', "I don't ___ one, thanks. | need | meet,read,feed"],
  ],
  'post.mail': [
    ["I'd like to ___ this postcard to Taiwan. | send | spend,stand,sell", 'I need to ___ a postcard to Taiwan. | mail | meet,make,miss', 'Can I send this ___ to Taiwan? | postcard | passport,poster,password'],
    ['How ___ will it take? | long | much,many,far', 'How long does it ___ to get there? | take | make,bring,give', '___ will it arrive? | When | Where,Who,What'],
    ['Can I get three ___? | stamps | steps,stops,stairs', '___ stamps, please. | Three | Tree,There,Third', "I'd ___ three stamps. | like | look,live,love"],
    ['___ it, thank you! | Got | Get,Go,Good', 'Okay, ___ so much. | thanks | sorry,please,hello', '___ do. Thanks! | Will | Well,Wall,Would'],
  ],
};
