# Changelog

All notable changes to **Hero Kai · Pythonia: The Eleven Spells of Kindness** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0] - 2026-11-29

### Added
- **Bilingual Story Trailer (`Watch Story Trailer` / `觀看故事預告片`, Option A)** on `index.html`:
  - Desktop bottom-right floating glassmorphic trailer mini-card (`.kc-hero-hook`) and mobile/tablet CTA pill (`.kc-btn-trailer-mobile`).
  - Dedicated `#act-briefing` theater section between Act I and Act II, plus `#kc-cinema-modal` bilingual theater lightbox (`css/08-intro-briefing.css`, `js/modules/intro-briefing.js`).
  - Web-optimized `+faststart` `1080p` H.264/AAC MP4 trailers (`EN` 2:36 and `繁體中文` 2:27) and `1280×720` WebP poster thumbnails in `assets/introvideo/`.
  - Race-free automatic BGM pause/resume media ducking in `js/modules/music-engine.js` and full bilingual UI copy in `js/core/i18n.js`.
- **Vol. 2 Webtoon Manga (`EP13`–`EP19`) & Living Biome Hyperframe** on `comic.html`:
  - Expanded Webtoon Reader from 13 to **20 bilingual episodes (`EP00`–`EP19`, Vol. 1 & Vol. 2)** with 20 interactive Spell-Portals (`20 Seals` Passport) and Vol. 2 cover showcase.
  - Added comic-only **Living Biome Hyperframe & Realm Companion Stage** (`css/07-comic-hyperframe.css`, `js/modules/hyperframe-stage.module.js`) with dual-buffered biome cross-fades, peripheral particles, parallax arches, desktop Realm Companion Rail, and `Living | Subtle | Off` comfort toggles.
- **MIT License (`LICENSE`), Netlify Redirects (`_redirects`), and `CHANGELOG.md`** for clean `v3.0.0` portable packaging.

### Changed
- **Storybook `v5.3` Art Refresh (`index.html`, `chapters/`)**: Updated all 52 desktop (`1280×720`) and 52 mobile (`768×1376`) storybook scenes, 6 Act II realm cards, Act I/IV scrub media, and cast portraits.
- **Unified Learning Hub (`hub.html`) & 12 Lesson Sanctuaries (`sanctuaries/`)**: Upgraded character cards to `4:5` portraits, shared *Spinning in Three* ambient music with automatic Story Cinema pause, and unified cross-links across Storybook, Learning Hub, and Webtoon Comic.
- **Documentation (`README.md`)**: Updated architecture tree, Vol. 1 & Vol. 2 comic episode count, Story Trailer integration notes, and MIT License section.
