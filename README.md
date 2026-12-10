# Telugu Audio Only Streaming Repository

This repository is configured strictly for **Telugu (`te`) audio only** across **CloudStream**, **Nuvio**, and **Stremio** addon catalogues.

> **Note:** Providers like `Kisskh`, `Dahmermovies`, and `Vidlink` are **not** in this repository. If they appear in Nuvio, remove or disable the other plugin repositories in **Nuvio → Settings → Media → Plugins**.

## Folder Structure

- `cloudstream/repo.json` — CloudStream repository entry point (`Telugu Audio Only Repo`)
- `cloudstream/plugins.json` — **32** Telugu-configured CloudStream plugins (`"language": "te"`)
- `nuvio/manifest.json` — **22** Nuvio scrapers configured strictly for `"te"` (`defaultLanguage: "te"`, `preferredLanguages: ["te"]`, `contentLanguage: ["te"]`)
- `nuvio/providers/*.js` — Self-contained Nuvio scraper scripts
- `stremio/manifest.json` — Installable Stremio / Nuvio catalog addon manifest (`Telugu Audio Only Hub`)
- `stremio-addons.json` — Stremio & Nuvio catalog/stream addon URLs configured for Telugu (`te`) only

---

## Setup

### 1. CloudStream (Telugu Audio Only)
1. Open **CloudStream → Settings → Extensions → Add repository** and paste:
   `https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/cloudstream/repo.json`
2. Open **Settings → Player → Preferred audio language** and set it to **Telugu (`te`)**.

### 2. Nuvio Plugins (Telugu Audio Only)
1. Open **Nuvio → Settings → Media → Plugins → Add Repository** and paste:
   `https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/nuvio/manifest.json`
2. Remove/disable any other non-Telugu plugin repositories if you do not want `Kisskh`, `Dahmermovies`, `Vidlink`, etc. to appear.
3. In **Nuvio Player Settings**, set **Default Audio Language** to **Telugu (`te`)**.

### 3. Nuvio & Stremio Addons (Telugu Audio Only)
1. Open **Nuvio → Settings → Media → Addons → Install Addon** (or Stremio → Addons) and paste:
   - **Telugu Audio Only Hub (This Repo):** `https://raw.githubusercontent.com/241fa18462-Tarun/telugu-audio-streaming/main/stremio/manifest.json`
   - **IndiaStreams:** `https://indiastreams.rdata.in/manifest.json`
   - **AIOStreams (ElfHosted):** `https://aiostreams.elfhosted.com/manifest.json` (configure at `https://aiostreams.elfhosted.com/configure`)
   - **Torrentio:** `https://torrentio.strem.fun/language=telugu|qualityfilter=1080p,720p,480p|sizefilter=15/manifest.json` (configure at `https://torrentio.strem.fun/configure`)
   - **MediaFusion (ElfHosted):** `https://mediafusion.elfhosted.com/manifest.json`
   - **Comet (ElfHosted):** `https://comet.elfhosted.com/manifest.json`
   - **WebStreamr:** `https://webstreamr.hayd.uk/manifest.json`
2. In **AIOStreams / Torrentio / Comet**, set **Language** to **Telugu (`te`) only**.
