// LingoCode 3D — Rich Multilingual & Coding Curriculum Data
import { EXTRA_VOCAB } from './curriculum.js';

export const NATIVE_LANGUAGES = [
  { code: 'hinglish', name: 'Hinglish',  nativeName: 'Hindi (English letters)', flag: '🇮🇳', tts: 'hi-IN' },
  { code: 'en',       name: 'English',   nativeName: 'English',                 flag: '🇬🇧', tts: 'en-US' },
  { code: 'hi',       name: 'Hindi',     nativeName: 'हिन्दी',                   flag: '🇮🇳', tts: 'hi-IN' },
  { code: 'es',       name: 'Spanish',   nativeName: 'Español',                 flag: '🇪🇸', tts: 'es-ES' },
  { code: 'fr',       name: 'French',    nativeName: 'Français',                flag: '🇫🇷', tts: 'fr-FR' },
  { code: 'ja',       name: 'Japanese',  nativeName: '日本語',                   flag: '🇯🇵', tts: 'ja-JP' },
  { code: 'de',       name: 'German',    nativeName: 'Deutsch',                 flag: '🇩🇪', tts: 'de-DE' }
];

export const LANGUAGES = {
  en: {
    code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', tts: 'en-US', accent: '#3b82f6',
    vocab: {
      hello:    { word: 'Hello',          phonetic: 'he-LOH',            example: 'Hello, my friend!' },
      thankyou: { word: 'Thank you',      phonetic: 'THANK yoo',         example: 'Thank you for helping me.' },
      good:     { word: 'Good morning',   phonetic: 'good MOR-ning',     example: 'Good morning, teacher!' },
      water:    { word: 'Water',          phonetic: 'WAW-ter',           example: 'May I have some water?' },
      food:     { word: 'Food',           phonetic: 'food',              example: 'This food is delicious.' },
      friend:   { word: 'Friend',         phonetic: 'frend',             example: 'You are my best friend.' },
      sun:      { word: 'Sun',            phonetic: 'sun',               example: 'The sun is shining bright.' },
      tree:     { word: 'Tree',           phonetic: 'tree',              example: 'The green tree gives shade.' },
      house:    { word: 'House',          phonetic: 'hows',              example: 'Welcome to my house.' },
      book:     { word: 'Book',           phonetic: 'book',              example: 'I love reading this book.' },
      bridge:   { word: 'Bridge',         phonetic: 'brij',              example: 'Cross the bridge carefully.' },
      robot:    { word: 'Robot',          phonetic: 'ROH-bot',           example: 'The robot follows my code.' },
      howare:   { word: 'How are you?',   phonetic: 'how ar yoo',        example: 'Hello! How are you today?' },
      where:    { word: 'Where is the market?', phonetic: 'wair iz thuh MAR-kit', example: 'Excuse me, where is the market?' },
      please:   { word: 'Please',         phonetic: 'pleez',             example: 'One cup of tea, please.' },
      learn:    { word: 'I love learning', phonetic: 'eye luv LER-ning', example: 'I love learning languages!' },
      one:      { word: 'One',            phonetic: 'wun',               example: 'One apple, please.' },
      two:      { word: 'Two',            phonetic: 'too',               example: 'I have two books.' },
      three:    { word: 'Three',          phonetic: 'three',             example: 'There are three stars.' },
      tea:      { word: 'Tea',            phonetic: 'tee',               example: 'Warm tea tastes great.' },
      apple:    { word: 'Apple',          phonetic: 'AP-ul',             example: 'This red apple is sweet.' },
      school:   { word: 'School',         phonetic: 'skool',             example: 'I go to school every day.' },
      city:     { word: 'City',           phonetic: 'SIT-ee',            example: 'This is a bright city.' },
      happy:    { word: 'Happy',          phonetic: 'HAP-ee',            example: 'I am very happy today!' }
    },
    sentences: [
      { prompt: 'Greet someone politely and ask how they are.', hint: 'Start with "Hello", then "how are you".', tokens: ['Hello', ',', 'how', 'are', 'you', '?'], distractors: ['is', 'bye', 'water'] },
      { prompt: 'Politely ask for water in a restaurant.', hint: 'Use "Can I have" + "water" + "please".', tokens: ['Can', 'I', 'have', 'water', 'please', '?'], distractors: ['tree', 'go', 'city'] },
      { prompt: 'Say you enjoy learning every day.', hint: '"I love learning" + "every day".', tokens: ['I', 'love', 'learning', 'every', 'day'], distractors: ['sleep', 'never', 'chair'] }
    ],
    travelSentences: [
      { prompt: 'Ask politely where the school is.', hint: '"Where is" + "the school?"', tokens: ['Where', 'is', 'the', 'school', '?'], distractors: ['apple', 'tea', 'two'] },
      { prompt: 'Order one cup of tea politely.', hint: '"One tea" + "please".', tokens: ['One', 'tea', ',', 'please'], distractors: ['bridge', 'robot', 'house'] },
      { prompt: 'Say you are happy in this city.', hint: '"I am happy" + "in this city".', tokens: ['I', 'am', 'happy', 'in', 'this', 'city'], distractors: ['book', 'three', 'tree'] }
    ],
    finalQuiz: {
      prompt: 'Choose the most polite English phrase to thank someone for their help:',
      options: ['Give me more now.', 'Thank you so much for your help!', 'I do not know you.', 'Where are my shoes?'],
      correct: 1,
      explain: '"Thank you so much for your help!" is a polite, natural English expression of gratitude.'
    }
  },

  es: {
    code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', tts: 'es-ES', accent: '#f59e0b',
    vocab: {
      hello:    { word: 'Hola',             phonetic: 'OH-lah',            example: '¡Hola, amigo!' },
      thankyou: { word: 'Gracias',          phonetic: 'GRAH-syahs',        example: 'Muchas gracias por tu ayuda.' },
      good:     { word: 'Buenos días',      phonetic: 'BWEH-nohs DEE-ahs', example: '¡Buenos días, clase!' },
      water:    { word: 'Agua',             phonetic: 'AH-gwah',           example: 'Quiero un vaso de agua.' },
      food:     { word: 'Comida',           phonetic: 'koh-MEE-dah',       example: 'La comida está deliciosa.' },
      friend:   { word: 'Amigo',            phonetic: 'ah-MEE-goh',        example: 'Eres mi mejor amigo.' },
      sun:      { word: 'Sol',              phonetic: 'sohl',              example: 'El sol brilla hoy.' },
      tree:     { word: 'Árbol',            phonetic: 'AR-bohl',           example: 'El árbol es muy verde.' },
      house:    { word: 'Casa',             phonetic: 'KAH-sah',           example: 'Bienvenido a mi casa.' },
      book:     { word: 'Libro',            phonetic: 'LEE-broh',          example: 'Leo un libro interesante.' },
      bridge:   { word: 'Puente',           phonetic: 'PWEHN-teh',         example: 'Cruza el puente.' },
      robot:    { word: 'Robot',            phonetic: 'roh-BOHT',          example: 'El robot sigue mi código.' },
      howare:   { word: '¿Cómo estás?',     phonetic: 'KOH-moh ehs-TAHS',  example: '¡Hola! ¿Cómo estás?' },
      where:    { word: '¿Dónde está el mercado?', phonetic: 'DOHN-deh ehs-TAH ehl mehr-KAH-doh', example: 'Perdón, ¿dónde está el mercado?' },
      please:   { word: 'Por favor',        phonetic: 'pohr fah-BOHR',     example: 'Un café, por favor.' },
      learn:    { word: 'Me encanta aprender', phonetic: 'meh ehn-KAHN-tah ah-prehn-DEHR', example: 'Me encanta aprender español.' },
      one:      { word: 'Uno',              phonetic: 'OO-noh',            example: 'Una manzana, por favor.' },
      two:      { word: 'Dos',              phonetic: 'dohs',              example: 'Tengo dos libros.' },
      three:    { word: 'Tres',             phonetic: 'trehs',             example: 'Hay tres estrellas.' },
      tea:      { word: 'Té',               phonetic: 'teh',               example: 'Un té caliente, por favor.' },
      apple:    { word: 'Manzana',          phonetic: 'mahn-ZAH-nah',      example: 'La manzana es roja.' },
      school:   { word: 'Escuela',          phonetic: 'ehs-KWEH-lah',      example: 'Voy a la escuela.' },
      city:     { word: 'Ciudad',           phonetic: 'syoo-DAHD',         example: 'La ciudad es grande.' },
      happy:    { word: 'Feliz',            phonetic: 'feh-LEES',          example: 'Estoy muy feliz hoy.' }
    },
    sentences: [
      { prompt: 'Say "Hello, how are you?" in Spanish.', hint: '"Hola" = Hello, "¿Cómo estás?" = How are you?', tokens: ['Hola', '¿Cómo', 'estás', '?'], distractors: ['Agua', 'Casa', 'Sol'] },
      { prompt: 'Say "Water, please" in Spanish.', hint: '"Agua" = Water, "por favor" = please.', tokens: ['Agua', 'por', 'favor'], distractors: ['Gracias', 'Libro', 'Amigo'] },
      { prompt: 'Say "Thank you, my friend" in Spanish.', hint: '"Gracias" + "mi amigo".', tokens: ['Gracias', 'mi', 'amigo'], distractors: ['Adiós', 'Árbol', 'Dónde'] }
    ],
    travelSentences: [
      { prompt: 'Ask "Where is the school?" in Spanish.', hint: '"¿Dónde está" + "la escuela?"', tokens: ['¿Dónde', 'está', 'la', 'escuela', '?'], distractors: ['Té', 'Uno', 'Sol'] },
      { prompt: 'Order "One tea, please" in Spanish.', hint: '"Un té" + "por favor".', tokens: ['Un', 'té', 'por', 'favor'], distractors: ['Casa', 'Tres', 'Robot'] },
      { prompt: 'Say "I am happy" in Spanish.', hint: '"Estoy" + "feliz".', tokens: ['Estoy', 'muy', 'feliz'], distractors: ['Agua', 'Ciudad', 'Libro'] }
    ],
    finalQuiz: {
      prompt: 'How do you politely say "Thank you very much" in Spanish?',
      options: ['Buenos días', 'Muchas gracias', 'El libro', '¿Dónde está?'],
      correct: 1,
      explain: '"Muchas gracias" means "Thank you very much" in Spanish.'
    }
  },

  fr: {
    code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', tts: 'fr-FR', accent: '#8b5cf6',
    vocab: {
      hello:    { word: 'Bonjour',          phonetic: 'bohn-ZHOOR',        example: 'Bonjour, mon ami!' },
      thankyou: { word: 'Merci',            phonetic: 'mehr-SEE',          example: 'Merci beaucoup!' },
      good:     { word: 'Bon matin',        phonetic: 'bohn mah-TAHN',     example: 'Bon matin à tous!' },
      water:    { word: 'Eau',              phonetic: 'oh',                example: 'Un verre d’eau, s’il vous plaît.' },
      food:     { word: 'Nourriture',       phonetic: 'noo-ree-TOOR',      example: 'La nourriture est bonne.' },
      friend:   { word: 'Ami',              phonetic: 'ah-MEE',            example: 'Tu es mon ami.' },
      sun:      { word: 'Soleil',           phonetic: 'soh-LAY',           example: 'Le soleil brille.' },
      tree:     { word: 'Arbre',            phonetic: 'AHR-bruh',          example: 'Un grand arbre vert.' },
      house:    { word: 'Maison',           phonetic: 'meh-ZOHN',          example: 'Bienvenue dans ma maison.' },
      book:     { word: 'Livre',            phonetic: 'LEE-vruh',          example: 'J’aime ce livre.' },
      bridge:   { word: 'Pont',             phonetic: 'pohn',              example: 'Traversez le pont.' },
      robot:    { word: 'Robot',            phonetic: 'roh-BOH',           example: 'Le robot marche bien.' },
      howare:   { word: 'Comment ça va ?',  phonetic: 'koh-mahn sah vah',  example: 'Salut ! Comment ça va ?' },
      where:    { word: 'Où est le marché ?', phonetic: 'oo eh luh mar-SHAY', example: 'Excusez-moi, où est le marché ?' },
      please:   { word: 'S’il vous plaît',  phonetic: 'seel voo pleh',     example: 'Un thé, s’il vous plaît.' },
      learn:    { word: 'J’adore apprendre', phonetic: 'zhah-DOR ah-PRAHN-druh', example: 'J’adore apprendre le français.' },
      one:      { word: 'Un',               phonetic: 'uhn',               example: 'Un livre, s’il vous plaît.' },
      two:      { word: 'Deux',             phonetic: 'duh',               example: 'J’ai deux amis.' },
      three:    { word: 'Trois',            phonetic: 'trwah',             example: 'Trois pommes rouges.' },
      tea:      { word: 'Thé',              phonetic: 'tay',               example: 'Un thé chaud.' },
      apple:    { word: 'Pomme',            phonetic: 'pohm',              example: 'La pomme est douce.' },
      school:   { word: 'École',            phonetic: 'ay-KOHL',           example: 'Je vais à l’école.' },
      city:     { word: 'Ville',            phonetic: 'veel',              example: 'Une belle ville.' },
      happy:    { word: 'Heureux',          phonetic: 'uh-RUH',            example: 'Je suis heureux!' }
    },
    sentences: [
      { prompt: 'Say "Hello, how are you?" in French.', hint: '"Bonjour" + "comment ça va ?"', tokens: ['Bonjour', 'comment', 'ça', 'va', '?'], distractors: ['Soleil', 'Merci', 'Livre'] },
      { prompt: 'Say "Thank you very much" in French.', hint: '"Merci" + "beaucoup".', tokens: ['Merci', 'beaucoup', '!'], distractors: ['Maison', 'Arbre', 'Pont'] },
      { prompt: 'Say "Good morning, my friend" in French.', hint: '"Bonjour" + "mon ami".', tokens: ['Bonjour', 'mon', 'ami'], distractors: ['Eau', 'Livre', 'Où'] }
    ],
    travelSentences: [
      { prompt: 'Ask "Where is the school?" in French.', hint: '"Où est" + "l’école ?"', tokens: ['Où', 'est', 'l’école', '?'], distractors: ['Thé', 'Deux', 'Pomme'] },
      { prompt: 'Order "One tea, please" in French.', hint: '"Un thé" + "s’il vous plaît".', tokens: ['Un', 'thé', 's’il vous plaît'], distractors: ['Pont', 'Ville', 'Trois'] },
      { prompt: 'Say "I am happy" in French.', hint: '"Je suis" + "heureux".', tokens: ['Je', 'suis', 'heureux'], distractors: ['Soleil', 'Livre', 'Eau'] }
    ],
    finalQuiz: {
      prompt: 'Which French word means "Thank you"?',
      options: ['Soleil', 'Merci', 'Maison', 'Pont'],
      correct: 1,
      explain: '"Merci" (mehr-SEE) means "Thank you" in French.'
    }
  },

  ja: {
    code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', tts: 'ja-JP', accent: '#ef4444',
    vocab: {
      hello:    { word: 'こんにちは',         phonetic: 'Konnichiwa',         example: 'こんにちは、ともだち！' },
      thankyou: { word: 'ありがとう',         phonetic: 'Arigatou',           example: 'ありがとうございます。' },
      good:     { word: 'おはよう',           phonetic: 'Ohayou',             example: 'おはようございます！' },
      water:    { word: 'みず',               phonetic: 'Mizu',               example: 'みずを ください。' },
      food:     { word: 'たべもの',           phonetic: 'Tabemono',           example: 'おいしい たべもの。' },
      friend:   { word: 'ともだち',           phonetic: 'Tomodachi',          example: 'いい ともだち です。' },
      sun:      { word: 'たいよう',           phonetic: 'Taiyou',             example: 'たいようが あかるい。' },
      tree:     { word: 'き',                 phonetic: 'Ki',                 example: 'おおきな き です。' },
      house:    { word: 'いえ',               phonetic: 'Ie',                 example: 'わたしの いえ です。' },
      book:     { word: 'ほん',               phonetic: 'Hon',                example: 'ほんを よみます。' },
      bridge:   { word: 'はし',               phonetic: 'Hashi',              example: 'はしを わたります。' },
      robot:    { word: 'ロボット',           phonetic: 'Robotto',            example: 'ロボットが うごきます。' },
      howare:   { word: 'おげんきですか？',   phonetic: 'O-genki desu ka?',   example: 'こんにちは！おげんきですか？' },
      where:    { word: 'いちばは どこ？',    phonetic: 'Ichiba wa doko?',    example: 'すみません、いちばは どこですか？' },
      please:   { word: 'おねがいします',     phonetic: 'Onegaishimasu',      example: 'みずを おねがいします。' },
      learn:    { word: 'べんきょうが すき',  phonetic: 'Benkyou ga suki',    example: 'にほんごの べんきょうが すき！' },
      one:      { word: 'いち',               phonetic: 'Ichi',               example: 'ひとつ ください。' },
      two:      { word: 'に',                 phonetic: 'Ni',                 example: 'ふたつ あります。' },
      three:    { word: 'さん',               phonetic: 'San',                example: 'みっつの ほし。' },
      tea:      { word: 'おちゃ',             phonetic: 'Ocha',               example: 'おちゃを のみます。' },
      apple:    { word: 'りんご',             phonetic: 'Ringo',              example: 'あかい りんご。' },
      school:   { word: 'がっこう',           phonetic: 'Gakkou',             example: 'がっこうへ いきます。' },
      city:     { word: 'まち',               phonetic: 'Machi',              example: 'きれいな まち です。' },
      happy:    { word: 'うれしい',           phonetic: 'Ureshii',            example: 'とても うれしい です！' }
    },
    sentences: [
      { prompt: 'Build "Hello, how are you?" in Japanese.', hint: '"こんにちは" + "おげんき" + "ですか？".', tokens: ['こんにちは', 'おげんき', 'ですか？'], distractors: ['みず', 'ほん', 'いえ'] },
      { prompt: 'Build "Water, please" in Japanese.', hint: '"みず" + "を" + "ください".', tokens: ['みず', 'を', 'ください'], distractors: ['き', 'たいよう', 'ありがとう'] },
      { prompt: 'Build "Thank you, friend!" in Japanese.', hint: '"ありがとう" + "ともだち" + "！".', tokens: ['ありがとう', 'ともだち', '！'], distractors: ['はし', 'ほん', 'みず'] }
    ],
    travelSentences: [
      { prompt: 'Build "Where is the school?" in Japanese.', hint: '"がっこう" + "は" + "どこですか？".', tokens: ['がっこう', 'は', 'どこですか？'], distractors: ['おちゃ', 'りんご', 'いえ'] },
      { prompt: 'Build "Tea, please" in Japanese.', hint: '"おちゃ" + "を" + "ください".', tokens: ['おちゃ', 'を', 'ください'], distractors: ['まち', 'さん', 'たいよう'] },
      { prompt: 'Build "I am happy!" in Japanese.', hint: '"とても" + "うれしい" + "です".', tokens: ['とても', 'うれしい', 'です'], distractors: ['き', 'はし', 'ほん'] }
    ],
    finalQuiz: {
      prompt: 'What does "ありがとう (Arigatou)" mean in Japanese?',
      options: ['Water', 'Thank you', 'Bridge', 'Book'],
      correct: 1,
      explain: '"ありがとう (Arigatou)" means "Thank you" in Japanese!'
    }
  },

  de: {
    code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', tts: 'de-DE', accent: '#10b981',
    vocab: {
      hello:    { word: 'Hallo',             phonetic: 'HAH-loh',            example: 'Hallo, mein Freund!' },
      thankyou: { word: 'Danke',             phonetic: 'DAHN-kuh',           example: 'Vielen Dank!' },
      good:     { word: 'Guten Morgen',      phonetic: 'GOO-ten MOR-gen',    example: 'Guten Morgen zusammen!' },
      water:    { word: 'Wasser',            phonetic: 'VAH-ser',            example: 'Ein Glas Wasser, bitte.' },
      food:     { word: 'Essen',             phonetic: 'EH-sen',             example: 'Das Essen ist lecker.' },
      friend:   { word: 'Freund',            phonetic: 'FROYND',             example: 'Du bist ein guter Freund.' },
      sun:      { word: 'Sonne',             phonetic: 'ZOH-nuh',            example: 'Die Sonne scheint.' },
      tree:     { word: 'Baum',              phonetic: 'BOWM',               example: 'Der Baum ist hoch.' },
      house:    { word: 'Haus',              phonetic: 'HOWS',               example: 'Mein Haus ist groß.' },
      book:     { word: 'Buch',              phonetic: 'BOOKH',              example: 'Ich lese ein Buch.' },
      bridge:   { word: 'Brücke',            phonetic: 'BRUE-kuh',           example: 'Geh über die Brücke.' },
      robot:    { word: 'Roboter',           phonetic: 'ROH-boh-ter',        example: 'Der Roboter hilft mir.' },
      howare:   { word: 'Wie geht es dir?',  phonetic: 'vee gayt es deer',   example: 'Hallo! Wie geht es dir?' },
      where:    { word: 'Wo ist der Markt?', phonetic: 'voh ist dair markt', example: 'Entschuldigung, wo ist der Markt?' },
      please:   { word: 'Bitte',             phonetic: 'BIT-tuh',            example: 'Wasser, bitte.' },
      learn:    { word: 'Ich lerne gern',    phonetic: 'ikh LEHR-nuh gairn', example: 'Ich lerne gern Deutsch!' },
      one:      { word: 'Eins',              phonetic: 'eyns',               example: 'Ein Apfel, bitte.' },
      two:      { word: 'Zwei',              phonetic: 'tsvy',               example: 'Zwei Bücher.' },
      three:    { word: 'Drei',              phonetic: 'dry',                example: 'Drei Sterne.' },
      tea:      { word: 'Tee',               phonetic: 'tay',                example: 'Ein Tee, bitte.' },
      apple:    { word: 'Apfel',             phonetic: 'AHP-fel',            example: 'Der Apfel ist frisch.' },
      school:   { word: 'Schule',            phonetic: 'SHOO-luh',           example: 'Ich gehe zur Schule.' },
      city:     { word: 'Stadt',             phonetic: 'shtaht',             example: 'Eine schöne Stadt.' },
      happy:    { word: 'Glücklich',         phonetic: 'GLUEK-likh',         example: 'Ich bin glücklich!' }
    },
    sentences: [
      { prompt: 'Say "Hello, how are you?" in German.', hint: '"Hallo" + "wie geht es dir?"', tokens: ['Hallo', 'wie', 'geht', 'es', 'dir', '?'], distractors: ['Buch', 'Sonne', 'Baum'] },
      { prompt: 'Say "Water, please" in German.', hint: '"Wasser" + "bitte".', tokens: ['Wasser', ',', 'bitte'], distractors: ['Danke', 'Haus', 'Essen'] },
      { prompt: 'Say "Thank you, my friend" in German.', hint: '"Danke" + "mein Freund".', tokens: ['Danke', 'mein', 'Freund'], distractors: ['Brücke', 'Buch', 'Wo'] }
    ],
    travelSentences: [
      { prompt: 'Ask "Where is the school?" in German.', hint: '"Wo ist" + "die Schule?"', tokens: ['Wo', 'ist', 'die', 'Schule', '?'], distractors: ['Tee', 'Eins', 'Apfel'] },
      { prompt: 'Order "One tea, please" in German.', hint: '"Ein Tee" + "bitte".', tokens: ['Ein', 'Tee', 'bitte'], distractors: ['Stadt', 'Drei', 'Baum'] },
      { prompt: 'Say "I am happy" in German.', hint: '"Ich bin" + "glücklich".', tokens: ['Ich', 'bin', 'glücklich'], distractors: ['Wasser', 'Haus', 'Buch'] }
    ],
    finalQuiz: {
      prompt: 'How do you say "Good morning" in German?',
      options: ['Danke', 'Guten Morgen', 'Wasser', 'Buch'],
      correct: 1,
      explain: '"Guten Morgen" means "Good morning" in German.'
    }
  },

  hi: {
    code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', tts: 'hi-IN', accent: '#f97316',
    vocab: {
      hello:    { word: 'नमस्ते',             phonetic: 'Namaste',             example: 'नमस्ते, मेरे दोस्त!' },
      thankyou: { word: 'धन्यवाद',            phonetic: 'Dhanyavaad',          example: 'आपकी मदद के लिए धन्यवाद!' },
      good:     { word: 'सुप्रभात',           phonetic: 'Suprabhat',           example: 'सुप्रभात, आप कैसे हैं?' },
      water:    { word: 'पानी',               phonetic: 'Paani',               example: 'कृपया थोड़ा पानी दीजिए।' },
      food:     { word: 'भोजन',               phonetic: 'Bhojan',              example: 'भोजन बहुत स्वादिष्ट है।' },
      friend:   { word: 'दोस्त',              phonetic: 'Dost',                example: 'आप मेरे अच्छे दोस्त हैं।' },
      sun:      { word: 'सूरज',               phonetic: 'Sooraj',              example: 'सूरज चमक रहा है।' },
      tree:     { word: 'पेड़',                phonetic: 'Ped',                 example: 'यह हरा पेड़ है।' },
      house:    { word: 'घर',                 phonetic: 'Ghar',                example: 'मेरे घर में आपका स्वागत है।' },
      book:     { word: 'किताब',              phonetic: 'Kitaab',              example: 'मुझे किताब पढ़ना पसंद है।' },
      bridge:   { word: 'पुल',                phonetic: 'Pul',                 example: 'पुल पार कीजिए।' },
      robot:    { word: 'रोबोट',              phonetic: 'Robot',               example: 'रोबोट मेरा कोड मानता है।' },
      howare:   { word: 'आप कैसे हैं?',       phonetic: 'Aap kaise hain?',     example: 'नमस्ते, आप कैसे हैं?' },
      where:    { word: 'बाज़ार कहाँ है?',    phonetic: 'Bazaar kahan hai?',   example: 'सुनिए, बाज़ार कहाँ है?' },
      please:   { word: 'कृपया',              phonetic: 'Kripaya',             example: 'कृपया मेरी मदद करें।' },
      learn:    { word: 'मुझे सीखना पसंद है', phonetic: 'Mujhe seekhna pasand hai', example: 'मुझे कोडिंग और भाषाएँ सीखना पसंद है।' },
      one:      { word: 'एक',                 phonetic: 'Ek',                  example: 'एक सेब दीजिए।' },
      two:      { word: 'दो',                 phonetic: 'Do',                  example: 'मेरे पास दो किताबें हैं।' },
      three:    { word: 'तीन',                phonetic: 'Teen',                example: 'तीन सितारे चमक रहे हैं।' },
      tea:      { word: 'चाय',                phonetic: 'Chai',                example: 'एक कप गर्म चाय।' },
      apple:    { word: 'सेब',                phonetic: 'Seb',                 example: 'यह लाल सेब मीठा है।' },
      school:   { word: 'विद्यालय',           phonetic: 'Vidyalaya / School',  example: 'मैं रोज़ स्कूल जाता हूँ।' },
      city:     { word: 'शहर',                phonetic: 'Shahar',              example: 'यह बहुत सुंदर शहर है।' },
      happy:    { word: 'खुश',                phonetic: 'Khush',               example: 'मैं आज बहुत खुश हूँ!' }
    },
    sentences: [
      { prompt: 'Build "Hello, how are you?" in Hindi.', hint: '"नमस्ते" + "आप कैसे हैं?"', tokens: ['नमस्ते', 'आप', 'कैसे', 'हैं', '?'], distractors: ['पानी', 'पेड़', 'घर'] },
      { prompt: 'Build "Please give me water" in Hindi.', hint: '"कृपया" + "पानी" + "दीजिए".', tokens: ['कृपया', 'पानी', 'दीजिए'], distractors: ['सूरज', 'किताब', 'रोबोट'] },
      { prompt: 'Build "Thank you, friend" in Hindi.', hint: '"धन्यवाद" + "मेरे दोस्त".', tokens: ['धन्यवाद', 'मेरे', 'दोस्त'], distractors: ['पुल', 'भोजन', 'कहाँ'] }
    ],
    travelSentences: [
      { prompt: 'Ask "Where is the school?" in Hindi.', hint: '"विद्यालय" + "कहाँ है?"', tokens: ['विद्यालय', 'कहाँ', 'है', '?'], distractors: ['चाय', 'सेब', 'दो'] },
      { prompt: 'Order "One tea, please" in Hindi.', hint: '"एक चाय" + "कृपया".', tokens: ['एक', 'चाय', 'कृपया'], distractors: ['शहर', 'पेड़', 'पुल'] },
      { prompt: 'Say "I am happy" in Hindi.', hint: '"मैं" + "खुश हूँ".', tokens: ['मैं', 'खुश', 'हूँ'], distractors: ['पानी', 'किताब', 'तीन'] }
    ],
    finalQuiz: {
      prompt: 'Which Hindi word means "Thank you"?',
      options: ['पानी', 'धन्यवाद', 'किताब', 'सूरज'],
      correct: 1,
      explain: '"धन्यवाद (Dhanyavaad)" means "Thank you" in Hindi!'
    }
  }
};

// Dynamic helper: get any vocab word in ANY known/native/compare language!
Object.keys(EXTRA_VOCAB).forEach(code => {
  if (LANGUAGES[code]) {
    Object.assign(LANGUAGES[code].vocab, EXTRA_VOCAB[code]);
  }
});

export function getVocabMeaning(vocabKey, nativeLang = 'hinglish') {
  if (nativeLang === 'hinglish') {
    const hi = LANGUAGES.hi.vocab[vocabKey];
    if (hi) return hi.phonetic;
    return LANGUAGES.en.vocab[vocabKey]?.word || vocabKey;
  }
  const entry = (LANGUAGES[nativeLang] || LANGUAGES.en).vocab[vocabKey];
  if (!entry) return LANGUAGES.en.vocab[vocabKey]?.word || vocabKey;
  // Clean native meaning with ZERO target/English answer leak in parentheses
  return entry.word;
}

export function getVocabSpeech(vocabKey, langCode = 'en') {
  if (langCode === 'hinglish') {
    return { text: LANGUAGES.hi.vocab[vocabKey]?.word || '', tts: 'hi-IN', label: LANGUAGES.hi.vocab[vocabKey]?.phonetic || '' };
  }
  const lang = LANGUAGES[langCode] || LANGUAGES.en;
  const entry = lang.vocab[vocabKey];
  return { text: entry?.word || '', tts: lang.tts, label: entry?.word || '', phonetic: entry?.phonetic || '' };
}

export const CODING_TRACKS = {
  js: {
    id: 'js', name: 'JavaScript', ext: '.js', color: '#facc15', badge: 'JS',
    level2: [
      {
        title: 'Task 1: Light Up the Village Sign!',
        story: 'Print "Hello World" using console.log so travelers know they arrived.',
        concept: 'Variables & Output',
        starter: '// Print "Hello World" using console.log\nconsole.log("___");',
        hint: 'Replace ___ with Hello World inside quotes: console.log("Hello World");',
        solution: 'console.log("Hello World");',
        explain: '`console.log("text")` prints a message to the console.',
        check: c => /console\.log\s*\(\s*(['"`])hello\s+world\1\s*\)/i.test(c.trim())
          ? { ok: true, output: 'Hello World', msg: 'Village Sign lit up brightly!' }
          : { ok: false, output: 'Sign stayed dim...', msg: 'Hint: console.log("Hello World");' }
      },
      {
        title: 'Task 2: Store Your Score',
        story: 'Create a variable named `score` with value `100`.',
        concept: 'let Variable',
        starter: '// Declare score and set it to 100\nlet score = ___;',
        hint: 'Write `let score = 100;` (numbers have no quotes!).',
        solution: 'let score = 100;',
        explain: '`let score = 100;` stores the number 100 inside variable `score`.',
        check: c => /\b(let|const|var)\s+score\s*=\s*100\b/.test(c)
          ? { ok: true, output: 'score = 100 (Crystal Charged!)', msg: 'Crystal energy is at 100%!' }
          : { ok: false, output: 'Invalid score...', msg: 'Hint: let score = 100;' }
      },
      {
        title: 'Task 3: Add Two Coins',
        story: 'Combine `coins = 50` and `bonus = 30` into `total`.',
        concept: 'Math Expressions',
        starter: 'let coins = 50;\nlet bonus = 30;\nlet total = ___;',
        hint: 'Use `+` to add: `let total = coins + bonus;`',
        solution: 'let coins = 50;\nlet bonus = 30;\nlet total = coins + bonus;',
        explain: 'The `+` operator adds numbers together (`50 + 30 = 80`).',
        check: c => /\b(let|const|var)\s+total\s*=\s*(coins\s*\+\s*bonus|bonus\s*\+\s*coins|80)\b/.test(c)
          ? { ok: true, output: 'total = 80 (Bridge Unlocked!)', msg: 'Golden bridge unlocked!' }
          : { ok: false, output: 'Expected total = 80', msg: 'Hint: let total = coins + bonus;' }
      }
    ],
    level5: [
      {
        title: 'Gate 1: Check Player Energy',
        story: 'Open the gate only when `energy >= 50`. Complete the `if` condition!',
        concept: 'If Condition',
        starter: 'let energy = 80;\nif (___) {\n  openGate();\n}',
        hint: 'Compare with `>=`: `energy >= 50`',
        solution: 'let energy = 80;\nif (energy >= 50) {\n  openGate();\n}',
        explain: '`if (condition)` runs its block only when the condition is TRUE.',
        check: c => /if\s*\(\s*energy\s*(>=|>)\s*(50|49)\s*\)/.test(c)
          ? { ok: true, output: 'TRUE -> openGate()', msg: 'Energy Gate #1 opened!' }
          : { ok: false, output: 'Gate stays locked...', msg: 'Hint: if (energy >= 50)' }
      },
      {
        title: 'Gate 2: Secret Password Lock',
        story: 'Unlock the shield when `password === "sun"`.',
        concept: 'Strict Equality (===)',
        starter: 'let password = "sun";\nif (password ___ "sun") {\n  unlockShield();\n}',
        hint: 'Use `===` to compare values.',
        solution: 'let password = "sun";\nif (password === "sun") {\n  unlockShield();\n}',
        explain: 'Single `=` assigns; `===` checks whether two values are equal.',
        check: c => /if\s*\(\s*password\s*===?\s*(['"`])sun\1\s*\)/.test(c)
          ? { ok: true, output: 'Password Matched!', msg: 'Shield Unlocked!' }
          : { ok: false, output: 'Access Denied!', msg: 'Hint: Replace ___ with ===' }
      },
      {
        title: 'Gate 3: If / Else Branching',
        story: 'Use `else` to handle the fallback when score < 100.',
        concept: 'If / Else',
        starter: 'if (score >= 100) {\n  return "Win";\n} ___ {\n  return "Retry";\n}',
        hint: 'Write keyword `else`.',
        solution: 'if (score >= 100) {\n  return "Win";\n} else {\n  return "Retry";\n}',
        explain: '`else` runs whenever the `if` condition is FALSE.',
        check: c => /\}\s*else\s*\{/.test(c)
          ? { ok: true, output: 'Branch logic valid!', msg: 'Bridge fully powered!' }
          : { ok: false, output: 'Missing else...', msg: 'Hint: Replace ___ with else' }
      }
    ],
    level8: [
      {
        title: 'Vault 1: Create an Array of Items',
        story: 'Store 3 fruits in an array named `bag`: `"apple"`, `"tea"`, `"water"`.',
        concept: 'Arrays',
        starter: 'let bag = ["apple", "tea", "___"];',
        hint: 'Replace ___ with `water` inside quotes.',
        solution: 'let bag = ["apple", "tea", "water"];',
        explain: 'Arrays `[...]` hold multiple ordered values inside a single variable!',
        check: c => /bag\s*=\s*\[\s*(['"`])apple\1\s*,\s*(['"`])tea\2\s*,\s*(['"`])water\3\s*\]/.test(c)
          ? { ok: true, output: 'bag = ["apple", "tea", "water"]', msg: 'Array Vault #1 unlocked!' }
          : { ok: false, output: 'Array mismatch...', msg: 'Hint: Replace ___ with water' }
      },
      {
        title: 'Vault 2: Access the First Item (Index 0)',
        story: 'Remember arrays start at index `0`! Read the first item from `gems`.',
        concept: 'Zero Indexing',
        starter: 'let gems = ["Ruby", "Sapphire", "Gold"];\nlet first = gems[___];',
        hint: 'Use index `0` to grab "Ruby".',
        solution: 'let gems = ["Ruby", "Sapphire", "Gold"];\nlet first = gems[0];',
        explain: 'In JavaScript, `gems[0]` gets the FIRST element because counting starts at 0!',
        check: c => /first\s*=\s*gems\[\s*0\s*\]/.test(c)
          ? { ok: true, output: 'first = "Ruby"', msg: 'Index 0 mastered!' }
          : { ok: false, output: 'Wrong index...', msg: 'Hint: Put 0 inside gems[0]' }
      },
      {
        title: 'Vault 3: Find Array Length',
        story: 'Get the total number of coins using `.length`.',
        concept: '.length Property',
        starter: 'let levels = [1, 2, 3, 4];\nlet count = levels.___;',
        hint: 'Write `length` after the dot: `levels.length`.',
        solution: 'let levels = [1, 2, 3, 4];\nlet count = levels.length;',
        explain: '`.length` tells you how many elements are inside an array!',
        check: c => /count\s*=\s*levels\.length\b/.test(c)
          ? { ok: true, output: 'count = 4', msg: 'Vault completely opened!' }
          : { ok: false, output: 'Expected levels.length', msg: 'Hint: Replace ___ with length' }
      }
    ],
    level10: [
      {
        title: 'Factory 1: Double a Number Function',
        story: 'Make `double(n)` return `n * 2`!',
        concept: 'Functions & Math',
        starter: 'function double(n) {\n  return n * ___;\n}',
        hint: 'Multiply `n` by `2`.',
        solution: 'function double(n) {\n  return n * 2;\n}',
        explain: '`return n * 2;` sends back double the input value.',
        check: c => /return\s+n\s*\*\s*2\b/.test(c)
          ? { ok: true, output: 'double(5) => 10', msg: 'Factory machine #1 running!' }
          : { ok: false, output: 'Expected n * 2', msg: 'Hint: Replace ___ with 2' }
      },
      {
        title: 'Factory 2: Call Your Function',
        story: 'Call `powerUp()` to energize the core!',
        concept: 'Function Calls',
        starter: 'function powerUp() { return "MAX!"; }\nlet status = ___;',
        hint: 'Call it with parentheses: `powerUp()`',
        solution: 'function powerUp() { return "MAX!"; }\nlet status = powerUp();',
        explain: 'Adding `()` after a function name executes it!',
        check: c => /status\s*=\s*powerUp\s*\(\s*\)/.test(c)
          ? { ok: true, output: 'status = "MAX!"', msg: 'Core energized!' }
          : { ok: false, output: 'Function not called...', msg: 'Hint: Write powerUp()' }
      }
    ],
    level12Debug: {
      title: 'Grand Master Bug Fix (JavaScript)',
      story: 'Fix this final function so it returns `"Hello " + name`!',
      concept: 'Functions & Return',
      starter: 'function greet(name) {\n  return "Hello " + ___;\n}',
      hint: 'Return the parameter `name` after `"Hello " + `!',
      solution: 'function greet(name) {\n  return "Hello " + name;\n}',
      explain: 'Combining `"Hello " + name` greets any player dynamically!',
      check: c => /return\s+(['"`])Hello\s*\1\s*\+\s*name\b/.test(c) || /return\s+`Hello\s+\$\{name\}`/.test(c)
        ? { ok: true, output: 'greet("Hero") => "Hello Hero"', msg: 'Golden Temple Seal Broken!' }
        : { ok: false, output: 'Output mismatch...', msg: 'Hint: return "Hello " + name;' }
    }
  },

  py: {
    id: 'py', name: 'Python', ext: '.py', color: '#38bdf8', badge: 'PY',
    level2: [
      {
        title: 'Task 1: Light Up the Village Sign!',
        story: 'Use Python `print()` to display "Hello World".',
        concept: 'print() Function',
        starter: '# Print "Hello World" in Python\nprint("___")',
        hint: 'Write `print("Hello World")`.',
        solution: 'print("Hello World")',
        explain: '`print("text")` outputs text on the screen in Python.',
        check: c => /print\s*\(\s*(['"])hello\s+world\1\s*\)/i.test(c.trim())
          ? { ok: true, output: 'Hello World', msg: 'Village Sign lit up brightly!' }
          : { ok: false, output: 'Sign stayed dim...', msg: 'Hint: print("Hello World")' }
      },
      {
        title: 'Task 2: Store Your Score',
        story: 'Assign `100` to variable `score`.',
        concept: 'Variables',
        starter: '# Store 100 in score\nscore = ___',
        hint: 'Write `score = 100`.',
        solution: 'score = 100',
        explain: 'Python creates variables instantly with `name = value`!',
        check: c => /\bscore\s*=\s*100\b/.test(c)
          ? { ok: true, output: 'score = 100', msg: 'Crystal charged to 100%!' }
          : { ok: false, output: 'Invalid score...', msg: 'Hint: score = 100' }
      },
      {
        title: 'Task 3: Add Two Coins',
        story: 'Add `coins` and `bonus` into `total`.',
        concept: 'Math Expressions',
        starter: 'coins = 50\nbonus = 30\ntotal = ___',
        hint: 'Write `total = coins + bonus`.',
        solution: 'coins = 50\nbonus = 30\ntotal = coins + bonus',
        explain: '`+` adds two numbers (`50 + 30 = 80`).',
        check: c => /\btotal\s*=\s*(coins\s*\+\s*bonus|bonus\s*\+\s*coins|80)\b/.test(c)
          ? { ok: true, output: 'total = 80', msg: 'Golden bridge unlocked!' }
          : { ok: false, output: 'Expected 80', msg: 'Hint: total = coins + bonus' }
      }
    ],
    level5: [
      {
        title: 'Gate 1: Check Player Energy',
        story: 'Open gate if `energy >= 50`.',
        concept: 'If Condition',
        starter: 'energy = 80\nif ___:\n    open_gate()',
        hint: 'Write `energy >= 50`.',
        solution: 'energy = 80\nif energy >= 50:\n    open_gate()',
        explain: 'Python `if` ends with `:` and indents the next line.',
        check: c => /if\s+energy\s*(>=|>)\s*(50|49)\s*:/.test(c)
          ? { ok: true, output: 'TRUE -> open_gate()', msg: 'Energy Gate #1 opened!' }
          : { ok: false, output: 'Gate stays locked...', msg: 'Hint: if energy >= 50:' }
      },
      {
        title: 'Gate 2: Secret Password Lock',
        story: 'Compare `password == "sun"`.',
        concept: 'Equality (==)',
        starter: 'password = "sun"\nif password ___ "sun":\n    unlock_shield()',
        hint: 'Use double equals `==`.',
        solution: 'password = "sun"\nif password == "sun":\n    unlock_shield()',
        explain: '`=` assigns; `==` compares equality.',
        check: c => /if\s+password\s*==\s*(['"])sun\1\s*:/.test(c)
          ? { ok: true, output: 'Password Matched!', msg: 'Shield Unlocked!' }
          : { ok: false, output: 'Access Denied!', msg: 'Hint: Replace ___ with ==' }
      },
      {
        title: 'Gate 3: If / Else Branching',
        story: 'Complete the fallback keyword `else:`.',
        concept: 'If / Else',
        starter: 'if score >= 100:\n    return "Win"\n___:\n    return "Retry"',
        hint: 'Write `else`.',
        solution: 'if score >= 100:\n    return "Win"\nelse:\n    return "Retry"',
        explain: '`else:` runs when the `if` condition is False.',
        check: c => /\belse\s*:/.test(c)
          ? { ok: true, output: 'Branch logic valid!', msg: 'Bridge fully powered!' }
          : { ok: false, output: 'Missing else...', msg: 'Hint: Replace ___ with else' }
      }
    ],
    level8: [
      {
        title: 'Vault 1: Create a Python List',
        story: 'Complete the list `bag` with `"water"`.',
        concept: 'Lists',
        starter: 'bag = ["apple", "tea", "___"]',
        hint: 'Replace ___ with `water`.',
        solution: 'bag = ["apple", "tea", "water"]',
        explain: 'Python lists `[...]` store ordered collections of items!',
        check: c => /bag\s*=\s*\[\s*(['"])apple\1\s*,\s*(['"])tea\2\s*,\s*(['"])water\3\s*\]/.test(c)
          ? { ok: true, output: 'bag = ["apple", "tea", "water"]', msg: 'List Vault #1 unlocked!' }
          : { ok: false, output: 'List mismatch...', msg: 'Hint: Replace ___ with water' }
      },
      {
        title: 'Vault 2: Access First Item (Index 0)',
        story: 'Grab `"Ruby"` from `gems` using index `0`.',
        concept: 'Zero Indexing',
        starter: 'gems = ["Ruby", "Sapphire", "Gold"]\nfirst = gems[___]',
        hint: 'Put `0` inside the brackets.',
        solution: 'gems = ["Ruby", "Sapphire", "Gold"]\nfirst = gems[0]',
        explain: 'Python list indexing starts at 0!',
        check: c => /first\s*=\s*gems\[\s*0\s*\]/.test(c)
          ? { ok: true, output: 'first = "Ruby"', msg: 'Index 0 mastered!' }
          : { ok: false, output: 'Wrong index...', msg: 'Hint: gems[0]' }
      },
      {
        title: 'Vault 3: Find List Length',
        story: 'Use `len(levels)` to count the items.',
        concept: 'len() Function',
        starter: 'levels = [1, 2, 3, 4]\ncount = ___(levels)',
        hint: 'Write `len` before `(levels)`.',
        solution: 'levels = [1, 2, 3, 4]\ncount = len(levels)',
        explain: '`len()` returns the total number of items in a list!',
        check: c => /count\s*=\s*len\s*\(\s*levels\s*\)/.test(c)
          ? { ok: true, output: 'count = 4', msg: 'Vault completely opened!' }
          : { ok: false, output: 'Expected len(levels)', msg: 'Hint: len(levels)' }
      }
    ],
    level10: [
      {
        title: 'Factory 1: Double a Number Function',
        story: 'Make `double(n)` return `n * 2`.',
        concept: 'def Functions',
        starter: 'def double(n):\n    return n * ___',
        hint: 'Multiply `n` by `2`.',
        solution: 'def double(n):\n    return n * 2',
        explain: '`return n * 2` gives back double the input.',
        check: c => /return\s+n\s*\*\s*2\b/.test(c)
          ? { ok: true, output: 'double(5) => 10', msg: 'Factory machine #1 running!' }
          : { ok: false, output: 'Expected n * 2', msg: 'Hint: Replace ___ with 2' }
      },
      {
        title: 'Factory 2: Call Your Function',
        story: 'Call `power_up()` to energize the core!',
        concept: 'Function Calls',
        starter: 'def power_up(): return "MAX!"\nstatus = ___',
        hint: 'Write `power_up()`.',
        solution: 'def power_up(): return "MAX!"\nstatus = power_up()',
        explain: 'Parentheses `()` invoke the function!',
        check: c => /status\s*=\s*power_up\s*\(\s*\)/.test(c)
          ? { ok: true, output: 'status = "MAX!"', msg: 'Core energized!' }
          : { ok: false, output: 'Not called...', msg: 'Hint: power_up()' }
      }
    ],
    level12Debug: {
      title: 'Grand Master Bug Fix (Python)',
      story: 'Fix this Python function to return `"Hello " + name`!',
      concept: 'Functions & Return',
      starter: 'def greet(name):\n    return "Hello " + ___',
      hint: 'Add `name` after `"Hello " + `.',
      solution: 'def greet(name):\n    return "Hello " + name',
      explain: 'Python `def` + `return` builds reusable greeting logic!',
      check: c => /return\s+(['"])Hello\s*\1\s*\+\s*name\b/.test(c) || /return\s+f(['"])Hello\s+\{name\}\1/.test(c)
        ? { ok: true, output: 'greet("Hero") => "Hello Hero"', msg: 'Golden Temple Seal Broken!' }
        : { ok: false, output: 'Output mismatch...', msg: 'Hint: return "Hello " + name' }
    }
  }
};

export const LEVELS = [
  { id: 1,  key: 'meadow',  title: 'First Words Meadow',   subtitle: 'Greetings, Audio & Core Words',        type: 'vocab',    icon: '🌿', color: '#22c55e', coinsReward: 100, scoreReward: 250, position: { x: -16, z: 16 },  badge: 'LEVEL 1 • LANGUAGE',  vocabKeys: ['hello', 'thankyou', 'good', 'water', 'friend', 'please'] },
  { id: 2,  key: 'village', title: 'Code Village Basics',  subtitle: 'Variables, Print & Math',              type: 'coding',   icon: '💻', color: '#3b82f6', coinsReward: 130, scoreReward: 320, position: { x: 16, z: 16 },   badge: 'LEVEL 2 • CODING' },
  { id: 3,  key: 'nature',  title: 'Nature & World Walk',  subtitle: 'Sun, Tree, House, Book & More',        type: 'vocab',    icon: '🌞', color: '#14b8a6', coinsReward: 120, scoreReward: 300, position: { x: -20, z: 4 },   badge: 'LEVEL 3 • LANGUAGE',  vocabKeys: ['sun', 'tree', 'house', 'book', 'bridge', 'robot'] },
  { id: 4,  key: 'bazaar',  title: 'Daily Life Bazaar',    subtitle: 'Build Real Everyday Sentences',        type: 'sentence', icon: '🛍️', color: '#f59e0b', coinsReward: 150, scoreReward: 380, position: { x: 20, z: 4 },    badge: 'LEVEL 4 • CONVERSATION', set: 'sentences' },
  { id: 5,  key: 'logic',   title: 'Logic Gate Bridge',    subtitle: 'If / Else Conditions & Checks',        type: 'coding',   icon: '⚡', color: '#8b5cf6', coinsReward: 170, scoreReward: 420, position: { x: -18, z: -8 },  badge: 'LEVEL 5 • LOGIC' },
  { id: 6,  key: 'robot1',  title: 'Robot Loop Arena',     subtitle: 'Program a Live 3D Robot with Loops!',  type: 'robot',    icon: '🤖', color: '#06b6d4', coinsReward: 220, scoreReward: 550, position: { x: 0, z: -15 },   badge: 'LEVEL 6 • 3D LOOPS', gridId: 'basic' },
  { id: 7,  key: 'feast',   title: 'Numbers & Food Feast', subtitle: 'Numbers, Tea, Apple & Emotions',       type: 'vocab',    icon: '🍎', color: '#f97316', coinsReward: 140, scoreReward: 360, position: { x: 18, z: -8 },   badge: 'LEVEL 7 • LANGUAGE',  vocabKeys: ['one', 'two', 'three', 'tea', 'apple', 'happy'] },
  { id: 8,  key: 'arrays',  title: 'Arrays & Lists Vault', subtitle: 'Collections, Indexing & Length',       type: 'coding',   icon: '📦', color: '#6366f1', coinsReward: 190, scoreReward: 480, position: { x: -12, z: -17 }, badge: 'LEVEL 8 • CODING' },
  { id: 9,  key: 'travel',  title: 'Traveler’s Dialogue',  subtitle: 'Directions, Tea & City Phrases',       type: 'sentence', icon: '🧭', color: '#ec4899', coinsReward: 180, scoreReward: 460, position: { x: 12, z: -17 },  badge: 'LEVEL 9 • TRAVEL', set: 'travelSentences' },
  { id: 10, key: 'factory', title: 'Functions Factory',    subtitle: 'Reusable Functions & Returns',         type: 'coding',   icon: '⚙️', color: '#0ea5e9', coinsReward: 210, scoreReward: 520, position: { x: -7, z: -26 },  badge: 'LEVEL 10 • FUNCTIONS' },
  { id: 11, key: 'robot2',  title: 'Robot Zig-Zag Master', subtitle: 'Advanced 3D Loop Obstacle Course!',    type: 'robot',    icon: '🚀', color: '#0284c7', coinsReward: 260, scoreReward: 680, position: { x: 7, z: -26 },   badge: 'LEVEL 11 • 3D BOSS', gridId: 'advanced' },
  { id: 12, key: 'temple',  title: 'Grand Master Trial',   subtitle: 'Final Exam -> Official Certificate!',  type: 'master',   icon: '🏆', color: '#eab308', coinsReward: 380, scoreReward: 1000, position: { x: 0, z: -36 },  badge: 'LEVEL 12 • FINAL EXAM' }
];

export const WORLD_VOCAB_OBJECTS = [
  { id: 'obj-sun',    vocabKey: 'sun',    x: 0,   z: 22,  label: 'Sun Statue' },
  { id: 'obj-tree',   vocabKey: 'tree',   x: -9,  z: 20,  label: 'Spirit Tree' },
  { id: 'obj-house',  vocabKey: 'house',  x: 11,  z: 21,  label: 'Cozy House' },
  { id: 'obj-book',   vocabKey: 'book',   x: -8,  z: 4,   label: 'Floating Tome' },
  { id: 'obj-bridge', vocabKey: 'bridge', x: 0,   z: -6,  label: 'Sky Bridge' },
  { id: 'obj-robot',  vocabKey: 'robot',  x: 10,  z: -2,  label: 'Helper Bot' }
];

export const SHOP_ITEMS = [
  // HATS & HEADGEAR (7)
  { id: 'hat_none',       slot: 'hat',  name: 'Classic Explorer', cost: 0,   icon: '🧢', color: '#38bdf8', desc: 'Your trusty starting explorer look.' },
  { id: 'hat_crown',      slot: 'hat',  name: 'Golden Crown',     cost: 150, icon: '👑', color: '#facc15', desc: 'Floating royal crown with golden gleam!' },
  { id: 'hat_visor',      slot: 'hat',  name: 'Cyber Visor',      cost: 180, icon: '🕶️', color: '#06b6d4', desc: 'Animated pulsing hologram coder visor.' },
  { id: 'hat_wizard',     slot: 'hat',  name: 'Starlight Hat',    cost: 220, icon: '🧙', color: '#8b5cf6', desc: 'Mystical pointed hat with glowing band.' },
  { id: 'hat_headphones', slot: 'hat',  name: 'DJ Headphones',    cost: 240, icon: '🎧', color: '#ec4899', desc: 'RGB glowing earcups pulsing to a beat!' },
  { id: 'hat_halo',       slot: 'hat',  name: 'Angel Halo',       cost: 280, icon: '😇', color: '#fde047', desc: 'Radiant golden ring floating overhead.' },
  { id: 'hat_viking',     slot: 'hat',  name: 'Dragon Horns',     cost: 360, icon: '🐉', color: '#f97316', desc: 'Fierce curved horns with amber tips.' },

  // WINGS, CAPES & BACKPACKS (5)
  { id: 'back_none',      slot: 'back', name: 'Classic Pack',     cost: 0,   icon: '🎒', color: '#f97316', desc: 'Your trusty adventure backpack.' },
  { id: 'cape_royal',     slot: 'back', name: 'Phoenix Cape',     cost: 300, icon: '🦸', color: '#f43f5e', desc: 'Flowing crimson cape that billows when running!' },
  { id: 'jetpack',        slot: 'back', name: 'Turbo Jetpack',    cost: 450, icon: '🚀', color: '#fb923c', desc: 'Twin thrusters firing live boost flames!' },
  { id: 'wings_angel',    slot: 'back', name: 'Sky Angel Wings',  cost: 480, icon: '🪽', color: '#f8fafc', desc: 'Realistically flapping feathered wings!' },
  { id: 'wings_cyber',    slot: 'back', name: 'Holo Cyber Wings', cost: 520, icon: '🦋', color: '#22d3ee', desc: 'Glowing neon wings flapping in 3D!' },

  // AURAS (6)
  { id: 'aura_none',      slot: 'aura', name: 'No Aura',          cost: 0,   icon: '⚪', color: '#94a3b8', desc: 'Clean and simple explorer style.' },
  { id: 'aura_gold',      slot: 'aura', name: 'Sunfire Aura',     cost: 200, icon: '✨', color: '#fbbf24', desc: 'Double spinning golden energy rings.' },
  { id: 'aura_cyber',     slot: 'aura', name: 'Neon Ring Aura',   cost: 260, icon: '💠', color: '#22d3ee', desc: 'Pulsing holographic cyan energy ring.' },
  { id: 'aura_sakura',    slot: 'aura', name: 'Sakura Blossom',   cost: 320, icon: '🌸', color: '#f472b6', desc: 'Swirling pink cherry petals orbiting you.' },
  { id: 'aura_galaxy',    slot: 'aura', name: 'Galaxy Orbit',     cost: 380, icon: '🪐', color: '#818cf8', desc: '3 glowing mini-planets orbiting your body!' },
  { id: 'aura_lightning', slot: 'aura', name: 'Storm Surge',      cost: 420, icon: '⚡', color: '#a855f7', desc: 'Crackling violet-cyan electric aura.' },

  // SUITS / ARMOR COLORS (5)
  { id: 'suit_blue',      slot: 'suit', name: 'Cobalt Explorer',  cost: 0,   icon: '🟦', color: '#3b82f6', desc: 'Classic sky-academy explorer jacket.' },
  { id: 'suit_emerald',   slot: 'suit', name: 'Emerald Ranger',   cost: 160, icon: '🟩', color: '#10b981', desc: 'Lush forest-green ranger armor.' },
  { id: 'suit_crimson',   slot: 'suit', name: 'Crimson Knight',   cost: 200, icon: '🟥', color: '#ef4444', desc: 'Bold scarlet hero armor.' },
  { id: 'suit_tux',       slot: 'suit', name: 'Midnight Tuxedo',  cost: 350, icon: '🤵', color: '#18181b', desc: 'Sleek luxury black-tie billionaire suit!' },
  { id: 'suit_gold',      slot: 'suit', name: 'Midas Legend',     cost: 550, icon: '🟨', color: '#eab308', desc: 'Gleaming metallic solid-gold champion suit!' },

  // FLOATING PET COMPANIONS (4)
  { id: 'pet_none',       slot: 'pet',  name: 'No Pet',           cost: 0,   icon: '🚫', color: '#94a3b8', desc: 'Adventure solo with ARIA AI orb.' },
  { id: 'pet_star',       slot: 'pet',  name: 'Shooting Star',    cost: 340, icon: '🌟', color: '#facc15', desc: 'Spinning golden crystal star companion!' },
  { id: 'pet_cat',        slot: 'pet',  name: 'Cyber Kitty',      cost: 380, icon: '🐱', color: '#38bdf8', desc: 'Cute hovering robo-kitty beside you!' },
  { id: 'pet_dragon',     slot: 'pet',  name: 'Ember Dragon',     cost: 600, icon: '🐲', color: '#f97316', desc: 'Flapping fiery mini-dragon guardian!' }
];

// Two Live 3D Robot Grids (Level 6 & Level 11!)
export const ROBOT_GRIDS = {
  basic: {
    size: 5,
    start: { x: 0, z: 4, dir: 0 }, // N
    stars: [
      { x: 0, z: 3 }, { x: 0, z: 2 }, { x: 0, z: 1 },
      { x: 1, z: 1 }, { x: 2, z: 1 }, { x: 3, z: 1 }
    ],
    obstacles: [{ x: 2, z: 3 }, { x: 3, z: 3 }, { x: 1, z: 4 }],
    hintText: 'Add MOVE ×3, then RIGHT ×1, then MOVE ×3!'
  },
  advanced: {
    size: 5,
    start: { x: 0, z: 4, dir: 1 }, // E
    stars: [
      { x: 1, z: 4 }, { x: 2, z: 4 },
      { x: 2, z: 3 }, { x: 2, z: 2 },
      { x: 3, z: 2 }, { x: 4, z: 2 }
    ],
    obstacles: [{ x: 0, z: 2 }, { x: 1, z: 1 }, { x: 4, z: 4 }],
    hintText: 'Zig-zag path! Try MOVE ×2, LEFT ×1, MOVE ×2, RIGHT ×1, MOVE ×2!'
  }
};

export const ROBOT_LEVEL_GRID = ROBOT_GRIDS.basic;
