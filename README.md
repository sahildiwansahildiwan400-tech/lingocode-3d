# LingoCode 3D

An interactive 3D sky-island learning adventure where you can master **6 spoken languages** (20 fluency levels each) and **8 coding & AI tracks** (`JavaScript`, `Python`, `HTML`, `CSS`, `Java`, `C++`, `SQL`, and `AI & ML`) — complete with **ARIA AI Tutor**, coins, score, 3D cosmetic shop, live 3D robot programming arenas, and downloadable official certificates!

## Features
- **3D Sunlit Sky-Island World (Three.js)**: Lush rounded emerald & pink sakura trees, sparkling pond & waterfall, glowing lanterns, crystal clusters, distant floating islands, rotating windmill, butterflies, and golden coins.
- **Strict Single-Subject Focus Mode**: Pick one language or coding/AI track and see ONLY that track's levels, portals, roadmap, AI help, and certificate.
- **6 Spoken Languages (20 Fluency Levels each)**: English, Spanish, French, Japanese, German, Hindi — learn using your known/native language (`Hinglish`, `English`, `Hindi`, `Spanish`, `French`, `Japanese`, `German`) with multi-language audio comparison, grammar, tenses, speaking mic studio, and 4 real-life roleplays.
- **8 Coding & AI Tracks**:
  - **JavaScript** (12 levels incl. 2 live 3D Robot Arenas)
  - **Python** (12 levels incl. 2 live 3D Robot Arenas)
  - **HTML** (10 levels with live visual preview iframe)
  - **CSS** (10 levels)
  - **Java** (10 levels)
  - **C++** (10 levels)
  - **SQL** (10 levels)
  - **AI & ML** (10 interactive concept levels)
  - **Unity 3D & C#** (10 levels: `Debug.Log`, `MonoBehaviour`, `Transform`, `Time.deltaTime`, `Rigidbody`, Collisions, Prefabs, Coroutines, Mobile Touch, `SceneManager`)
- **Mobile-Friendly + Installable App (PWA)**: Responsive touch UI, on-screen virtual joystick, Jump/Interact buttons, offline Service Worker (`sw.js`), `manifest.json`, and app icons (`public/icons/`).
- **ARIA AI Tutor**: Built-in smart offline tutor (with optional Gemini / OpenAI API key in Settings).
- **Rewards & Official Certificate**: Earn coins & score, buy 3D hats/auras/capes in the Shop, and download/print your verified PNG/PDF certificate on completion!

## Install as Mobile / Desktop App (PWA)
Open the live Vercel link in **Chrome (Android / Desktop)** or **Safari (iPhone / iPad)**:
- Android / Desktop: Tap the **📲 Install App** button (or browser menu → *Install App*).
- iPhone / iPad: Tap **Share → Add to Home Screen**.

## Optional: Build Native Android APK (Capacitor)
This repo includes `capacitor.config.json` ready to wrap `public/` into a native Android Studio / APK project:
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync
npx cap open android
```

## Run Locally
```bash
npm install
npm start
```
Then open `http://localhost:3000`.

## Deploy to Vercel
This project includes `vercel.json` and a `build` script that publishes `public/` (including Three.js) as a fast static site:
```bash
npm run build
vercel --prod
```
