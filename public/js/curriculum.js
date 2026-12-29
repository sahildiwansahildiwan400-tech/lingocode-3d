// LingoCode 3D — Full Mastery Curricula
// Track A: Complete 20-Level Language Academy (Beginner -> Fluent Speaker)
// Track B: Complete 12-Level Coding Academy (JS / Python -> 3D Robot Boss)

export const LANGUAGE_TRACK_LEVELS = [
  { id: 'lang-1',  num: 1,  type: 'vocab',     icon: '🌱', color: '#22c55e', title: 'Greetings & First Sounds',      subtitle: 'Alphabet/script guide & polite greetings',     buildsOn: 'Start here — beginner sounds & greetings', coinsReward: 100, scoreReward: 240, vocabKeys: ['hello', 'good', 'thankyou', 'please', 'sorry', 'goodbye'], showScriptTip: true },
  { id: 'lang-2',  num: 2,  type: 'vocab',     icon: '🍎', color: '#10b981', title: 'Everyday Words & Numbers',      subtitle: 'Numbers, water, tea, food & friends',          buildsOn: 'Builds on L1 greetings + adds daily nouns', coinsReward: 110, scoreReward: 260, vocabKeys: ['one', 'two', 'three', 'water', 'tea', 'food', 'apple', 'friend'] },
  { id: 'lang-3',  num: 3,  type: 'vocab',     icon: '🏠', color: '#14b8a6', title: 'Pronouns, Places & World',      subtitle: 'I/You, house, school, city, book, sun',        buildsOn: 'Adds people & places around your life', coinsReward: 120, scoreReward: 280, vocabKeys: ['i_word', 'you_word', 'house', 'school', 'city', 'book', 'sun', 'tree'] },
  { id: 'lang-4',  num: 4,  type: 'vocab',     icon: '⚡', color: '#06b6d4', title: 'Action Verbs (Doing Words)',    subtitle: 'Go, eat, drink, learn, help, like, read',      buildsOn: 'Connects L3 pronouns to real actions', coinsReward: 130, scoreReward: 300, vocabKeys: ['go', 'eat', 'drink', 'learn_v', 'help', 'like', 'read', 'happy'] },
  { id: 'lang-5',  num: 5,  type: 'grammar',   set: 'basics', icon: '📘', color: '#3b82f6', title: 'Grammar Basics & Word Order', subtitle: 'Subject + Verb + Object rules', buildsOn: 'Combines L3 pronouns + L4 verbs cleanly', coinsReward: 150, scoreReward: 350 },
  { id: 'lang-6',  num: 6,  type: 'sentence',  set: 'sentences', icon: '🧩', color: '#6366f1', title: 'Build First Real Sentences', subtitle: 'Form natural everyday sentences', buildsOn: 'Applies L1–L5 words & grammar together', coinsReward: 160, scoreReward: 380 },
  { id: 'lang-7',  num: 7,  type: 'sentence',  set: 'travelSentences', icon: '❓', color: '#8b5cf6', title: 'Questions & Polite Requests', subtitle: 'Where, How, Please & polite asks', buildsOn: 'Extends L6 sentences into real questions', coinsReward: 170, scoreReward: 400 },
  { id: 'lang-8',  num: 8,  type: 'grammar',   set: 'tenses', icon: '⏳', color: '#a855f7', title: 'Tenses: Past, Present, Future', subtitle: 'Talk about yesterday, today & tomorrow', buildsOn: 'Upgrades L4 verbs across real timelines', coinsReward: 180, scoreReward: 430 },
  { id: 'lang-9',  num: 9,  type: 'speaking',  set: 'basics', icon: '🎤', color: '#ec4899', title: 'Speaking Studio: Say It Aloud', subtitle: 'Speak real phrases into your mic!', buildsOn: 'Turns L1–L8 reading into spoken voice', coinsReward: 200, scoreReward: 480 },
  { id: 'lang-10', num: 10, type: 'dialogue',  set: 'cafe', icon: '☕', color: '#f43f5e', title: 'Café Conversation Roleplay', subtitle: '4-turn live café ordering dialogue', buildsOn: 'Uses polite requests & replies live', coinsReward: 210, scoreReward: 500 },
  { id: 'lang-11', num: 11, type: 'vocab',     icon: '🌅', color: '#f97316', title: 'Adjectives & Describing Life', subtitle: 'Big, small, fast, slow, new, good', buildsOn: 'Makes your speech expressive & natural', coinsReward: 160, scoreReward: 400, vocabKeys: ['big', 'small', 'fast', 'good_adj', 'new_w', 'warm', 'easy', 'today'] },
  { id: 'lang-12', num: 12, type: 'listening', icon: '🎧', color: '#f59e0b', title: 'Listening & Ear Fluency Drill', subtitle: 'Understand spoken words instantly', buildsOn: 'Trains natural listening speed (L1–L11)', coinsReward: 210, scoreReward: 520 },
  { id: 'lang-13', num: 13, type: 'dialogue',  set: 'directions', icon: '🧭', color: '#eab308', title: 'City & Directions Roleplay', subtitle: 'Ask & understand travel directions', buildsOn: 'Combines L7 questions + L11 adjectives', coinsReward: 220, scoreReward: 540 },
  { id: 'lang-14', num: 14, type: 'grammar',   set: 'connectors', icon: '🔗', color: '#84cc16', title: 'Connectors: And, But, Because', subtitle: 'Link ideas into fluent longer thoughts', buildsOn: 'Transforms short lines into fluent speech', coinsReward: 220, scoreReward: 550 },
  { id: 'lang-15', num: 15, type: 'dialogue',  set: 'shopping', icon: '🛒', color: '#10b981', title: 'Market & Shopping Roleplay', subtitle: 'Ask prices, buy items & thank kindly', buildsOn: 'Uses L2 numbers + polite negotiation', coinsReward: 230, scoreReward: 570 },
  { id: 'lang-16', num: 16, type: 'sentence',  set: 'fluentSentences', icon: '📖', color: '#0ea5e9', title: 'Fluent Multi-Clause Sentences', subtitle: 'Express reasons, plans & preferences', buildsOn: 'Implements L8 tenses + L14 connectors', coinsReward: 240, scoreReward: 600 },
  { id: 'lang-17', num: 17, type: 'speaking',  set: 'fluent', icon: '🗣️', color: '#2563eb', title: 'Confident Speaking Challenge', subtitle: 'Speak full natural sentences aloud!', buildsOn: 'Real-time spoken fluency practice', coinsReward: 260, scoreReward: 650 },
  { id: 'lang-18', num: 18, type: 'dialogue',  set: 'intro', icon: '🤝', color: '#7c3aed', title: 'Self-Intro & Interview Talk', subtitle: 'Introduce yourself with confidence', buildsOn: 'Ready for friends, school & interviews', coinsReward: 280, scoreReward: 700 },
  { id: 'lang-19', num: 19, type: 'listening', icon: '⚡', color: '#c026d3', title: 'Rapid Fluency Warmup', subtitle: 'High-speed audio recall before final', buildsOn: 'Sharpens reflexes across all 18 levels', coinsReward: 300, scoreReward: 750, fastPool: ['happy', 'school', 'big', 'fast', 'easy', 'today', 'learn_v', 'friend'] },
  { id: 'lang-20', num: 20, type: 'lang-exam', icon: '🏆', color: '#eab308', title: 'Grand Fluency Graduation Exam', subtitle: 'Final mastery -> Fluency Certificate!', buildsOn: 'Certifies full L1–L19 speaking mastery', coinsReward: 500, scoreReward: 1500 }
];

export const CODING_TRACK_LEVELS = [
  { id: 'code-1',  num: 1,  type: 'coding', taskKey: 'output',     icon: '🖥️', color: '#38bdf8', title: 'First Output & Strings',      subtitle: 'Make computers speak with print / log',   buildsOn: 'Beginner starting point — zero experience', coinsReward: 110, scoreReward: 260 },
  { id: 'code-2',  num: 2,  type: 'coding', taskKey: 'variables',  icon: '📦', color: '#3b82f6', title: 'Variables & Data Types',      subtitle: 'Store numbers & text cleanly',            buildsOn: 'Saves L1 values for reuse', coinsReward: 120, scoreReward: 290 },
  { id: 'code-3',  num: 3,  type: 'coding', taskKey: 'math',       icon: '➕', color: '#6366f1', title: 'Math & Operators',            subtitle: 'Calculate totals, scores & multipliers',  buildsOn: 'Combines L2 variables with operators', coinsReward: 130, scoreReward: 320 },
  { id: 'code-4',  num: 4,  type: 'coding', taskKey: 'strings',    icon: '🔤', color: '#8b5cf6', title: 'Strings & Text Joining',      subtitle: 'Combine greetings & dynamic messages',    buildsOn: 'Joins L1 strings with L2 variables', coinsReward: 150, scoreReward: 360 },
  { id: 'code-5',  num: 5,  type: 'coding', taskKey: 'conditions', icon: '⚡', color: '#a855f7', title: 'Conditions (If / Else)',      subtitle: 'Teach code to make smart decisions',      buildsOn: 'Checks L2–L3 values using logic', coinsReward: 170, scoreReward: 410 },
  { id: 'code-6',  num: 6,  type: 'robot',  gridId: 'basic',       icon: '🤖', color: '#06b6d4', title: 'Loops in 3D Robot Arena',     subtitle: 'Program a live 3D robot with for-loops!', buildsOn: 'Automates repeated steps live in 3D', coinsReward: 210, scoreReward: 500 },
  { id: 'code-7',  num: 7,  type: 'coding', taskKey: 'arrays',     icon: '📚', color: '#14b8a6', title: 'Arrays / Lists & Indexing',   subtitle: 'Ordered collections & zero-indexing',     buildsOn: 'Stores many L2 items in one variable', coinsReward: 190, scoreReward: 460 },
  { id: 'code-8',  num: 8,  type: 'coding', taskKey: 'loopsCode',  icon: '🔁', color: '#10b981', title: 'For-Loops in Real Code',      subtitle: 'Write real loop syntax to repeat work',   buildsOn: 'Turns L6 visual loops into real code', coinsReward: 210, scoreReward: 520 },
  { id: 'code-9',  num: 9,  type: 'coding', taskKey: 'functions',  icon: '⚙️', color: '#f59e0b', title: 'Functions & Return Values',   subtitle: 'Build clean, reusable functions',         buildsOn: 'Packages logic & math into blocks', coinsReward: 220, scoreReward: 550 },
  { id: 'code-10', num: 10, type: 'coding', taskKey: 'objects',    icon: '🗂️', color: '#f97316', title: 'Objects / Dictionaries',      subtitle: 'Model real players with key-value data',  buildsOn: 'Groups related variables cleanly', coinsReward: 240, scoreReward: 600 },
  { id: 'code-11', num: 11, type: 'coding', taskKey: 'debug',      icon: '🛠️', color: '#ec4899', title: 'Debugging Broken Programs',   subtitle: 'Find & fix real-world coding bugs',       buildsOn: 'Uses every skill from L1 to L10', coinsReward: 260, scoreReward: 650 },
  { id: 'code-12', num: 12, type: 'robot',  gridId: 'advanced', isFinal: true, icon: '🏆', color: '#eab308', title: '3D Robot Boss & Graduation', subtitle: 'Zig-zag loop exam -> Coding Certificate!', buildsOn: 'Final 3D mastery challenge!', coinsReward: 450, scoreReward: 1200 }
];

export const SCRIPT_TIPS = {
  en: 'English Tip: 26 letters (vowels: A, E, I, O, U). Focus on word stress — e.g., he-LOH, THANK yoo!',
  es: 'Spanish Tip: Letters sound as written! ñ sounds like "ny", and ¿/¡ open questions/exclamations.',
  fr: 'French Tip: Final consonants (-s, -t, -x) are often silent — "Merci" = mehr-SEE.',
  ja: 'Japanese Tip: Hiragana is phonetic (あ a, い i, う u, え e, お o). Romaji guides your reading!',
  de: 'German Tip: Every NOUN starts with a Capital Letter (Wasser, Haus). "W" sounds like English "V"!',
  hi: 'Hindi (Devanagari): Phonetic left-to-right script with matras. Read every sound as written!'
};

export const EXTRA_VOCAB = {
  en: {
    sorry: { word: 'Sorry', phonetic: 'SOR-ee', example: 'Sorry, I am late.' },
    goodbye: { word: 'Goodbye', phonetic: 'good-BYE', example: 'Goodbye, see you tomorrow!' },
    i_word: { word: 'I', phonetic: 'eye', example: 'I am learning English.' },
    you_word: { word: 'You', phonetic: 'yoo', example: 'You are doing great!' },
    go: { word: 'Go', phonetic: 'goh', example: 'I go to school.' },
    eat: { word: 'Eat', phonetic: 'eet', example: 'I eat an apple.' },
    drink: { word: 'Drink', phonetic: 'drink', example: 'I drink water.' },
    learn_v: { word: 'Learn', phonetic: 'lern', example: 'We learn every day.' },
    help: { word: 'Help', phonetic: 'help', example: 'Please help me.' },
    like: { word: 'Like', phonetic: 'lyke', example: 'I like warm tea.' },
    read: { word: 'Read', phonetic: 'reed', example: 'I read a book.' },
    big: { word: 'Big', phonetic: 'big', example: 'That is a big house.' },
    small: { word: 'Small', phonetic: 'smawl', example: 'A small sweet apple.' },
    fast: { word: 'Fast', phonetic: 'fast', example: 'You learn very fast!' },
    good_adj: { word: 'Good', phonetic: 'good', example: 'This is a good book.' },
    new_w: { word: 'New', phonetic: 'nyoo', example: 'I learned a new word.' },
    warm: { word: 'Warm', phonetic: 'worm', example: 'Warm tea feels nice.' },
    easy: { word: 'Easy', phonetic: 'EE-zee', example: 'Practice makes it easy.' },
    today: { word: 'Today', phonetic: 'tuh-DAY', example: 'Today is a sunny day.' }
  },
  es: {
    sorry: { word: 'Lo siento', phonetic: 'loh SYEHN-toh', example: 'Lo siento, amigo.' },
    goodbye: { word: 'Adiós', phonetic: 'ah-DYOHS', example: '¡Adiós, hasta mañana!' },
    i_word: { word: 'Yo', phonetic: 'yoh', example: 'Yo aprendo español.' },
    you_word: { word: 'Tú', phonetic: 'too', example: 'Tú eres mi amigo.' },
    go: { word: 'Ir', phonetic: 'eer', example: 'Voy a la escuela.' },
    eat: { word: 'Comer', phonetic: 'koh-MEHR', example: 'Quiero comer.' },
    drink: { word: 'Beber', phonetic: 'beh-BEHR', example: 'Bebo agua.' },
    learn_v: { word: 'Aprender', phonetic: 'ah-prehn-DEHR', example: 'Me gusta aprender.' },
    help: { word: 'Ayudar', phonetic: 'ah-yoo-DAHR', example: '¿Puedes ayudar?' },
    like: { word: 'Gustar', phonetic: 'goos-TAHR', example: 'Me gusta el té.' },
    read: { word: 'Leer', phonetic: 'leh-EHR', example: 'Leo un libro.' },
    big: { word: 'Grande', phonetic: 'GRAHN-deh', example: 'Una casa grande.' },
    small: { word: 'Pequeño', phonetic: 'peh-KEH-nyoh', example: 'Un libro pequeño.' },
    fast: { word: 'Rápido', phonetic: 'RAH-pee-doh', example: 'Hablas rápido.' },
    good_adj: { word: 'Bueno', phonetic: 'BWEH-noh', example: 'Muy bueno.' },
    new_w: { word: 'Nuevo', phonetic: 'NWEH-boh', example: 'Un amigo nuevo.' },
    warm: { word: 'Tibio', phonetic: 'TEE-byoh', example: 'Té tibio.' },
    easy: { word: 'Fácil', phonetic: 'FAH-seel', example: 'Es muy fácil.' },
    today: { word: 'Hoy', phonetic: 'oy', example: 'Hoy estudio español.' }
  },
  fr: {
    sorry: { word: 'Pardon', phonetic: 'par-DOHN', example: 'Pardon, excusez-moi.' },
    goodbye: { word: 'Au revoir', phonetic: 'oh ruh-VWAR', example: 'Au revoir !' },
    i_word: { word: 'Je', phonetic: 'zhuh', example: 'Je parle français.' },
    you_word: { word: 'Tu', phonetic: 'too', example: 'Tu es mon ami.' },
    go: { word: 'Aller', phonetic: 'ah-LAY', example: 'Je vais à l’école.' },
    eat: { word: 'Manger', phonetic: 'mahn-ZHAY', example: 'Je mange une pomme.' },
    drink: { word: 'Boire', phonetic: 'bwahr', example: 'Je bois de l’eau.' },
    learn_v: { word: 'Apprendre', phonetic: 'ah-PRAHN-druh', example: 'J’aime apprendre.' },
    help: { word: 'Aider', phonetic: 'ay-DAY', example: 'Pouvez-vous m’aider ?' },
    like: { word: 'Aimer', phonetic: 'eh-MAY', example: 'J’aime le thé.' },
    read: { word: 'Lire', phonetic: 'leer', example: 'Je lis un livre.' },
    big: { word: 'Grand', phonetic: 'grahn', example: 'Une grande maison.' },
    small: { word: 'Petit', phonetic: 'puh-TEE', example: 'Un petit livre.' },
    fast: { word: 'Rapide', phonetic: 'rah-PEED', example: 'C’est rapide.' },
    good_adj: { word: 'Bon', phonetic: 'bohn', example: 'Très bon !' },
    new_w: { word: 'Nouveau', phonetic: 'noo-VOH', example: 'Un nouveau mot.' },
    warm: { word: 'Chaud', phonetic: 'shoh', example: 'Un thé chaud.' },
    easy: { word: 'Facile', phonetic: 'fah-SEEL', example: 'C’est facile.' },
    today: { word: 'Aujourd’hui', phonetic: 'oh-zhoor-DWEE', example: 'Aujourd’hui il fait beau.' }
  },
  ja: {
    sorry: { word: 'ごめんなさい', phonetic: 'Gomen nasai', example: 'ごめんなさい。' },
    goodbye: { word: 'さようなら', phonetic: 'Sayounara', example: 'さようなら！' },
    i_word: { word: 'わたし', phonetic: 'Watashi', example: 'わたしは がくせい です。' },
    you_word: { word: 'あなた', phonetic: 'Anata', example: 'あなたは ともだち です。' },
    go: { word: 'いく', phonetic: 'Iku', example: 'がっこうへ いきます。' },
    eat: { word: 'たべる', phonetic: 'Taberu', example: 'りんごを たべます。' },
    drink: { word: 'のむ', phonetic: 'Nomu', example: 'みずを のみます。' },
    learn_v: { word: 'まなぶ', phonetic: 'Manabu', example: 'にほんごを まなびます。' },
    help: { word: 'たすける', phonetic: 'Tasukeru', example: 'たすけて ください。' },
    like: { word: 'すき', phonetic: 'Suki', example: 'おちゃが すき です。' },
    read: { word: 'よむ', phonetic: 'Yomu', example: 'ほんを よみます。' },
    big: { word: 'おおきい', phonetic: 'Ookii', example: 'おおきい いえ。' },
    small: { word: 'ちいさい', phonetic: 'Chiisai', example: 'ちいさい りんご。' },
    fast: { word: 'はやい', phonetic: 'Hayai', example: 'はやい です。' },
    good_adj: { word: 'いい', phonetic: 'Ii', example: 'いい ほん です。' },
    new_w: { word: 'あたらしい', phonetic: 'Atarashii', example: 'あたらしい ことば。' },
    warm: { word: 'あたたかい', phonetic: 'Atatakai', example: 'あたたかい おちゃ。' },
    easy: { word: 'かんたん', phonetic: 'Kantan', example: 'かんたん です！' },
    today: { word: 'きょう', phonetic: 'Kyou', example: 'きょうは いい てんき。' }
  },
  de: {
    sorry: { word: 'Entschuldigung', phonetic: 'ent-SHOOL-di-goong', example: 'Entschuldigung!' },
    goodbye: { word: 'Tschüss', phonetic: 'choos', example: 'Tschüss!' },
    i_word: { word: 'Ich', phonetic: 'ikh', example: 'Ich lerne Deutsch.' },
    you_word: { word: 'Du', phonetic: 'doo', example: 'Du bist toll!' },
    go: { word: 'Gehen', phonetic: 'GAY-en', example: 'Ich gehe zur Schule.' },
    eat: { word: 'Essen', phonetic: 'EH-sen', example: 'Ich esse einen Apfel.' },
    drink: { word: 'Trinken', phonetic: 'TRIN-ken', example: 'Ich trinke Wasser.' },
    learn_v: { word: 'Lernen', phonetic: 'LEHR-nen', example: 'Wir lernen gern.' },
    help: { word: 'Helfen', phonetic: 'HEL-fen', example: 'Kannst du helfen?' },
    like: { word: 'Mögen', phonetic: 'MUE-gen', example: 'Ich mag Tee.' },
    read: { word: 'Lesen', phonetic: 'LAY-zen', example: 'Ich lese ein Buch.' },
    big: { word: 'Groß', phonetic: 'grohs', example: 'Ein großes Haus.' },
    small: { word: 'Klein', phonetic: 'klyne', example: 'Ein kleiner Apfel.' },
    fast: { word: 'Schnell', phonetic: 'shnel', example: 'Sehr schnell!' },
    good_adj: { word: 'Gut', phonetic: 'goot', example: 'Ein gutes Buch.' },
    new_w: { word: 'Neu', phonetic: 'noy', example: 'Ein neues Wort.' },
    warm: { word: 'Warm', phonetic: 'varm', example: 'Warmer Tee.' },
    easy: { word: 'Einfach', phonetic: 'EYN-fakh', example: 'Das ist einfach!' },
    today: { word: 'Heute', phonetic: 'HOY-tuh', example: 'Heute lerne ich.' }
  },
  hi: {
    sorry: { word: 'माफ़ कीजिए', phonetic: 'Maaf kijiye', example: 'माफ़ कीजिए।' },
    goodbye: { word: 'अलविदा', phonetic: 'Alvida', example: 'अलविदा!' },
    i_word: { word: 'मैं', phonetic: 'Main', example: 'मैं सीख रहा हूँ।' },
    you_word: { word: 'आप', phonetic: 'Aap', example: 'आप मेरे दोस्त हैं।' },
    go: { word: 'जाना', phonetic: 'Jaana', example: 'मैं स्कूल जाता हूँ।' },
    eat: { word: 'खाना', phonetic: 'Khaana', example: 'मैं सेब खाता हूँ।' },
    drink: { word: 'पीना', phonetic: 'Peena', example: 'मैं पानी पीता हूँ।' },
    learn_v: { word: 'सीखना', phonetic: 'Seekhna', example: 'मुझे सीखना पसंद है।' },
    help: { word: 'मदद', phonetic: 'Madad', example: 'कृपया मदद करें।' },
    like: { word: 'पसंद', phonetic: 'Pasand', example: 'मुझे चाय पसंद है।' },
    read: { word: 'पढ़ना', phonetic: 'Padhna', example: 'मैं किताब पढ़ता हूँ।' },
    big: { word: 'बड़ा', phonetic: 'Bada', example: 'यह बड़ा घर है।' },
    small: { word: 'छोटा', phonetic: 'Chhota', example: 'एक छोटा सेब।' },
    fast: { word: 'तेज़', phonetic: 'Tez', example: 'तुम तेज़ सीखते हो!' },
    good_adj: { word: 'अच्छा', phonetic: 'Accha', example: 'अच्छी किताब।' },
    new_w: { word: 'नया', phonetic: 'Naya', example: 'एक नया शब्द।' },
    warm: { word: 'गर्म', phonetic: 'Garam', example: 'गर्म चाय।' },
    easy: { word: 'आसान', phonetic: 'Aasaan', example: 'यह आसान है!' },
    today: { word: 'आज', phonetic: 'Aaj', example: 'आज अच्छा दिन है।' }
  }
};

export const GRAMMAR_SETS = {
  basics: {
    en: [
      { rule: 'Subject + Verb + Object: The action sits BETWEEN the person and the thing.', example: 'I drink water.', q: 'Pick the correct English word order:', options: ['Water I drink.', 'I drink water.', 'Drink water I.', 'I water drink.'], correct: 1 },
      { rule: 'To Be: Use "I am", "He/She is", "You/We are".', example: 'I am happy today!', q: 'Fill the blank: "I ___ happy today."', options: ['is', 'are', 'am', 'be'], correct: 2 },
      { rule: 'Polite Requests: Use "Please" or "Can I have...?"', example: 'Can I have tea, please?', q: 'Which request sounds polite?', options: ['Give tea now.', 'Tea want I.', 'Can I have tea, please?', 'Where tea is?'], correct: 2 }
    ],
    es: [
      { rule: 'Basic Order (SVO): Subject + Verb + Object.', example: 'Yo bebo agua.', q: 'Which means "I drink water"?', options: ['Yo bebo agua.', 'Agua yo libro.', 'Gracias sol.', 'Casa bebo.'], correct: 0 },
      { rule: 'Use "Estoy" for temporary feelings.', example: 'Estoy feliz.', q: 'Fill the blank: "___ feliz hoy."', options: ['Agua', 'Estoy', 'Uno', 'Casa'], correct: 1 }
    ],
    fr: [
      { rule: 'Basic Order: Subject + Verb + Object ("Je" = I).', example: 'Je bois de l’eau.', q: 'Which means "I am happy"?', options: ['Je suis heureux.', 'Merci livre.', 'Pomme pont.', 'Bonjour eau.'], correct: 0 },
      { rule: 'Add "s’il vous plaît" for polite requests.', example: 'Un thé, s’il vous plaît.', q: 'Which means "please"?', options: ['Merci', 'S’il vous plaît', 'Arbre', 'Soleil'], correct: 1 }
    ],
    ja: [
      { rule: 'SOV Order: The VERB always goes at the END!', example: 'みずを のみます', q: 'Where does the verb go in Japanese?', options: ['Beginning', 'End', 'Middle', 'Skipped'], correct: 1 },
      { rule: 'Add "か (ka)" at the end to make a question.', example: 'おげんきですか？', q: 'Which sound forms a question?', options: ['か (ka)', 'き (ki)', 'ほん (hon)', 'いえ (ie)'], correct: 0 }
    ],
    de: [
      { rule: 'Verb-Second Rule: The verb stays in position #2!', example: 'Ich trinke Wasser.', q: 'Pick the correct sentence:', options: ['Ich trinke Wasser.', 'Wasser ich Buch.', 'Danke Sonne.', 'Baum ich.'], correct: 0 },
      { rule: 'Always Capitalize NOUNS in German!', example: 'Ich lese ein Buch.', q: 'Which noun is capitalized properly?', options: ['buch', 'Buch', 'iCH', 'tRINKE'], correct: 1 }
    ],
    hi: [
      { rule: 'SOV Order: Verb comes at the END.', example: 'मैं पानी पीता हूँ।', q: 'Pick the natural Hindi order:', options: ['पीता हूँ मैं पानी।', 'मैं पानी पीता हूँ।', 'पानी मैं किताब।', 'हूँ खुश मैं।'], correct: 1 },
      { rule: 'Use "आप" (Aap) for polite respect.', example: 'आप कैसे हैं?', q: 'Which pronoun is most respectful?', options: ['आप', 'एक', 'सेब', 'दो'], correct: 0 }
    ]
  },
  tenses: {
    en: [
      { rule: 'Present Simple (habits): "I learn English every day."', example: 'I drink water.', q: 'Pick the Present Simple sentence:', options: ['I learn every day.', 'I learned yesterday.', 'I will learn tomorrow.', 'Yesterday go school.'], correct: 0 },
      { rule: 'Past Simple (finished): Add "-ed" to regular verbs (learned, helped, played).', example: 'Yesterday I learned five words.', q: 'Which talks about YESTERDAY (Past)?', options: ['I will help you.', 'I helped my friend.', 'I help now.', 'I am help.'], correct: 1 },
      { rule: 'Future (plans): Use "will + verb".', example: 'Tomorrow I will speak fluently!', q: 'Which sentence is in the Future tense?', options: ['I read a book.', 'I read yesterday.', 'I will read tomorrow.', 'Reading book I.'], correct: 2 }
    ]
  },
  connectors: {
    en: [
      { rule: 'AND adds ideas together. BUT shows contrast. BECAUSE gives a reason.', example: 'I am happy because I learned a new word!', q: 'Choose the best connector: "I like tea, ___ I also drink water."', options: ['and', 'because', 'yesterday', 'small'], correct: 0 },
      { rule: 'Use "because" to explain WHY.', example: 'I study daily because I want fluency.', q: 'Fill in: "I am smiling ___ today is a good day."', options: ['because', 'but', 'apple', 'fast'], correct: 0 },
      { rule: 'Use "but" to show an opposite/contrast.', example: 'It is hard at first, but practice makes it easy!', q: 'Fill in: "This lesson was new, ___ it was easy!"', options: ['and', 'but', 'water', 'one'], correct: 1 }
    ]
  }
};

export const SPEAKING_DRILLS = {
  basics: [
    { phrase: 'Hello, how are you?', tip: 'Stress "he-LOH" and smile!' },
    { phrase: 'I am learning every day', tip: 'Say each word clearly & smoothly.' },
    { phrase: 'Thank you for your help', tip: 'Soft "TH" sound in Thank.' }
  ],
  fluent: [
    { phrase: 'I am very happy because I can speak English', tip: 'Pause gently before "because".' },
    { phrase: 'Can I have one warm tea, please?', tip: 'Lift your tone slightly at the end!' },
    { phrase: 'Tomorrow I will practice with my friend', tip: 'Keep a steady, confident rhythm.' }
  ]
};

export const FLUENT_SENTENCES = [
  { prompt: 'Express why you are happy today.', hint: 'Start with "I am happy because..."', tokens: ['I', 'am', 'happy', 'because', 'I', 'learn'], distractors: ['apple', 'two', 'tree'] },
  { prompt: 'Contrast effort with ease using "but".', hint: '"It is new" + "but" + "easy".', tokens: ['It', 'is', 'new', 'but', 'easy'], distractors: ['water', 'three', 'city'] },
  { prompt: 'Talk about your plan for tomorrow.', hint: 'Use "I will" + "read a book".', tokens: ['I', 'will', 'read', 'a', 'book'], distractors: ['sorry', 'big', 'tea'] }
];

export const DIALOGUE_SETS = {
  cafe: {
    en: [
      { npc: 'Barista', line: 'Good morning! Welcome to Sky Café. How are you today?', options: ['I am fine, thank you!', 'Book tree bridge.', 'Goodbye yesterday.'], correct: 0 },
      { npc: 'Barista', line: 'What would you like to drink?', options: ['Two school please.', 'One warm tea, please.', 'I am city.'], correct: 1 },
      { npc: 'Barista', line: 'Would you like a sweet apple with your tea?', options: ['Yes, please! Thank you.', 'No, I go water.', 'Where is name?'], correct: 0 },
      { npc: 'Barista', line: 'Have a wonderful day!', options: ['You too, goodbye!', 'Sorry, one book.', 'Eat robot.'], correct: 0 }
    ]
  },
  directions: {
    en: [
      { npc: 'Guide', line: 'Hello! Are you looking for something in the city?', options: ['Yes! Where is the school?', 'I eat water.', 'Three apple goodbye.'], correct: 0 },
      { npc: 'Guide', line: 'Walk straight across the big bridge, then turn left.', options: ['Thank you, is it far?', 'I am tree.', 'Small book please.'], correct: 0 },
      { npc: 'Guide', line: 'No, it is fast — only two minutes away!', options: ['Awesome, thank you so much!', 'Good morning yesterday.', 'No tea.'], correct: 0 }
    ]
  },
  shopping: {
    en: [
      { npc: 'Seller', line: 'Welcome! How can I help you today?', options: ['I would like three fresh apples, please.', 'School go fast.', 'Hello bridge.'], correct: 0 },
      { npc: 'Seller', line: 'That will be two coins each, six coins total.', options: ['Here you go, thank you!', 'I am small book.', 'Tomorrow water.'], correct: 0 },
      { npc: 'Seller', line: 'Thank you for shopping! See you again!', options: ['Thanks, have a good day!', 'Sorry apple.', 'Read tea.'], correct: 0 }
    ]
  },
  intro: {
    en: [
      { npc: 'New Friend', line: 'Hi there! What is your name and where are you from?', options: ['Hi! I am practicing English every day.', 'Water bridge book.', 'Big tea sorry.'], correct: 0 },
      { npc: 'New Friend', line: 'That is awesome! Why do you love learning?', options: ['Because I want to speak confidently everywhere!', 'Two tree house.', 'Goodbye apple.'], correct: 0 },
      { npc: 'New Friend', line: 'You speak really well! Let us talk again soon.', options: ['Thank you, my friend! See you soon!', 'I drink school.', 'Small robot.'], correct: 0 }
    ]
  }
};

export const EXTRA_CODING_TASKS = {
  js: {
    output: [
      { title: 'Print Your First Message', story: 'Print `"Hello World"` with `console.log`.', concept: 'Output', starter: 'console.log("___");', hint: 'Put `Hello World` inside quotes.', solution: 'console.log("Hello World");', explain: '`console.log("...")` displays output.', check: c => /console\.log\s*\(\s*(['"`])hello\s+world\1\s*\)/i.test(c.trim()) ? { ok: true, output: 'Hello World', msg: 'Your first JS program ran!' } : { ok: false, output: 'Expected Hello World', msg: 'Hint: console.log("Hello World");' } }
    ],
    variables: [
      { title: 'Store a Number', story: 'Create `let score = 100;`.', concept: 'Variables', starter: 'let score = ___;', hint: 'Write `100` without quotes.', solution: 'let score = 100;', explain: 'Variables save values for reuse.', check: c => /\b(let|const|var)\s+score\s*=\s*100\b/.test(c) ? { ok: true, output: 'score = 100', msg: 'Variable saved!' } : { ok: false, output: 'Expected 100', msg: 'Hint: let score = 100;' } }
    ],
    math: [
      { title: 'Add Two Coins', story: 'Set `total = coins + bonus`.', concept: 'Math', starter: 'let coins = 50;\nlet bonus = 30;\nlet total = ___;', hint: 'Use `coins + bonus`.', solution: 'let coins = 50;\nlet bonus = 30;\nlet total = coins + bonus;', explain: '`+` adds values together.', check: c => /total\s*=\s*(coins\s*\+\s*bonus|bonus\s*\+\s*coins|80)\b/.test(c) ? { ok: true, output: 'total = 80', msg: 'Calculated cleanly!' } : { ok: false, output: 'Expected 80', msg: 'Hint: coins + bonus' } }
    ],
    strings: [
      { title: 'Join Greeting + Name', story: 'Join `"Hello "` and `name` with `+`.', concept: 'Concatenation', starter: 'let name = "Aarav";\nlet msg = "Hello " + ___;', hint: 'Write `name` after `+`.', solution: 'let name = "Aarav";\nlet msg = "Hello " + name;', explain: '`+` joins strings together!', check: c => /msg\s*=\s*(['"`])Hello\s*\1\s*\+\s*name\b/.test(c) ? { ok: true, output: 'msg = "Hello Aarav"', msg: 'Strings joined!' } : { ok: false, output: 'Expected Hello Aarav', msg: 'Hint: "Hello " + name;' } }
    ],
    loopsCode: [
      { title: 'Write a Real for-Loop', story: 'Loop 5 times (`i < 5`).', concept: 'for-Loop Syntax', starter: 'for (let i = 0; i < ___; i++) {\n  collectCoin();\n}', hint: 'Replace ___ with `5`.', solution: 'for (let i = 0; i < 5; i++) {\n  collectCoin();\n}', explain: 'A `for` loop repeats its block until the condition turns false.', check: c => /i\s*<\s*5\s*;/.test(c) ? { ok: true, output: 'Loop ran 5 times!', msg: 'Real for-loop mastered!' } : { ok: false, output: 'Expected i < 5', msg: 'Hint: Replace ___ with 5' } }
    ],
    objects: [
      { title: 'Model a Player Object', story: 'Give `player` a `coins: 50` property.', concept: 'Objects', starter: 'let player = {\n  name: "Hero",\n  coins: ___\n};', hint: 'Write `50`.', solution: 'let player = {\n  name: "Hero",\n  coins: 50\n};', explain: 'Objects group related key-value pairs!', check: c => /coins\s*:\s*50\b/.test(c) ? { ok: true, output: '{ name: "Hero", coins: 50 }', msg: 'Object modeled!' } : { ok: false, output: 'Expected coins: 50', msg: 'Hint: coins: 50' } }
    ],
    debug: [
      { title: 'Fix the Broken Return', story: 'Fix `add(a, b)` so it returns `a + b`.', concept: 'Debugging', starter: 'function add(a, b) {\n  return a - b; // BUG!\n}', hint: 'Change `-` to `+`!', solution: 'function add(a, b) {\n  return a + b;\n}', explain: 'Debugging means spotting wrong logic and correcting it!', check: c => /return\s+a\s*\+\s*b\b/.test(c) ? { ok: true, output: 'add(4, 6) => 10', msg: 'Bug squashed!' } : { ok: false, output: 'Still returning wrong math...', msg: 'Hint: return a + b;' } }
    ]
  },
  py: {
    output: [
      { title: 'Print Your First Message', story: 'Print `"Hello World"` with Python `print()`.', concept: 'Output', starter: 'print("___")', hint: 'Put `Hello World` inside quotes.', solution: 'print("Hello World")', explain: '`print()` displays output in Python.', check: c => /print\s*\(\s*(['"])hello\s+world\1\s*\)/i.test(c.trim()) ? { ok: true, output: 'Hello World', msg: 'Your first Python program ran!' } : { ok: false, output: 'Expected Hello World', msg: 'Hint: print("Hello World")' } }
    ],
    variables: [
      { title: 'Store a Number', story: 'Create `score = 100`.', concept: 'Variables', starter: 'score = ___', hint: 'Write `100`.', solution: 'score = 100', explain: 'Python stores values without `let`.', check: c => /\bscore\s*=\s*100\b/.test(c) ? { ok: true, output: 'score = 100', msg: 'Variable saved!' } : { ok: false, output: 'Expected 100', msg: 'Hint: score = 100' } }
    ],
    math: [
      { title: 'Add Two Coins', story: 'Set `total = coins + bonus`.', concept: 'Math', starter: 'coins = 50\nbonus = 30\ntotal = ___', hint: 'Use `coins + bonus`.', solution: 'coins = 50\nbonus = 30\ntotal = coins + bonus', explain: '`+` adds numbers together.', check: c => /total\s*=\s*(coins\s*\+\s*bonus|bonus\s*\+\s*coins|80)\b/.test(c) ? { ok: true, output: 'total = 80', msg: 'Math mastered!' } : { ok: false, output: 'Expected 80', msg: 'Hint: coins + bonus' } }
    ],
    strings: [
      { title: 'Join Greeting + Name', story: 'Join `"Hello "` and `name` with `+`.', concept: 'Concatenation', starter: 'name = "Aarav"\nmsg = "Hello " + ___', hint: 'Write `name`.', solution: 'name = "Aarav"\nmsg = "Hello " + name', explain: '`+` concatenates strings in Python!', check: c => /msg\s*=\s*(['"])Hello\s*\1\s*\+\s*name\b/.test(c) ? { ok: true, output: 'msg = "Hello Aarav"', msg: 'Strings joined!' } : { ok: false, output: 'Expected Hello Aarav', msg: 'Hint: "Hello " + name' } }
    ],
    loopsCode: [
      { title: 'Write a Python for-Loop', story: 'Loop 5 times using `range(5)`.', concept: 'for-Loop', starter: 'for i in range(___):\n    collect_coin()', hint: 'Replace ___ with `5`.', solution: 'for i in range(5):\n    collect_coin()', explain: '`range(5)` loops 5 times (0 to 4).', check: c => /range\s*\(\s*5\s*\)/.test(c) ? { ok: true, output: 'Loop ran 5 times!', msg: 'Python loop mastered!' } : { ok: false, output: 'Expected range(5)', msg: 'Hint: range(5)' } }
    ],
    objects: [
      { title: 'Model a Player Dictionary', story: 'Set `"coins": 50` in `player`.', concept: 'Dictionaries', starter: 'player = {\n    "name": "Hero",\n    "coins": ___\n}', hint: 'Write `50`.', solution: 'player = {\n    "name": "Hero",\n    "coins": 50\n}', explain: 'Python dictionaries map keys to values!', check: c => /"coins"\s*:\s*50\b/.test(c) ? { ok: true, output: '{"name": "Hero", "coins": 50}', msg: 'Dict created!' } : { ok: false, output: 'Expected 50', msg: 'Hint: "coins": 50' } }
    ],
    debug: [
      { title: 'Fix the Broken Function', story: 'Fix `add(a, b)` so it returns `a + b`.', concept: 'Debugging', starter: 'def add(a, b):\n    return a - b  # BUG!', hint: 'Change `-` to `+`!', solution: 'def add(a, b):\n    return a + b', explain: 'Fixing logic bugs is a superpower!', check: c => /return\s+a\s*\+\s*b\b/.test(c) ? { ok: true, output: 'add(4, 6) => 10', msg: 'Bug squashed!' } : { ok: false, output: 'Wrong math...', msg: 'Hint: return a + b' } }
    ]
  }
};
