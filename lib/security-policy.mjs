export function canAccessPrivateMedia({ actorId, participantIds, blockedUserIds = [] }) {
  if (!actorId || !Array.isArray(participantIds) || !participantIds.includes(actorId)) return false;
  return !blockedUserIds.some((blockedId) => blockedId !== actorId && participantIds.includes(blockedId));
}

export function canMessageConversation({ actorId, participantIds, mutuallyConnected, blockedUserIds = [] }) {
  return mutuallyConnected === true && canAccessPrivateMedia({ actorId, participantIds, blockedUserIds });
}

export function canUsePremiumFeature(serverEntitlement, feature) {
  return serverEntitlement?.verifiedByServer === true
    && serverEntitlement?.status === "active"
    && serverEntitlement?.plan === "premium"
    && Array.isArray(serverEntitlement?.features)
    && serverEntitlement.features.includes(feature);
}

export function isRevealInfrastructureReady(capabilities = {}) {
  return ["authenticatedSession", "privateStorage", "atomicConsume", "expiryCleanup", "excludedFromBackups"]
    .every((capability) => capabilities[capability] === true);
}

export async function consumeRevealOnce(store, { revealId, viewerId, now = Date.now() }) {
  if (!store || typeof store.consumeAtomically !== "function" || !revealId || !viewerId) {
    return { status: "disabled" };
  }
  const payload = await store.consumeAtomically({ revealId, viewerId, now });
  return payload ? { status: "consumed", payload } : { status: "unavailable" };
}

export function isRevealExpired(expiresAt, now = Date.now()) {
  const expiry = typeof expiresAt === "number" ? expiresAt : Date.parse(expiresAt);
  return !Number.isFinite(expiry) || expiry <= now;
}

const unicodeDigitBlocks = [0x30, 0x660, 0x6f0, 0x7c0, 0x966, 0x9e6, 0xa66, 0xae6, 0xb66, 0xbe6, 0xc66, 0xce6, 0xd66, 0xde6, 0xe50, 0xed0, 0xf20, 0xff10];
const writtenDigits = new Map([
  ["zero", "0"], ["one", "1"], ["two", "2"], ["three", "3"], ["four", "4"], ["five", "5"], ["six", "6"], ["seven", "7"], ["eight", "8"], ["nine", "9"],
  ["cero", "0"], ["uno", "1"], ["una", "1"], ["dos", "2"], ["tres", "3"], ["cuatro", "4"], ["cinco", "5"], ["seis", "6"], ["siete", "7"], ["ocho", "8"], ["nueve", "9"],
  ["zero", "0"], ["uno", "1"], ["due", "2"], ["tre", "3"], ["quattro", "4"], ["cinque", "5"], ["sei", "6"], ["sette", "7"], ["otto", "8"], ["nove", "9"],
]);

function asciiDigits(value) {
  return Array.from(value, (character) => {
    const codePoint = character.codePointAt(0);
    for (const start of unicodeDigitBlocks) {
      if (codePoint >= start && codePoint < start + 10) return String(codePoint - start);
    }
    return character;
  }).join("");
}

export function detectContactShareRisk(message) {
  const normalized = asciiDigits(String(message ?? "").normalize("NFKC").toLowerCase())
    .replace(/[\u200b-\u200f\u2060\ufeff]/g, "")
    .replace(/\s*(?:\[at\]|\(at\)|\barroba\b|\bat\b)\s*/g, "@")
    .replace(/\s*(?:\[dot\]|\(dot\)|\bpunto\b|\bdot\b)\s*/g, ".");

  const emailLike = /[\p{L}\p{N}._%+-]+\s*@\s*[\p{L}\p{N}.-]+\s*\.\s*[\p{L}]{2,}/u.test(normalized);
  if (emailLike) return "review";

  const digitWords = normalized.replace(/\b[\p{L}]+\b/gu, (word) => writtenDigits.get(word) ?? word);
  const numberLike = /(?:^|[^\p{L}\p{N}])\+?(?:\d[\s().-]*){8,15}(?:$|[^\p{L}\p{N}])/u.test(digitWords);
  const externalContact = /\b(?:whatsapp|telegram|signal|wechat|snapchat|instagram|discord)\b|\b(?:wa\.me|t\.me|discord\.gg)\b/u.test(normalized);
  return numberLike || externalContact ? "review" : "none";
}
