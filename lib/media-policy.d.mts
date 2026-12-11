export const MAX_VOICE_DURATION_SECONDS: number;
export const MAX_VOICE_SIZE_BYTES: number;
export type VoiceValidationError = "unsupported-type" | "invalid-size" | "invalid-duration" | null;
export function validateVoicePayload(input: { mimeType: string; sizeBytes: number; durationSeconds: number }): VoiceValidationError;
export type MusicLinkResult = { ok: true; url: string; service: string } | { ok: false; reason: "unsafe-url" | "unsupported-service" | "invalid-url" };
export function validateMusicLink(input: string): MusicLinkResult;
