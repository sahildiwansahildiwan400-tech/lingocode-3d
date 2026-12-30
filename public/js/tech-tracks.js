// LingoCode 3D — 8 Dedicated Coding & AI Mastery Tracks
// JS & Python use the 12-level Robot+Code tracks; HTML, CSS, Java, C++, SQL, AI each have 10 progressive levels!

export const TECH_TRACKS = {
  js:   { id: 'js',   name: 'JavaScript', short: 'JS',   badge: 'JS',   color: '#facc15', textDark: true,  desc: 'Web apps & interactivity',   certTitle: 'JavaScript Programming Mastery',   certSub: 'from variables & DOM logic through loops, arrays, functions & 3D robotics.' },
  py:   { id: 'py',   name: 'Python',     short: 'PY',   badge: 'PY',   color: '#0284c7', textDark: false, desc: 'Automation, data & AI',      certTitle: 'Python Programming Mastery',       certSub: 'from print & variables through logic, lists, functions & 3D robotics.' },
  html: { id: 'html', name: 'HTML',       short: 'HTML', badge: 'HTML', color: '#f97316', textDark: false, desc: 'Web page structure',         certTitle: 'HTML Web Structure Mastery',       certSub: 'from headings & links through images, lists, tables, forms & semantic pages.' },
  css:  { id: 'css',  name: 'CSS',        short: 'CSS',  badge: 'CSS',  color: '#2563eb', textDark: false, desc: 'Colors, layout & design',    certTitle: 'CSS Styling & Design Mastery',     certSub: 'from colors & box model through Flexbox, Grid, animations & responsive UI.' },
  java: { id: 'java', name: 'Java',       short: 'JAVA', badge: 'JV',   color: '#dc2626', textDark: false, desc: 'OOP, apps & backend',        certTitle: 'Java Programming Mastery',         certSub: 'from main() & types through conditions, loops, arrays, methods & classes.' },
  cpp:  { id: 'cpp',  name: 'C++',        short: 'C++',  badge: 'C++',  color: '#4f46e5', textDark: false, desc: 'Fast engines & DSA',         certTitle: 'C++ Programming Mastery',          certSub: 'from cout & variables through loops, arrays, functions & pointers.' },
  sql:   { id: 'sql',   name: 'SQL',      short: 'SQL',   badge: 'SQL', color: '#0d9488', textDark: false, desc: 'Databases & queries',      certTitle: 'SQL Database Mastery',             certSub: 'from SELECT & WHERE through INSERT, UPDATE, JOIN & aggregate analytics.' },
  ai:    { id: 'ai',    name: 'AI & ML',  short: 'AI',    badge: 'AI',  color: '#9333ea', textDark: false, desc: 'Prompting, ML & LLMs',     certTitle: 'AI & Machine Learning Mastery',    certSub: 'from data & prompting through training, neural nets, bias, RAG & AI agents.' },
  unity: { id: 'unity', name: 'Unity 3D', short: 'UNITY', badge: 'U3D', color: '#0f172a', textDark: false, desc: '3D games with C#',         certTitle: 'Unity 3D & C# Game Dev Mastery',   certSub: 'from GameObjects & MonoBehaviour through physics, prefabs, UI & mobile builds.' }
};

function makeCodeLevels(trackId, defs) {
  return defs.map((d, i) => ({
    id: `${trackId}-${i + 1}`,
    num: i + 1,
    type: d.kind || 'coding',
    icon: d.icon,
    color: d.color || TECH_TRACKS[trackId].color,
    title: d.title,
    subtitle: d.subtitle,
    buildsOn: d.buildsOn,
    coinsReward: 110 + i * 20,
    scoreReward: 260 + i * 65,
    tasks: d.tasks,
    quiz: d.quiz,
    isFinal: i === defs.length - 1
  }));
}

export const EXTRA_TECH_LEVELS = {
  html: makeCodeLevels('html', [
    { icon: '🏷️', title: 'Your First Heading (h1)', subtitle: 'Write a main page title tag', buildsOn: 'Beginner HTML starting point',
      tasks: [{ title: 'Create a Main Title', story: 'Write an `<h1>` heading that says `Hello Web`.', concept: '<h1> Tag', starter: '<!-- Write an h1 tag -->\n<h1>___</h1>', hint: 'Replace ___ with `Hello Web`.', solution: '<h1>Hello Web</h1>', explain: '`<h1>` creates the biggest, main heading on any webpage!', preview: true,
        check: c => /<h1[^>]*>\s*hello\s+web\s*<\/h1>/i.test(c) ? { ok: true, output: 'Rendered <h1>Hello Web</h1>', msg: 'Your first webpage title is live!' } : { ok: false, output: 'Missing <h1>Hello Web</h1>', msg: 'Hint: <h1>Hello Web</h1>' } }] },
    { icon: '📝', title: 'Paragraphs (p)', subtitle: 'Write readable body text', buildsOn: 'Adds content under your L1 heading',
      tasks: [{ title: 'Add a Paragraph', story: 'Write `<p>I am learning HTML</p>`.', concept: '<p> Tag', starter: '<p>___</p>', hint: 'Put `I am learning HTML` between `<p>` and `</p>`.', solution: '<p>I am learning HTML</p>', explain: '`<p>` wraps paragraphs cleanly with automatic spacing.', preview: true,
        check: c => /<p[^>]*>\s*i\s+am\s+learning\s+html\s*<\/p>/i.test(c) ? { ok: true, output: 'Paragraph rendered!', msg: 'Great text structure!' } : { ok: false, output: 'Check <p> text', msg: 'Hint: <p>I am learning HTML</p>' } }] },
    { icon: '🔗', title: 'Clickable Links (a)', subtitle: 'Connect pages using href', buildsOn: 'Makes L2 text interactive',
      tasks: [{ title: 'Create a Link', story: 'Add `href="https://example.com"` inside the `<a>` tag.', concept: 'Anchor Link', starter: '<a href="___">Visit Site</a>', hint: 'Put `https://example.com` inside `href=""`.', solution: '<a href="https://example.com">Visit Site</a>', explain: 'The `href` attribute tells the browser where to navigate on click!', preview: true,
        check: c => /<a\s+[^>]*href\s*=\s*["']https?:\/\/[^"']+["'][^>]*>.*<\/a>/i.test(c) ? { ok: true, output: 'Clickable link ready!', msg: 'Link created!' } : { ok: false, output: 'Need valid href="https://..."', msg: 'Hint: <a href="https://example.com">Visit Site</a>' } }] },
    { icon: '🖼️', title: 'Images & Alt Text (img)', subtitle: 'Show images accessibly', buildsOn: 'Adds visuals beside L1–L3 content',
      tasks: [{ title: 'Add Alt Text', story: 'Add `alt="Sun"` inside the `<img>` tag.', concept: '<img> & Accessibility', starter: '<img src="sun.png" alt="___">', hint: 'Replace ___ with `Sun`.', solution: '<img src="sun.png" alt="Sun">', explain: '`alt` describes the image for screen readers & when images fail to load.',
        check: c => /<img\s+[^>]*alt\s*=\s*["']sun["'][^>]*>/i.test(c) ? { ok: true, output: 'Image tag valid with alt!', msg: 'Accessible image mastered!' } : { ok: false, output: 'Missing alt="Sun"', msg: 'Hint: alt="Sun"' } }] },
    { icon: '📋', title: 'Lists (ul & li)', subtitle: 'Group bullet items cleanly', buildsOn: 'Organizes multiple items on your page',
      tasks: [{ title: 'Build a List Item', story: 'Wrap `HTML` inside `<li>...</li>`.', concept: 'List Items', starter: '<ul>\n  <li>___</li>\n  <li>CSS</li>\n</ul>', hint: 'Write `HTML` inside `<li>`.', solution: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>', explain: '`<ul>` creates a bullet list and each `<li>` is one item inside it.', preview: true,
        check: c => /<li>\s*html\s*<\/li>/i.test(c) ? { ok: true, output: 'Bullet list rendered!', msg: 'Clean list structure!' } : { ok: false, output: 'Need <li>HTML</li>', msg: 'Hint: <li>HTML</li>' } }] },
    { icon: '🔘', title: 'Interactive Buttons', subtitle: 'Add action buttons for users', buildsOn: 'Prepares UI for JavaScript clicks',
      tasks: [{ title: 'Create a Button', story: 'Make a `<button>Click Me</button>`.', concept: '<button>', starter: '<button>___</button>', hint: 'Write `Click Me` inside.', solution: '<button>Click Me</button>', explain: '`<button>` creates a keyboard- and mouse-accessible action button.', preview: true,
        check: c => /<button[^>]*>\s*click\s+me\s*<\/button>/i.test(c) ? { ok: true, output: 'Button rendered!', msg: 'Interactive button live!' } : { ok: false, output: 'Expected <button>Click Me</button>', msg: 'Hint: <button>Click Me</button>' } }] },
    { icon: '🧾', title: 'Forms & Text Inputs', subtitle: 'Collect user names & emails', buildsOn: 'Combines inputs with L6 buttons',
      tasks: [{ title: 'Create a Name Input', story: 'Set `type="text"` on the input field.', concept: '<input>', starter: '<input type="___" placeholder="Your Name">', hint: 'Replace ___ with `text`.', solution: '<input type="text" placeholder="Your Name">', explain: '`type="text"` lets users type words into your form!', preview: true,
        check: c => /<input\s+[^>]*type\s*=\s*["']text["'][^>]*>/i.test(c) ? { ok: true, output: 'Input field ready!', msg: 'Form input mastered!' } : { ok: false, output: 'Need type="text"', msg: 'Hint: type="text"' } }] },
    { icon: '📦', title: 'Semantic Containers (header/main)', subtitle: 'Structure pages like a pro', buildsOn: 'Wraps L1–L7 cleanly for SEO',
      tasks: [{ title: 'Add a <main> Tag', story: 'Wrap the paragraph inside `<main>...</main>`.', concept: 'Semantic HTML', starter: '<___>\n  <p>Welcome!</p>\n</main>', hint: 'Write `main` inside the opening tag.', solution: '<main>\n  <p>Welcome!</p>\n</main>', explain: 'Semantic tags like `<header>`, `<main>`, and `<footer>` give meaning to your layout.', preview: true,
        check: c => /<main>[\s\S]*<p>[\s\S]*<\/main>/i.test(c) ? { ok: true, output: 'Semantic <main> valid!', msg: 'Pro HTML structure!' } : { ok: false, output: 'Missing <main> tag', msg: 'Hint: <main>' } }] },
    { icon: '📊', title: 'HTML Tables', subtitle: 'Display rows & data cells', buildsOn: 'Structured data presentation',
      tasks: [{ title: 'Add a Table Cell', story: 'Put `Score` inside `<td>...</td>`.', concept: 'Tables', starter: '<table>\n  <tr><td>___</td><td>100</td></tr>\n</table>', hint: 'Write `Score` inside `<td>`.', solution: '<table>\n  <tr><td>Score</td><td>100</td></tr>\n</table>', explain: '`<tr>` is a table row and `<td>` is a data cell!', preview: true,
        check: c => /<td>\s*score\s*<\/td>/i.test(c) ? { ok: true, output: 'Table cell rendered!', msg: 'Data table ready!' } : { ok: false, output: 'Need <td>Score</td>', msg: 'Hint: <td>Score</td>' } }] },
    { icon: '🏆', title: 'Full Mini Profile Card Exam', subtitle: 'Build a complete card -> HTML Certificate!', buildsOn: 'Combines headings, text & button',
      tasks: [{ title: 'Complete Your Profile Card', story: 'Add both an `<h2>` name AND a `<button>` inside the card!', concept: 'Full HTML Page', starter: '<div class="card">\n  <h2>___</h2>\n  <p>Web Learner</p>\n  <button>Follow</button>\n</div>', hint: 'Put your name inside `<h2>...</h2>` (e.g. `<h2>Aarav</h2>`).', solution: '<div class="card">\n  <h2>Aarav</h2>\n  <p>Web Learner</p>\n  <button>Follow</button>\n</div>', explain: 'You just built a complete semantic profile card component in HTML!', preview: true,
        check: c => /<h2>\s*\S+[\s\S]*<\/h2>/i.test(c) && /<button>[\s\S]*<\/button>/i.test(c) ? { ok: true, output: 'Profile Card Complete!', msg: 'Congratulations! HTML Mastery achieved!' } : { ok: false, output: 'Need <h2>Name</h2> and <button>', msg: 'Hint: <h2>Aarav</h2>' } }] }
  ]),

  css: makeCodeLevels('css', [
    { icon: '🎨', title: 'Text Color Basics', subtitle: 'Change text color cleanly', buildsOn: 'Beginner CSS starting point',
      tasks: [{ title: 'Turn Text Blue', story: 'Set `color: blue;` inside the `h1` rule.', concept: 'color Property', starter: 'h1 {\n  color: ___;\n}', hint: 'Replace ___ with `blue`.', solution: 'h1 {\n  color: blue;\n}', explain: '`color` styles the foreground text color of an element!',
        check: c => /color\s*:\s*(blue|#2563eb|#0000ff)/i.test(c) ? { ok: true, output: 'h1 is now blue!', msg: 'Your first CSS rule works!' } : { ok: false, output: 'Expected color: blue;', msg: 'Hint: color: blue;' } }] },
    { icon: '🖌️', title: 'Background Colors', subtitle: 'Style boxes & banners', buildsOn: 'Pairs backgrounds with L1 text color',
      tasks: [{ title: 'Style a Gold Card', story: 'Set `background: gold;` on `.card`.', concept: 'background', starter: '.card {\n  background: ___;\n}', hint: 'Replace ___ with `gold`.', solution: '.card {\n  background: gold;\n}', explain: '`background` paints the box behind your text.',
        check: c => /background(-color)?\s*:\s*(gold|#facc15|#eab308)/i.test(c) ? { ok: true, output: 'Gold background applied!', msg: 'Box background styled!' } : { ok: false, output: 'Expected background: gold;', msg: 'Hint: background: gold;' } }] },
    { icon: '🔤', title: 'Typography & Font Size', subtitle: 'Control size & bold weight', buildsOn: 'Makes L1–L2 headings stand out',
      tasks: [{ title: 'Resize a Heading', story: 'Set `font-size: 32px;`.', concept: 'font-size', starter: 'h1 {\n  font-size: ___;\n}', hint: 'Write `32px`.', solution: 'h1 {\n  font-size: 32px;\n}', explain: '`font-size` accepts units like `px`, `rem`, and `%`.',
        check: c => /font-size\s*:\s*32px/i.test(c) ? { ok: true, output: 'Heading resized to 32px!', msg: 'Crisp typography!' } : { ok: false, output: 'Expected 32px', msg: 'Hint: font-size: 32px;' } }] },
    { icon: '📦', title: 'Box Model: Padding', subtitle: 'Add breathing room inside boxes', buildsOn: 'Polishes spacing inside L2 cards',
      tasks: [{ title: 'Add Card Padding', story: 'Set `padding: 20px;`.', concept: 'padding', starter: '.card {\n  padding: ___;\n}', hint: 'Write `20px`.', solution: '.card {\n  padding: 20px;\n}', explain: '`padding` adds inner space between content and border!',
        check: c => /padding\s*:\s*20px/i.test(c) ? { ok: true, output: 'Inner space added (20px)!', msg: 'Card breathes nicely!' } : { ok: false, output: 'Expected 20px', msg: 'Hint: padding: 20px;' } }] },
    { icon: '⭕', title: 'Rounded Corners (border-radius)', subtitle: 'Modern sleek card corners', buildsOn: 'Turns sharp boxes into modern cards',
      tasks: [{ title: 'Round the Corners', story: 'Set `border-radius: 16px;`.', concept: 'border-radius', starter: '.card {\n  border-radius: ___;\n}', hint: 'Write `16px`.', solution: '.card {\n  border-radius: 16px;\n}', explain: '`border-radius` softens sharp rectangle edges!',
        check: c => /border-radius\s*:\s*16px/i.test(c) ? { ok: true, output: 'Corners rounded!', msg: 'Sleek modern UI look!' } : { ok: false, output: 'Expected 16px', msg: 'Hint: border-radius: 16px;' } }] },
    { icon: '📐', title: 'Flexbox Layout', subtitle: 'Align items smoothly in rows', buildsOn: 'Arranges multiple L4–L5 cards',
      tasks: [{ title: 'Enable Flexbox', story: 'Turn `.row` into a flex container (`display: flex;`).', concept: 'Flexbox', starter: '.row {\n  display: ___;\n  gap: 12px;\n}', hint: 'Replace ___ with `flex`.', solution: '.row {\n  display: flex;\n  gap: 12px;\n}', explain: '`display: flex` lines children horizontally with super-easy alignment!',
        check: c => /display\s*:\s*flex/i.test(c) ? { ok: true, output: 'Flexbox active!', msg: 'Modern row layout unlocked!' } : { ok: false, output: 'Expected display: flex;', msg: 'Hint: display: flex;' } }] },
    { icon: '🎯', title: 'Centering with Flexbox', subtitle: 'Perfect horizontal centering', buildsOn: 'Centers items inside L6 flex rows',
      tasks: [{ title: 'Center Items', story: 'Set `justify-content: center;`.', concept: 'justify-content', starter: '.row {\n  display: flex;\n  justify-content: ___;\n}', hint: 'Write `center`.', solution: '.row {\n  display: flex;\n  justify-content: center;\n}', explain: '`justify-content: center` centers items along the main axis!',
        check: c => /justify-content\s*:\s*center/i.test(c) ? { ok: true, output: 'Centered perfectly!', msg: 'Flex centering mastered!' } : { ok: false, output: 'Expected center', msg: 'Hint: justify-content: center;' } }] },
    { icon: '⊞', title: 'CSS Grid Layout', subtitle: 'Build multi-column dashboards', buildsOn: '2D layouts beyond L6 Flexbox',
      tasks: [{ title: 'Activate CSS Grid', story: 'Set `display: grid;` on `.gallery`.', concept: 'CSS Grid', starter: '.gallery {\n  display: ___;\n  grid-template-columns: repeat(3, 1fr);\n}', hint: 'Write `grid`.', solution: '.gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}', explain: '`display: grid` creates crisp rows & columns in one rule!',
        check: c => /display\s*:\s*grid/i.test(c) ? { ok: true, output: '3-column Grid ready!', msg: 'Dashboard grid mastered!' } : { ok: false, output: 'Expected display: grid;', msg: 'Hint: display: grid;' } }] },
    { icon: '✨', title: 'Hover & Smooth Transitions', subtitle: 'Animate interactive UI feedback', buildsOn: 'Brings L1–L8 buttons to life',
      tasks: [{ title: 'Add Smooth Transition', story: 'Write `transition: transform 0.2s;`', concept: 'Transitions', starter: 'button {\n  transition: ___ 0.2s;\n}', hint: 'Replace ___ with `transform` (or `all`).', solution: 'button {\n  transition: transform 0.2s;\n}', explain: '`transition` smoothly animates property changes over time!',
        check: c => /transition\s*:\s*(transform|all)\s+0?\.2s/i.test(c) ? { ok: true, output: 'Smooth 0.2s transition!', msg: 'Silky micro-animation ready!' } : { ok: false, output: 'Expected transition: transform 0.2s;', msg: 'Hint: transform' } }] },
    { icon: '🏆', title: 'Responsive Media Query Exam', subtitle: 'Adapt for mobile -> CSS Certificate!', buildsOn: 'Final mobile-first mastery check',
      tasks: [{ title: 'Mobile Breakpoint', story: 'Complete `@media (max-width: 600px)`!', concept: 'Responsive Design', starter: '@media (___: 600px) {\n  .grid { display: block; }\n}', hint: 'Write `max-width`.', solution: '@media (max-width: 600px) {\n  .grid { display: block; }\n}', explain: 'Media queries make websites look crisp on both phones and desktops!',
        check: c => /@media\s*\(\s*max-width\s*:\s*600px\s*\)/i.test(c) ? { ok: true, output: 'Mobile responsive ready!', msg: 'Congratulations! CSS Mastery complete!' } : { ok: false, output: 'Need max-width: 600px', msg: 'Hint: max-width' } }] }
  ]),

  java: makeCodeLevels('java', [
    { icon: '☕', title: 'Hello World in Java', subtitle: 'Print with System.out.println', buildsOn: 'Beginner Java starting point',
      tasks: [{ title: 'Print Output', story: 'Print `"Hello Java"` using `System.out.println`.', concept: 'Output', starter: 'System.out.println("___");', hint: 'Write `Hello Java`.', solution: 'System.out.println("Hello Java");', explain: 'Every Java statement ends with a semicolon `;`.',
        check: c => /System\.out\.println\s*\(\s*"hello java"\s*\)/i.test(c) ? { ok: true, output: 'Hello Java', msg: 'First Java line ran!' } : { ok: false, output: 'Expected Hello Java', msg: 'Hint: System.out.println("Hello Java");' } }] },
    { icon: '📦', title: 'Strong Types (int)', subtitle: 'Store whole numbers safely', buildsOn: 'Saves values with explicit types',
      tasks: [{ title: 'Declare an int', story: 'Create `int score = 100;`.', concept: 'int Type', starter: '___ score = 100;', hint: 'Write `int` before `score`.', solution: 'int score = 100;', explain: 'Java is statically typed — `int` means whole integer number!',
        check: c => /\bint\s+score\s*=\s*100\s*;/.test(c) ? { ok: true, output: 'int score = 100', msg: 'Typed variable ready!' } : { ok: false, output: 'Need int score = 100;', msg: 'Hint: int' } }] },
    { icon: '🔤', title: 'Strings in Java', subtitle: 'Save text with String', buildsOn: 'Adds text alongside L2 numbers',
      tasks: [{ title: 'Declare a String', story: 'Create `String name = "Aarav";`.', concept: 'String Type', starter: '___ name = "Aarav";', hint: 'Write `String` (capital S!).', solution: 'String name = "Aarav";', explain: '`String` in Java starts with a capital `S`!',
        check: c => /\bString\s+name\s*=\s*"[^"]+"\s*;/.test(c) ? { ok: true, output: 'String stored!', msg: 'String mastered!' } : { ok: false, output: 'Need String name = "...";', msg: 'Hint: String' } }] },
    { icon: '➕', title: 'Arithmetic & Operators', subtitle: 'Compute game totals', buildsOn: 'Combines L2 int variables',
      tasks: [{ title: 'Sum Two Scores', story: 'Set `int total = a + b;`.', concept: 'Math', starter: 'int a = 40;\nint b = 60;\nint total = ___;', hint: 'Write `a + b`.', solution: 'int a = 40;\nint b = 60;\nint total = a + b;', explain: '`+` adds integers together (`40 + 60 = 100`).',
        check: c => /total\s*=\s*(a\s*\+\s*b|b\s*\+\s*a|100)\s*;/.test(c) ? { ok: true, output: 'total = 100', msg: 'Math working!' } : { ok: false, output: 'Expected a + b;', msg: 'Hint: a + b' } }] },
    { icon: '⚡', title: 'If / Else Decisions', subtitle: 'Control program flow', buildsOn: 'Checks L2–L4 values',
      tasks: [{ title: 'Check Energy', story: 'Complete `if (energy >= 50)`.', concept: 'if Condition', starter: 'if (energy ___ 50) {\n  open();\n}', hint: 'Write `>=`.', solution: 'if (energy >= 50) {\n  open();\n}', explain: 'Boolean conditions decide which block runs!',
        check: c => /if\s*\(\s*energy\s*>=\s*50\s*\)/.test(c) ? { ok: true, output: 'TRUE -> open()', msg: 'Logic gate passed!' } : { ok: false, output: 'Need >=', msg: 'Hint: >=' } }] },
    { icon: '🔁', title: 'For-Loops', subtitle: 'Repeat actions efficiently', buildsOn: 'Runs code N times',
      tasks: [{ title: 'Loop 5 Times', story: 'Complete `for (int i = 0; i < 5; i++)`.', concept: 'for Loop', starter: 'for (int i = 0; i < ___; i++) {\n  step();\n}', hint: 'Replace ___ with `5`.', solution: 'for (int i = 0; i < 5; i++) {\n  step();\n}', explain: '`for` repeats until `i < 5` becomes false!',
        check: c => /i\s*<\s*5\s*;/.test(c) ? { ok: true, output: 'Ran 5 times!', msg: 'Java loop mastered!' } : { ok: false, output: 'Expected i < 5;', msg: 'Hint: 5' } }] },
    { icon: '📚', title: 'Arrays & Zero Indexing', subtitle: 'Store lists of numbers', buildsOn: 'Groups L2 ints cleanly',
      tasks: [{ title: 'First Element', story: 'Grab index `0` from `nums`.', concept: 'Arrays', starter: 'int[] nums = {10, 20, 30};\nint first = nums[___];', hint: 'Write `0`.', solution: 'int[] nums = {10, 20, 30};\nint first = nums[0];', explain: 'Java arrays start at index `0`!',
        check: c => /nums\[\s*0\s*\]/.test(c) ? { ok: true, output: 'first = 10', msg: 'Array access mastered!' } : { ok: false, output: 'Expected nums[0]', msg: 'Hint: 0' } }] },
    { icon: '⚙️', title: 'Methods & Return', subtitle: 'Write reusable Java methods', buildsOn: 'Packages logic cleanly',
      tasks: [{ title: 'Return Double', story: 'Return `n * 2` inside `doubleNum`.', concept: 'Methods', starter: 'int doubleNum(int n) {\n  return n * ___;\n}', hint: 'Write `2`.', solution: 'int doubleNum(int n) {\n  return n * 2;\n}', explain: '`return` sends back the method result matching its return type `int`.',
        check: c => /return\s+n\s*\*\s*2\s*;/.test(c) ? { ok: true, output: 'doubleNum(5) => 10', msg: 'Method works!' } : { ok: false, output: 'Expected n * 2;', msg: 'Hint: 2' } }] },
    { icon: '🏗️', title: 'Classes & Objects (OOP)', subtitle: 'Blueprint real-world entities', buildsOn: 'Core Java superpower',
      tasks: [{ title: 'Create a Hero Class', story: 'Define `class Hero { ... }`.', concept: 'OOP Class', starter: '___ Hero {\n  int hp = 200;\n}', hint: 'Write `class`.', solution: 'class Hero {\n  int hp = 200;\n}', explain: 'A `class` is a blueprint for creating objects in Java!',
        check: c => /\bclass\s+Hero\b/.test(c) ? { ok: true, output: 'class Hero compiled!', msg: 'OOP unlocked!' } : { ok: false, output: 'Need class Hero', msg: 'Hint: class' } }] },
    { icon: '🏆', title: 'Object Creation Final Exam', subtitle: 'Instantiate with new -> Java Certificate!', buildsOn: 'Creates an instance of L9 class',
      tasks: [{ title: 'Spawn Your Hero Object', story: 'Use `new Hero()` to create `h`.', concept: 'new Keyword', starter: 'Hero h = ___ Hero();', hint: 'Write `new`.', solution: 'Hero h = new Hero();', explain: '`new Hero()` allocates a fresh object from the Hero class blueprint!',
        check: c => /new\s+Hero\s*\(\s*\)/.test(c) ? { ok: true, output: 'Hero object spawned (HP 200)!', msg: 'Congratulations! Java Mastery achieved!' } : { ok: false, output: 'Need new Hero()', msg: 'Hint: new' } }] }
  ]),

  cpp: makeCodeLevels('cpp', [
    { icon: '🚀', title: 'Hello World (cout)', subtitle: 'Output text with std::cout', buildsOn: 'Beginner C++ starting point',
      tasks: [{ title: 'Print Hello C++', story: 'Use `cout << "Hello C++";`.', concept: 'cout Output', starter: 'cout << "___";', hint: 'Write `Hello C++`.', solution: 'cout << "Hello C++";', explain: '`<<` sends data into the output stream `cout`!',
        check: c => /cout\s*<<\s*"hello c\+\+"/i.test(c) ? { ok: true, output: 'Hello C++', msg: 'First C++ output!' } : { ok: false, output: 'Expected Hello C++', msg: 'Hint: cout << "Hello C++";' } }] },
    { icon: '📦', title: 'Variables (int)', subtitle: 'Fast typed storage', buildsOn: 'Saves numbers in memory',
      tasks: [{ title: 'Create Score', story: 'Declare `int score = 200;`.', concept: 'Variables', starter: '___ score = 200;', hint: 'Write `int`.', solution: 'int score = 200;', explain: '`int` stores whole numbers with super-fast performance.',
        check: c => /\bint\s+score\s*=\s*200\s*;/.test(c) ? { ok: true, output: 'score = 200', msg: 'Variable ready!' } : { ok: false, output: 'Need int score = 200;', msg: 'Hint: int' } }] },
    { icon: '➕', title: 'Math Expressions', subtitle: 'Fast arithmetic calculations', buildsOn: 'Combines L2 variables',
      tasks: [{ title: 'Sum Values', story: 'Set `int sum = x + y;`.', concept: 'Arithmetic', starter: 'int sum = ___;', hint: 'Write `x + y`.', solution: 'int sum = x + y;', explain: 'C++ evaluates math directly inside compiled machine code!',
        check: c => /sum\s*=\s*(x\s*\+\s*y|y\s*\+\s*x)\s*;/.test(c) ? { ok: true, output: 'sum computed!', msg: 'Math mastered!' } : { ok: false, output: 'Need x + y;', msg: 'Hint: x + y' } }] },
    { icon: '⚡', title: 'If / Else Logic', subtitle: 'Fast branching decisions', buildsOn: 'Checks L2–L3 results',
      tasks: [{ title: 'Check HP', story: 'Write `if (hp > 0)`.', concept: 'Condition', starter: 'if (hp ___ 0) {\n  fight();\n}', hint: 'Write `>`.', solution: 'if (hp > 0) {\n  fight();\n}', explain: 'Branches let games react instantly to player state!',
        check: c => /if\s*\(\s*hp\s*>\s*0\s*\)/.test(c) ? { ok: true, output: 'TRUE -> fight()', msg: 'Branch passed!' } : { ok: false, output: 'Need >', msg: 'Hint: >' } }] },
    { icon: '🔁', title: 'For-Loops', subtitle: 'Blazing-fast iteration', buildsOn: 'Repeats work cleanly',
      tasks: [{ title: 'Loop 10 Times', story: 'Set `i < 10`.', concept: 'for Loop', starter: 'for (int i = 0; i < ___; i++) {\n  tick();\n}', hint: 'Write `10`.', solution: 'for (int i = 0; i < 10; i++) {\n  tick();\n}', explain: 'C++ loops run millions of times per second!',
        check: c => /i\s*<\s*10\s*;/.test(c) ? { ok: true, output: 'Loop ran 10x!', msg: 'Fast loop ready!' } : { ok: false, output: 'Expected 10', msg: 'Hint: 10' } }] },
    { icon: '📚', title: 'Arrays', subtitle: 'Contiguous fast memory', buildsOn: 'Stores sequences of L2 ints',
      tasks: [{ title: 'First Slot', story: 'Access `arr[0]`.', concept: 'Arrays', starter: 'int first = arr[___];', hint: 'Write `0`.', solution: 'int first = arr[0];', explain: 'Index `0` points to the very first slot in memory.',
        check: c => /arr\[\s*0\s*\]/.test(c) ? { ok: true, output: 'First slot read!', msg: 'Array mastered!' } : { ok: false, output: 'Expected 0', msg: 'Hint: 0' } }] },
    { icon: '⚙️', title: 'Functions', subtitle: 'Modular C++ building blocks', buildsOn: 'Reuses logic cleanly',
      tasks: [{ title: 'Square Function', story: 'Return `x * x`.', concept: 'Functions', starter: 'int sq(int x) {\n  return x * ___;\n}', hint: 'Write `x`.', solution: 'int sq(int x) {\n  return x * x;\n}', explain: 'Functions organize large game engines neatly!',
        check: c => /return\s+x\s*\*\s*x\s*;/.test(c) ? { ok: true, output: 'sq(5) => 25', msg: 'Function works!' } : { ok: false, output: 'Need x * x;', msg: 'Hint: x' } }] },
    { icon: '📍', title: 'References (&)', subtitle: 'Zero-copy efficiency', buildsOn: 'Direct alias to a variable',
      tasks: [{ title: 'Create a Reference', story: 'Add `&` so `ref` aliases `n`.', concept: 'References', starter: 'int n = 10;\nint___ ref = n;', hint: 'Write `&`.', solution: 'int n = 10;\nint& ref = n;', explain: 'References avoid expensive memory copies!',
        check: c => /int\s*&\s*ref\s*=\s*n/.test(c) ? { ok: true, output: 'Reference linked!', msg: 'Pro C++ skill unlocked!' } : { ok: false, output: 'Need int& ref = n;', msg: 'Hint: &' } }] },
    { icon: '🧭', title: 'Pointers (*)', subtitle: 'Memory addresses directly', buildsOn: 'Core systems programming skill',
      tasks: [{ title: 'Point to x', story: 'Save `&x` into `int* p`.', concept: 'Pointers', starter: 'int x = 42;\nint* p = ___x;', hint: 'Add `&` before `x`.', solution: 'int x = 42;\nint* p = &x;', explain: '`&x` gives the memory address of `x`!',
        check: c => /int\s*\*\s*p\s*=\s*&\s*x/.test(c) ? { ok: true, output: 'Pointer holds address of x!', msg: 'Pointer mastered!' } : { ok: false, output: 'Need &x', msg: 'Hint: &' } }] },
    { icon: '🏆', title: 'Vectors & Final Exam', subtitle: 'Dynamic arrays -> C++ Certificate!', buildsOn: 'Modern C++ standard library',
      tasks: [{ title: 'Push Back to Vector', story: 'Call `scores.push_back(100);`.', concept: 'std::vector', starter: 'vector<int> scores;\nscores.___(100);', hint: 'Write `push_back`.', solution: 'vector<int> scores;\nscores.push_back(100);', explain: '`std::vector` grows automatically as you add elements!',
        check: c => /scores\.push_back\s*\(\s*100\s*\)/.test(c) ? { ok: true, output: 'Vector now: [100]', msg: 'Congratulations! C++ Mastery complete!' } : { ok: false, output: 'Need push_back(100)', msg: 'Hint: push_back' } }] }
  ]),

  sql: makeCodeLevels('sql', [
    { icon: '🔍', title: 'Read All Data (SELECT)', subtitle: 'Query a database table', buildsOn: 'Beginner SQL starting point',
      tasks: [{ title: 'Select Everything', story: 'Write `SELECT * FROM students;`', concept: 'SELECT', starter: '___ * FROM students;', hint: 'Write `SELECT`.', solution: 'SELECT * FROM students;', explain: '`SELECT *` retrieves every column from a table!',
        check: c => /select\s+\*\s+from\s+students/i.test(c) ? { ok: true, output: 'Returned all student rows!', msg: 'First SQL query ran!' } : { ok: false, output: 'Need SELECT * FROM students;', msg: 'Hint: SELECT' } }] },
    { icon: '📋', title: 'Pick Specific Columns', subtitle: 'Read only the fields you need', buildsOn: 'Refines L1 SELECT *',
      tasks: [{ title: 'Select Name Only', story: 'Replace `*` with `name`.', concept: 'Column Projection', starter: 'SELECT ___ FROM students;', hint: 'Write `name`.', solution: 'SELECT name FROM students;', explain: 'Choosing exact columns makes queries much faster!',
        check: c => /select\s+name\s+from\s+students/i.test(c) ? { ok: true, output: 'Returned name column!', msg: 'Clean query!' } : { ok: false, output: 'Need SELECT name', msg: 'Hint: name' } }] },
    { icon: '🎯', title: 'Filter Rows (WHERE)', subtitle: 'Find exact matching records', buildsOn: 'Filters L1–L2 results',
      tasks: [{ title: 'High Scorers', story: 'Filter where `score > 90`.', concept: 'WHERE Clause', starter: 'SELECT * FROM students WHERE score ___ 90;', hint: 'Write `>`.', solution: 'SELECT * FROM students WHERE score > 90;', explain: '`WHERE` keeps only rows matching your condition!',
        check: c => /where\s+score\s*>\s*90/i.test(c) ? { ok: true, output: 'Filtered top scorers!', msg: 'Filtering mastered!' } : { ok: false, output: 'Need score > 90', msg: 'Hint: >' } }] },
    { icon: '↕️', title: 'Sort Results (ORDER BY)', subtitle: 'Rank players highest to lowest', buildsOn: 'Orders L3 filtered rows',
      tasks: [{ title: 'Sort Descending', story: 'Add `DESC` to rank top scores first.', concept: 'ORDER BY DESC', starter: 'SELECT * FROM scores ORDER BY points ___;', hint: 'Write `DESC`.', solution: 'SELECT * FROM scores ORDER BY points DESC;', explain: '`DESC` sorts largest → smallest (leaderboard style!).',
        check: c => /order\s+by\s+points\s+desc/i.test(c) ? { ok: true, output: 'Leaderboard sorted!', msg: 'Top ranks first!' } : { ok: false, output: 'Need DESC', msg: 'Hint: DESC' } }] },
    { icon: '➕', title: 'Add New Data (INSERT)', subtitle: 'Save new players into DB', buildsOn: 'Creates records for L1 queries',
      tasks: [{ title: 'Insert a Row', story: 'Complete `INSERT INTO users (name) VALUES (\'Aarav\');`.', concept: 'INSERT', starter: '___ INTO users (name) VALUES (\'Aarav\');', hint: 'Write `INSERT`.', solution: 'INSERT INTO users (name) VALUES (\'Aarav\');', explain: '`INSERT INTO` adds a fresh row into your table!',
        check: c => /insert\s+into\s+users/i.test(c) ? { ok: true, output: '1 row inserted!', msg: 'Data saved!' } : { ok: false, output: 'Need INSERT INTO', msg: 'Hint: INSERT' } }] },
    { icon: '✏️', title: 'Edit Data (UPDATE)', subtitle: 'Modify existing rows safely', buildsOn: 'Updates records using WHERE',
      tasks: [{ title: 'Update Coins', story: 'Use `SET coins = 200` for user id 1.', concept: 'UPDATE', starter: 'UPDATE users ___ coins = 200 WHERE id = 1;', hint: 'Write `SET`.', solution: 'UPDATE users SET coins = 200 WHERE id = 1;', explain: 'Always use `WHERE` with `UPDATE` so you only edit the intended row!',
        check: c => /update\s+users\s+set\s+coins\s*=\s*200/i.test(c) ? { ok: true, output: '1 row updated!', msg: 'Safe update done!' } : { ok: false, output: 'Need SET coins = 200', msg: 'Hint: SET' } }] },
    { icon: '🗑️', title: 'Remove Rows (DELETE)', subtitle: 'Delete cleanly with WHERE', buildsOn: 'Completes CRUD operations',
      tasks: [{ title: 'Delete Test Row', story: 'Complete `DELETE FROM temp WHERE id = 9;`.', concept: 'DELETE', starter: '___ FROM temp WHERE id = 9;', hint: 'Write `DELETE`.', solution: 'DELETE FROM temp WHERE id = 9;', explain: 'CRUD = Create (INSERT), Read (SELECT), Update, Delete!',
        check: c => /delete\s+from\s+temp/i.test(c) ? { ok: true, output: 'Test row deleted!', msg: 'CRUD mastered!' } : { ok: false, output: 'Need DELETE FROM', msg: 'Hint: DELETE' } }] },
    { icon: '🧮', title: 'Aggregate Analytics (COUNT)', subtitle: 'Count total rows quickly', buildsOn: 'Summarizes database tables',
      tasks: [{ title: 'Count Users', story: 'Write `SELECT COUNT(*) FROM users;`.', concept: 'COUNT()', starter: 'SELECT ___(*) FROM users;', hint: 'Write `COUNT`.', solution: 'SELECT COUNT(*) FROM users;', explain: '`COUNT(*)` calculates total matching rows instantaneously!',
        check: c => /select\s+count\s*\(\s*\*\s*\)\s+from\s+users/i.test(c) ? { ok: true, output: 'Total users counted!', msg: 'Analytics unlocked!' } : { ok: false, output: 'Need COUNT(*)', msg: 'Hint: COUNT' } }] },
    { icon: '🔗', title: 'Combine Tables (JOIN)', subtitle: 'Link users with their scores', buildsOn: 'Relational database superpower',
      tasks: [{ title: 'Inner Join Tables', story: 'Write `JOIN scores ON users.id = scores.user_id`.', concept: 'JOIN', starter: 'SELECT * FROM users ___ scores ON users.id = scores.user_id;', hint: 'Write `JOIN`.', solution: 'SELECT * FROM users JOIN scores ON users.id = scores.user_id;', explain: '`JOIN` connects related tables through matching IDs!',
        check: c => /\bjoin\s+scores\s+on\b/i.test(c) ? { ok: true, output: 'Tables joined!', msg: 'Relational master!' } : { ok: false, output: 'Need JOIN scores ON', msg: 'Hint: JOIN' } }] },
    { icon: '🏆', title: 'GROUP BY Final Exam', subtitle: 'Group & analyze -> SQL Certificate!', buildsOn: 'Combines aggregation & grouping',
      tasks: [{ title: 'Group by Country', story: 'Finish `GROUP BY country;`.', concept: 'GROUP BY', starter: 'SELECT country, COUNT(*) FROM users ___ country;', hint: 'Write `GROUP BY`.', solution: 'SELECT country, COUNT(*) FROM users GROUP BY country;', explain: '`GROUP BY` powers real dashboards and business reports!',
        check: c => /group\s+by\s+country/i.test(c) ? { ok: true, output: 'Country analytics ready!', msg: 'Congratulations! SQL Mastery complete!' } : { ok: false, output: 'Need GROUP BY country', msg: 'Hint: GROUP BY' } }] }
  ]),

  // Dedicated AI & Machine Learning Track (Beginner -> Agents & LLMs!)
  ai: makeCodeLevels('ai', [
    { kind: 'ai-quiz', icon: '🧠', title: 'What is AI & Machine Learning?', subtitle: 'Rules vs learning from data', buildsOn: 'Zero-math beginner AI intro',
      quiz: [
        { concept: 'Core AI Idea', rule: 'Traditional code follows fixed IF/ELSE rules. Machine Learning learns patterns directly FROM DATA!', q: 'How does Machine Learning improve at recognizing cats in photos?', options: ['By reading more labeled cat & non-cat photos', 'By painting the screen yellow', 'By deleting the internet', 'By turning off RAM'], correct: 0 },
        { concept: 'AI in Daily Life', rule: 'Spam filters, voice assistants, and translators all use AI models.', q: 'Which of these is a classic example of AI?', options: ['A wooden chair', 'Automatic email spam detection', 'A paper notebook', 'A plastic ruler'], correct: 1 }
      ] },
    { kind: 'ai-quiz', icon: '📊', title: 'Data & Features', subtitle: 'Garbage in, garbage out!', buildsOn: 'Feeds clean data into L1 models',
      quiz: [
        { concept: 'Data Quality', rule: 'A model is only as good as the data it trains on. Clean, balanced data makes accurate AI!', q: 'If you train a house-price AI using wrong/fake prices, what happens?', options: ['It predicts bad prices (Garbage In, Garbage Out)', 'It becomes a genius', 'It prints HTML', 'It gains 200 HP'], correct: 0 },
        { concept: 'Labels', rule: 'Supervised learning needs BOTH inputs (features) and correct answers (labels).', q: 'In predicting spam email, what is the LABEL?', options: ['"Spam" or "Not Spam"', 'Monitor size', 'Keyboard color', 'Font height'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '🎓', title: 'Training vs Testing Split', subtitle: 'Never grade on the study sheet!', buildsOn: 'Evaluates L2 datasets fairly',
      quiz: [
        { concept: 'Train / Test Split', rule: 'We split data (e.g., 80% Train, 20% Test) so we can check if the AI actually generalizes to unseen examples!', q: 'Why do we keep a separate TEST set?', options: ['To check how well AI performs on brand-new unseen data', 'To slow down the laptop', 'To save electricity', 'Because CSS requires it'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '⚖️', title: 'Overfitting vs Generalizing', subtitle: 'Memorizing ≠ Understanding', buildsOn: 'Avoids bad L3 test scores',
      quiz: [
        { concept: 'Overfitting', rule: 'Overfitting is when an AI memorizes training examples too tightly and fails on new data!', q: 'If a model gets 99% on training data but 50% on new test data, it is:', options: ['Overfitting', 'Sleeping', 'Styling CSS', 'Sorting SQL'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '🕸️', title: 'Neural Networks & Weights', subtitle: 'How deep learning thinks', buildsOn: 'Inside modern AI brains',
      quiz: [
        { concept: 'Neurons & Weights', rule: 'Neural networks adjust numeric "weights" during training so wrong predictions get smaller each step.', q: 'What adjusts inside a neural network while it learns?', options: ['Weights & biases', 'Screen brightness', 'Wi-Fi password', 'HTML tags'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '💬', title: 'How LLMs & Tokens Work', subtitle: 'Predicting the next best token', buildsOn: 'Powers ChatGPT, Gemini & Claude',
      quiz: [
        { concept: 'Tokens', rule: 'Large Language Models (LLMs) read and generate text in pieces called TOKENS (words or sub-words), predicting the most likely next token.', q: 'What do modern LLMs predict step-by-step to write an answer?', options: ['The next most likely token', 'Only numbers 1–5', 'CSS colors', 'Hard-coded jokes'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '✍️', title: 'Prompt Engineering Pro', subtitle: 'Ask better, get smarter answers', buildsOn: 'Controls L6 LLMs precisely',
      quiz: [
        { concept: 'Great Prompts', rule: 'The best prompts give: Role + Clear Task + Context + Output Format!', q: 'Which prompt will give the BEST explanation?', options: ['"code"', '"Explain Python loops to a beginner in 3 bullet points with 1 example."', '"help me pls"', '"hello"'], correct: 1 }
      ] },
    { kind: 'ai-quiz', icon: '📚', title: 'RAG (AI + Your Own Docs)', subtitle: 'Stop hallucinations with facts!', buildsOn: 'Grounds L6 LLMs in real sources',
      quiz: [
        { concept: 'RAG', rule: 'Retrieval-Augmented Generation (RAG) searches real documents first, then feeds relevant snippets to the LLM to answer accurately.', q: 'What problem does RAG help reduce?', options: ['Hallucinations (made-up facts)', 'Slow mouse clicks', 'Low screen volume', 'CSS margins'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '🛡️', title: 'AI Safety, Bias & Ethics', subtitle: 'Build fair & trustworthy AI', buildsOn: 'Essential responsibility for builders',
      quiz: [
        { concept: 'Bias & Verification', rule: 'AI reflects biases in its training data. Always verify critical facts (medical, legal, financial) and test fairness!', q: 'What should you do when an AI gives a confident factual answer?', options: ['Verify important facts from trusted sources', 'Share blindly without checking', 'Never read it', 'Turn off JavaScript'], correct: 0 }
      ] },
    { kind: 'ai-quiz', icon: '🏆', title: 'AI Agents Final Exam', subtitle: 'Tools + memory -> AI Certificate!', buildsOn: 'Combines L6–L9 into autonomous agents',
      quiz: [
        { concept: 'AI Agents', rule: 'An AI Agent combines an LLM brain + Tools (search, code, APIs) + Memory + Planning loop to solve multi-step goals!', q: 'What turns a simple chatbot into an AI Agent?', options: ['Giving it tools, memory & step-by-step action planning', 'Making the font bigger', 'Removing its prompt', 'Adding random colors'], correct: 0 },
        { concept: 'Final Check', rule: 'Always keep a Human-in-the-Loop for risky actions (deleting files, payments, sending emails).', q: 'For risky automated actions, the safest AI design is:', options: ['Ask human confirmation before executing', 'Run everything silently forever', 'Skip testing', 'Ignore errors'], correct: 0 }
      ] }
  ]),

  // Dedicated Unity 3D & C# Game Development Track!
  unity: makeCodeLevels('unity', [
    { icon: '🎮', title: 'Print in Unity Console', subtitle: 'Log messages using Debug.Log', buildsOn: 'Beginner Unity 3D & C# start',
      tasks: [{ title: 'Log Hello Unity', story: 'Use `Debug.Log("Hello Unity");` to print to the Unity Console.', concept: 'Debug.Log', starter: 'void Start() {\n  Debug.Log("___");\n}', hint: 'Replace ___ with `Hello Unity`.', solution: 'void Start() {\n  Debug.Log("Hello Unity");\n}', explain: '`Debug.Log()` is Unity’s Console output helper for testing scripts!',
        check: c => /Debug\.Log\s*\(\s*"hello unity"\s*\)/i.test(c) ? { ok: true, output: '[Unity Console] Hello Unity', msg: 'First Unity C# script worked!' } : { ok: false, output: 'Expected Debug.Log("Hello Unity");', msg: 'Hint: Debug.Log("Hello Unity");' } }] },
    { icon: '🧱', title: 'GameObjects & Components', subtitle: 'Build scenes with C# MonoBehaviour', buildsOn: 'Core Unity architecture',
      tasks: [{ title: 'Inherit MonoBehaviour', story: 'Complete `public class Player : ___` so it can attach to a GameObject.', concept: 'MonoBehaviour', starter: 'public class Player : ___ {\n  public float speed = 5f;\n}', hint: 'Write `MonoBehaviour`.', solution: 'public class Player : MonoBehaviour {\n  public float speed = 5f;\n}', explain: 'Any C# script inheriting `MonoBehaviour` can attach to a 3D GameObject!',
        check: c => /:\s*MonoBehaviour\b/.test(c) ? { ok: true, output: 'Player attached to GameObject!', msg: 'Component ready!' } : { ok: false, output: 'Need : MonoBehaviour', msg: 'Hint: MonoBehaviour' } }] },
    { icon: '➡️', title: 'Move Objects (Transform)', subtitle: 'Smooth movement with Vector3', buildsOn: 'Moves L2 GameObjects in 3D',
      tasks: [{ title: 'Move Forward', story: 'Call `transform.Translate(Vector3.forward);`', concept: 'transform.Translate', starter: 'void Update() {\n  transform.___(Vector3.forward);\n}', hint: 'Write `Translate`.', solution: 'void Update() {\n  transform.Translate(Vector3.forward);\n}', explain: '`transform.Translate` shifts a 3D object along its local axis every frame!',
        check: c => /transform\.Translate\s*\(/i.test(c) ? { ok: true, output: 'Moving forward along Z!', msg: '3D movement unlocked!' } : { ok: false, output: 'Need transform.Translate(...)', msg: 'Hint: Translate' } }] },
    { icon: '⏱️', title: 'Smooth FPS (Time.deltaTime)', subtitle: 'Same speed on mobile & PC', buildsOn: 'Fixes frame-rate speed bugs',
      tasks: [{ title: 'Frame-Independent Motion', story: 'Multiply speed by `Time.deltaTime`.', concept: 'Time.deltaTime', starter: 'float move = speed * Time.___;', hint: 'Write `deltaTime`.', solution: 'float move = speed * Time.deltaTime;', explain: '`Time.deltaTime` keeps movement silky smooth on 30fps phones & 144fps PCs!',
        check: c => /Time\.deltaTime\b/.test(c) ? { ok: true, output: 'Smooth 30–144 FPS motion!', msg: 'Mobile & PC speed balanced!' } : { ok: false, output: 'Need Time.deltaTime', msg: 'Hint: deltaTime' } }] },
    { icon: '🪂', title: '3D Physics (Rigidbody)', subtitle: 'Add gravity, force & jumps', buildsOn: 'Realistic jumping & collisions',
      tasks: [{ title: 'Jump with AddForce', story: 'Call `rb.AddForce(Vector3.up * jumpPower);`.', concept: 'Rigidbody.AddForce', starter: 'rb.___(Vector3.up * jumpPower);', hint: 'Write `AddForce`.', solution: 'rb.AddForce(Vector3.up * jumpPower);', explain: '`Rigidbody` handles gravity, momentum, and realistic jumps!',
        check: c => /rb\.AddForce\s*\(/i.test(c) ? { ok: true, output: 'Player jumped upward!', msg: 'Physics jump works!' } : { ok: false, output: 'Need rb.AddForce(...)', msg: 'Hint: AddForce' } }] },
    { icon: '💥', title: 'Collisions & Triggers', subtitle: 'Collect coins with OnTriggerEnter', buildsOn: 'Detects hitting coins & portals',
      tasks: [{ title: 'Check Coin Tag', story: 'Use `other.CompareTag("Coin")` inside trigger.', concept: 'CompareTag', starter: 'if (other.___("Coin")) {\n  score += 10;\n}', hint: 'Write `CompareTag`.', solution: 'if (other.CompareTag("Coin")) {\n  score += 10;\n}', explain: '`CompareTag("Coin")` checks what object the player touched cleanly & fast!',
        check: c => /CompareTag\s*\(\s*"Coin"\s*\)/.test(c) ? { ok: true, output: 'Coin collected! +10', msg: 'Collision trigger mastered!' } : { ok: false, output: 'Need CompareTag("Coin")', msg: 'Hint: CompareTag' } }] },
    { icon: '✨', title: 'Prefabs & Instantiate', subtitle: 'Spawn bullets, coins & enemies', buildsOn: 'Reuses 3D object templates',
      tasks: [{ title: 'Spawn a Prefab', story: 'Use `Instantiate(coinPrefab);`', concept: 'Instantiate', starter: '___(coinPrefab);', hint: 'Write `Instantiate`.', solution: 'Instantiate(coinPrefab);', explain: 'Prefabs let you design an object once and spawn hundreds at runtime!',
        check: c => /Instantiate\s*\(\s*coinPrefab/.test(c) ? { ok: true, output: 'Spawned coinPrefab in 3D!', msg: 'Prefab spawning works!' } : { ok: false, output: 'Need Instantiate(coinPrefab)', msg: 'Hint: Instantiate' } }] },
    { icon: '⏳', title: 'Coroutines (Wait Timers)', subtitle: 'Delay actions cleanly', buildsOn: 'Timed spawns & animations',
      tasks: [{ title: 'Wait 2 Seconds', story: 'Write `yield return new WaitForSeconds(2f);`.', concept: 'Coroutines', starter: 'yield return new ___(2f);', hint: 'Write `WaitForSeconds`.', solution: 'yield return new WaitForSeconds(2f);', explain: 'Coroutines pause logic for seconds without freezing the whole 3D game!',
        check: c => /new\s+WaitForSeconds\s*\(\s*2f?\s*\)/.test(c) ? { ok: true, output: 'Paused 2s without lag!', msg: 'Coroutine mastered!' } : { ok: false, output: 'Need WaitForSeconds(2f)', msg: 'Hint: WaitForSeconds' } }] },
    { icon: '📱', title: 'Mobile Touch Controls', subtitle: 'Handle taps & joysticks', buildsOn: 'Makes Unity games mobile-friendly',
      tasks: [{ title: 'Check Touch Count', story: 'Use `Input.touchCount > 0` to detect fingers on screen.', concept: 'Mobile Input', starter: 'if (Input.___ > 0) {\n  Jump();\n}', hint: 'Write `touchCount`.', solution: 'if (Input.touchCount > 0) {\n  Jump();\n}', explain: '`Input.touchCount` detects active fingers on Android & iOS screens!',
        check: c => /Input\.touchCount\s*>\s*0/.test(c) ? { ok: true, output: 'Mobile touch detected!', msg: 'Mobile controls ready!' } : { ok: false, output: 'Need Input.touchCount', msg: 'Hint: touchCount' } }] },
    { icon: '🏆', title: 'Build & Publish Final Exam', subtitle: 'Load next scene -> Unity Certificate!', buildsOn: 'Complete Unity game loop',
      tasks: [{ title: 'Load Next Level Scene', story: 'Call `SceneManager.LoadScene("Level2");`.', concept: 'SceneManager', starter: 'SceneManager.___("Level2");', hint: 'Write `LoadScene`.', solution: 'SceneManager.LoadScene("Level2");', explain: '`SceneManager.LoadScene` transitions smoothly to your next 3D level!',
        check: c => /SceneManager\.LoadScene\s*\(\s*"Level2"\s*\)/.test(c) ? { ok: true, output: 'Loaded Level2 scene!', msg: 'Congratulations! Unity 3D Mastery complete!' } : { ok: false, output: 'Need LoadScene("Level2")', msg: 'Hint: LoadScene' } }] }
  ])
};
