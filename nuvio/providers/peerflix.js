var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try { step(generator.next(value)); } catch (e) { reject(e); }
    };
    var rejected = (value) => {
      try { step(generator.throw(value)); } catch (e) { reject(e); }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
var TMDB_API_KEY = "1865f43a0549ca50d341dd9ab8b29f49";
var ADDON_BASE = "https://addon.peerflix.mov/enc_BHyzXEPq-2lw-LZHsLQjYjLaYuO82NIepI-wmBqkqHiQO_WGFDWJErWk542dsGQvIH229foy1KO-eJRgKqbzudTTJ6TNsZGckrBpVePB4ArWGjw91BxYHNMZSjE6WWepTCNAq5CNZWhYsR4hzB6LjJGcnEm8bAHyOAyAa4-NYEkFxSqnxQh4oKI53lWBb9ltpcH7kQvE_7Wo";
var PROVIDER_NAME = "Peerflix";
var PROVIDER_ID = "peerflix";
var FILTER_TELUGU = true;
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Accept": "application/json"
};
var TRACKERS = [
  "udp://tracker.opentrackr.org:1337/announce",
  "udp://open.stealth.si:80/announce",
  "udp://tracker.torrent.eu.org:451/announce",
  "udp://tracker.bittor.pw:1337/announce"
];
function buildMagnet(infoHash) {
  if (!infoHash) return "";
  var tr = TRACKERS.map(function(t) { return "&tr=" + encodeURIComponent(t); }).join("");
  return "magnet:?xt=urn:btih:" + infoHash + tr;
}
function getStreams(tmdbId, mediaType, season, episode) {
  return __async(this, null, function* () {
    if (mediaType === void 0) mediaType = "movie";
    if (season === void 0) season = null;
    if (episode === void 0) episode = null;
    var isSeries = mediaType === "tv" || mediaType === "series";
    var imdbId = typeof tmdbId === "string" && tmdbId.startsWith("tt") ? tmdbId : null;
    if (!imdbId) {
      try {
        var tmdbUrl = "https://api.tmdb.org/3/" + (isSeries ? "tv" : "movie") + "/" + tmdbId + "?api_key=" + TMDB_API_KEY + "&append_to_response=external_ids";
        var tmdbRes = yield fetch(tmdbUrl).then(function(r) { return r.json(); }).catch(function() { return null; });
        if (tmdbRes) {
          imdbId = (tmdbRes.external_ids && tmdbRes.external_ids.imdb_id) || tmdbRes.imdb_id || tmdbId;
        }
      } catch (e) {}
    }
    if (!imdbId) imdbId = tmdbId;
    var streamType = isSeries ? "series" : "movie";
    var streamId = isSeries ? imdbId + ":" + (season || 1) + ":" + (episode || 1) : imdbId;
    var url = ADDON_BASE + "/stream/" + streamType + "/" + streamId + ".json";
    var data = yield fetch(url, { headers: HEADERS }).then(function(r) { return r.json(); }).catch(function() { return null; });
    if (!data || !Array.isArray(data.streams) || data.streams.length === 0) return [];
    var streams = data.streams;
    if (FILTER_TELUGU) {
      var teOnly = streams.filter(function(s) {
        if (!s) return false;
        var txt = ((s.title || "") + " " + (s.name || "") + " " + (s.description || "")).toUpperCase();
        return txt.includes("TELUGU") || /TEL/.test(txt) || /TE/.test(txt) || txt.includes("తెలుగు");
      });
      streams = teOnly;
    }
    var results = [];
    for (var i = 0; i < Math.min(streams.length, 20); i++) {
      var s = streams[i];
      if (!s) continue;
      var streamUrl = s.url || (s.infoHash ? buildMagnet(s.infoHash) : "");
      if (!streamUrl) continue;
      var titleText = s.title || s.description || s.name || PROVIDER_NAME;
      var upper = titleText.toUpperCase();
      var quality = upper.includes("2160P") || upper.includes("4K") ? "4k" : upper.includes("1080P") ? "1080p" : upper.includes("720P") ? "720p" : "480p";
      results.push({
        name: s.name || PROVIDER_NAME,
        title: titleText,
        description: s.description || titleText,
        quality: quality,
        provider: PROVIDER_ID,
        url: streamUrl,
        headers: (s.behaviorHints && s.behaviorHints.proxyHeaders && s.behaviorHints.proxyHeaders.request) || undefined
      });
    }
    return results;
  });
}
if (typeof module !== "undefined" && module.exports) { module.exports = { getStreams }; }
if (typeof globalThis !== "undefined") { globalThis.getStreams = getStreams; }
if (typeof global !== "undefined") { global.getStreams = getStreams; }
