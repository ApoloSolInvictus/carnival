export function canAccessPrivateMedia(input: { actorId?: string; participantIds?: string[]; blockedUserIds?: string[] }): boolean;
export function canMessageConversation(input: { actorId?: string; participantIds?: string[]; mutuallyConnected: boolean; blockedUserIds?: string[] }): boolean;
export function canUsePremiumFeature(serverEntitlement: { verifiedByServer?: boolean; status?: string; plan?: string; features?: string[] } | null | undefined, feature: string): boolean;
export function isRevealInfrastructureReady(capabilities?: Record<string, boolean>): boolean;
export function consumeRevealOnce(store: { consumeAtomically: (input: { revealId: string; viewerId: string; now: number }) => Promise<unknown> } | null | undefined, input: { revealId: string; viewerId: string; now?: number }): Promise<{ status: "disabled" | "unavailable" } | { status: "consumed"; payload: unknown }>;
export function isRevealExpired(expiresAt: string | number, now?: number): boolean;
export function detectContactShareRisk(message: string): "review" | "none";
