// ═══════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════
const html = document.documentElement;
const themeToggles = document.querySelectorAll('.theme-toggle');
let theme = localStorage.getItem('learners-theme') || 'light';
applyTheme(theme);

function applyTheme(t) {
  html.setAttribute('data-theme', t);
  themeToggles.forEach(btn => {
    btn.querySelector('.theme-icon').textContent = t === 'dark' ? '☀️' : '🌙';
  });
  theme = t;
  localStorage.setItem('learners-theme', t);
}
themeToggles.forEach(btn => btn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark')));

// ═══════════════════════════════════════
// PAGE NAVIGATION
// ═══════════════════════════════════════
const PAGES = { home: 'page-home', categories: 'page-categories', game: 'page-game', results: 'page-results' };
function showPage(name) {
  Object.values(PAGES).forEach(id => document.getElementById(id).classList.remove('active'));
  document.getElementById(PAGES[name]).classList.add('active');
  window.scrollTo(0, 0);
}

// ═══════════════════════════════════════
// DAILY QUOTES
// ═══════════════════════════════════════
const quotes = [
  '"Learning is the greatest adventure! 🚀"',
  '"Every question makes you smarter! 🧠"',
  '"Curiosity opens every door! 🚪✨"',
  '"Be a student of the world! 🌍"',
  '"The more you know, the more you grow! 🌱"',
  '"Knowledge is the best superpower! ⚡"',
  '"Ask questions. Learn. Repeat. 🔄"',
];
document.getElementById('daily-quote').textContent = quotes[new Date().getDay() % quotes.length];

// ═══════════════════════════════════════
// FUN FACTS POOL
// ═══════════════════════════════════════
const funFacts = [
  '🐙 An octopus has three hearts, nine brains, and blue blood!',
  '🦒 A giraffe\'s tongue is about 50cm long and is dark purple to protect it from sunburn!',
  '🍎 Apples float in water because they\'re 25% air!',
  '🌍 The flag of Nepal is the only non-rectangular national flag in the world!',
  '⚡ Lightning strikes Earth about 100 times every single second!',
  '🧠 Your brain generates enough electricity to power a small light bulb!',
  '🐬 Dolphins sleep with one eye open to stay alert for danger!',
  '🦋 A butterfly tastes with its feet — it has taste sensors on its legs!',
  '🍌 Bananas are technically berries, but strawberries are NOT berries botanically!',
  '🌊 The ocean covers about 71% of the Earth\'s surface!',
  '🦁 A lion\'s roar can be heard from 8 kilometres away!',
  '🎨 The word "orange" was a fruit name FIRST before it became a colour name!',
  '⭐ The Sun is so large that one million Earths could fit inside it!',
  '🐘 Elephants are the only animals that cannot jump!',
  '🐧 Penguins can drink seawater — they have a special gland that filters out the salt!',
  '🌙 The Moon is moving away from Earth by about 3.8cm every year!',
  '🦈 Sharks are older than trees — they have existed for over 400 million years!',
  '🐾 A cat has 32 muscles in each ear and can rotate them 180 degrees!',
  '🍓 A strawberry is the only fruit with its seeds on the outside!',
  '⚽ The first football World Cup was held in Uruguay in 1930!',
  '🔵 The colour blue has a calming effect on the human brain!',
  '⬡ Honeybees make hexagonal cells in their hives because it uses the least wax!',
  '🦅 A bald eagle\'s nest can weigh up to 900 kilograms!',
  '🥦 Broccoli contains more protein per calorie than steak!',
  '🎾 The fuzzy coating on a tennis ball is called "nap" and helps control spin!',
];

// ═══════════════════════════════════════
// CARD DATA — ALL CATEGORIES
// ═══════════════════════════════════════

// ── ANIMALS ──────────────────────────────────────────────────────
const animalsData = [
  { emoji:'🦁', name:'lion',      label:'What animal is this? 🤔', trivia:'What is a group of lions called?',                         triviaAccepted:['pride','a pride'],                   triviaHint:'Think of how lions live together…' },
  { emoji:'🐘', name:'elephant',  label:'What animal is this? 🤔', trivia:'How many months does an elephant\'s pregnancy last?',       triviaAccepted:['22','twenty two','twenty-two'],       triviaHint:'It is the longest pregnancy of any land animal — over a year and a half!' },
  { emoji:'🦒', name:'giraffe',   label:'What animal is this? 🤔', trivia:'What body part makes a giraffe so special?',                triviaAccepted:['neck','long neck','its neck'],        triviaHint:'It towers above every other land animal…' },
  { emoji:'🐺', name:'wolf',      label:'What animal is this? 🤔', trivia:'What is a group of wolves called?',                          triviaAccepted:['pack','a pack'],                     triviaHint:'They hunt together in this formation!' },
  { emoji:'🦊', name:'fox',       label:'What animal is this? 🤔', trivia:'What is a female fox called?',                               triviaAccepted:['vixen','a vixen'],                   triviaHint:'A classic fairy-tale word for a crafty female!' },
  { emoji:'🐊', name:'crocodile', label:'What animal is this? 🤔', trivia:'Are crocodiles closer relatives to birds or lizards?',       triviaAccepted:['birds','more like birds'],            triviaHint:'They share a common ancestor with dinosaurs and birds!' },
  { emoji:'🦅', name:'eagle',     label:'What animal is this? 🤔', trivia:'What is the collective noun for a group of eagles?',         triviaAccepted:['convocation','a convocation','flock'], triviaHint:'A very grand-sounding word!' },
  { emoji:'🐙', name:'octopus',   label:'What animal is this? 🤔', trivia:'How many hearts does an octopus have?',                      triviaAccepted:['3','three'],                         triviaHint:'More than one — and more than you might think!' },
  { emoji:'🐢', name:'turtle',    label:'What animal is this? 🤔', trivia:'Can a turtle leave its shell?',                              triviaAccepted:['no','never','it cannot'],             triviaHint:'The shell is actually part of its spine!' },
  { emoji:'🦋', name:'butterfly', label:'What animal is this? 🤔', trivia:'A butterfly tastes food with which part of its body?',       triviaAccepted:['feet','legs','its feet'],             triviaHint:'Not its mouth — something it stands on!' },
  { emoji:'🐋', name:'whale',     label:'What animal is this? 🤔', trivia:'What is the largest animal ever to have lived on Earth?',    triviaAccepted:['blue whale','whale','the blue whale'], triviaHint:'A type of whale — the blue one!' },
  { emoji:'🦓', name:'zebra',     label:'What animal is this? 🤔', trivia:'Is a zebra black with white stripes or white with black stripes?', triviaAccepted:['black with white','black','black stripes on white'], triviaHint:'Scientists say the base colour is actually dark!' },
];

// ── FRUITS ───────────────────────────────────────────────────────
const fruitsData = [
  { emoji:'🍎', name:'apple',      label:'What fruit is this? 🤔', trivia:'An apple a day keeps the ___ away. Fill in the blank!',    triviaAccepted:['doctor','the doctor','a doctor'],  triviaHint:'The person you visit when you\'re sick!' },
  { emoji:'🍌', name:'banana',     label:'What fruit is this? 🤔', trivia:'Which country produces the most bananas in the world?',    triviaAccepted:['india'],                           triviaHint:'The largest country in South Asia!' },
  { emoji:'🍓', name:'strawberry', label:'What fruit is this? 🤔', trivia:'Technically, is a strawberry a true berry?',               triviaAccepted:['no','nope','false'],               triviaHint:'Bananas ARE true berries, but this popular red fruit is not!' },
  { emoji:'🍇', name:'grape',      label:'What fruit is this? 🤔', trivia:'What popular drink is made by fermenting grapes?',          triviaAccepted:['wine','grape wine'],               triviaHint:'A common drink at dinner parties!' },
  { emoji:'🍊', name:'orange',     label:'What fruit is this? 🤔', trivia:'What vitamin is an orange most famous for?',               triviaAccepted:['vitamin c','c','vit c'],           triviaHint:'The letter after B in the alphabet!' },
  { emoji:'🍉', name:'watermelon', label:'What fruit is this? 🤔', trivia:'What percentage of a watermelon is water?',                triviaAccepted:['92','92%','ninety two'],           triviaHint:'Over 90 percent!' },
  { emoji:'🥭', name:'mango',      label:'What fruit is this? 🤔', trivia:'Mango is the national fruit of which two countries?',       triviaAccepted:['india and pakistan','india','pakistan','both'], triviaHint:'Two South Asian nations!' },
  { emoji:'🍍', name:'pineapple',  label:'What fruit is this? 🤔', trivia:'How many years does it take to grow a single pineapple?',  triviaAccepted:['2','two','2 years','almost 2'],   triviaHint:'About two whole years of patience!' },
  { emoji:'🍋', name:'lemon',      label:'What fruit is this? 🤔', trivia:'What acid makes lemons taste sour?',                       triviaAccepted:['citric acid','citric'],            triviaHint:'Starts with "cit"…' },
  { emoji:'🍒', name:'cherry',     label:'What fruit is this? 🤔', trivia:'Which country is the world\'s biggest producer of cherries?', triviaAccepted:['turkey','turkiye'],             triviaHint:'A country that bridges Europe and Asia!' },
  { emoji:'🍑', name:'peach',      label:'What fruit is this? 🤔', trivia:'Peach is the official fruit of which US state?',            triviaAccepted:['georgia','state of georgia'],      triviaHint:'A US state in the south — nicknamed "The Peach State"!' },
  { emoji:'🍐', name:'pear',       label:'What fruit is this? 🤔', trivia:'Russia is the world\'s biggest producer of which berry-like fruit that sounds like "pear"?', triviaAccepted:['gooseberry','gooseberries','pear'], triviaHint:'Actually — more fun fact: pears are 84% water!' },
];

// ── FLAGS (real images via flagcdn.com) ──────────────────────────
const flagsData = [
  { imageUrl:'https://flagcdn.com/w160/us.png', name:'usa',          label:'Which country\'s flag is this? 🌍', trivia:'Who is the current President of the United States?', triviaAccepted:['donald trump','trump','donald j trump'], triviaHint:'The 47th President of the USA!' },
  { imageUrl:'https://flagcdn.com/w160/gb.png', name:'uk',           label:'Which country\'s flag is this? 🌍', trivia:'What is the UK\'s famous flag called?', triviaAccepted:['union jack','the union jack','union flag'], triviaHint:'Two words — "Union ___"' },
  { imageUrl:'https://flagcdn.com/w160/fr.png', name:'france',       label:'Which country\'s flag is this? 🌍', trivia:'What is the capital city of France?', triviaAccepted:['paris'], triviaHint:'City of lights and the Eiffel Tower!' },
  { imageUrl:'https://flagcdn.com/w160/jp.png', name:'japan',        label:'Which country\'s flag is this? 🌍', trivia:'What does the red circle on Japan\'s flag represent?', triviaAccepted:['the sun','sun','rising sun'], triviaHint:'Japan is called "The Land of the Rising ___"' },
  { imageUrl:'https://flagcdn.com/w160/br.png', name:'brazil',       label:'Which country\'s flag is this? 🌍', trivia:'What sport is Brazil most famous for?', triviaAccepted:['football','soccer','futebol'], triviaHint:'They\'ve won the World Cup the most times!' },
  { imageUrl:'https://flagcdn.com/w160/cn.png', name:'china',        label:'Which country\'s flag is this? 🌍', trivia:'How many stars are on the flag of China?', triviaAccepted:['5','five'], triviaHint:'One large star and four smaller ones!' },
  { imageUrl:'https://flagcdn.com/w160/in.png', name:'india',        label:'Which country\'s flag is this? 🌍', trivia:'What is the capital of India?', triviaAccepted:['new delhi','delhi'], triviaHint:'It\'s called "New ___"' },
  { imageUrl:'https://flagcdn.com/w160/au.png', name:'australia',    label:'Which country\'s flag is this? 🌍', trivia:'What is the largest city in Australia?', triviaAccepted:['sydney'], triviaHint:'Home of the famous Opera House!' },
  { imageUrl:'https://flagcdn.com/w160/ca.png', name:'canada',       label:'Which country\'s flag is this? 🌍', trivia:'What symbol appears on the Canadian flag?', triviaAccepted:['maple leaf','a maple leaf','leaf','maple'], triviaHint:'A red leaf from a certain tree!' },
  { imageUrl:'https://flagcdn.com/w160/de.png', name:'germany',      label:'Which country\'s flag is this? 🌍', trivia:'What is the capital of Germany?', triviaAccepted:['berlin'], triviaHint:'Famous for its historic wall!' },
  { imageUrl:'https://flagcdn.com/w160/za.png', name:'south africa', label:'Which country\'s flag is this? 🌍', trivia:'How many official languages does South Africa have?', triviaAccepted:['11','eleven'], triviaHint:'More than any other country in the world!' },
  { imageUrl:'https://flagcdn.com/w160/ng.png', name:'nigeria',      label:'Which country\'s flag is this? 🌍', trivia:'What is the most populous country in Africa?', triviaAccepted:['nigeria'], triviaHint:'You just identified this country!' },
  { imageUrl:'https://flagcdn.com/w160/it.png', name:'italy',        label:'Which country\'s flag is this? 🌍', trivia:'What famous leaning building is found in Pisa, Italy?', triviaAccepted:['leaning tower of pisa','pisa','tower of pisa'], triviaHint:'It tilts to one side!' },
  { imageUrl:'https://flagcdn.com/w160/es.png', name:'spain',        label:'Which country\'s flag is this? 🌍', trivia:'What is the capital of Spain?', triviaAccepted:['madrid'], triviaHint:'Starts with the letter M!' },
  { imageUrl:'https://flagcdn.com/w160/mx.png', name:'mexico',       label:'Which country\'s flag is this? 🌍', trivia:'What is the capital of Mexico?', triviaAccepted:['mexico city','ciudad de mexico'], triviaHint:'The same name as the country, plus "City"!' },
  { imageUrl:'https://flagcdn.com/w160/gh.png', name:'ghana',        label:'Which country\'s flag is this? 🌍', trivia:'What is the currency of Ghana?', triviaAccepted:['cedi','ghana cedi','ghanaian cedi'], triviaHint:'It\'s called the Ghana ___!' },
];

// ── COLORS ───────────────────────────────────────────────────────
const colorsData = [
  { renderType:'color', colorValue:'#EF4444', name:'red',    label:'What color is this? 🎨', trivia:'What planet is known as the "Red Planet"?', triviaAccepted:['mars','planet mars'], triviaHint:'The 4th planet from the Sun!' },
  { renderType:'color', colorValue:'#3B82F6', name:'blue',   label:'What color is this? 🎨', trivia:'Blue is associated with which body of water that covers 71% of Earth?', triviaAccepted:['ocean','the ocean','sea','the sea'], triviaHint:'Think big — bigger than all the land combined!' },
  { renderType:'color', colorValue:'#22C55E', name:'green',  label:'What color is this? 🎨', trivia:'What does a green traffic light tell drivers to do?', triviaAccepted:['go','drive','proceed'], triviaHint:'The opposite of stop!' },
  { renderType:'color', colorValue:'#EAB308', name:'yellow', label:'What color is this? 🎨', trivia:'The Sun appears yellow from Earth. What is the Sun classified as?', triviaAccepted:['a star','star'], triviaHint:'It is not a planet — it is a ___!' },
  { renderType:'color', colorValue:'#F97316', name:'orange', label:'What color is this? 🎨', trivia:'Orange is a mix of which two primary colours?', triviaAccepted:['red and yellow','yellow and red'], triviaHint:'Think of two other colours you\'ve seen in this game!' },
  { renderType:'color', colorValue:'#A855F7', name:'purple', label:'What color is this? 🎨', trivia:'Historically, purple was the colour of what social class?', triviaAccepted:['royalty','kings','queens','kings and queens','the royal family'], triviaHint:'Think crowns and palaces!' },
  { renderType:'color', colorValue:'#EC4899', name:'pink',   label:'What color is this? 🎨', trivia:'Pink is a lighter shade of which primary color?', triviaAccepted:['red'], triviaHint:'Think traffic lights — not the green or amber one!' },
  { renderType:'color', colorValue:'#78716C', name:'brown',  label:'What color is this? 🎨', trivia:'What popular drink, made from roasted beans, is brown?', triviaAccepted:['coffee','a coffee'], triviaHint:'Add milk, add sugar, sip slowly ☕' },
  { renderType:'color', colorValue:'#EFEFEF', name:'white',  label:'What color is this? 🎨', trivia:'White light is made up of how many colors of the rainbow?', triviaAccepted:['7','seven','all colors','all'], triviaHint:'Count the colors of the spectrum — ROY G BIV!' },
  { renderType:'color', colorValue:'#1E1E1E', name:'black',  label:'What color is this? 🎨', trivia:'Does a black surface absorb or reflect light?', triviaAccepted:['absorb','absorbs','absorbs light','it absorbs'], triviaHint:'That\'s why black clothes feel hotter in the sun!' },
  { renderType:'color', colorValue:'#14B8A6', name:'teal',   label:'What color is this? 🎨', trivia:'Teal is a mix of blue and which other color?', triviaAccepted:['green'], triviaHint:'Think of a forest meeting the sea!' },
  { renderType:'color', colorValue:'#6366F1', name:'indigo', label:'What color is this? 🎨', trivia:'Indigo is the 6th colour in which natural optical phenomenon?', triviaAccepted:['rainbow','the rainbow'], triviaHint:'It appears in the sky after rain!' },
];

// ── SHAPES ───────────────────────────────────────────────────────
const shapesData = [
  { renderType:'shape', shapeEmoji:'⭕', name:'circle',    label:'What shape is this? 🔷', trivia:'How many sides does a circle have?', triviaAccepted:['0','zero','none','no sides','infinite'], triviaHint:'Think carefully — does a circle have flat sides?' },
  { renderType:'shape', shapeEmoji:'⬛', name:'square',    label:'What shape is this? 🔷', trivia:'How many sides does a square have?', triviaAccepted:['4','four'], triviaHint:'Count the edges!' },
  { renderType:'shape', shapeEmoji:'🔺', name:'triangle',  label:'What shape is this? 🔷', trivia:'What is the sum of all interior angles in a triangle?', triviaAccepted:['180','180 degrees'], triviaHint:'A classic geometry fact — 180 ___!' },
  { renderType:'shape', shapeEmoji:'⭐', name:'star',      label:'What shape is this? 🔷', trivia:'How many points does a typical star shape have?', triviaAccepted:['5','five'], triviaHint:'Count the tips of a typical star!' },
  { renderType:'shape', shapeEmoji:'❤️', name:'heart',    label:'What shape is this? 🔷', trivia:'What organ does the heart shape symbolise?', triviaAccepted:['heart','the heart','cardiac muscle'], triviaHint:'It pumps blood around your body!' },
  { renderType:'shape', shapeEmoji:'💠', name:'diamond',   label:'What shape is this? 🔷', trivia:'How many sides does a diamond shape have?', triviaAccepted:['4','four'], triviaHint:'Same as a square, but tilted!' },
  { renderType:'shape', shapeEmoji:'🔵', name:'oval',      label:'What shape is this? 🔷', trivia:'An oval is a stretched version of which shape?', triviaAccepted:['circle','a circle'], triviaHint:'It\'s round, but not perfectly round!' },
  { renderType:'shape', shapeEmoji:'⬡', name:'hexagon',   label:'What shape is this? 🔷', trivia:'How many sides does a hexagon have?', triviaAccepted:['6','six'], triviaHint:'Honeybees use this shape in their hives!' },
  { renderType:'shape', shapeEmoji:'⬠', name:'pentagon',  label:'What shape is this? 🔷', trivia:'The Pentagon building in the USA has how many sides?', triviaAccepted:['5','five'], triviaHint:'Same as the shape itself!' },
  { renderType:'shape', shapeEmoji:'🔷', name:'rectangle', label:'What shape is this? 🔷', trivia:'A rectangle with all equal sides is called a ___?', triviaAccepted:['square','a square'], triviaHint:'A special type of rectangle where all sides are equal!' },
];

// ── SPORTS ───────────────────────────────────────────────────────
const sportsData = [
  { emoji:'⚽', name:'football',    label:'What sport is this? ⚽', trivia:'How many players are in a standard football team on the pitch?', triviaAccepted:['11','eleven'], triviaHint:'Same number as players on each cricket team too!' },
  { emoji:'🏀', name:'basketball',  label:'What sport is this? ⚽', trivia:'How many points is a regular basket worth in basketball?', triviaAccepted:['2','two'], triviaHint:'3-pointers are special — regular ones are ___ points!' },
  { emoji:'🎾', name:'tennis',      label:'What sport is this? ⚽', trivia:'What is the maximum number of sets in a men\'s Grand Slam match?', triviaAccepted:['5','five'], triviaHint:'Best of five!' },
  { emoji:'🏏', name:'cricket',     label:'What sport is this? ⚽', trivia:'How many players are in a cricket team?', triviaAccepted:['11','eleven'], triviaHint:'Same as football!' },
  { emoji:'⚾', name:'baseball',    label:'What sport is this? ⚽', trivia:'How many bases are on a baseball diamond?', triviaAccepted:['4','four'], triviaHint:'Four corners make a diamond shape!' },
  { emoji:'🏐', name:'volleyball',  label:'What sport is this? ⚽', trivia:'How many players are on a volleyball team on the court?', triviaAccepted:['6','six'], triviaHint:'Three at the net, three at the back!' },
  { emoji:'🥊', name:'boxing',      label:'What sport is this? ⚽', trivia:'How many rounds are in a professional world championship boxing fight?', triviaAccepted:['12','twelve'], triviaHint:'A dozen rounds!' },
  { emoji:'⛳', name:'golf',        label:'What sport is this? ⚽', trivia:'What is it called when you score one under par in golf?', triviaAccepted:['birdie','a birdie'], triviaHint:'Named after a small flying animal!' },
  { emoji:'🏉', name:'rugby',       label:'What sport is this? ⚽', trivia:'How many points is a try worth in rugby union?', triviaAccepted:['5','five'], triviaHint:'Five points — then you can convert for two more!' },
  { emoji:'🏸', name:'badminton',   label:'What sport is this? ⚽', trivia:'What is the object hit in badminton called?', triviaAccepted:['shuttlecock','shuttle'], triviaHint:'Two words — "shuttle___"!' },
  { emoji:'🏓', name:'table tennis',label:'What sport is this? ⚽', trivia:'Table tennis originated in which country?', triviaAccepted:['england','uk','britain','united kingdom'], triviaHint:'A country in Western Europe, famous for Big Ben!' },
  { emoji:'🤸', name:'gymnastics',  label:'What sport is this? ⚽', trivia:'In which city were the very first modern Olympic Games held in 1896?', triviaAccepted:['athens','athens greece'], triviaHint:'The capital of Greece!' },
];

// ── BIRDS ────────────────────────────────────────────────────────
const birdsData = [
  { emoji:'🦅', name:'eagle',    label:'What bird is this? 🐦', trivia:'The eagle is a national symbol of which country?', triviaAccepted:['usa','united states','america','united states of america'], triviaHint:'The bald eagle is their symbol of freedom!' },
  { emoji:'🐧', name:'penguin',  label:'What bird is this? 🐦', trivia:'Can penguins fly?', triviaAccepted:['no','nope','they cannot','false'], triviaHint:'They swim incredibly well though!' },
  { emoji:'🦜', name:'parrot',   label:'What bird is this? 🐦', trivia:'What famous ability makes a parrot unique among birds?', triviaAccepted:['talking','mimicking','speak','mimic','repeat words','talk'], triviaHint:'It can copy human speech!' },
  { emoji:'🦉', name:'owl',      label:'What bird is this? 🐦', trivia:'Owls are nocturnal — what does that mean?', triviaAccepted:['active at night','awake at night','night','nocturnal','they sleep during the day'], triviaHint:'They hunt when the moon is out!' },
  { emoji:'🦩', name:'flamingo', label:'What bird is this? 🐦', trivia:'What gives flamingos their pink colour?', triviaAccepted:['shrimp','brine shrimp','algae','food','what they eat'], triviaHint:'It comes from pigments in the food they eat!' },
  { emoji:'🦢', name:'swan',     label:'What bird is this? 🐦', trivia:'What is a baby swan called?', triviaAccepted:['cygnet','a cygnet'], triviaHint:'Starts with "cyg"!' },
  { emoji:'🦚', name:'peacock',  label:'What bird is this? 🐦', trivia:'What do male peacocks fan out to attract a mate?', triviaAccepted:['tail feathers','feathers','tail','plumage'], triviaHint:'A spectacular colourful display!' },
  { emoji:'🦆', name:'duck',     label:'What bird is this? 🐦', trivia:'What sound does a duck make?', triviaAccepted:['quack','quacks'], triviaHint:'It rhymes with "back"!' },
  { emoji:'🐦', name:'robin',    label:'What bird is this? 🐦', trivia:'What colour is a robin\'s chest?', triviaAccepted:['red','orange','red orange','orange-red'], triviaHint:'A warm, fiery colour!' },
  { emoji:'🦃', name:'turkey',   label:'What bird is this? 🐦', trivia:'Turkeys are traditionally eaten on which American holiday?', triviaAccepted:['thanksgiving','thanksgiving day'], triviaHint:'It\'s celebrated every November in the USA!' },
];

// ── VEGETABLES ────────────────────────────────────────────────────
const veggiesData = [
  { emoji:'🥕', name:'carrot',    label:'What veggie is this? 🥦', trivia:'What vitamin in carrots helps with eyesight?', triviaAccepted:['vitamin a','a','beta carotene'], triviaHint:'The letter before B in the alphabet!' },
  { emoji:'🥦', name:'broccoli',  label:'What veggie is this? 🥦', trivia:'Broccoli contains more protein per calorie than what popular food?', triviaAccepted:['steak','beef','meat'], triviaHint:'A favourite at a barbecue — it moos!' },
  { emoji:'🌽', name:'corn',      label:'What veggie is this? 🥦', trivia:'How many rows of kernels does an average ear of corn have?', triviaAccepted:['16','sixteen','even number'], triviaHint:'Always an even number — usually 16!' },
  { emoji:'🎃', name:'pumpkin',   label:'What veggie is this? 🥦', trivia:'Pumpkins are carved into lanterns during which holiday?', triviaAccepted:['halloween','hallowe\'en'], triviaHint:'Spooky costumes, trick or treat!' },
  { emoji:'🍅', name:'tomato',    label:'What veggie is this? 🥦', trivia:'Is a tomato technically a fruit or a vegetable?', triviaAccepted:['fruit','a fruit'], triviaHint:'Botanically, it has seeds inside — so it is a ___!' },
  { emoji:'🥔', name:'potato',    label:'What veggie is this? 🥦', trivia:'Which country is most associated with potato as a historical staple crop?', triviaAccepted:['ireland'], triviaHint:'A green island in Western Europe famous for potatoes!' },
  { emoji:'🧅', name:'onion',     label:'What veggie is this? 🥦', trivia:'Why do onions make people cry?', triviaAccepted:['chemicals','sulphur','sulfur','sulfuric acid','gas','they release gas'], triviaHint:'They release a gas that irritates your eyes!' },
  { emoji:'🌶️', name:'pepper',   label:'What veggie is this? 🥦', trivia:'What chemical compound makes chilli peppers hot?', triviaAccepted:['capsaicin','capsicum'], triviaHint:'It starts with "caps"!' },
  { emoji:'🥒', name:'cucumber',  label:'What veggie is this? 🥦', trivia:'What percentage of a cucumber is water?', triviaAccepted:['96','96%','ninety six'], triviaHint:'More water than a watermelon — nearly all water!' },
  { emoji:'🍆', name:'eggplant',  label:'What veggie is this? 🥦', trivia:'What colour is an eggplant?', triviaAccepted:['purple','dark purple','violet'], triviaHint:'A rich royal colour!' },
];

// ── ORGANIZE BY CATEGORY KEY ──────────────────────────────────────
const categoryMap = {
  flags:   flagsData.map(c => ({ ...c, category: 'Flag' })),
  animals: animalsData.map(c => ({ ...c, category: 'Animal' })),
  fruits:  fruitsData.map(c => ({ ...c, category: 'Fruit' })),
  colors:  colorsData.map(c => ({ ...c, category: 'Color' })),
  shapes:  shapesData.map(c => ({ ...c, category: 'Shape' })),
  sports:  sportsData.map(c => ({ ...c, category: 'Sport' })),
  birds:   birdsData.map(c => ({ ...c, category: 'Bird' })),
  veggies: veggiesData.map(c => ({ ...c, category: 'Veggie' })),
};
const allCards = Object.values(categoryMap).flat();

const catIcon = { Flag:'🌍', Animal:'🦁', Fruit:'🍎', Color:'🎨', Shape:'🔷', Sport:'⚽', Bird:'🐦', Veggie:'🥦' };

// ═══════════════════════════════════════
// GAME STATE
// ═══════════════════════════════════════
let questions       = [];
let currentQIndex   = 0;
let tries           = 0;
const MAX_TRIES     = 5;
const ROUND_SIZE    = 20;
const TIME_PER_Q    = 20;
let timerInterval   = null;
let timeLeft        = TIME_PER_Q;
let phase           = 1;
let score           = 0;
let correctIDs      = 0;
let correctTrivia   = 0;
let gotIDCorrect    = false;
let triviaAnswered  = false;
let totalCorrect    = 0;      // running total correct (both phases)
let funFactsEarned  = 0;
let selectedCategory= 'all';
let sessionScore    = 0;
let lives           = 3;
let stars           = 0;      // stars in current round (each correct answer = 1 star)
let livesExhausted  = false;

// ═══════════════════════════════════════
// AUDIO SYNTH FX (Web Audio API)
// ═══════════════════════════════════════
const AudioFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },
  playClick() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.type = 'sine'; osc.frequency.setValueAtTime(600, now);
    gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now); osc.stop(now + 0.05);
  },
  playCorrect() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
    gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.start(now); osc.stop(now + 0.3);
  },
  playIncorrect() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.22);
    gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now); osc.stop(now + 0.22);
  },
  playLostLife() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.setValueAtTime(200, now + 0.12);
    gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now); osc.stop(now + 0.35);
  },
  playTick() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.type = 'sine'; osc.frequency.setValueAtTime(900, now);
    gain.gain.setValueAtTime(0.04, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.start(now); osc.stop(now + 0.04);
  },
  playPowerUp() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.linearRampToValueAtTime(880, now + 0.28);
    gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.start(now); osc.stop(now + 0.35);
  },
  playGameOver() {
    this.init();
    const now = this.ctx.currentTime;
    const notes = [220.00, 196.00, 164.81, 146.83]; // A3, G3, E3, D3
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.14;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t); gain.gain.linearRampToValueAtTime(0.001, t + 0.3);
      osc.start(t); osc.stop(t + 0.35);
    });
  },
  playGameWin() {
    this.init();
    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.12, t); gain.gain.linearRampToValueAtTime(0.001, t + 0.2);
      osc.start(t); osc.stop(t + 0.2);
    });
  }
};

// Apply click sound to standard action clicks
document.querySelectorAll('button, .cat-card').forEach(el => {
  el.addEventListener('click', () => AudioFX.playClick());
});

// ═══════════════════════════════════════
// DOM REFS
// ═══════════════════════════════════════
const questionCounter = document.getElementById('question-counter');
const categoryBadge   = document.getElementById('category-badge');
const progressBar     = document.getElementById('progress-bar');
const flashcardImage  = document.getElementById('flashcard-image');
const flashcardLabel  = document.getElementById('flashcard-label');
const letterBoxes     = document.getElementById('letter-boxes');
const triesInfo       = document.getElementById('tries-info');
const tryNum          = document.getElementById('try-num');
const answerFeedback  = document.getElementById('answer-feedback');
const triviaQuestion  = document.getElementById('trivia-question');
const triviaHint      = document.getElementById('trivia-hint');
const triviaInput     = document.getElementById('trivia-input');
const triviaFeedback  = document.getElementById('trivia-feedback');
const timerText       = document.getElementById('timer-text');
const ringFill        = document.getElementById('ring-fill');
const revealedAnswer  = document.getElementById('revealed-answer');
const revealedText    = document.getElementById('revealed-text');
const scoreDisplay    = document.getElementById('score-display');
const phaseDot1       = document.getElementById('phase-dot-1');
const phaseDot2       = document.getElementById('phase-dot-2');
const btnNext         = document.getElementById('btn-next');
const btnNextRevealed = document.getElementById('btn-next-revealed');
const answerPhase1    = document.getElementById('answer-phase1');
const answerPhase2    = document.getElementById('answer-phase2');
const flashcard       = document.getElementById('flashcard');
const funFactModal    = document.getElementById('fun-fact-modal');
const modalFactText   = document.getElementById('modal-fact-text');
const streakDots      = [1,2,3,4,5].map(i => document.getElementById(`sd${i}`));
const usernameInput   = document.getElementById('username-input');

// ═══════════════════════════════════════
// UTILITY & USER INITIALIZATION
// ═══════════════════════════════════════
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

function getPlayerName() {
  return (usernameInput && usernameInput.value.trim()) 
    ? usernameInput.value.trim() 
    : (localStorage.getItem('learners-username') || 'Explorer');
}

function initUser() {
  const savedName = localStorage.getItem('learners-username');
  if (savedName && usernameInput) {
    usernameInput.value = savedName;
  }
  document.getElementById('current-username').textContent = savedName || 'Explorer';
  renderLeaderboard();
}
window.addEventListener('DOMContentLoaded', initUser);

// ═══════════════════════════════════════
// DAILY LEADERBOARD SYSTEM (localStorage)
// ═══════════════════════════════════════
function saveLeaderboard(user, totalStars) {
  if (!user || user.toLowerCase() === 'explorer') return;
  let lb = JSON.parse(localStorage.getItem('learners-leaderboard') || '[]');
  const existingIdx = lb.findIndex(item => item.name.toLowerCase() === user.toLowerCase());
  if (existingIdx !== -1) {
    if (totalStars > lb[existingIdx].stars) {
      lb[existingIdx].stars = totalStars;
      lb[existingIdx].timestamp = Date.now();
    }
  } else {
    lb.push({ name: user, stars: totalStars, timestamp: Date.now() });
  }
  lb.sort((a, b) => b.stars - a.stars);
  lb = lb.slice(0, 5); // Keep top 5
  localStorage.setItem('learners-leaderboard', JSON.stringify(lb));
  renderLeaderboard();
}

function renderLeaderboard() {
  const lbList = document.getElementById('leaderboard-list');
  if (!lbList) return;
  const lb = JSON.parse(localStorage.getItem('learners-leaderboard') || '[]');
  if (lb.length === 0) {
    lbList.innerHTML = `<div style="text-align:center;padding:12px;color:var(--text-muted);font-size:0.85rem;">No scores yet today. Be the first to leaderboard! 🚀</div>`;
    return;
  }
  lbList.innerHTML = lb.map((entry, idx) => {
    let medal = '👤';
    if (idx === 0) medal = '🥇';
    else if (idx === 1) medal = '🥈';
    else if (idx === 2) medal = '🥉';
    return `
      <div class="leaderboard-row">
        <div class="lb-runner">
          <span class="lb-rank">${idx + 1}</span>
          <span>${medal}</span>
          <span class="lb-name">${escapeHTML(entry.name)}</span>
        </div>
        <span class="lb-stars">⭐ ${entry.stars}</span>
      </div>
    `;
  }).join('');
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
}

document.getElementById('btn-clear-lb').addEventListener('click', () => {
  if (confirm('Clear the daily leaderboard?')) {
    localStorage.removeItem('learners-leaderboard');
    renderLeaderboard();
  }
});

// ═══════════════════════════════════════
// CATEGORY SELECTION
// ═══════════════════════════════════════
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedCategory = card.dataset.category;
    setTimeout(() => startGame(), 220);
  });
});

// ═══════════════════════════════════════
// BUILD ROUND
// ═══════════════════════════════════════
function buildRound(catKey) {
  let pool = catKey === 'all' ? allCards : (categoryMap[catKey] || allCards);
  const shuffled = shuffle(pool);
  const seen = new Set();
  const picked = [];
  for (const card of shuffled) {
    const key = (card.category || '') + '_' + card.name;
    if (!seen.has(key)) { seen.add(key); picked.push({ ...card }); }
    if (picked.length >= ROUND_SIZE) break;
  }
  while (picked.length < ROUND_SIZE) {
    picked.push({ ...shuffled[picked.length % shuffled.length] });
  }
  return picked.slice(0, ROUND_SIZE);
}

// ═══════════════════════════════════════
// STREAK DOTS UI
// ═══════════════════════════════════════
let streakCount = 0; // within current 5-cycle
function updateStreakDots(correct) {
  if (correct) {
    streakCount++;
    if (streakCount > 5) streakCount = 1; // reset cycle
  } else {
    streakCount = 0;
  }
  streakDots.forEach((dot, i) => {
    dot.classList.toggle('filled', i < streakCount);
  });
}

// ═══════════════════════════════════════
// TIMER
// ═══════════════════════════════════════
const CIRCUMFERENCE = 2 * Math.PI * 34;
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIME_PER_Q;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 5 && timeLeft > 0) {
      AudioFX.playTick();
    }
    if (timeLeft <= 0) { 
      clearInterval(timerInterval); 
      onTimeUp(); 
    }
  }, 1000);
}
function stopTimer() { clearInterval(timerInterval); }
function updateTimerUI() {
  timerText.textContent = timeLeft;
  const progress = timeLeft / TIME_PER_Q;
  ringFill.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  if (timeLeft <= 5) { ringFill.classList.add('urgent'); timerText.style.color = '#ef4444'; }
  else { ringFill.classList.remove('urgent'); timerText.style.color = ''; }
}
function onTimeUp() {
  if (phase === 1) {
    showFeedback(answerFeedback, '⏰ Time\'s up!', 'wrong');
    tries = MAX_TRIES;
    lostLife();
  } else {
    // Phase 2 timed out - no life lost
    showTriviaFeedback('⏰ Time\'s up! Moving on…', false);
    setTimeout(nextQuestion, 1800);
  }
}

// ═══════════════════════════════════════
// LIVES HUD AND REDUCTION SYSTEM
// ═══════════════════════════════════════
function updateLivesUI() {
  for (let i = 1; i <= 3; i++) {
    const heart = document.getElementById(`heart-${i}`);
    if (heart) {
      if (i <= lives) {
        heart.classList.add('active');
      } else {
        if (heart.classList.contains('active')) {
          heart.classList.remove('active');
          heart.classList.add('lost-life-anim');
          setTimeout(() => heart.classList.remove('lost-life-anim'), 600);
        }
      }
    }
  }
}

function lostLife() {
  lives--;
  updateLivesUI();
  updateStreakDots(false);
  if (lives <= 0) {
    livesExhausted = true;
    setTimeout(triggerGameOver, 600);
  } else {
    AudioFX.playLostLife();
    revealAnswer();
  }
}

function updateStarsUI() {
  const el = document.getElementById('stars-count');
  if (el) {
    el.textContent = `⭐ ${stars}`;
    el.classList.remove('add-star-anim');
    el.offsetHeight; // trigger reflow
    el.classList.add('add-star-anim');
  }
}

// ═══════════════════════════════════════
// START / LOAD GAME
// ═══════════════════════════════════════
function startGame() {
  questions      = buildRound(selectedCategory);
  currentQIndex  = 0;
  score          = 0;
  correctIDs     = 0;
  correctTrivia  = 0;
  funFactsEarned = 0;
  totalCorrect   = 0;
  streakCount    = 0;
  lives          = 3;
  stars          = 0;
  livesExhausted = false;

  streakDots.forEach(d => d.classList.remove('filled'));
  scoreDisplay.textContent = 0;
  updateLivesUI();
  updateStarsUI();

  // Reset Results card visual style to non-game-over
  const titleEl = document.getElementById('results-title');
  if (titleEl) {
    titleEl.classList.remove('game-over-title');
    titleEl.textContent = 'Amazing Work!';
  }
  document.getElementById('results-sub').textContent = 'You finished the round!';

  showPage('game');
  loadQuestion();
}

function loadQuestion() {
  const q = questions[currentQIndex];
  tries          = 0;
  phase          = 1;
  gotIDCorrect   = false;
  triviaAnswered = false;

  questionCounter.textContent = `Q ${currentQIndex + 1} / ${ROUND_SIZE}`;
  categoryBadge.textContent   = `${catIcon[q.category] || '🎓'} ${q.category}`;
  progressBar.style.width     = `${(currentQIndex / ROUND_SIZE) * 100}%`;

  renderFlashcardImage(q);
  flashcardLabel.textContent = q.label;

  flashcard.style.animation = 'none';
  flashcard.offsetHeight;
  flashcard.style.animation = '';

  buildLetterBoxes();
  showPhase(1);
  answerFeedback.textContent = '';
  answerFeedback.className   = 'answer-feedback';
  triesInfo.style.display    = 'block';
  updateTriesUI();
  revealedAnswer.classList.add('hidden');
  revealedText.textContent   = '';

  startTimer();
}

// ═══════════════════════════════════════
// RENDER FLASHCARD IMAGE
// ═══════════════════════════════════════
function renderFlashcardImage(q) {
  if (q.imageUrl) {
    flashcardImage.innerHTML = `<img src="${q.imageUrl}" alt="${q.name} flag" class="flag-img" />`;
  } else if (q.renderType === 'color') {
    flashcardImage.innerHTML = `<div class="color-swatch" style="background:${q.colorValue}"></div>`;
  } else if (q.renderType === 'shape') {
    flashcardImage.innerHTML = '';
    flashcardImage.textContent = q.shapeEmoji;
    flashcardImage.style.fontSize = '6rem';
  } else {
    flashcardImage.innerHTML = '';
    flashcardImage.textContent = q.emoji;
    flashcardImage.style.fontSize = '5.5rem';
  }
}

// ═══════════════════════════════════════
// BUILD LETTER BOXES
// ═══════════════════════════════════════
function buildLetterBoxes() {
  const q = questions[currentQIndex];
  letterBoxes.innerHTML = '';
  const parts = q.name.split(' ');
  let globalIndex = 0;

  parts.forEach((part, pIdx) => {
    part.split('').forEach(() => {
      const input = document.createElement('input');
      input.type = 'text'; input.maxLength = 1; input.className = 'letter-box';
      input.dataset.index = globalIndex;
      input.autocomplete = 'off'; input.autocorrect = 'off';
      input.autocapitalize = 'off'; input.spellcheck = false;
      input.addEventListener('input', onLetterInput);
      input.addEventListener('keydown', onLetterKeydown);
      input.addEventListener('paste', onLetterPaste);
      letterBoxes.appendChild(input);
      globalIndex++;
    });
    if (pIdx < parts.length - 1) {
      const spacer = document.createElement('div');
      spacer.style.cssText = 'width:10px;height:54px;flex-shrink:0;';
      letterBoxes.appendChild(spacer);
    }
  });

  const firstBox = letterBoxes.querySelector('.letter-box');
  if (firstBox) firstBox.focus();
}

function onLetterInput(e) {
  const input = e.target;
  const val = input.value.replace(/[^a-zA-Z]/g, '');
  input.value = val.slice(-1).toUpperCase();
  if (input.value) {
    const nextIndex = parseInt(input.dataset.index) + 1;
    const nextBox = letterBoxes.querySelector(`[data-index="${nextIndex}"]`);
    if (nextBox) nextBox.focus();
    else document.getElementById('btn-submit-p1').focus();
  }
}
function onLetterKeydown(e) {
  if (e.key === 'Backspace' && !e.target.value) {
    const prev = letterBoxes.querySelector(`[data-index="${parseInt(e.target.dataset.index) - 1}"]`);
    if (prev) { prev.value = ''; prev.focus(); }
  }
  if (e.key === 'Enter') checkPhase1();
}
function onLetterPaste(e) {
  e.preventDefault();
  const text = (e.clipboardData || window.clipboardData).getData('text').replace(/\s/g,'').toUpperCase();
  const boxes = [...letterBoxes.querySelectorAll('.letter-box')];
  let ci = parseInt(e.target.dataset.index);
  text.split('').forEach((ch, i) => { if (boxes[ci + i]) boxes[ci + i].value = ch; });
}

// ═══════════════════════════════════════
// SHOW PHASE
// ═══════════════════════════════════════
function showPhase(p) {
  phase = p;
  if (p === 1) {
    answerPhase1.classList.remove('hidden');
    answerPhase2.classList.add('hidden');
    phaseDot1.classList.add('active'); phaseDot2.classList.remove('active');
  } else {
    answerPhase1.classList.add('hidden');
    answerPhase2.classList.remove('hidden');
    phaseDot1.classList.remove('active'); phaseDot2.classList.add('active');
    btnNext.classList.add('hidden');
    triviaFeedback.textContent = '';
    triviaFeedback.className   = 'answer-feedback';
    triviaInput.value          = '';
    triviaInput.focus();
    const q = questions[currentQIndex];
    triviaQuestion.textContent = q.trivia;
    triviaHint.textContent     = `💡 Hint: ${q.triviaHint}`;
    flashcardLabel.textContent = '🎯 Bonus Trivia!';
  }
}
function updateTriesUI() { tryNum.textContent = tries + 1; }

// ═══════════════════════════════════════
// CHECK PHASE 1 — Identification
// ═══════════════════════════════════════
function checkPhase1() {
  const q = questions[currentQIndex];
  const boxes = [...letterBoxes.querySelectorAll('.letter-box')];
  const typed    = boxes.map(b => b.value.toLowerCase()).join('');
  const expected = q.name.replace(/ /g, '').toLowerCase();

  if (typed === expected) {
    boxes.forEach(b => b.classList.add('correct'));
    showFeedback(answerFeedback, '✅ Correct! Great job!', 'correct');
    stopTimer();
    AudioFX.playCorrect();
    gotIDCorrect = true;
    correctIDs++;
    score += 10;
    stars++;
    updateStarsUI();
    scoreDisplay.textContent = score;
    triesInfo.style.display  = 'none';

    totalCorrect++;
    updateStreakDots(true);
    if (totalCorrect % 5 === 0) {
      setTimeout(() => showFunFact(), 900);
    } else {
      setTimeout(() => { showPhase(2); startTimer(); }, 1000);
    }
  } else {
    boxes.forEach(b => { if (b.value) b.classList.add('wrong'); });
    setTimeout(() => boxes.forEach(b => b.classList.remove('wrong')), 500);
    tries++;
    updateTriesUI();
    
    // Play wrong chime for errors
    AudioFX.playIncorrect();

    const msgs = ['❌ Not quite! Try again…', '😅 Hmm, think harder!', '🤔 Almost — one more look!', '💪 One last try!', '😬 This is your last chance!'];
    showFeedback(answerFeedback, msgs[Math.min(tries - 1, msgs.length - 1)], 'wrong');
    if (tries >= MAX_TRIES) {
      lostLife();
    }
  }
}

function revealAnswer() {
  stopTimer();
  const q = questions[currentQIndex];
  revealedText.textContent = q.name.toUpperCase();
  revealedAnswer.classList.remove('hidden');
  answerPhase1.classList.add('hidden');
  triesInfo.style.display = 'none';
}

// ═══════════════════════════════════════
// CHECK PHASE 2 — Trivia
// ═══════════════════════════════════════
function checkPhase2() {
  if (triviaAnswered) return;
  const q = questions[currentQIndex];
  const typed = triviaInput.value.trim().toLowerCase();
  if (!typed) return;

  const accepted = q.triviaAccepted.map(a => a.toLowerCase());
  const isCorrect = accepted.some(a => typed === a || typed.includes(a) || a.includes(typed));

  if (isCorrect) {
    showTriviaFeedback('🎉 Brilliant! That\'s correct!', true);
    correctTrivia++;
    score += 5;
    stars++;
    updateStarsUI();
    scoreDisplay.textContent = score;
    triviaAnswered = true;
    stopTimer();
    AudioFX.playCorrect();

    totalCorrect++;
    updateStreakDots(true);
    if (totalCorrect % 5 === 0) {
      setTimeout(() => showFunFact(), 900);
    } else {
      setTimeout(nextQuestion, 1600);
    }
  } else {
    // Missing bonus question does NOT reduce lives
    showTriviaFeedback(`❌ Not quite! The answer: ${q.triviaAccepted[0]}`, false);
    triviaAnswered = true;
    stopTimer();
    AudioFX.playIncorrect();
    updateStreakDots(false);
    btnNext.classList.remove('hidden');
  }
}

// ═══════════════════════════════════════
// FUN FACT MODAL
// ═══════════════════════════════════════
function showFunFact() {
  stopTimer();
  AudioFX.playPowerUp();
  const fact = funFacts[funFactsEarned % funFacts.length];
  funFactsEarned++;
  modalFactText.textContent = fact;
  funFactModal.classList.remove('hidden');
}
function hideFunFact() {
  funFactModal.classList.add('hidden');
  if (phase === 1 && gotIDCorrect) { showPhase(2); startTimer(); }
  else { nextQuestion(); }
}
document.getElementById('btn-continue').addEventListener('click', hideFunFact);

// ═══════════════════════════════════════
// NEXT QUESTION OR LEVEL CHECK
// ═══════════════════════════════════════
function nextQuestion() {
  currentQIndex++;
  if (currentQIndex >= ROUND_SIZE) { endGame(); return; }
  loadQuestion();
}

// ═══════════════════════════════════════
// FEEDBACK HELPERS
// ═══════════════════════════════════════
function showFeedback(el, msg, type) { el.textContent = msg; el.className = `answer-feedback ${type}`; }
function showTriviaFeedback(msg, correct) { triviaFeedback.textContent = msg; triviaFeedback.className = `answer-feedback ${correct ? 'correct' : 'wrong'}`; }

// ═══════════════════════════════════════
// GAME OVER (EXHAUSTED LIVES)
// ═══════════════════════════════════════
function triggerGameOver() {
  stopTimer();
  const catName = questions[currentQIndex]?.category || 'Selected';
  document.getElementById('results-emoji').textContent = '💀';
  
  const titleEl = document.getElementById('results-title');
  titleEl.textContent = 'GAME OVER!';
  titleEl.classList.add('game-over-title');
  
  document.getElementById('results-sub').textContent = `Out of Lives! 💔`;
  document.getElementById('results-message').textContent = `Oh no! You ran out of lives in the "${catName}" category. You managed to gather ⭐ ${stars} stars. Write down your name and challenge yourself to secure a place on the Leaderboard!`;

  document.getElementById('final-score').textContent   = score;
  document.getElementById('final-correct').textContent = `${correctIDs}/${ROUND_SIZE}`;
  document.getElementById('final-trivia').textContent  = `${correctTrivia}/${ROUND_SIZE}`;
  document.getElementById('final-facts').textContent   = funFactsEarned;

  saveLeaderboard(getPlayerName(), stars);
  AudioFX.playGameOver();
  showPage('results');
}

// ═══════════════════════════════════════
// END GAME (COMPLETED)
// ═══════════════════════════════════════
function endGame() {
  stopTimer();
  progressBar.style.width = '100%';
  sessionScore += score;
  document.getElementById('session-score').textContent = sessionScore;

  document.getElementById('final-score').textContent   = score;
  document.getElementById('final-correct').textContent = `${correctIDs}/${ROUND_SIZE}`;
  document.getElementById('final-trivia').textContent  = `${correctTrivia}/${ROUND_SIZE}`;
  document.getElementById('final-facts').textContent   = funFactsEarned;

  const pct = (correctIDs / ROUND_SIZE) * 100;
  let emoji, title, sub, msg;
  if (pct >= 90) {
    emoji = '🏆'; title = 'Genius Level!'; sub = 'You absolutely crushed it!';
    msg   = `Wow! You correctly identified ${correctIDs}/${ROUND_SIZE} categories and answered ${correctTrivia} trivia correctly. You scored ⭐ ${stars} stars!`;
  } else if (pct >= 70) {
    emoji = '🥇'; title = 'Great Job!'; sub = 'You really know your stuff!';
    msg   = `Outstanding! You identified ${correctIDs} cards, nailed ${correctTrivia} bonus questions, and secured ⭐ ${stars} stars!`;
  } else if (pct >= 50) {
    emoji = '🎯'; title = 'Good Effort!'; sub = 'You\'re on the right track!';
    msg   = `Nice! You finished with ${correctIDs} identifications and got ⭐ ${stars} stars. Try another category!`;
  } else {
    emoji = '🌱'; title = 'Keep Learning!'; sub = 'Every expert was once a beginner!';
    msg   = `Nice try! You finished with ${correctIDs} identifications and got ⭐ ${stars} stars. Practice makes perfect!`;
  }

  document.getElementById('results-emoji').textContent   = emoji;
  const titleEl = document.getElementById('results-title');
  titleEl.textContent = title;
  titleEl.classList.remove('game-over-title');
  document.getElementById('results-sub').textContent     = sub;
  document.getElementById('results-message').textContent = msg;

  saveLeaderboard(getPlayerName(), stars);
  AudioFX.playGameWin();
  showPage('results');
  if (pct >= 70) launchConfetti();
}

// ═══════════════════════════════════════
// CONFETTI
// ═══════════════════════════════════════
function launchConfetti() {
  const colors = ['#C84B8F','#f59e0b','#10b981','#ef4444','#3b82f6','#ec4899','#fde68a'];
  for (let i = 0; i < 90; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-particle';
      el.style.cssText = `
        left:${Math.random()*100}vw; top:-20px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        width:${6+Math.random()*10}px; height:${6+Math.random()*10}px;
        border-radius:${Math.random()>0.5?'50%':'2px'};
        animation-duration:${1.5+Math.random()*2}s;
        animation-delay:${Math.random()*0.4}s;
      `;
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 25);
  }
}

// ═══════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════
document.getElementById('btn-start').addEventListener('click', () => {
  const nameVal = usernameInput.value.trim();
  if (!nameVal) {
    usernameInput.classList.add('input-error');
    setTimeout(() => usernameInput.classList.remove('input-error'), 450);
    usernameInput.focus();
    AudioFX.playIncorrect();
  } else {
    localStorage.setItem('learners-username', nameVal);
    document.getElementById('current-username').textContent = nameVal;
    showPage('categories');
    renderLeaderboard();
  }
});

document.getElementById('btn-cat-back').addEventListener('click', () => showPage('home'));
document.getElementById('btn-back').addEventListener('click', () => { stopTimer(); showPage('categories'); });
document.getElementById('btn-submit-p1').addEventListener('click', checkPhase1);
document.getElementById('btn-submit-p2').addEventListener('click', checkPhase2);
document.getElementById('btn-next').addEventListener('click', nextQuestion);
document.getElementById('btn-next-revealed').addEventListener('click', () => {
  revealedAnswer.classList.add('hidden');
  if (gotIDCorrect) { showPhase(2); startTimer(); } else { nextQuestion(); }
});
document.getElementById('btn-play-again').addEventListener('click', startGame);
document.getElementById('btn-change-cat').addEventListener('click', () => showPage('categories'));
document.getElementById('btn-results-home').addEventListener('click', () => showPage('home'));
triviaInput.addEventListener('keydown', e => { if (e.key === 'Enter') checkPhase2(); });

