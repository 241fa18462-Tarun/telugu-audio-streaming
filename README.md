<div align="center">

<!-- Animated Wave Header -->
<img src="https://vercel.app" width="100%" />

<!-- Animated Typing SVG -->
<p align="center">
  <img src="https://demolab.com" alt="Typing SVG" />
</p>

<!-- Status Badges -->
<p align="center">
  <img src="https://shields.io" />
  <img src="https://shields.io" />
  <img src="https://shields.io" />
  <img src="https://shields.io" />
</p>

</div>

---

## 🚀 Overview

A pre-configured, **Telugu-only (`te`)** streaming setup for **Nuvio** and **Stremio**. It combines a unified 21-scraper Nuvio plugin repository with curated Indian OTT catalogs and language-filtered stream addons to prioritize Telugu audio tracks and dubbed releases.

---

## 🧩 1. Nuvio Plugin Repository

Navigate to **Nuvio → Settings → Media → Plugins** and paste this single repository URL:

```text
https://githubusercontent.com
```

### Included Telugu-Filtered Scrapers (21 Total)

| Category | Providers | Supported Types |
| :--- | :--- | :--- |
| **Regional & Indian OTT** | `CNCVerse`, `Nuvibox`, `Einthusan`, `MalluMV`, `MoviesDrive` | Movies, TV |
| **Direct & Multi-Host** | `4KHDHub`, `MoviesMod`, `WebStreamr`, `Castle`, `MovieBox`, `MovieBlast`, `NetMirror`, `StreamFlix`, `AllMovieLand`, `DooFlix`, `CinemaCity` | Movies, TV |
| **Debrid & Torrent** | `Torrentio`, `Comet`, `Peerflix` | Movies, TV |
| **Telugu & Multi-Audio Anime** | `LS2AllAnimes`, `AnimeSalt` | Anime, Movies, TV |

---

## 📦 2. Addons Setup (Install in Order)

Navigate to **Nuvio → Settings → Media → Addons** (or Stremio Addons) and install the manifests in the exact order below for clean catalog sorting and stream priority:

### 1️⃣ IndiaStreams (Indian OTT Catalogs)
Trending movies and series across Netflix, Prime Video, JioHotstar, SonyLIV, and ZEE5 in India.
```text
https://rdata.in
```

### 2️⃣ TFI Movies (Telugu & Dubbed Catalogs)
Daily-updated Telugu releases, decade blockbusters, YouTube classics, and South/English/Hindi titles dubbed in Telugu.
```text
https://vercel.app
```

### 3️⃣ CNCVerse Bridge (Streams + Regional Catalogs)
Cloudstream bridge featuring regional catalogs (including Moviezwap Telugu/Tamil) and direct streams.
```text
https://dpdns.org
```

### 4️⃣ Torrentio (Telugu Filtered)
Pre-configured for Telugu streams (`1080p`, `720p`, `480p`) with a 15 GB size cap.
```text
https://strem.fun|qualityfilter=1080p,720p,480p|sizefilter=15/manifest.json
```

### 5️⃣ Nuvibox (Telugu Only)
Direct HTTP movies and series streams filtered specifically for Telugu audio.
```text
https://workers.dev|langs=telugu|sort=quality_desc/manifest.json
```

### 6️⃣ Comet (Telugu Only)
Fast torrent/debrid search restricted to Telugu (`te`) audio tracks.
```text
https://elfhosted.com
```

### 7️⃣ WebStreamrMBG (Multi-Language HTTP)
Direct HTTP scraper supporting multi-audio sources (`4KHDHub`, `HDHub4u`, `MovieBox`, `VidSrc`, etc.).
```text
https://baby-beamup.club
```

### 8️⃣ Peerflix
Cached torrent and multi-language stream fallback for movies and series.
```text
https://peerflix.mov
```

### 9️⃣ AIOMetadata (`te-IN`)
Metadata provider configured for Telugu (`te-IN`) across TMDB, TVDB, IMDb, and MyAnimeList.
```text
https://elfhosted.com
```

---

## ⚙️ 3. Recommended App Settings

1. **Default Audio Language:** Set to **Telugu (`te`)** in player/playback settings.
2. **Clean Home Screen Catalogs:**
   - Open **Nuvio Catalog Addon** and **AIOMetadata** settings.
   - Disable extra Home Page rows (`Spotlight`, `Discovery`, `Networks`, `Genres`, `Moods & Vibes`, `Based On`, `Film Collection`, `Actors`, `Legendary Directors`, `By Decade`, `Anime`, `Awards`, `International Cinema`, `Documentaries`, `Reality TV`, `Independent & Festival Picks`, `TMDB Trending - Series`, `TMDB Airing Today - Series`, `TVmaze Daily Schedule - Series`).
   - Keep **IndiaStreams** and **TFI Movies** active so your home screen highlights Telugu and Indian OTT releases.

---

<div align="center">

### ⭐ Support & Updates

If this configuration helps your streaming setup, consider giving the repository a **Star** and following for future scraper updates!

<a href="https://github.com">
  <img src="https://shields.io" alt="GitHub Stars" />
</a>
<a href="https://github.com">
  <img src="https://shields.io" alt="Follow Tarun" />
</a>

<img src="https://vercel.app" width="100%" />

</div>
