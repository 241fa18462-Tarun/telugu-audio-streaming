<div align="center">

<!-- Animated Wave Header -->
<img src="https://vercel.app" width="100%" />

<!-- Animated Typing SVG -->
<p align="center">
  <img src="https://demolab.com" alt="Typing SVG" />
</p>

<!-- Status Badges -->
<p align="center">
  <img src="https://shields.io" alt="Language Telugu" />
  <img src="https://shields.io" alt="21 Scrapers" />
  <img src="https://shields.io" alt="9 Addons" />
  <img src="https://shields.io" alt="Nuvio and Stremio" />
</p>

</div>

---

## 🚀 Overview

A complete, ready-to-paste **Telugu-only (`te`)** streaming setup for **Nuvio** (and compatible Stremio setups). It combines a unified 21-scraper Nuvio plugin repository with curated Indian OTT catalogs and language-filtered stream addons so Telugu audio tracks and dubbed releases always appear first.

---

## 🧩 1. Plugin Repository (`Nuvio → Settings → Media → Plugins`)

Paste this **single repository URL** to load all **21 Telugu-filtered scrapers** at once:

```text
https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/nuvio/manifest.json
```

### Included Scrapers (21 Total)

| Category | Providers | Supported Types |
| :--- | :--- | :--- |
| **Regional & Indian OTT** | `CNCVerse`, `Nuvibox`, `Einthusan`, `MalluMV`, `MoviesDrive` | Movies, TV |
| **Direct & Multi-Host** | `4KHDHub`, `MoviesMod`, `WebStreamr`, `Castle`, `MovieBox`, `MovieBlast`, `NetMirror`, `StreamFlix`, `AllMovieLand`, `DooFlix`, `CinemaCity` | Movies, TV |
| **Debrid & Torrent** | `Torrentio`, `Comet`, `Peerflix` | Movies, TV |
| **Telugu & Multi-Audio Anime** | `LS2AllAnimes`, `AnimeSalt` | Anime, Movies, TV |

> **Note:** `NetMirror` automatically disables itself on iOS due to platform compatibility restrictions.

---

## 📦 2. Addons Setup (`Nuvio → Settings → Media → Addons`)

Install the following manifests **in the exact order listed below** to keep your home screen catalogs organized and prioritize Telugu streams:

### 1️⃣ Streaming Services Catalog (IndiaStreams)
Trending movies and series across Netflix, Prime Video, JioHotstar, SonyLIV, and ZEE5 in India.
```text
https://indiastreams.rdata.in/manifest.json
```

### 2️⃣ TFI Movies (Telugu & Telugu-Dubbed Catalogs)
Daily-updated Telugu releases, decade blockbusters (pre-1990s to 2020s), YouTube classics, and South/English/Hindi titles dubbed in Telugu.
```text
https://tfi-movies.vercel.app/te,south,en,hi,te-tv,south-tv,en-tv,hi-tv,bb-2020s,bb-2010s,bb-2000s,bb-90s,bb-old,yt/manifest.json
```

### 3️⃣ CNCVerse Bridge (Streams + Regional Catalogs)
Cloudstream bridge featuring regional catalogs (including Moviezwap Telugu/Tamil) and direct streams.
```text
https://cncverse.dpdns.org/u/p_xjoip0qcm5ts/manifest.json
```

### 4️⃣ Torrentio (Telugu Only)
Pre-configured for Telugu streams (`1080p`, `720p`, `480p`) with a `15 GB` size cap.
```text
https://torrentio.strem.fun/language=telugu|qualityfilter=1080p,720p,480p|sizefilter=15/manifest.json
```

### 5️⃣ Nuvibox (Telugu Only)
Direct HTTP movies and series streams filtered specifically for Telugu audio, sorted by highest quality.
```text
https://m.nuvibox.workers.dev/c/qualities=1080p,2160p,360p,480p,720p|langs=telugu|sort=quality_desc/manifest.json
```

### 6️⃣ Comet (Telugu Only)
Fast torrent/debrid search restricted strictly to Telugu (`te`) audio tracks with unknown languages removed.
```text
https://comet.elfhosted.com/eyJtYXhSZXN1bHRzUGVyUmVzb2x1dGlvbiI6MCwibWF4U2l6ZSI6MTA3Mzc0MTgyNDAsImNhY2hlZE9ubHkiOmZhbHNlLCJzb3J0Q2FjaGVkVW5jYWNoZWRUb2dldGhlciI6ZmFsc2UsInJlbW92ZVRyYXNoIjp0cnVlLCJyZXN1bHRGb3JtYXQiOlsiYWxsIl0sImRlYnJpZFNlcnZpY2VzIjpbXSwiZW5hYmxlVG9ycmVudCI6ZmFsc2UsImRlZHVwbGljYXRlU3RyZWFtcyI6ZmFsc2UsInNjcmFwZURlYnJpZEFjY291bnRUb3JyZW50cyI6ZmFsc2UsImRlYnJpZFN0cmVhbVByb3h5UGFzc3dvcmQiOiIiLCJsYW5ndWFnZXMiOnsicmVxdWlyZWQiOlsidGUiXSwiYWxsb3dlZCI6WyJ0ZSJdLCJleGNsdWRlIjpbInRlIl0sInByZWZlcnJlZCI6WyJ0ZSJdfSwicmVzb2x1dGlvbnMiOnsicjIxNjBwIjpmYWxzZSwicjE0NDBwIjpmYWxzZSwicjU3NnAiOmZhbHNlLCJyMzYwcCI6ZmFsc2UsInIyNDBwIjpmYWxzZSwidW5rbm93biI6ZmFsc2V9LCJvcHRpb25zIjp7InJlbW92ZV9yYW5rc191bmRlciI6LTEwMDAwMDAwMDAwLCJhbGxvd19lbmdsaXNoX2luX2xhbmd1YWdlcyI6ZmFsc2UsInJlbW92ZV91bmtub3duX2xhbmd1YWdlcyI6dHJ1ZX19/manifest.json
```

### 7️⃣ WebStreamrMBG (Multi-Language HTTP)
Direct HTTP scraper supporting multi-audio sources (`4KHDHub`, `HDHub4u`, `MovieBox`, `VidSrc`, `VidZee`, `VixSrc`).
```text
https://87d6a6ef6b58-webstreamrmbg.baby-beamup.club/%7B%22multi%22%3A%22on%22%2C%22mediaFlowProxyUrl%22%3A%22%22%2C%22mediaFlowProxyPassword%22%3A%22%22%7D/manifest.json
```

### 8️⃣ Peerflix
Cached torrent and multi-language stream fallback for movies and series.
```text
https://addon.peerflix.mov/enc_BHyzXEPq-2lw-LZHsLQjYjLaYuO82NIepI-wmBqkqHiQO_WGFDWJErWk542dsGQvIH229foy1KO-eJRgKqbzudTTJ6TNsZGckrBpVePB4ArWGjw91BxYHNMZSjE6WWepTCNAq5CNZWhYsR4hzB6LjJGcnEm8bAHyOAyAa4-NYEkFxSqnxQh4oKI53lWBb9ltpcH7kQvE_7Wo/manifest.json
```

### 9️⃣ AIOMetadata (`te-IN`)
Metadata provider configured for Telugu (`te-IN`) across TMDB, TVDB, IMDb, and MyAnimeList.
```text
https://aiometadata.elfhosted.com/stremio/90891ec1-2abf-416e-95d5-e473a6196cfe/manifest.json
```

---

## ⚙️ 3. Quick App Settings

- **Default Audio Language:** Set to **Telugu (`te`)** in Nuvio playback settings.
- **Clean Home Page Catalogs:** In **Nuvio Catalog Addon** and **AIOMetadata**, disable the extra Home Page rows (`Spotlight`, `Discovery`, `Networks`, `Genres`, `Moods & Vibes`, `Based On`, `Film Collection`, `Actors`, `Legendary Directors`, `By Decade`, `Anime`, `Awards`, `International Cinema`, `Documentaries`, `Reality TV`, `Independent & Festival Picks`, `TMDB Trending - Series`, `TMDB Airing Today - Series`, `TVmaze Daily Schedule - Series`) so only **Streaming Services** and **TFI Movies** appear on your home screen.

---

<div align="center">

### ⭐ Support & Updates

If this setup improves your Telugu streaming experience, consider giving the repository a **Star**!

<a href="https://github.com">
  <img src="https://shields.io" alt="GitHub Stars" />
</a>
<a href="https://github.com">
  <img src="https://shields.io" alt="Follow Tarun" />
</a>

<img src="https://vercel.app" width="100%" />

</div>
