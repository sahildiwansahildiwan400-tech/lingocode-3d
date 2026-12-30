// LingoCode 3D — ARIA AI Tutor (Adapts to Player's Native / Known Language + Optional Live AI Key)

import { LANGUAGES, NATIVE_LANGUAGES, CODING_TRACKS, getVocabMeaning } from './data.js';
import { TECH_TRACKS } from './tech-tracks.js';

function t(nativeLang, map) {
  return map[nativeLang] || map.en || map.hinglish;
}

export function buildLocalAIReply(userMsg, ctx) {
  const q = (userMsg || '').trim().toLowerCase();
  const lang = LANGUAGES[ctx.targetLang] || LANGUAGES.en;
  const native = ctx.nativeLang || 'hinglish';
  const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === native) || NATIVE_LANGUAGES[0];
  const track = TECH_TRACKS[ctx.codingTrack] || CODING_TRACKS[ctx.codingTrack] || CODING_TRACKS.js;
  const active = ctx.activeChallenge;

  // 1. Hints / Help / Stuck
  if (/hint|help|samaj|samjh|kya kar|what should|what do|kaise|stuck|confused|madad|batao|ayuda|aide|hilfe|ヒント/.test(q)) {
    if (active) {
      let reply = t(native, {
        hinglish: `Bilkul tension mat lo! 😊 Main hoon na!\n\n**Abhi ka challenge:** ${active.title}\n`,
        hi: `बिल्कुल चिंता मत करो! 😊\n\n**अभी का चैलेंज:** ${active.title}\n`,
        en: `No worries, I've got your back! 😊\n\n**Current challenge:** ${active.title}\n`,
        es: `¡No te preocupes! Estoy aquí para ayudarte. 😊\n\n**Desafío actual:** ${active.title}\n`,
        fr: `Ne t’inquiète pas ! Je suis là. 😊\n\n**Défi actuel :** ${active.title}\n`,
        de: `Keine Sorge, ich helfe dir! 😊\n\n**Aktuelle Aufgabe:** ${active.title}\n`,
        ja: `だいじょうぶ！いっしょに やろう！😊\n\n**いまのチャレンジ:** ${active.title}\n`
      });
      if (active.hint) reply += `\n**Hint:** ${active.hint}\n`;
      if (active.explain) reply += `\n**Tip:** ${active.explain}\n`;
      if (active.vocabKey) {
        const targetWord = lang.vocab[active.vocabKey];
        if (targetWord) {
          reply += `\n**${lang.name}:** **${targetWord.word}** (*${targetWord.phonetic}*)\n**Meaning (${nativeMeta.name}):** ${getVocabMeaning(active.vocabKey, native)}\n**English:** ${LANGUAGES.en.vocab[active.vocabKey]?.word || ''}`;
        }
      }
      return reply;
    }

    const nextLvl = ctx.nextLevel;
    const total = ctx.totalLevels || 12;
    return t(native, {
      hinglish: `Abhi tum **3D Sky Island** par ho! ✨\n• **Next:** ${nextLvl ? `${nextLvl.icon} Level ${nextLvl.id}: ${nextLvl.title}` : 'Saare 12 levels complete! Certificate download karo! 🏆'}\n• **Controls:** \`WASD\` move, \`Space\` jump, coins collect karo, objects par \`E\` dabao!\n• Progress: **${ctx.completedCount}/${total}**`,
      hi: `अभी तुम **3D स्काई आइलैंड** पर हो! ✨\n• **अगला लेवल:** ${nextLvl ? `${nextLvl.icon} Level ${nextLvl.id}: ${nextLvl.title}` : 'सभी 12 लेवल पूरे! सर्टिफिकेट लो! 🏆'}\n• प्रगति: **${ctx.completedCount}/${total}**`,
      en: `You're on the **3D Sky Island**! ✨\n• **Next step:** ${nextLvl ? `${nextLvl.icon} Level ${nextLvl.id}: ${nextLvl.title}` : 'All 12 levels complete! Download your Certificate! 🏆'}\n• **Controls:** \`WASD\` move, \`Space\` jump, press \`E\` near glowing objects!\n• Progress: **${ctx.completedCount}/${total}**`,
      es: `¡Estás en la **Isla 3D**! ✨\n• **Siguiente:** ${nextLvl ? `${nextLvl.icon} Nivel ${nextLvl.id}: ${nextLvl.title}` : '¡Completaste los 12 niveles! Descarga tu certificado! 🏆'}`,
      fr: `Tu es sur l’**Île 3D** ! ✨\n• **Suivant :** ${nextLvl ? `${nextLvl.icon} Niveau ${nextLvl.id} : ${nextLvl.title}` : 'Les 12 niveaux sont terminés ! Télécharge ton certificat ! 🏆'}`,
      de: `Du bist auf der **3D-Insel**! ✨\n• **Nächstes Level:** ${nextLvl ? `${nextLvl.icon} Level ${nextLvl.id}: ${nextLvl.title}` : 'Alle 12 Level fertig! Lade dein Zertifikat herunter! 🏆'}`,
      ja: `いまは **3Dのしま** にいます！✨\n• **つぎ：** ${nextLvl ? `${nextLvl.icon} レベル ${nextLvl.id}: ${nextLvl.title}` : '12レベルぜんぶクリア！しょうめいしょをゲット！🏆'}`
    });
  }

  // 2. Why / Answer / Solution
  if (/why|kyu|kyon|answer|ans|solution|jawab|right|wrong|explain|porque|pourquoi|warum/.test(q)) {
    if (active && active.solution) {
      return `**Solution (${track.name}):**\n\`\`\`${track.id}\n${active.solution}\n\`\`\`\n\n**Explanation:** ${active.explain || ''}`;
    }
    if (active && active.explain) {
      return `**Explanation:** ${active.explain}`;
    }
  }

  // 3. Multi-language word lookup (shows Target + Native + English!)
  const keys = Object.keys(lang.vocab);
  for (const k of keys) {
    const enWord = LANGUAGES.en.vocab[k].word.toLowerCase();
    const targetWord = lang.vocab[k].word.toLowerCase();
    const hiPhonetic = LANGUAGES.hi.vocab[k].phonetic.toLowerCase();
    if (q.includes(enWord) || q.includes(targetWord) || q.includes(hiPhonetic)) {
      const target = lang.vocab[k];
      return `🌍 **${LANGUAGES.en.vocab[k].word}** across languages:\n` +
        `• **${lang.name} (Learning):** **${target.word}** (*${target.phonetic}*)\n` +
        `• **${nativeMeta.name} (Your Language):** ${getVocabMeaning(k, native)}\n` +
        `• **English:** ${LANGUAGES.en.vocab[k].word}\n` +
        `• **Example:** "${target.example}"\n\n` +
        `*(Tip: Click the 🔊 buttons in any word card to hear English or ANY other language aloud!)*`;
    }
  }

  // 4. Coding concepts
  if (/unity|monobehaviour|gameobject|rigidbody|prefab|coroutine|deltatime/.test(q)) {
    return `**Unity 3D & C# Basics 🎮**\n• Scripts inherit \`MonoBehaviour\` and attach to 3D **GameObjects**.\n• Use \`Start()\` for setup and \`Update()\` every frame.\n• Multiply movement by \`Time.deltaTime\` so mobile & PC run at the same smooth speed!\n• Use \`Rigidbody\` for gravity/jumps & \`Instantiate()\` to spawn Prefabs.`;
  }
  if (/html|heading|div|tag|href|semantic/.test(q)) {
    return `**HTML Basics 🏷️**\nHTML gives structure to every webpage using tags like \`<h1>Title</h1>\`, \`<p>Text</p>\`, \`<a href="...">Link</a>\`, and \`<button>Click</button>\`!`;
  }
  if (/css|flex|grid|padding|color|border-radius|responsive/.test(q)) {
    return `**CSS Design Basics 🎨**\nCSS styles your HTML! Use \`color\`, \`background\`, \`padding\`, \`border-radius\`, \`display: flex;\` for rows, and \`display: grid;\` for multi-column layouts!`;
  }
  if (/java\b|class|oop|system\.out/.test(q)) {
    return `**Java OOP ☕**\nJava uses strong types (\`int\`, \`String\`) and classes (\`class Hero { }\`). Print with \`System.out.println("Hello");\`!`;
  }
  if (/c\+\+|cpp|cout|pointer|vector/.test(q)) {
    return `**C++ Basics 🚀**\nFast compiled language! Output with \`cout << "Hello";\`, store values in \`int\`, and use \`std::vector\` for dynamic arrays!`;
  }
  if (/sql|select|where|join|insert|database|table/.test(q)) {
    return `**SQL Databases 🔍**\nQuery data with \`SELECT * FROM users WHERE score > 90;\` and link tables using \`JOIN\`!`;
  }
  if (/prompt|llm|token|rag|neural|overfit|agent|machine learning/.test(q)) {
    return `**AI & Machine Learning 🧠**\n• **ML** learns patterns from labeled data.\n• **LLMs** generate answers token-by-token.\n• **Great Prompt** = Role + Clear Task + Context + Format!\n• **RAG** grounds answers in real docs to avoid hallucinations!`;
  }

  if (/loop|for\s*\(|repeat|robot/.test(q)) {
    const code = track.id === 'py'
      ? `for i in range(3):\n    move()`
      : `for (let i = 0; i < 3; i++) {\n  move();\n}`;
    return `**Loops 🔁**\n` + t(native, {
      hinglish: `Loop ek hi kaam ko baar-baar automatic karne ka tareeka hai!`,
      hi: `लूप एक ही काम को बार-बार अपने-आप करने का तरीका है!`,
      en: `A loop repeats an action automatically multiple times!`,
      es: `¡Un bucle repite una acción varias veces automáticamente!`,
      fr: `Une boucle répète automatiquement une action plusieurs fois !`,
      de: `Eine Schleife wiederholt eine Aktion automatisch mehrmals!`,
      ja: `ループは おなじうごきを なんかいも くりかえします！`
    }) + `\n\`\`\`${track.id}\n${code}\n\`\`\``;
  }

  if (/array|list|index|length/.test(q)) {
    const code = track.id === 'py'
      ? `items = ["apple", "tea"]\nfirst = items[0]`
      : `let items = ["apple", "tea"];\nlet first = items[0];`;
    return `**Arrays / Lists 📦**\nStore multiple items together! Index always starts at \`0\`.\n\`\`\`${track.id}\n${code}\n\`\`\``;
  }

  if (/variable|let\b|const\b|score/.test(q)) {
    const code = track.id === 'py' ? `score = 100` : `let score = 100;`;
    return `**Variables 📦**\nStore data like numbers or text in a named box!\n\`\`\`${track.id}\n${code}\n\`\`\``;
  }

  if (/if\b|else|condition|logic/.test(q)) {
    const code = track.id === 'py'
      ? `if energy >= 50:\n    open_gate()\nelse:\n    wait()`
      : `if (energy >= 50) {\n  openGate();\n} else {\n  wait();\n}`;
    return `**If / Else ⚡**\nLets your program make decisions!\n\`\`\`${track.id}\n${code}\n\`\`\``;
  }

  if (/function|def\b|return/.test(q)) {
    const code = track.id === 'py'
      ? `def greet(name):\n    return "Hello " + name`
      : `function greet(name) {\n  return "Hello " + name;\n}`;
    return `**Functions 🧩**\nReusable code blocks!\n\`\`\`${track.id}\n${code}\n\`\`\``;
  }

  // 5. Certificate / levels
  if (/certificate|sertificate|level|coin|reward|score|shop/.test(q)) {
    const total = ctx.totalLevels || 12;
    return `**Rewards & Certificate 🏆**\n• **Levels Completed:** ${ctx.completedCount}/${total}\n• **Coins:** Collect golden coins in 3D & finish levels to unlock items in **🛍️ Shop**!\n• **Certificate:** Finish all **${total} levels** to download your verified PNG/PDF certificate!`;
  }

  // Friendly fallback
  return t(native, {
    hinglish: `Achha sawal hai! ✨ Abhi tum **${nativeMeta.name}** ke through **${lang.name}** + **${track.name}** seekh rahe ho.\nPoochho: *"hint"*, *"answer explain"*, *"loop"*, *"array"*, ya kisi bhi word ka naam (jaise *water, school, apple, happy*)!`,
    en: `Great question! ✨ You're learning **${lang.name}** + **${track.name}** with **${nativeMeta.name}** explanations.\nTry asking: *"hint"*, *"explain answer"*, *"loop"*, *"array"*, or any word (like *water, school, apple, happy*)!`,
    hi: `बहुत अच्छा सवाल! ✨ आप **${nativeMeta.name}** के साथ **${lang.name}** + **${track.name}** सीख रहे हैं।\nपूछें: *"hint"*, *"loop"*, *"array"*, या किसी शब्द का नाम (जैसे *water, school, apple*)!`
  });
}

export async function askARIA(userMsg, ctx) {
  const apiKey = (localStorage.getItem('lingocode_ai_key') || '').trim();
  const provider = localStorage.getItem('lingocode_ai_provider') || 'gemini';

  if (apiKey) {
    const lang = LANGUAGES[ctx.targetLang] || LANGUAGES.en;
    const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === ctx.nativeLang) || NATIVE_LANGUAGES[0];
    const track = TECH_TRACKS[ctx.codingTrack] || CODING_TRACKS[ctx.codingTrack] || CODING_TRACKS.js;
    const systemPrompt =
      `You are ARIA, a friendly AI tutor in LingoCode 3D (a 12-level 3D language + coding game). ` +
      `Reply in the player's known language: ${nativeMeta.name}. ` +
      `They are learning ${lang.name} and ${track.name}. Keep replies concise (under 110 words) and encouraging. ` +
      `Context: ${ctx.activeChallenge ? JSON.stringify(ctx.activeChallenge).slice(0, 450) : '3D exploration'}.`;

    try {
      if (provider === 'gemini') {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: 'user', parts: [{ text: userMsg }] }]
            })
          }
        );
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return { text, mode: 'live' };
        }
      } else {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userMsg }
            ],
            max_tokens: 220
          })
        });
        if (res.ok) {
          const data = await res.json();
          const text = data?.choices?.[0]?.message?.content;
          if (text) return { text, mode: 'live' };
        }
      }
    } catch {
      // fallback to local tutor
    }
  }

  return { text: buildLocalAIReply(userMsg, ctx), mode: 'smart-local' };
}
