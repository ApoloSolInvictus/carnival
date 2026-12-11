import test from "node:test";
import assert from "node:assert/strict";
import {
  canAccessPrivateMedia,
  canMessageConversation,
  canUsePremiumFeature,
  consumeRevealOnce,
  detectContactShareRisk,
  isRevealExpired,
  isRevealInfrastructureReady,
} from "../lib/security-policy.mjs";
import {
  validateMusicLink,
  validateVoicePayload,
  MAX_VOICE_DURATION_SECONDS,
  MAX_VOICE_SIZE_BYTES,
} from "../lib/media-policy.mjs";
import { createMaskProposals } from "../lib/mask-proposals.mjs";

test("voice payload validation rejects unknown formats, oversize files and long clips", () => {
  assert.equal(validateVoicePayload({ mimeType: "audio/webm;codecs=opus", sizeBytes: 1_000, durationSeconds: 30 }), null);
  assert.equal(validateVoicePayload({ mimeType: "image/png", sizeBytes: 1_000, durationSeconds: 30 }), "unsupported-type");
  assert.equal(validateVoicePayload({ mimeType: "audio/ogg", sizeBytes: MAX_VOICE_SIZE_BYTES + 1, durationSeconds: 30 }), "invalid-size");
  assert.equal(validateVoicePayload({ mimeType: "audio/mp4", sizeBytes: 1_000, durationSeconds: MAX_VOICE_DURATION_SECONDS + 1 }), "invalid-duration");
});

test("Mask Atelier returns three distinct Venetian proposals from local presets", () => {
  const proposals = createMaskProposals({ theme: "ink", style: "colombina", material: "gold-leaf", ornament: "filigree", symbol: "star" });
  assert.equal(proposals.length, 3);
  assert.equal(new Set(proposals.map((design) => Object.values(design).join(":"))).size, 3);
});

test("music links allow approved HTTPS services and reject deceptive hosts", () => {
  assert.equal(validateMusicLink("https://open.spotify.com/track/abc").ok, true);
  assert.equal(validateMusicLink("javascript:alert(1)").ok, false);
  assert.equal(validateMusicLink("https://open.spotify.com.evil.example/track/abc").ok, false);
  assert.equal(validateMusicLink("https://user:pass@music.apple.com/album/abc").ok, false);
});

test("private media and conversation access require participation, mutual connection and no block", () => {
  const base = { actorId: "a", participantIds: ["a", "b"] };
  assert.equal(canAccessPrivateMedia(base), true);
  assert.equal(canAccessPrivateMedia({ ...base, actorId: "outsider" }), false);
  assert.equal(canAccessPrivateMedia({ ...base, blockedUserIds: ["b"] }), false);
  assert.equal(canMessageConversation({ ...base, mutuallyConnected: false }), false);
  assert.equal(canMessageConversation({ ...base, mutuallyConnected: true }), true);
});

test("Live Reveal stays disabled without every required server capability", async () => {
  assert.equal(isRevealInfrastructureReady(), false);
  assert.equal(isRevealInfrastructureReady({ authenticatedSession: true, privateStorage: true, atomicConsume: true, expiryCleanup: true }), false);
  assert.equal(isRevealInfrastructureReady({ authenticatedSession: true, privateStorage: true, atomicConsume: true, expiryCleanup: true, excludedFromBackups: true }), true);
  assert.deepEqual(await consumeRevealOnce(null, { revealId: "r1", viewerId: "b" }), { status: "disabled" });
});

test("reveal expiry is enforced and an atomic store can return the payload only once", async () => {
  const now = Date.parse("2026-12-11T12:00:00Z");
  assert.equal(isRevealExpired(now + 1, now), false);
  assert.equal(isRevealExpired(now, now), true);

  const records = new Map([["r1", { recipient: "b", expiresAt: now + 60_000, payload: "private-object" }]]);
  const store = {
    async consumeAtomically({ revealId, viewerId, now: requestTime }) {
      const record = records.get(revealId);
      if (!record || record.recipient !== viewerId || isRevealExpired(record.expiresAt, requestTime)) return null;
      records.delete(revealId);
      return record.payload;
    },
  };
  const claims = await Promise.all([
    consumeRevealOnce(store, { revealId: "r1", viewerId: "b", now }),
    consumeRevealOnce(store, { revealId: "r1", viewerId: "b", now }),
  ]);
  assert.equal(claims.filter((claim) => claim.status === "consumed").length, 1);
  assert.equal(claims.filter((claim) => claim.status === "unavailable").length, 1);
});

test("Premium policy accepts only a server-verified active entitlement", () => {
  assert.equal(canUsePremiumFeature({ plan: "premium", status: "active", features: ["mask-generation"] }, "mask-generation"), false);
  assert.equal(canUsePremiumFeature({ verifiedByServer: true, plan: "free", status: "active", features: ["mask-generation"] }, "mask-generation"), false);
  assert.equal(canUsePremiumFeature({ verifiedByServer: true, plan: "premium", status: "active", features: ["mask-generation"] }, "mask-generation"), true);
});

test("contact-sharing review catches obfuscated phone, email and external handles without blocking ordinary text", () => {
  assert.equal(detectContactShareRisk("Lláma𝗆e al ５５５.１２３.４５６７"), "review");
  assert.equal(detectContactShareRisk("ana (at) ejemplo (dot) com"), "review");
  assert.equal(detectContactShareRisk("Hablemos por Telegram"), "review");
  assert.equal(detectContactShareRisk("Me gusta la música y aprender otros idiomas"), "none");
});
