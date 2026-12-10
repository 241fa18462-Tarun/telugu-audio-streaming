# Telugu #1 & Multi-Audio Dubbed Streaming Repository

This repository is configured so **Telugu (`te`) audio is always Preference #1**, while keeping **all multi-language / dual-audio dubbed movies, web series, and anime** available across **CloudStream**, **Nuvio**, and **Stremio** addon catalogues.

## Folder Structure

- `cloudstream/repo.json` — CloudStream repository entry point
- `cloudstream/plugins.json` — **33** curated Telugu & multi-audio CloudStream plugins (from Phisher98 & CNCVerse)
- `nuvio/manifest.json` — **28** curated Nuvio scrapers with `"te"` set as #1 in `contentLanguage` (`defaultLanguage: "te"`, `preferredLanguages: ["te", "hi", "ta", "ml", "kn", "en", "ja"]`)
- `nuvio/providers/*.js` — Self-contained Nuvio scraper scripts
- `stremio-addons.json` — Stremio & Nuvio catalog/stream addon configuration with Telugu-first + Multi-Audio sorting rules

---

## Step-by-Step Setup

### 1. Host on GitHub
1. Create a public GitHub repository (e.g. `telugu-stream-repo`) and upload `cloudstream/`, `nuvio/`, and `stremio-addons.json` to `main`.
2. In `cloudstream/repo.json`, the `pluginLists` URL is already configured for your repository:
   ```json
   "pluginLists": [
     "https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/cloudstream/plugins.json"
   ]
   ```

### 2. CloudStream (Telugu #1 + All Multi-Audio Dubbed Catalogues)
1. Open **CloudStream → Settings → Extensions → Add repository** and paste:
   `https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/cloudstream/repo.json`
2. Open **Settings → Player → Preferred audio language** and set it to **Telugu (`te`)**.
   - Any multi-audio `.mkv` or `.m3u8` stream (from `MoviesDrive`, `FourKHDHub`, `UHDmoviesProvider`, `CNC Verse`, `CastleTvProvider`, `MultiMoviesProvider`, `StreamPlay`, `TorraStream`) will auto-select **Telugu** when present, and still let you switch between Hindi/Tamil/English/Japanese tracks in the player.
3. For **Telugu-dubbed & multi-audio anime**, use `XonProvider`, `ToonHub`, `Toonstream`, `StreamFlixProvider`, `AnimeDekhoProvider`, `Animedubhindi`, and `Anizone`.

### 3. Nuvio (Telugu #1 + Multi-Audio Scrapers)
1. Open **Nuvio → Settings → Plugins / Repositories → Add Repository** and paste:
   `https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/nuvio/manifest.json`
2. All 28 scrapers in `nuvio/manifest.json` already have `"te"` ranked #1 in `contentLanguage` while keeping `hi`, `ta`, `ml`, `kn`, `en`, and `ja` enabled.
3. In **Nuvio Player Settings**, set **Default Audio Language** to **Telugu (`te`)**.

### 4. Stremio & Nuvio Catalogues (AIOStreams Telugu #1 Priority)
1. Install catalog addons:
   - **IndiaStreams:** `https://indiastreams.rdata.in/manifest.json`
   - **Stremio South Indian Movies:** `https://github.com/gauthumj/Stremio-South-Indian-Movies-Addon`
2. Configure **AIOStreams** (`https://elfhosted.com`) wrapping **Torrentio**, **MediaFusion**, **Comet**, and **WebStreamr**:
   - Set **Preferred Languages** order to: `Telugu` → `Multi-Audio / Dual-Audio` → `Hindi` → `Tamil` → `English` → `Japanese`.
   - Do **not** hard-exclude non-Telugu streams if you want all dubbed/multi-audio catalogues to appear—use **Sort by Language Priority** so **Telugu audio streams always appear at the top (#1)** while multi-language dubbed streams remain available right below them.
