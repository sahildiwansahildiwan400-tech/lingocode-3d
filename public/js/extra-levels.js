// LingoCode 3D — Expanded Master Tiers (Languages 20→30, JS/PY 12→20, Tech/AI/Unity 10→16)

export const EXTRA_LANGUAGE_LEVELS = [
  { id: 'lang-21', num: 21, type: 'ai-quiz', icon: '⏰', color: '#0ea5e9', title: 'Time, Days & Planning', subtitle: 'Schedule meetings & daily hours', buildsOn: 'Extends L8 tenses with real schedules', coinsReward: 260, scoreReward: 650,
    quiz: [
      { concept: 'Time Prepositions', rule: 'Use **AT** for exact times (at 9 AM), **ON** for days (on Monday), and **IN** for months/years (in June).', q: 'Pick the correct sentence:', options: ['See you on Monday at 9 AM!', 'See you in Monday on 9 AM!', 'See you at Monday in 9 AM!', 'See you Monday at June.'], correct: 0 },
      { concept: 'Talking About Tomorrow', rule: 'Use "tomorrow" for the next day and "yesterday" for the day before.', q: 'Which sentence talks about NEXT day?', options: ['Yesterday I rested.', 'Tomorrow we will meet.', 'I ate an apple.', 'I am happy now.'], correct: 1 }
    ] },
  { id: 'lang-22', num: 22, type: 'ai-quiz', icon: '👨‍👩‍👧', color: '#f97316', title: 'Family & Relationships', subtitle: 'Talk naturally about loved ones', buildsOn: 'Adds personal conversation depth', coinsReward: 270, scoreReward: 670,
    quiz: [
      { concept: 'Possessives', rule: 'Use "my", "your", "our", "their" before nouns to show belonging.', q: 'Complete: "This is ___ family!"', options: ['my', 'eat', 'fast', 'under'], correct: 0 },
      { concept: 'Warm Introductions', rule: 'Say "I would like you to meet my friend/brother/sister."', q: 'Which sounds polite when introducing someone?', options: ['This is my brother, Kabir.', 'Look brother there.', 'Brother go away.', 'Is you Kabir?'], correct: 0 }
    ] },
  { id: 'lang-23', num: 23, type: 'ai-quiz', icon: '❤️', color: '#f43f5e', title: 'Health, Emotions & Care', subtitle: 'Express feelings & ask if okay', buildsOn: 'Deepens everyday empathy & speech', coinsReward: 280, scoreReward: 690,
    quiz: [
      { concept: 'Checking In', rule: 'Natural ways to care: "Are you feeling better?" or "Take some rest."', q: 'Your friend looks tired. What is kind to say?', options: ['You should take some rest and drink water.', 'Go run ten miles.', 'Where is my pen?', 'Goodbye forever.'], correct: 0 },
      { concept: 'Expressing Gratitude', rule: 'Say "I really appreciate your help!" for extra warmth.', q: 'Which phrase shows deep gratitude?', options: ['I really appreciate your support!', 'Give me more.', 'Not my problem.', 'Tomorrow school.'], correct: 0 }
    ] },
  { id: 'lang-24', num: 24, type: 'dialogue', set: 'phone', icon: '📞', color: '#2563eb', title: 'Phone Call & Messaging', subtitle: '3-turn natural phone conversation', buildsOn: 'Applies L21 times + polite phrases', coinsReward: 290, scoreReward: 720 },
  { id: 'lang-25', num: 25, type: 'dialogue', set: 'work', icon: '💼', color: '#4f46e5', title: 'Workplace & Team Meeting', subtitle: 'Sound confident in office & interviews', buildsOn: 'Professional real-world fluency', coinsReward: 310, scoreReward: 760 },
  { id: 'lang-26', num: 26, type: 'ai-quiz', icon: '🔑', color: '#7c3aed', title: 'Modals: Can, Should, Must', subtitle: 'Ability, advice & polite requests', buildsOn: 'Upgrades L5 grammar to advanced level', coinsReward: 320, scoreReward: 780,
    quiz: [
      { concept: 'Can (Ability/Permission)', rule: 'Use **CAN** for ability or friendly questions ("Can I help you?").', q: 'Choose the polite offer:', options: ['Can I help you with this?', 'I help can you?', 'Must help me now.', 'Should water?'], correct: 0 },
      { concept: 'Should (Advice)', rule: 'Use **SHOULD** to give friendly advice ("You should practice daily.").', q: 'Which gives helpful advice?', options: ['You should practice speaking every day.', 'You must never speak.', 'You apple practice.', 'Practice yesterday will.'], correct: 0 },
      { concept: 'Would (Polite)', rule: 'Use **WOULD LIKE** instead of "want" for extra politeness.', q: 'Most polite way to order coffee?', options: ['I would like a cup of coffee, please.', 'Give coffee!', 'Coffee me now.', 'I am coffee.'], correct: 0 }
    ] },
  { id: 'lang-27', num: 27, type: 'speaking', set: 'master', icon: '🎙️', color: '#ec4899', title: 'Master Pronunciation Studio', subtitle: 'Long fluent phrases aloud!', buildsOn: 'Builds natural rhythm & confidence', coinsReward: 340, scoreReward: 820 },
  { id: 'lang-28', num: 28, type: 'dialogue', set: 'story', icon: '📖', color: '#10b981', title: 'Story Comprehension & Reply', subtitle: 'Follow & continue a natural story', buildsOn: 'Tests real-world listening & flow', coinsReward: 350, scoreReward: 860 },
  { id: 'lang-29', num: 29, type: 'listening', icon: '⚡', color: '#f59e0b', title: 'Master Listening Blitz', subtitle: 'Rapid 8-word fluency ear check', buildsOn: 'Prepares ears for L30 final graduation', coinsReward: 380, scoreReward: 920, fastPool: ['hello', 'thankyou', 'water', 'school', 'friend', 'happy', 'fast', 'easy'] },
  { id: 'lang-30', num: 30, type: 'lang-exam', icon: '👑', color: '#eab308', title: 'Ultimate Native Fluency Exam', subtitle: 'All 30 Levels -> Master Certificate!', buildsOn: 'Certifies full L1–L29 fluency!', coinsReward: 700, scoreReward: 2000 }
];

export const EXTRA_DIALOGUES = {
  phone: {
    en: [
      { npc: 'Friend (Call)', line: 'Hello! Can you hear me clearly?', options: ['Yes, I can hear you clearly!', 'Blue chair tomorrow.', 'Eat water.'], correct: 0 },
      { npc: 'Friend (Call)', line: 'Great! Are you free on Monday at 5 PM?', options: ['Yes, I am free! Let us meet then.', 'Three house apple.', 'Sorry yesterday.'], correct: 0 },
      { npc: 'Friend (Call)', line: 'Awesome, I will message you the location!', options: ['Thank you, talk to you soon!', 'No bridge book.', 'Big tea.'], correct: 0 }
    ]
  },
  work: {
    en: [
      { npc: 'Manager', line: 'Good morning! How is the project going?', options: ['It is going well, we will finish on time!', 'I drink school.', 'Small apple yesterday.'], correct: 0 },
      { npc: 'Manager', line: 'Do you need any help from the team?', options: ['Yes, could you please review my design?', 'Goodbye tree.', 'Three warm tea.'], correct: 0 },
      { npc: 'Manager', line: 'Of course! Great teamwork today.', options: ['Thank you! I appreciate your feedback.', 'Robot house.', 'Water sorry.'], correct: 0 }
    ]
  },
  story: {
    en: [
      { npc: 'Narrator', line: 'Aarav traveled to a new city because he wanted to learn.', options: ['That sounds exciting! What happened next?', 'Book eat two.', 'Sleep bridge.'], correct: 0 },
      { npc: 'Narrator', line: 'He greeted people politely and practiced speaking every day.', options: ['Soon he became very confident!', 'Yesterday water.', 'Small robot tea.'], correct: 0 },
      { npc: 'Narrator', line: 'Finally he earned his fluency certificate with pride!', options: ['What an inspiring journey!', 'House apple three.', 'Goodbye sorry.'], correct: 0 }
    ]
  }
};

export const EXTRA_SPEAKING_MASTER = [
  { phrase: 'I would like to practice speaking with confidence every day', tip: 'Smooth rhythm — pause lightly after "confidence".' },
  { phrase: 'Thank you so much for your help and kind support', tip: 'Warm, clear tone on "really" and "kind support".' },
  { phrase: 'See you on Monday at nine in the morning', tip: 'Emphasize "Monday" and "nine".' }
];

function extraCode(trackId, startNum, defs) {
  return defs.map((d, idx) => ({
    id: `${trackId}-x${startNum + idx}`,
    num: startNum + idx,
    type: d.kind || 'coding',
    icon: d.icon,
    color: d.color || '#3b82f6',
    title: d.title,
    subtitle: d.subtitle,
    buildsOn: d.buildsOn,
    coinsReward: 240 + idx * 35,
    scoreReward: 620 + idx * 90,
    tasks: d.tasks,
    quiz: d.quiz,
    isFinal: idx === defs.length - 1
  }));
}

export const EXTRA_TECH_EXPANSIONS = {
  js: extraCode('js', 13, [
    { icon: '➡️', color: '#f59e0b', title: 'Arrow Functions (=>)', subtitle: 'Modern concise JS functions', buildsOn: 'Upgrades L9 functions',
      tasks: [{ title: 'Write an Arrow Function', story: 'Complete `const add = (a, b) => a + b;`', concept: 'Arrow Functions', starter: 'const add = (a, b) ___ a + b;', hint: 'Write `=>`.', solution: 'const add = (a, b) => a + b;', explain: 'Arrow syntax `=>` makes short functions super clean!',
        check: c => /=>\s*a\s*\+\s*b/.test(c) ? { ok: true, output: 'add(3, 7) => 10', msg: 'ES6 arrow mastered!' } : { ok: false, output: 'Need => a + b', msg: 'Hint: =>' } }] },
    { icon: '🗺️', color: '#0ea5e9', title: 'Array.map() Transform', subtitle: 'Transform every item cleanly', buildsOn: 'Supercharges L7 arrays',
      tasks: [{ title: 'Double All Numbers', story: 'Use `.map(n => n * 2)`.', concept: 'Array.map()', starter: 'let doubled = nums.___(n => n * 2);', hint: 'Write `map`.', solution: 'let doubled = nums.map(n => n * 2);', explain: '`.map()` builds a brand-new transformed array without mutating the original!',
        check: c => /\.map\s*\(/.test(c) ? { ok: true, output: '[2, 4, 6]', msg: 'Functional JS unlocked!' } : { ok: false, output: 'Need .map(...)', msg: 'Hint: map' } }] },
    { icon: '🔍', color: '#14b8a6', title: 'Array.filter() Search', subtitle: 'Keep only matching items', buildsOn: 'Pairs with L14 map()',
      tasks: [{ title: 'Filter Passing Scores', story: 'Use `.filter(s => s >= 50)`.', concept: 'Array.filter()', starter: 'let pass = scores.___(s => s >= 50);', hint: 'Write `filter`.', solution: 'let pass = scores.filter(s => s >= 50);', explain: '`.filter()` keeps every element that returns `true`!',
        check: c => /\.filter\s*\(/.test(c) ? { ok: true, output: 'Filtered passing scores!', msg: 'Data filtering pro!' } : { ok: false, output: 'Need .filter(...)', msg: 'Hint: filter' } }] },
    { icon: '⚡', color: '#8b5cf6', title: 'Template Literals (`...`)', subtitle: 'Clean variable interpolation', buildsOn: 'Cleaner than L4 + joining',
      tasks: [{ title: 'Use ${name}', story: 'Complete `` `Hello ${name}` ``.', concept: 'Template Literal', starter: 'let msg = `Hello ${___}`;', hint: 'Write `name`.', solution: 'let msg = `Hello ${name}`;', explain: 'Backticks let you embed variables directly with `${...}`!',
        check: c => /`[^`]*\$\{\s*name\s*\}[^`]*`/.test(c) ? { ok: true, output: '"Hello Aarav"', msg: 'Modern template ready!' } : { ok: false, output: 'Need ${name}', msg: 'Hint: name' } }] },
    { icon: '🛡️', color: '#ef4444', title: 'Try / Catch Error Handling', subtitle: 'Prevent crashes gracefully', buildsOn: 'Production-ready safety',
      tasks: [{ title: 'Catch Errors', story: 'Add `catch` to handle errors safely.', concept: 'try / catch', starter: 'try {\n  runRisky();\n} ___(err) {\n  console.log("Safe!");\n}', hint: 'Write `catch`.', solution: 'try {\n  runRisky();\n} catch(err) {\n  console.log("Safe!");\n}', explain: '`try/catch` stops unexpected errors from crashing your app!',
        check: c => /\bcatch\s*\(/.test(c) ? { ok: true, output: 'Crash prevented safely!', msg: 'Safe error handling mastered!' } : { ok: false, output: 'Need catch(err)', msg: 'Hint: catch' } }] },
    { icon: '⏳', color: '#6366f1', title: 'Async / Await & APIs', subtitle: 'Fetch real data from servers', buildsOn: 'Essential modern web dev',
      tasks: [{ title: 'Await a Fetch Call', story: 'Add `await` before `fetch(url)`.', concept: 'async / await', starter: 'async function load() {\n  let res = ___ fetch(url);\n}', hint: 'Write `await`.', solution: 'async function load() {\n  let res = await fetch(url);\n}', explain: '`await` pauses inside an `async` function until the Promise resolves!',
        check: c => /\bawait\s+fetch\s*\(/.test(c) ? { ok: true, output: 'API response loaded!', msg: 'Async master!' } : { ok: false, output: 'Need await fetch', msg: 'Hint: await' } }] },
    { icon: '💾', color: '#10b981', title: 'LocalStorage Persistence', subtitle: 'Save game progress in browser', buildsOn: 'Real app state saving',
      tasks: [{ title: 'Save Score', story: 'Use `localStorage.setItem("score", "100");`.', concept: 'localStorage', starter: 'localStorage.___("score", "100");', hint: 'Write `setItem`.', solution: 'localStorage.setItem("score", "100");', explain: '`setItem` saves key-value data that survives page refreshes!',
        check: c => /localStorage\.setItem\s*\(/.test(c) ? { ok: true, output: 'Saved persistently!', msg: 'Game saves mastered!' } : { ok: false, output: 'Need setItem', msg: 'Hint: setItem' } }] },
    { icon: '👑', color: '#eab308', title: 'JSON Serialization Final Boss', subtitle: 'Parse & save data -> JS Master!', buildsOn: 'Complete JS full-stack loop',
      tasks: [{ title: 'Stringify Object', story: 'Convert object with `JSON.stringify(data)`.', concept: 'JSON.stringify', starter: 'let text = JSON.___(data);', hint: 'Write `stringify`.', solution: 'let text = JSON.stringify(data);', explain: '`JSON.stringify` turns JS objects into transferable text for APIs & storage!',
        check: c => /JSON\.stringify\s*\(\s*data\s*\)/.test(c) ? { ok: true, output: 'Serialized JSON ready!', msg: 'JS Grand Master! All 20 levels cleared!' } : { ok: false, output: 'Need JSON.stringify(data)', msg: 'Hint: stringify' } }] }
  ]),

  py: extraCode('py', 13, [
    { icon: '⚡', color: '#38bdf8', title: 'f-Strings Formatting', subtitle: 'Clean modern string output', buildsOn: 'Upgrades L4 string joining',
      tasks: [{ title: 'Use f-String', story: 'Write `f"Hello {name}"`.', concept: 'f-Strings', starter: 'msg = ___"Hello {name}"', hint: 'Write `f` right before the quote.', solution: 'msg = f"Hello {name}"', explain: 'Python `f-strings` cleanly embed variables inside `{...}`!',
        check: c => /f(['"])Hello\s+\{name\}\1/.test(c) ? { ok: true, output: '"Hello Aarav"', msg: 'Clean Python f-string!' } : { ok: false, output: 'Need f"Hello {name}"', msg: 'Hint: f' } }] },
    { icon: '📋', color: '#0ea5e9', title: 'List Append & Grow', subtitle: 'Add items dynamically', buildsOn: 'Extends L7 lists',
      tasks: [{ title: 'Append an Item', story: 'Use `items.append("book")`.', concept: '.append()', starter: 'items.___("book")', hint: 'Write `append`.', solution: 'items.append("book")', explain: '`.append()` adds a new element to the end of a Python list!',
        check: c => /items\.append\s*\(/.test(c) ? { ok: true, output: 'Item added to list!', msg: 'Dynamic list mastered!' } : { ok: false, output: 'Need .append()', msg: 'Hint: append' } }] },
    { icon: '🧩', color: '#14b8a6', title: 'List Comprehension', subtitle: 'One-line Python superpower', buildsOn: 'Combines loops + lists',
      tasks: [{ title: 'Square Numbers', story: 'Complete `[x*x for x in nums]`.', concept: 'Comprehension', starter: 'sq = [x*x ___ x in nums]', hint: 'Write `for`.', solution: 'sq = [x*x for x in nums]', explain: 'List comprehensions build new lists in one super-readable line!',
        check: c => /\bfor\s+x\s+in\s+nums\b/.test(c) ? { ok: true, output: '[1, 4, 9]', msg: 'Pythonic magic!' } : { ok: false, output: 'Need for x in nums', msg: 'Hint: for' } }] },
    { icon: 'λ', color: '#8b5cf6', title: 'Lambda Functions', subtitle: 'Tiny inline functions', buildsOn: 'Compact L9 functions',
      tasks: [{ title: 'Write a Lambda', story: 'Complete `double = lambda x: x * 2`.', concept: 'lambda', starter: 'double = ___ x: x * 2', hint: 'Write `lambda`.', solution: 'double = lambda x: x * 2', explain: '`lambda` defines quick one-line anonymous functions!',
        check: c => /\blambda\s+x\s*:\s*x\s*\*\s*2/.test(c) ? { ok: true, output: 'double(5) => 10', msg: 'Lambda mastered!' } : { ok: false, output: 'Need lambda x: x * 2', msg: 'Hint: lambda' } }] },
    { icon: '🛡️', color: '#ef4444', title: 'Try / Except Safety', subtitle: 'Handle runtime errors cleanly', buildsOn: 'Zero-crash Python code',
      tasks: [{ title: 'Catch Exceptions', story: 'Add `except` block.', concept: 'try / except', starter: 'try:\n    run()\n___:\n    print("Safe!")', hint: 'Write `except`.', solution: 'try:\n    run()\nexcept:\n    print("Safe!")', explain: '`try/except` prevents crashes from bad inputs or missing files!',
        check: c => /\bexcept\b/.test(c) ? { ok: true, output: 'Handled gracefully!', msg: 'Safe Python pro!' } : { ok: false, output: 'Need except:', msg: 'Hint: except' } }] },
    { icon: '📄', color: '#6366f1', title: 'Reading Files (with open)', subtitle: 'Load data safely from disk', buildsOn: 'Real data scripts',
      tasks: [{ title: 'Open a File', story: 'Use `with open("data.txt") as f:`.', concept: 'File I/O', starter: 'with ___("data.txt") as f:\n    text = f.read()', hint: 'Write `open`.', solution: 'with open("data.txt") as f:\n    text = f.read()', explain: '`with open(...)` safely opens and auto-closes files!',
        check: c => /\bopen\s*\(\s*['"]data\.txt['"]/.test(c) ? { ok: true, output: 'File loaded safely!', msg: 'File I/O mastered!' } : { ok: false, output: 'Need open("data.txt")', msg: 'Hint: open' } }] },
    { icon: '🏗️', color: '#10b981', title: 'Classes & OOP in Python', subtitle: 'Blueprint objects cleanly', buildsOn: 'Scales to huge apps',
      tasks: [{ title: 'Define a Player Class', story: 'Write `class Player:`.', concept: 'Python OOP', starter: '___ Player:\n    hp = 200', hint: 'Write `class`.', solution: 'class Player:\n    hp = 200', explain: '`class` organizes data + behavior into clean objects!',
        check: c => /\bclass\s+Player\s*:/.test(c) ? { ok: true, output: 'class Player ready!', msg: 'Python OOP unlocked!' } : { ok: false, output: 'Need class Player:', msg: 'Hint: class' } }] },
    { icon: '👑', color: '#eab308', title: 'Import & Modules Final Boss', subtitle: 'Use libraries -> Python Master!', buildsOn: 'Gateway to AI, Data & Web!',
      tasks: [{ title: 'Import math Module', story: 'Write `import math` and compute `math.sqrt(16)`.', concept: 'Modules', starter: '___ math\nval = math.sqrt(16)', hint: 'Write `import`.', solution: 'import math\nval = math.sqrt(16)', explain: 'Python’s ecosystem (NumPy, PyTorch, FastAPI) starts with `import`!',
        check: c => /\bimport\s+math\b/.test(c) ? { ok: true, output: 'val = 4.0', msg: 'Python Grand Master! All 20 levels cleared!' } : { ok: false, output: 'Need import math', msg: 'Hint: import' } }] }
  ]),

  html: extraCode('html', 11, [
    { icon: '🎥', color: '#f97316', title: 'Video Embeds (<video>)', subtitle: 'Native video playback', buildsOn: 'Rich media HTML',
      tasks: [{ title: 'Add controls Attribute', story: 'Add `controls` to `<video>`.', concept: '<video>', starter: '<video src="demo.mp4" ___></video>', hint: 'Write `controls`.', solution: '<video src="demo.mp4" controls></video>', explain: '`controls` adds Play/Pause/Volume UI automatically!',
        check: c => /<video[^>]*\bcontrols\b/i.test(c) ? { ok: true, output: 'Video player ready!', msg: 'Media tag mastered!' } : { ok: false, output: 'Need controls', msg: 'Hint: controls' } }] },
    { icon: '🎧', color: '#fb923c', title: 'Audio Player (<audio>)', subtitle: 'Embed sounds & podcasts', buildsOn: 'Pairs with L11 <video>',
      tasks: [{ title: 'Create Audio Tag', story: 'Add `<audio src="song.mp3" controls></audio>`.', concept: '<audio>', starter: '<___ src="song.mp3" controls></audio>', hint: 'Write `audio`.', solution: '<audio src="song.mp3" controls></audio>', explain: 'Native `<audio>` works across desktop & mobile browsers!',
        check: c => /<audio[^>]*controls/i.test(c) ? { ok: true, output: 'Audio player ready!', msg: 'Audio mastered!' } : { ok: false, output: 'Need <audio controls>', msg: 'Hint: audio' } }] },
    { icon: '🔽', color: '#ea580c', title: 'Dropdown Menus (<select>)', subtitle: 'Let users pick options', buildsOn: 'Enhances L7 HTML forms',
      tasks: [{ title: 'Add an <option>', story: 'Add `<option>Python</option>`.', concept: '<select>', starter: '<select>\n  <___>Python</option>\n</select>', hint: 'Write `option`.', solution: '<select>\n  <option>Python</option>\n</select>', explain: '`<select>` + `<option>` build accessible dropdown pickers!', preview: true,
        check: c => /<option[^>]*>\s*python\s*<\/option>/i.test(c) ? { ok: true, output: 'Dropdown ready!', msg: 'Select menu mastered!' } : { ok: false, output: 'Need <option>Python</option>', msg: 'Hint: option' } }] },
    { icon: '✅', color: '#f59e0b', title: 'Checkboxes & Labels', subtitle: 'Interactive form toggles', buildsOn: 'Builds complete forms',
      tasks: [{ title: 'Create Checkbox', story: 'Set `type="checkbox"`.', concept: 'Checkbox', starter: '<input type="___"> I agree', hint: 'Write `checkbox`.', solution: '<input type="checkbox"> I agree', explain: 'Checkboxes let users opt into terms or multi-select items!', preview: true,
        check: c => /type\s*=\s*["']checkbox["']/i.test(c) ? { ok: true, output: 'Checkbox live!', msg: 'Toggle mastered!' } : { ok: false, output: 'Need type="checkbox"', msg: 'Hint: checkbox' } }] },
    { icon: '🧭', color: '#0ea5e9', title: 'Navigation Bar (<nav>)', subtitle: 'Link your whole website', buildsOn: 'Connects multi-page sites',
      tasks: [{ title: 'Wrap Links in <nav>', story: 'Use `<nav>` around your links.', concept: '<nav>', starter: '<___>\n  <a href="/">Home</a>\n</nav>', hint: 'Write `nav`.', solution: '<nav>\n  <a href="/">Home</a>\n</nav>', explain: '`<nav>` marks major navigation blocks for accessibility & SEO!', preview: true,
        check: c => /<nav>[\s\S]*<a[\s\S]*<\/nav>/i.test(c) ? { ok: true, output: 'Navbar ready!', msg: 'Pro navigation!' } : { ok: false, output: 'Need <nav>', msg: 'Hint: nav' } }] },
    { icon: '👑', color: '#eab308', title: 'Meta Viewport Exam', subtitle: 'Mobile-ready HTML -> Master!', buildsOn: 'Final mobile HTML check',
      tasks: [{ title: 'Add Viewport Meta', story: 'Set `name="viewport"`.', concept: 'Responsive Meta', starter: '<meta name="___" content="width=device-width">', hint: 'Write `viewport`.', solution: '<meta name="viewport" content="width=device-width">', explain: 'This tag tells phones to render your website at crisp mobile scale!',
        check: c => /name\s*=\s*["']viewport["']/i.test(c) ? { ok: true, output: 'Mobile HTML certified!', msg: 'HTML Master! All 16 levels cleared!' } : { ok: false, output: 'Need name="viewport"', msg: 'Hint: viewport' } }] }
  ]),

  css: extraCode('css', 11, [
    { icon: '🌫️', color: '#2563eb', title: 'Box Shadow Depth', subtitle: 'Lift cards off the page', buildsOn: 'Adds 3D polish to L5 cards',
      tasks: [{ title: 'Add Soft Shadow', story: 'Use `box-shadow: 0 8px 24px rgba(0,0,0,0.2);`', concept: 'box-shadow', starter: '.card {\n  ___: 0 8px 24px rgba(0,0,0,0.2);\n}', hint: 'Write `box-shadow`.', solution: '.card {\n  box-shadow: 0 8px 24px rgba(0,0,0,0.2);\n}', explain: '`box-shadow` creates clean UI elevation & depth!',
        check: c => /box-shadow\s*:/i.test(c) ? { ok: true, output: 'Shadow depth applied!', msg: 'Sleek UI elevation!' } : { ok: false, output: 'Need box-shadow:', msg: 'Hint: box-shadow' } }] },
    { icon: '🌈', color: '#3b82f6', title: 'Linear Gradients', subtitle: 'Vibrant color blends', buildsOn: 'Upgrades L2 solid colors',
      tasks: [{ title: 'Sky Gradient', story: 'Use `linear-gradient(blue, cyan)`.', concept: 'linear-gradient', starter: 'body {\n  background: ___(blue, cyan);\n}', hint: 'Write `linear-gradient`.', solution: 'body {\n  background: linear-gradient(blue, cyan);\n}', explain: 'CSS gradients blend colors seamlessly with zero image downloads!',
        check: c => /linear-gradient\s*\(/i.test(c) ? { ok: true, output: 'Gradient rendered!', msg: 'Vibrant colors!' } : { ok: false, output: 'Need linear-gradient', msg: 'Hint: linear-gradient' } }] },
    { icon: '🪟', color: '#06b6d4', title: 'Glassmorphism Blur', subtitle: 'Frosted glass modern panels', buildsOn: 'Signature modern UI style',
      tasks: [{ title: 'Add Backdrop Blur', story: 'Use `backdrop-filter: blur(12px);`.', concept: 'backdrop-filter', starter: '.glass {\n  ___: blur(12px);\n}', hint: 'Write `backdrop-filter`.', solution: '.glass {\n  backdrop-filter: blur(12px);\n}', explain: 'Frosted glass panels look awesome over 3D scenes!',
        check: c => /backdrop-filter\s*:\s*blur/i.test(c) ? { ok: true, output: 'Frosted glass active!', msg: 'Glassmorphism pro!' } : { ok: false, output: 'Need backdrop-filter: blur', msg: 'Hint: backdrop-filter' } }] },
    { icon: '🎯', color: '#6366f1', title: 'CSS Variables (--var)', subtitle: 'Reusable theme colors', buildsOn: 'Scales large design systems',
      tasks: [{ title: 'Read CSS Variable', story: 'Use `var(--primary)`.', concept: 'CSS Variables', starter: 'button {\n  background: ___(--primary);\n}', hint: 'Write `var`.', solution: 'button {\n  background: var(--primary);\n}', explain: 'CSS variables let you re-theme an entire app in 1 line!',
        check: c => /var\s*\(\s*--primary\s*\)/i.test(c) ? { ok: true, output: 'Theme token linked!', msg: 'Design system ready!' } : { ok: false, output: 'Need var(--primary)', msg: 'Hint: var' } }] },
    { icon: '🔄', color: '#8b5cf6', title: '2D/3D Transforms', subtitle: 'Scale, lift & rotate UI', buildsOn: 'Powers L9 hover effects',
      tasks: [{ title: 'Scale Up on Hover', story: 'Write `transform: scale(1.1);`.', concept: 'transform', starter: 'button:hover {\n  transform: ___(1.1);\n}', hint: 'Write `scale`.', solution: 'button:hover {\n  transform: scale(1.1);\n}', explain: 'GPU-accelerated `transform` keeps animations silky 60fps!',
        check: c => /scale\s*\(\s*1\.1\s*\)/i.test(c) ? { ok: true, output: 'Button zooms smoothly!', msg: '60fps transform!' } : { ok: false, output: 'Need scale(1.1)', msg: 'Hint: scale' } }] },
    { icon: '👑', color: '#eab308', title: 'Keyframe Animations Exam', subtitle: 'Full animations -> CSS Master!', buildsOn: 'Final motion design exam',
      tasks: [{ title: 'Define @keyframes', story: 'Complete `@keyframes pop { ... }`.', concept: '@keyframes', starter: '___ pop {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}', hint: 'Write `@keyframes`.', solution: '@keyframes pop {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}', explain: '`@keyframes` unlocks rich looping & entrance animations!',
        check: c => /@keyframes\s+pop/i.test(c) ? { ok: true, output: 'Animation compiled!', msg: 'CSS Master! All 16 levels cleared!' } : { ok: false, output: 'Need @keyframes pop', msg: 'Hint: @keyframes' } }] }
  ]),

  java: extraCode('java', 11, [
    { icon: '📋', color: '#dc2626', title: 'ArrayList Dynamic Lists', subtitle: 'Growable lists in Java', buildsOn: 'Upgrades L7 fixed arrays',
      tasks: [{ title: 'Add to ArrayList', story: 'Use `list.add("Java");`.', concept: 'ArrayList', starter: 'list.___("Java");', hint: 'Write `add`.', solution: 'list.add("Java");', explain: '`ArrayList` resizes automatically whenever you add items!',
        check: c => /list\.add\s*\(/.test(c) ? { ok: true, output: 'Added to ArrayList!', msg: 'Dynamic list mastered!' } : { ok: false, output: 'Need list.add()', msg: 'Hint: add' } }] },
    { icon: '🔑', color: '#ef4444', title: 'HashMap Key-Value Store', subtitle: 'Ultra-fast lookups', buildsOn: 'Stores named data pairs',
      tasks: [{ title: 'Put Key-Value', story: 'Call `map.put("hp", 200);`.', concept: 'HashMap', starter: 'map.___("hp", 200);', hint: 'Write `put`.', solution: 'map.put("hp", 200);', explain: '`HashMap` retrieves values by key in O(1) instant time!',
        check: c => /map\.put\s*\(/.test(c) ? { ok: true, output: '{"hp": 200}', msg: 'HashMap mastered!' } : { ok: false, output: 'Need map.put()', msg: 'Hint: put' } }] },
    { icon: '🧬', color: '#f97316', title: 'Inheritance (extends)', subtitle: 'Reuse parent class code', buildsOn: 'Builds on L9 OOP classes',
      tasks: [{ title: 'Extend Character', story: 'Write `class Warrior extends Character`.', concept: 'Inheritance', starter: 'class Warrior ___ Character { }', hint: 'Write `extends`.', solution: 'class Warrior extends Character { }', explain: '`extends` lets child classes inherit fields & methods cleanly!',
        check: c => /\bextends\s+Character\b/.test(c) ? { ok: true, output: 'Warrior extends Character!', msg: 'OOP Inheritance!' } : { ok: false, output: 'Need extends Character', msg: 'Hint: extends' } }] },
    { icon: '📜', color: '#eab308', title: 'Interfaces (implements)', subtitle: 'Clean behavior contracts', buildsOn: 'Professional Java architecture',
      tasks: [{ title: 'Implement Flyable', story: 'Write `class Bird implements Flyable`.', concept: 'Interfaces', starter: 'class Bird ___ Flyable { }', hint: 'Write `implements`.', solution: 'class Bird implements Flyable { }', explain: 'Interfaces define WHAT a class can do without locking HOW.',
        check: c => /\bimplements\s+Flyable\b/.test(c) ? { ok: true, output: 'Interface implemented!', msg: 'Pro Java contract!' } : { ok: false, output: 'Need implements Flyable', msg: 'Hint: implements' } }] },
    { icon: '🛡️', color: '#2563eb', title: 'Try / Catch Exceptions', subtitle: 'Safe enterprise code', buildsOn: 'Prevents unexpected crashes',
      tasks: [{ title: 'Catch Exception', story: 'Complete `catch (Exception e)`.', concept: 'Exceptions', starter: 'try { load(); } ___ (Exception e) { }', hint: 'Write `catch`.', solution: 'try { load(); } catch (Exception e) { }', explain: 'Exception handling keeps backend servers resilient!',
        check: c => /\bcatch\s*\(\s*Exception/.test(c) ? { ok: true, output: 'Exception caught safely!', msg: 'Resilient Java!' } : { ok: false, output: 'Need catch (Exception e)', msg: 'Hint: catch' } }] },
    { icon: '👑', color: '#eab308', title: 'Static Methods Exam', subtitle: 'Class utilities -> Java Master!', buildsOn: 'Completes full Java OOP core',
      tasks: [{ title: 'Declare main Static', story: 'Complete `public static void main`.', concept: 'static main', starter: 'public ___ void main(String[] args) { }', hint: 'Write `static`.', solution: 'public static void main(String[] args) { }', explain: 'Every Java application launches from `public static void main`!',
        check: c => /\bstatic\s+void\s+main\b/.test(c) ? { ok: true, output: 'JVM entry point ready!', msg: 'Java Master! All 16 levels cleared!' } : { ok: false, output: 'Need static void main', msg: 'Hint: static' } }] }
  ]),

  cpp: extraCode('cpp', 11, [
    { icon: '🏗️', color: '#4f46e5', title: 'Structs for Data', subtitle: 'Group custom fields fast', buildsOn: 'Clean lightweight records',
      tasks: [{ title: 'Define Player Struct', story: 'Write `struct Player { int hp; };`.', concept: 'struct', starter: '___ Player { int hp; };', hint: 'Write `struct`.', solution: 'struct Player { int hp; };', explain: '`struct` packs related fields tightly in memory!',
        check: c => /\bstruct\s+Player\b/.test(c) ? { ok: true, output: 'struct Player compiled!', msg: 'Data struct ready!' } : { ok: false, output: 'Need struct Player', msg: 'Hint: struct' } }] },
    { icon: '🔤', color: '#6366f1', title: 'std::string Mastery', subtitle: 'Safe modern C++ strings', buildsOn: 'Better than raw char arrays',
      tasks: [{ title: 'String Length', story: 'Call `name.length()`.', concept: 'std::string', starter: 'int len = name.___();', hint: 'Write `length`.', solution: 'int len = name.length();', explain: '`std::string` handles dynamic memory automatically!',
        check: c => /name\.length\s*\(\s*\)/.test(c) ? { ok: true, output: 'Length computed!', msg: 'Modern string ready!' } : { ok: false, output: 'Need length()', msg: 'Hint: length' } }] },
    { icon: '🗂️', color: '#7c3aed', title: 'std::map Dictionaries', subtitle: 'Sorted key-value pairs', buildsOn: 'Fast lookup tables',
      tasks: [{ title: 'Set Key Value', story: 'Write `coins["Aarav"] = 100;`.', concept: 'std::map', starter: 'coins___ = 100;', hint: 'Write `["Aarav"]`.', solution: 'coins["Aarav"] = 100;', explain: '`std::map` stores sorted key-value pairs cleanly!',
        check: c => /coins\[\s*"[^"]+"\s*\]\s*=\s*100/.test(c) ? { ok: true, output: 'Map updated!', msg: 'Map mastered!' } : { ok: false, output: 'Need ["Aarav"]', msg: 'Hint: ["Aarav"]' } }] },
    { icon: '⚡', color: '#0ea5e9', title: 'Range-Based For Loop', subtitle: 'Clean modern iteration', buildsOn: 'Simpler than L5 classic loop',
      tasks: [{ title: 'Iterate Vector', story: 'Write `for (int x : nums)`.', concept: 'Range-for', starter: 'for (int x ___ nums) { sum += x; }', hint: 'Write `:`.', solution: 'for (int x : nums) { sum += x; }', explain: 'Range-based `for` eliminates off-by-one index bugs!',
        check: c => /for\s*\(\s*int\s+x\s*:\s*nums\s*\)/.test(c) ? { ok: true, output: 'Summed cleanly!', msg: 'Modern C++ loop!' } : { ok: false, output: 'Need :', msg: 'Hint: :' } }] },
    { icon: '🧠', color: '#14b8a6', title: 'Smart Pointers (unique_ptr)', subtitle: 'Zero memory leaks!', buildsOn: 'Upgrades L9 raw pointers',
      tasks: [{ title: 'Use make_unique', story: 'Call `make_unique<int>(42)`.', concept: 'unique_ptr', starter: 'auto p = ___<int>(42);', hint: 'Write `make_unique`.', solution: 'auto p = make_unique<int>(42);', explain: '`std::unique_ptr` frees memory automatically when out of scope!',
        check: c => /make_unique\s*<\s*int\s*>/.test(c) ? { ok: true, output: 'Leak-free smart pointer!', msg: 'Modern systems pro!' } : { ok: false, output: 'Need make_unique', msg: 'Hint: make_unique' } }] },
    { icon: '👑', color: '#eab308', title: 'Sorting Algorithm Exam', subtitle: 'std::sort -> C++ Master!', buildsOn: 'Core competitive DSA tool',
      tasks: [{ title: 'Sort Vector', story: 'Call `sort(v.begin(), v.end());`.', concept: 'std::sort', starter: '___(v.begin(), v.end());', hint: 'Write `sort`.', solution: 'sort(v.begin(), v.end());', explain: '`std::sort` runs fast O(n log n) sorting right out of `<algorithm>`!',
        check: c => /\bsort\s*\(\s*v\.begin/.test(c) ? { ok: true, output: 'Sorted O(n log n)!', msg: 'C++ Master! All 16 levels cleared!' } : { ok: false, output: 'Need sort(v.begin()...)', msg: 'Hint: sort' } }] }
  ]),

  sql: extraCode('sql', 11, [
    { icon: '📊', color: '#0d9488', title: 'Average & Sum (AVG/SUM)', subtitle: 'Real business math in SQL', buildsOn: 'Extends L8 COUNT()',
      tasks: [{ title: 'Calculate Total Coins', story: 'Write `SELECT SUM(coins) FROM users;`.', concept: 'SUM()', starter: 'SELECT ___(coins) FROM users;', hint: 'Write `SUM`.', solution: 'SELECT SUM(coins) FROM users;', explain: '`SUM()` totals a numeric column across every row instantly!',
        check: c => /select\s+sum\s*\(\s*coins\s*\)/i.test(c) ? { ok: true, output: 'Total coins summed!', msg: 'Analytics math!' } : { ok: false, output: 'Need SUM(coins)', msg: 'Hint: SUM' } }] },
    { icon: '🔝', color: '#14b8a6', title: 'LIMIT Top Results', subtitle: 'Fetch top 5 leaderboard', buildsOn: 'Pairs with L4 ORDER BY',
      tasks: [{ title: 'Top 5 Players', story: 'Add `LIMIT 5` at the end.', concept: 'LIMIT', starter: 'SELECT * FROM scores ORDER BY pts DESC ___ 5;', hint: 'Write `LIMIT`.', solution: 'SELECT * FROM scores ORDER BY pts DESC LIMIT 5;', explain: '`LIMIT` keeps pagination & leaderboards super fast!',
        check: c => /limit\s+5/i.test(c) ? { ok: true, output: 'Top 5 returned!', msg: 'Leaderboard ready!' } : { ok: false, output: 'Need LIMIT 5', msg: 'Hint: LIMIT' } }] },
    { icon: '✨', color: '#0ea5e9', title: 'Unique Values (DISTINCT)', subtitle: 'Remove duplicate rows', buildsOn: 'Clean reporting queries',
      tasks: [{ title: 'Unique Countries', story: 'Use `SELECT DISTINCT country FROM users;`.', concept: 'DISTINCT', starter: 'SELECT ___ country FROM users;', hint: 'Write `DISTINCT`.', solution: 'SELECT DISTINCT country FROM users;', explain: '`DISTINCT` returns each unique value only once!',
        check: c => /select\s+distinct\s+country/i.test(c) ? { ok: true, output: 'Unique list ready!', msg: 'Duplicates removed!' } : { ok: false, output: 'Need DISTINCT', msg: 'Hint: DISTINCT' } }] },
    { icon: '🔎', color: '#6366f1', title: 'Pattern Search (LIKE)', subtitle: 'Search names & emails', buildsOn: 'Upgrades L3 WHERE filter',
      tasks: [{ title: 'Names Starting With A', story: 'Use `LIKE \'A%\'`.', concept: 'LIKE', starter: 'SELECT * FROM users WHERE name ___ \'A%\';', hint: 'Write `LIKE`.', solution: 'SELECT * FROM users WHERE name LIKE \'A%\';', explain: '`%` is a wildcard matching any remaining characters!',
        check: c => /where\s+name\s+like\s+['"]a%['"]/i.test(c) ? { ok: true, output: 'Matched A* users!', msg: 'Search mastered!' } : { ok: false, output: 'Need LIKE \'A%\'', msg: 'Hint: LIKE' } }] },
    { icon: '🧱', color: '#2563eb', title: 'Create Tables (CREATE TABLE)', subtitle: 'Design database schemas', buildsOn: 'Creates tables for all queries',
      tasks: [{ title: 'Create Courses Table', story: 'Start with `CREATE TABLE courses (...)`.', concept: 'CREATE TABLE', starter: '___ TABLE courses (id INT PRIMARY KEY);', hint: 'Write `CREATE`.', solution: 'CREATE TABLE courses (id INT PRIMARY KEY);', explain: '`PRIMARY KEY` uniquely identifies every row in your table!',
        check: c => /create\s+table\s+courses/i.test(c) ? { ok: true, output: 'Table courses created!', msg: 'Schema architect!' } : { ok: false, output: 'Need CREATE TABLE', msg: 'Hint: CREATE' } }] },
    { icon: '👑', color: '#eab308', title: 'HAVING Filter Final Exam', subtitle: 'Filter grouped stats -> SQL Master!', buildsOn: 'Combines GROUP BY + filter',
      tasks: [{ title: 'Filter Groups > 5', story: 'Add `HAVING COUNT(*) > 5;`.', concept: 'HAVING', starter: 'SELECT country, COUNT(*) FROM users GROUP BY country ___ COUNT(*) > 5;', hint: 'Write `HAVING`.', solution: 'SELECT country, COUNT(*) FROM users GROUP BY country HAVING COUNT(*) > 5;', explain: '`WHERE` filters rows; `HAVING` filters grouped summaries!',
        check: c => /having\s+count\s*\(\s*\*\s*\)\s*>\s*5/i.test(c) ? { ok: true, output: 'Senior query succeeded!', msg: 'SQL Master! All 16 levels cleared!' } : { ok: false, output: 'Need HAVING', msg: 'Hint: HAVING' } }] }
  ]),

  ai: extraCode('ai', 11, [
    { kind: 'ai-quiz', icon: '📐', color: '#9333ea', title: 'Embeddings & Similarity', subtitle: 'How AI compares meaning', buildsOn: 'Powers L8 RAG search',
      quiz: [{ concept: 'Embeddings', rule: 'Embeddings convert words/sentences into numeric vectors so similar meanings sit close together!', q: 'Which two sentences will have the CLOSEST embeddings?', options: ['"I am happy" and "I feel joyful"', '"I am happy" and "Blue metal bridge"', '"Cat" and "SQL JOIN"', '"Apple" and "CSS Grid"'], correct: 0 }] },
    { kind: 'ai-quiz', icon: '🌡️', color: '#a855f7', title: 'Temperature & Creativity', subtitle: 'Precise vs creative AI outputs', buildsOn: 'Controls LLM output randomness',
      quiz: [{ concept: 'Temperature', rule: 'Low temperature (0–0.2) = focused & factual. High temperature (0.8–1.0) = creative & varied!', q: 'What temperature is BEST for strict math or code fixes?', options: ['Low (e.g., 0.0–0.2)', 'Extremely high (2.0)', 'Negative -50', 'Random every word'], correct: 0 }] },
    { kind: 'ai-quiz', icon: '🔗', color: '#7c3aed', title: 'Few-Shot Prompting', subtitle: 'Teach AI by showing examples', buildsOn: 'Upgrades L7 prompt engineering',
      quiz: [{ concept: 'Few-Shot', rule: 'Showing 2–3 input/output examples inside your prompt dramatically boosts accuracy!', q: 'What makes a prompt "few-shot"?', options: ['Including a few sample examples in the prompt', 'Deleting all instructions', 'Using ALL CAPS only', 'Asking 1 word'], correct: 0 }] },
    { kind: 'ai-quiz', icon: '🧪', color: '#6366f1', title: 'AI Evals & Benchmarks', subtitle: 'Measure if your AI improved', buildsOn: 'Real AI engineering workflow',
      quiz: [{ concept: 'Evals', rule: 'Evals test your prompt/model against a golden set of real cases so changes never silently regress quality!', q: 'Why do top AI teams run automated Evals?', options: ['To measure accuracy objectively before shipping', 'To make icons bigger', 'To slow down builds', 'To skip testing'], correct: 0 }] },
    { kind: 'ai-quiz', icon: '🔧', color: '#2563eb', title: 'Function Calling & Tools', subtitle: 'Let AI take real actions safely', buildsOn: 'Core building block of L10 Agents',
      quiz: [{ concept: 'Tool Use', rule: 'Function Calling lets an LLM output structured JSON to invoke calculators, search, APIs, or databases!', q: 'Why use Tool/Function Calling for live weather?', options: ['Because LLMs alone don’t know live real-time weather', 'To turn off CSS', 'Because JSON is a game', 'To save RAM'], correct: 0 }] },
    { kind: 'ai-quiz', icon: '👑', color: '#eab308', title: 'Multimodal AI Final Exam', subtitle: 'Text+Image+Audio -> AI Master!', buildsOn: 'Complete modern AI mastery',
      quiz: [{ concept: 'Multimodal Models', rule: 'Multimodal AI understands text, images, audio, and video together inside one unified model!', q: 'Which task requires a Multimodal AI model?', options: ['Reading a photo of a handwritten math problem & solving it', 'Adding 2+2 in JS', 'Making a blue div', 'Printing Hello'], correct: 0 }] }
  ]),

  unity: extraCode('unity', 11, [
    { icon: '🎨', color: '#0f172a', title: 'Materials & Shaders', subtitle: 'Color & shine 3D objects', buildsOn: 'Upgrades L2 GameObjects',
      tasks: [{ title: 'Set Material Color', story: 'Assign `renderer.material.color = Color.cyan;`.', concept: 'Materials', starter: 'renderer.material.color = Color.___;', hint: 'Write `cyan`.', solution: 'renderer.material.color = Color.cyan;', explain: 'Materials control color, metallic shine, roughness & emission!',
        check: c => /Color\.cyan\b/.test(c) ? { ok: true, output: 'Object glowing cyan!', msg: 'Material styled!' } : { ok: false, output: 'Need Color.cyan', msg: 'Hint: cyan' } }] },
    { icon: '🔊', color: '#334155', title: 'AudioSource SFX', subtitle: 'Play jumps, coins & music', buildsOn: 'Adds punchy game feel',
      tasks: [{ title: 'Play One-Shot Sound', story: 'Call `audio.PlayOneShot(coinClip);`.', concept: 'PlayOneShot', starter: 'audio.___(coinClip);', hint: 'Write `PlayOneShot`.', solution: 'audio.PlayOneShot(coinClip);', explain: '`PlayOneShot` overlaps SFX cleanly without cutting off previous sounds!',
        check: c => /PlayOneShot\s*\(\s*coinClip/.test(c) ? { ok: true, output: 'Coin chime played!', msg: 'Audio SFX ready!' } : { ok: false, output: 'Need PlayOneShot(coinClip)', msg: 'Hint: PlayOneShot' } }] },
    { icon: '🏃', color: '#0ea5e9', title: 'Animator Parameters', subtitle: 'Blend Idle, Walk & Jump', buildsOn: 'Smooth character animation',
      tasks: [{ title: 'Trigger Jump Anim', story: 'Call `anim.SetTrigger("Jump");`.', concept: 'Animator', starter: 'anim.___("Jump");', hint: 'Write `SetTrigger`.', solution: 'anim.SetTrigger("Jump");', explain: 'Animator triggers transition characters smoothly between states!',
        check: c => /SetTrigger\s*\(\s*"Jump"\s*\)/.test(c) ? { ok: true, output: 'Jump animation playing!', msg: 'Character animated!' } : { ok: false, output: 'Need SetTrigger("Jump")', msg: 'Hint: SetTrigger' } }] },
    { icon: '🎯', color: '#2563eb', title: 'Raycasting (Shooting/Click)', subtitle: 'Detect taps & aim hits in 3D', buildsOn: 'Core FPS & tap mechanics',
      tasks: [{ title: 'Cast a 3D Ray', story: 'Use `Physics.Raycast(ray, out hit)`.', concept: 'Physics.Raycast', starter: 'if (Physics.___(ray, out hit)) { Hit(); }', hint: 'Write `Raycast`.', solution: 'if (Physics.Raycast(ray, out hit)) { Hit(); }', explain: 'Raycasting powers FPS shooting, tapping 3D portals & ground checks!',
        check: c => /Physics\.Raycast\s*\(/.test(c) ? { ok: true, output: 'Ray hit 3D target!', msg: 'Raycast mastered!' } : { ok: false, output: 'Need Physics.Raycast', msg: 'Hint: Raycast' } }] },
    { icon: '💾', color: '#10b981', title: 'Save High Score (PlayerPrefs)', subtitle: 'Remember coins on mobile', buildsOn: 'Persistent mobile saves',
      tasks: [{ title: 'Save Score', story: 'Call `PlayerPrefs.SetInt("score", score);`.', concept: 'PlayerPrefs', starter: 'PlayerPrefs.___("score", score);', hint: 'Write `SetInt`.', solution: 'PlayerPrefs.SetInt("score", score);', explain: '`PlayerPrefs` stores scores & settings across app restarts!',
        check: c => /PlayerPrefs\.SetInt\s*\(/.test(c) ? { ok: true, output: 'High score saved!', msg: 'Mobile saves ready!' } : { ok: false, output: 'Need SetInt', msg: 'Hint: SetInt' } }] },
    { icon: '👑', color: '#eab308', title: 'Mobile Build Export Exam', subtitle: '60fps Android/iOS -> Unity Master!', buildsOn: 'Final mobile publishing skill',
      tasks: [{ title: 'Lock Smooth 60 FPS', story: 'Set `Application.targetFrameRate = 60;`.', concept: 'Mobile Optimization', starter: 'Application.___ = 60;', hint: 'Write `targetFrameRate`.', solution: 'Application.targetFrameRate = 60;', explain: 'Targeting 60fps keeps Android & iOS 3D games buttery smooth without overheating!',
        check: c => /targetFrameRate\s*=\s*60/.test(c) ? { ok: true, output: 'Locked smooth 60 FPS!', msg: 'Unity 3D Master! All 16 levels cleared!' } : { ok: false, output: 'Need targetFrameRate = 60', msg: 'Hint: targetFrameRate' } }] }
  ])
};
