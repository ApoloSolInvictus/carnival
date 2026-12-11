export const MAX_VOICE_DURATION_SECONDS = 120;
export const MAX_VOICE_SIZE_BYTES = 5 * 1024 * 1024;

const allowedVoiceTypes = new Set(["audio/webm", "audio/mp4", "audio/ogg"]);
const allowedMusicHosts = new Map([
  ["open.spotify.com", "Spotify"],
  ["music.apple.com", "Apple Music"],
  ["music.youtube.com", "YouTube Music"],
  ["www.youtube.com", "YouTube"],
  ["youtube.com", "YouTube"],
  ["youtu.be", "YouTube"],
  ["www.deezer.com", "Deezer"],
  ["deezer.com", "Deezer"],
  ["tidal.com", "Tidal"],
  ["www.tidal.com", "Tidal"],
  ["soundcloud.com", "SoundCloud"],
  ["www.soundcloud.com", "SoundCloud"],
]);

export function validateVoicePayload({ mimeType, sizeBytes, durationSeconds }) {
  const normalizedType = String(mimeType ?? "").split(";")[0].trim().toLowerCase();
  if (!allowedVoiceTypes.has(normalizedType)) return "unsupported-type";
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_VOICE_SIZE_BYTES) return "invalid-size";
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0 || durationSeconds > MAX_VOICE_DURATION_SECONDS) return "invalid-duration";
  return null;
}

export function validateMusicLink(input) {
  try {
    const url = new URL(String(input));
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password || (url.port && url.port !== "443")) {
      return { ok: false, reason: "unsafe-url" };
    }
    const service = allowedMusicHosts.get(host);
    if (!service) return { ok: false, reason: "unsupported-service" };
    url.hash = "";
    return { ok: true, url: url.toString(), service };
  } catch {
    return { ok: false, reason: "invalid-url" };
  }
}
