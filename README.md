# Hero Kai · Pythonia: The Eleven Spells of Kindness

> 🌐 **Part of the [avescheong Unified Ecosystem Hub](https://avescheong.github.io/GitHub_Aves_Cheong/)** — explore the live interactive map, 3D Cosmos, and all connected projects.

[![Release](https://img.shields.io/badge/release-v3.0.0-ffd285?style=flat-square&labelColor=0b1612)](https://github.com/avescheong/Hero-Kai-Pythonia-Adventures/releases/tag/v3.0.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-8cf0bd?style=flat-square&labelColor=0b1612)](LICENSE)
[![Live Site](https://img.shields.io/badge/Netlify-kaipy.netlify.app-79d8e6?style=flat-square&labelColor=0b1612)](https://kaipy.netlify.app/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-avescheong.github.io-8cf0bd?style=flat-square&labelColor=0b1612)](https://avescheong.github.io/Hero-Kai-Pythonia-Adventures/)
![Bilingual](https://img.shields.io/badge/Languages-EN%20%7C%20%E7%B9%81%E9%AB%94%E4%B8%AD%E6%96%87%20%7C%20%E9%9B%99%E8%AA%9E-1e3a2f?style=flat-square&labelColor=0b1612)
![Zero Dependencies](https://img.shields.io/badge/Stack-Pure%20HTML%20%2F%20CSS%20%2F%20JS-264035?style=flat-square&labelColor=0b1612)

**Teaching kids Python through an interactive, illustrated storybook adventure—so children fall in love with coding, problem-solving, and kindness.**

Instead of starting with dry syntax drills or intimidating textbooks, this website invites young learners to step into **Pythonia** alongside **11-year-old Hero Kai** and his loyal golden-tan puppy **String**. Every Python concept is experienced as a **living magical spell** needed to help villagers, heal nature, outsmart glitches, and restore the Citadel of Core.

---

## Latest Highlights (December 2026)

- **Learning Hub "Living Spellbook Atlas" (`hub.html`)**: Promoted the **12 Interactive Pythonia Lesson Sanctuaries** to #1 right beneath the sticky header, featuring a **Live Cinema Preview Stage**, dynamic Act filters (`All 12` · `Act I` · `Act II` · `Act III` with a 2×2 showcase layout), auto-targeted **Continue Next Quest →**, **7-gem mastery constellation**, keyboard arrow navigation, and interactive **Mode 1 (Guided Rune Typing) / Mode 2 (Free-Cast Sandbox)** toggles.
- **Parallax Banana 3 Dual-Aspect Stages & Full HD Citadel Remaster (`index.html`, `css/09-parallax-stages.css`, `js/modules/parallax-banana-stages.js`)**: Replaced the legacy Act IV Citadel morph video and static Act V background with **18 dual-aspect WebP parallax layers** (`assets/parallax/`). Remastered all 8 Act IV Citadel layers to **Full HD** (`1920×1080` desktop / `1080×1920` mobile) with pixel-locked Obsidian → Golden Dawn transitions, clean magenta de-spill, and ultrawide vertical framing.
- **Quiet Illuminated Storybook Redesign & Act II Rail Ambient Video**: Unified single-row frosted header across `index.html`, `comic.html`, and `hub.html`; relocated the looping Kai & String forest running video to `#act-rail` with a calm static backdrop on `#act-briefing`; fixed 6 UI/lightbox/filter/certificate bugs and completed a 10-point Cinema Visual Polish pass (`0` `transition: all`, `0px` mobile/desktop overflow).

---

## What's New in `v3.0.0`

- **Bilingual Story Trailer (`Watch Story Trailer` / `觀看故事預告片`, Option A)** on `index.html`:
  - Desktop bottom-right floating trailer mini-card (`.kc-hero-hook`) + mobile/tablet Hero CTA pill (`.kc-btn-trailer-mobile`).
  - Dedicated `#act-briefing` **Prologue Briefing** theater section between Act I and Act II, plus a full `#kc-cinema-modal` theater lightbox (`css/08-intro-briefing.css`, `js/modules/intro-briefing.js`).
  - Streams web-optimized `+faststart` `1080p` H.264/AAC trailers in **English (`2:36`)** and **Traditional Chinese (`2:27`)** from `assets/introvideo/` (`preload="none"` + lightweight `1280×720` WebP posters), with topbar language auto-sync and automatic soothing BGM pause/resume (`js/modules/music-engine.js`).
- **Storybook `v5.3` Panel Art Refresh (`index.html`, `chapters/`)**:
  - Updated all **52 desktop (`1280×720`)** and **52 portrait mobile (`768×1376`)** WebP scenes, 6 Act II realm cards, Act I/IV scrub media (`9:16` mobile + `16:9` desktop), and cast portraits.
- **Webtoon Comic Vol. 1 & Vol. 2 (`comic.html`) & Living Biome Hyperframe**:
  - Expanded to **20 bilingual episodes (`EP00`–`EP19`)** across **Vol. 1 (`EP00`–`EP12`)** and **Vol. 2 (`EP13`–`EP19`)**, complete with `20` interactive Spell Portals (`20 Seals` Passport) and Vol. 2 HD covers.
  - Added a comic-only **Living Biome Hyperframe & Realm Companion Stage** (`css/07-comic-hyperframe.css`, `js/modules/hyperframe-stage.module.js`) with episode-reactive ambient backdrops, peripheral particles, parallax archways, desktop Realm Companion rail, and `Living | Subtle | Off` comfort toggles.
- **Unified Learning Hub (`hub.html`) & 12 Lesson Sanctuaries (`sanctuaries/`)**:
  - Upgraded NPC character cards to crisp `4:5` portraits, added `10` MP4 clips in `assets/animations/`, and unified cross-links + shared *Spinning in Three* ambient music across Hub & Sanctuaries.
- **MIT License, Changelog & Pre-Flight Release Compliance**:
  - Added [`LICENSE`](LICENSE) (MIT), [`CHANGELOG.md`](CHANGELOG.md), Netlify [`_redirects`](_redirects), and verified `release_preflight_audit.py` (`7/7` checks).

---

## Why This Website Is Special

### 1. Learning Python Through Story, Not Rote Memorization
Kids remember *why* a command matters when it saves a village or bonds a friend:
- `print("Hello!")` isn't just text on a black console—it is **Spell 1 (VOICE)** that breaks the enchanted hush of Silent Village so a child can greet their friends again.
- Comma weaving (`print("Hello", "Pythonia!")`) is **Spell 2 (WEAVE)** learned at Grandma Looma's rainbow silk loom, giving words breathing room.
- `input()` is **Spell 4 (LISTEN)**—asking with care and truly listening—through which Kai names his scruffy golden pup **String**.
- Variables (`=`), unpacking (`a, b, c = ...`), comments (`#`), data types (`type()`), math runes (`+ - * /`), comparisons (`> < ==`), and branching (`if / elif / else`) each solve a concrete story challenge across **12 illustrated realms (`ENV_R00` – `ENV_R11`)**.

### 2. Built for Every Young Reader (Beginner, Advance & Story Trailer)
- **Bilingual Story Trailer (`Watch Story Trailer` / `觀看故事預告片`)**: Quick-launch floating preview card in Act I Hero, inline Prologue Briefing theater between Act I and Act II, and a Bilingual Cinema Lightbox synced to the site's `EN` / `繁體中文` selector.
- **52 Full-Color Illustrated Scenes** across **13 Chapters** (Prologue, Spells 1–11, Epilogue), viewable both in the 5-act interactive handscroll on `index.html` and in **26 dedicated chapter pages** (`chapters/chapter-01.html` – `chapter-13.html`).
- **🌱 Beginner Mode** (`chapter-XX.html`): Crisp, approachable picture-book narration paired with 4 scenes per chapter and interactive spell sandboxes.
- **📚 Advance Mode** (`chapter-XX-advance.html`): Full-screen scroll-unfolding story beats with rich, atmospheric narration from the complete saga—switchable live between Beginner and Advance on any chapter page.

### 3. Bilingual Family & Classroom Experience (`EN` / `繁體中文` / `雙語`)
Switch effortlessly between **English**, **Traditional Chinese (`繁體中文`)**, or **Bilingual Side-by-Side (`雙語`)** across the main scrollytelling world, Story Trailer player, interactive modals, all 26 chapter readers, and the Webtoon Comic.

### 4. Interactive Learning Hub (`hub.html`), 12 Lesson Sanctuaries & Story Cinema
- **Learning Hub (`hub.html`)**: Unified classroom and self-study portal featuring a **Live 12-Spell Python Console** (`01 VOICE` → `11 FINALE`), **12 Clickable Guardians & Mentors** with `4:5` cards and bilingual profile modals, **13 Unified Realm Cards** linking Story chapters and Interactive Sanctuaries, **Teacher Command Mode** (with a live 7-stage 120-minute classroom timer and Advance story links), a **2-Minute Mindful Breathing Lantern**, and the **Spellkeeper Certificate Studio**.
- **12 Interactive Lesson Sanctuaries (`sanctuaries/Scroll_01_VOICE_Sanctuary.html` – `Scroll_11_EPILOGUE_Sanctuary.html`, 84 Levels Total)**: Self-contained Dual-Mode coding lessons featuring **Guided Rune Typing** (character-by-character typing with Anti-Paste Shield, live WPM/accuracy, and Detective Clue hints) and **Free-Cast Sandbox** (in-browser Python evaluator supporting `print()`, `input()`, variables, multi-assignment, `#` comments, types/casting, arithmetic, comparisons, and `if / elif / else`). Progress syncs automatically across `hub.html`, all 12 Sanctuaries, and the **12-Scroll Journey Map** via `localStorage` (`pythonia_journey_v1`).
- **Pythonia Animated Story Cinema**: Looping hero portal backdrop plus an in-page HD MP4 theater (`assets/animations/`, `10` clips including *Multiverse Doors 90s*, *Bug King Clash*, *Happy Ending Finale*, and *Flower Bed Calm Rest*).
- **Dual-Experience Music & SFX**:
  - **Learning Hub & 12 Sanctuaries**: Plays *Spinning in Three* (`assets/audio/spinning-in-three.mp3`) with a synced `🎵 Music: ON/OFF` toggle (`pythonia_piano_on`) that automatically pauses during Story Cinema MP4 playback.
  - **Storybook & Chapter Readers (`index.html` & `chapters/`)**: Plays scroll-reactive ambient audio (`assets/audio/peaceful.mp3` or synthesized Crystal Harp) and soft spell chimes (`assets/audio/spell-chime.mp3`), automatically ducking when the Story Trailer plays.
  - **Webtoon Comic (`comic.html`)**: Plays `assets/audio/peaceful.mp3` after the first tap, sharing on/off and volume settings (`pythonia_music_on`, `pythonia_music_vol`) with the storybook.
- **Take-Home Spellkeeper Certificate (`960×540` PNG) + Jing Si Aphorisms (靜思語)**: Students enter their name and kindness takeaway, draw a bilingual **Jing Si Aphorism**, and download a high-resolution keepsake certificate illustrated with **Hero Kai**.

### 5. Kai's Pythonia Adventure Webtoon Comic (`comic.html`) — A Story Kids Can Remember
Some kids remember a picture better than a paragraph, so every Python class also has a **comic version of the story**. The comic retells the whole adventure as a seamless, phone-friendly **vertical Webtoon** (swipe down to read), so a child can re-read a spell at home and recall it the next time they code.

- **Vol. 1 & Vol. 2 — 20 Bilingual Episodes (`EP00` – `EP19`)** — Vol. 1 Prologue, Spells 1–11 & Grand Finale (`EP00`–`EP12`), plus Vol. 2 Python Side-Quests (`EP13`–`EP19`).
- **Remember the Class Through the Story**:

  | Episode | Spell / Concept | Episode Title |
  | :--- | :--- | :--- |
  | **EP00** | `Awakening` — The Kind Pause | Prologue: The Whispering Forest |
  | **EP01** | `01 · VOICE` — `print()` | Ch. 1: VOICE — The Silent Village |
  | **EP02** | `02 · WEAVE` — `print(a, b)` | Ch. 2: WEAVE — Grandma Looma's Loom |
  | **EP03** | `03 · FUSE` — `+` string joining | Ch. 3: FUSE — The Iron Outpost |
  | **EP04** | `04 · LISTEN` — `input()` | Ch. 4: LISTEN — The Whispering Gate |
  | **EP05** | `05 · VAULT` — variables (`=`) | Ch. 5: VAULT — The Golden Vault |
  | **EP06** | `06 · MULTI-VAULT` — `a, b, c = ...` | Ch. 6: MULTI-VAULT — The Red Shadow |
  | **EP07** | `07 · WHISPER` — `#` comments | Ch. 7: WHISPER — The Sleeping Dragon's Library |
  | **EP08** | `08 · SHAPESHIFT` — `type()` & `str()` | Ch. 8: SHAPESHIFT — Crystal Cave & Sunnybrook |
  | **EP09** | `09 · FORGE` — `+ - * /` | Ch. 9: FORGE — The Deep Dwarven Forge |
  | **EP10** | `10 · SIGHT` — `> < ==` | Ch. 10: SIGHT — The Twin Illusion Paths |
  | **EP11** | `11 · FATE` — `if / elif / else` | Ch. 11: FATE — The Final Crossroads |
  | **EP12** | `GRAND FINALE` — All 11 Spells | Epilogue: Birth of the True Guardian |
  | **EP13** | `V2·01 · VARIABLES & CLAMP` | Vol. 2 · Ch. 1: Kai's New Companion |
  | **EP14** | `V2·02 · FLOATS & INPUT` | Vol. 2 · Ch. 2: Kai's Enchanted Piggy Bank |
  | **EP15** | `V2·03 · IF vs ELIF & TAX` | Vol. 2 · Ch. 3: Kai's Cosmic Scoops |
  | **EP16** | `V2·04 · INT() CASTING` | Vol. 2 · Ch. 4: The Wizard's Arcade |
  | **EP17** | `V2·05 · BOOLEAN LOGIC` | Vol. 2 · Ch. 5: The Sealed Chamber |
  | **EP18** | `V2·06 · INDENT & >=` | Vol. 2 · Ch. 6: The Dragon of Ember Peak |
  | **EP19** | `V2·07 · MULTI-ASSIGN` | Vol. 2 · Ch. 7: The Mystery of the Missing Crown |

- **Living Biome Hyperframe & Realm Companion Stage** — immersive episode-reactive biome backdrops (`css/07-comic-hyperframe.css`, `js/modules/hyperframe-stage.module.js`), peripheral particles, parallax archways, desktop Realm Companion rail, and `Living | Subtle | Off` comfort controls.
- **Live Spell Portal at the end of every episode** — tap code pieces or type, press **Cast Spell**, and jump straight to the matching **Story Chapter** (`chapters/chapter-XX.html`) or **Interactive Sanctuary** (`sanctuaries/Scroll_XX_…`).
- **Spell Passport (20 Seals)** — each spell cast earns a golden seal across Vol. 1 and Vol. 2.
- **11 Spells Grimoire & Vol. 1/Vol. 2 Covers** — quick-reference Spell Grimoire (`comics/13_BONUS_Spell_Grimoire_v2.jpg`) plus front/back covers (`comics/`) and `439` fast-loading WebP episode tiles (`assets/episodes/`).
- **Bilingual `EN` / `繁體中文` / `雙語` + Phone Comfort Controls** — resumes reading position, hands-free **Auto-Scroll**, backdrop themes (Forest, Cinema, Parchment), strip width/brightness controls, and desktop keyboard shortcuts (press `?`).
- **Three Sites, One Adventure** — Storybook (`index.html`), Learning Hub (`hub.html`), and Webtoon Comic (`comic.html`, including deep links like `comic.html#ep=02`) connect seamlessly across phone and desktop.

### 6. Kindness & Character First
Pythonia was written around three timeless character pillars—**Love Yourself**, **Love Others**, and **Love the Earth**—teaching kids that rushing carelessly creates glitches (*The Bug King*), while patience, care, and thoughtful logic build software that genuinely helps others.

---

## Story, Curriculum & Sanctuary Crosswalk (13 Parts · 52 Scenes · 12 Sanctuaries)

| Part | Chapter Page | Kingdom Realm | Interactive Sanctuary (`sanctuaries/`) | Python Spell & Syntax | Kindness Pillar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Prologue** | `chapter-01.html` — The Glitch, the Gentle Heart & the Bug King | Virtual City & Entry Road (`ENV_R00`) | *(Hub Warmup / Orientation)* | **The Kind Pause** — `# Pause first. Care for others before rushing.` | Love Others |
| **Ch. 1** | `chapter-02.html` — Breaking the Hush of Silent Village | Silent Village (`ENV_R01`) | `Scroll_01_VOICE_Sanctuary.html` | **Spell 1 · VOICE** — `print("Hello!")` | Love Others |
| **Ch. 2** | `chapter-03.html` — Grandma Looma's Cottage & the Friendly Pup | Loom Forest & Weaver Cottage (`ENV_R02`) | `Scroll_02_WEAVE_Sanctuary.html` | **Spell 2 · WEAVE** — `print("Hello", "Pythonia!")` | Love Others |
| **Ch. 3** | `chapter-04.html` — The Iron Outpost & the Forged Sword | The Iron Outpost (`ENV_R03`) | `Scroll_03_FUSE_Sanctuary.html` | **Spell 3 · FUSE** — `print("Iron" + "Sword")` | Love Others |
| **Ch. 4** | `chapter-05.html` — Whispering Forest & Naming String | Whispering Forest (`ENV_R04`) | `Scroll_04_LISTEN_Sanctuary.html` | **Spell 4 · LISTEN** — `name = input("What is your name? ")` | Love Yourself |
| **Ch. 5** | `chapter-06.html` — Cursed Riverbank & Spatial Pocket | Cursed Riverbank (`ENV_R05`) | `Scroll_05_VAULT_Sanctuary.html` | **Spell 5 · VAULT** — `gold = 100` | Love Yourself |
| **Ch. 6** | `chapter-07.html` — Three Chests & the Wizard's Farewell | Three Chests & Farewell Tree (`ENV_R05A`) | `Scroll_05A_MULTIVAULT_Sanctuary.html` | **Spell 6 · MULTI-VAULT** — `hp, mana, gold = 100, 50, 10` | Love Yourself |
| **Ch. 7** | `chapter-08.html` — The Sleeping Dragon's Library | Sleeping Dragon's Library (`ENV_R06`) | `Scroll_06_WHISPER_Sanctuary.html` | **Spell 7 · WHISPER** — `# I am going inside the library.` | Love Yourself |
| **Ch. 8** | `chapter-09.html` — Four Spirits & Sunnybrook Village | Crystal Cave & Sunnybrook (`ENV_R07`) | `Scroll_07_SHAPESHIFT_Sanctuary.html` | **Spell 8 · SHAPESHIFT** — `print(type("Dragon"))` | Love the Earth |
| **Ch. 9** | `chapter-10.html` — Master Grimsby's Deep Dwarven Forge | Deep Dwarven Forge (`ENV_R08`) | `Scroll_08_FORGE_Sanctuary.html` | **Spell 9 · FORGE** — `hp = 100 - 20` (`+ - * /`) | Love Yourself |
| **Ch. 10** | `chapter-11.html` — Twin Illusion Paths & Eye of Truth | Twin Illusion Paths (`ENV_R09`) | `Scroll_09_SIGHT_Sanctuary.html` | **Spell 10 · SIGHT** — `print(100 > 0)` (`> < ==`) | Love Yourself |
| **Ch. 11** | `chapter-12.html` — The Final Crossroads & Golden Colon Gates | The Final Crossroads (`ENV_R10`) | `Scroll_10_FATE_Sanctuary.html` | **Spell 11 · FATE** — `if / elif / else :` | Love Others |
| **Epilogue** | `chapter-13.html` — The Clash of Fates & Birth of the True Guardian | Citadel of Core & Dawn (`ENV_R11`) | `Scroll_11_EPILOGUE_Sanctuary.html` | **The Grand Weave** — All 11 Spells United | Love the Earth |

---

## Clean Website Structure (`726` Production Files)

Pure static HTML / CSS / JavaScript — **no Node.js, no bundler, no backend database required**:

```text
Hero_Kai_Story_Website/
├── LICENSE                         # MIT License (Copyright (c) 2026 Cheong Hon Loong)
├── CHANGELOG.md                    # Release history (v3.0.0+)
├── README.md                       # Complete bilingual platform & curriculum guide
├── index.html                      # Storybook Home (5-act handscroll, Story Trailer, 52-scene reader & Certificate)
├── hub.html                        # Learning Hub (Living Spellbook Atlas · 12 Sanctuaries, Hero Console, 12 NPCs, Cinema, Teacher Mode)
├── comic.html                      # Webtoon Comic Reader (Vol. 1 & 2 · 20 episodes, Hyperframe Stage, 20 Seals Passport)
├── webtoon_manifest.json           # Canonical metadata for all 20 Vol. 1 & Vol. 2 comic episodes & tiles
├── netlify.toml                    # Netlify security & cache headers for /assets/*, /sanctuaries/*, /comics/*
├── _redirects                      # Netlify SPA fallback rule
├── scrollcraft.css                 # Scrollytelling visual styles, responsive layout & reduced-motion support
├── scrollcraft.js                  # Scroll-driven video scrubbing, pan rails, cue reveals & motion engine
├── MODULAR_ARCHITECTURE_PLAN.md    # Modular CSS/JS architecture & maintenance reference
├── .nojekyll                       # Clean static hosting compatibility
├── css/
│   ├── 01-tokens-base.css .. 06-responsive.css      # Core storybook stylesheets
│   ├── 08-intro-briefing.css                        # Story Trailer theater band, Hero card & cinema modal
│   ├── 09-parallax-stages.css                       # Dual-aspect Parallax Banana 3 stages (Act IV Citadel & Act V Sanctuary)
│   └── 01-comic-tokens.css .. 07-comic-hyperframe.css # Comic reader & Living Biome Hyperframe styles
├── js/
│   ├── main.js                                      # Storybook application bootstrapper
│   ├── app.js                                       # Comic reader bootstrapper (modules in js/modules/*.module.js)
│   ├── core/                                        # Bilingual i18n dictionary, app state store & module registry
│   ├── data/                                        # Offline file:// safe fallbacks (world & Jing Si)
│   └── modules/                                     # Music ducking, scrollmap, Citadel VFX, parallax stages, intro-briefing, reader, codex & seal exporter
├── chapters/
│   ├── chapter-01.html .. chapter-13.html           # 13 Beginner chapter readers (4 scenes + spell box + Sanctuary CTA)
│   └── chapter-01-advance.html .. -13-advance.html  # 13 Advance chapter readers (scroll-unfolding full story + Sanctuary CTA)
├── sanctuaries/
│   └── Scroll_01_VOICE_Sanctuary.html .. Scroll_11_EPILOGUE_Sanctuary.html # 12 Dual-Mode interactive Python sanctuaries (84 levels)
├── data/
│   ├── world.json                  # Canonical story, cast, 12 realms, 52 scenes & 11 Python spells
│   └── jingsi_aphorisms.json       # Bilingual Jing Si Aphorisms (EN / 繁體中文) for the take-home certificate
├── comics/                         # Front/back cover art & 11 Spells Grimoire poster
└── assets/
    ├── episodes/                   # 439 sliced WebP comic tiles across EP00–EP19 (Vol. 1 & Vol. 2)
    ├── scenes/                     # 53 desktop WebP storybook illustrations (1280×720 v5.3)
    ├── scenes-mobile/              # 52 mobile portrait WebP panels (768×1376 v5.3)
    ├── cast/                       # 8 character portraits (used in chapters, codex & certificate)
    ├── hub/                        # 16 painterly NPC portraits (4:5 cards), exercise covers & spellbook banner
    ├── parallax/                   # 18 dual-aspect WebP layers (Full HD Act IV Citadel + Act V Dawn Sanctuary)
    ├── animations/                 # 10 Full HD MP4 story & showcase clips (Hero Vortex backdrop & Story Cinema)
    ├── introvideo/                 # 2 +faststart 1080p Story Trailer MP4s (EN & 繁體中文) + 3 WebP posters
    ├── audio/                      # spinning-in-three.mp3, peaceful.mp3 & spell-chime.mp3
    └── *.mp4 / *.webp / *.png      # Desktop & 9:16 mobile Act I/IV scrub clips, Citadel posters & rail cards
```

---

## Local Preview, GitHub Pages, Netlify & Releases

### Run Locally
Serve from any static HTTP server (recommended so `fetch("data/...")`, HTTP byte-range video seeking, same-origin `localStorage` progress sync, and scroll scrubbing work smoothly in every browser):

```bash
python -m http.server 8080
```

Then open:
- Storybook Home + Story Trailer: `http://localhost:8080/index.html`
- Learning Hub: `http://localhost:8080/hub.html`
- Webtoon Comic (Vol. 1 & 2): `http://localhost:8080/comic.html` (or jump straight to an episode via `comic.html#ep=02`)

To preview on a phone over the same Wi-Fi, open `http://<your-PC-IP>:8080/comic.html`.

### Live Deployment on GitHub Pages
Configured with `.nojekyll` and relative subpath-safe links (set **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**):
- Storybook Home: `https://avescheong.github.io/Hero-Kai-Pythonia-Adventures/`
- Learning Hub (Living Spellbook Atlas): `https://avescheong.github.io/Hero-Kai-Pythonia-Adventures/hub.html`
- Webtoon Comic: `https://avescheong.github.io/Hero-Kai-Pythonia-Adventures/comic.html`
- Interactive Sanctuaries: `https://avescheong.github.io/Hero-Kai-Pythonia-Adventures/sanctuaries/Scroll_01_VOICE_Sanctuary.html` .. `Scroll_11_EPILOGUE_Sanctuary.html`

### Live Deployment on Netlify
Connected to `Hero-Kai-Pythonia-Adventures` and published at `https://kaipy.netlify.app/`:
- Storybook Home: `https://kaipy.netlify.app/`
- Learning Hub: `https://kaipy.netlify.app/hub.html`
- Webtoon Comic: `https://kaipy.netlify.app/comic.html`
- Interactive Sanctuaries: `https://kaipy.netlify.app/sanctuaries/Scroll_01_VOICE_Sanctuary.html` .. `Scroll_11_EPILOGUE_Sanctuary.html`

### Releases & Packaging
- Tagged releases and downloadable static bundles follow [Keep a Changelog](CHANGELOG.md) and are published at https://github.com/avescheong/Hero-Kai-Pythonia-Adventures/releases.

---

## License

This project is released under the [MIT License](LICENSE) — `Copyright (c) 2026 Cheong Hon Loong`.
