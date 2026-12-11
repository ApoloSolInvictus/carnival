import type { MaskTheme } from "@/lib/demo-data";

export type VenetianMaskStyle = "colombina" | "bauta" | "volto";
export type VenetianMaterial = "porcelain" | "velvet" | "gold-leaf";
export type VenetianOrnament = "filigree" | "feather" | "rosette";
export type VenetianSymbol = "star" | "moon" | "lion";

export type VenetianMaskDesign = {
  theme: MaskTheme;
  style: VenetianMaskStyle;
  material: VenetianMaterial;
  ornament: VenetianOrnament;
  symbol: VenetianSymbol;
};

export type MaskVersion = {
  id: string;
  createdAt: string;
  design: VenetianMaskDesign;
};

export const maskThemes: MaskTheme[] = ["sage", "violet", "sand", "blue", "rose", "ink"];
export const maskStyles: VenetianMaskStyle[] = ["colombina", "bauta", "volto"];
export const maskMaterials: VenetianMaterial[] = ["porcelain", "velvet", "gold-leaf"];
export const maskOrnaments: VenetianOrnament[] = ["filigree", "feather", "rosette"];
export const maskSymbols: VenetianSymbol[] = ["star", "moon", "lion"];

export const defaultMaskDesign: VenetianMaskDesign = {
  theme: "ink",
  style: "colombina",
  material: "gold-leaf",
  ornament: "filigree",
  symbol: "star",
};

const designsByTheme: Record<MaskTheme, VenetianMaskDesign> = {
  sage: { theme: "sage", style: "colombina", material: "gold-leaf", ornament: "filigree", symbol: "star" },
  violet: { theme: "violet", style: "bauta", material: "velvet", ornament: "feather", symbol: "moon" },
  sand: { theme: "sand", style: "volto", material: "porcelain", ornament: "rosette", symbol: "lion" },
  blue: { theme: "blue", style: "colombina", material: "porcelain", ornament: "feather", symbol: "moon" },
  rose: { theme: "rose", style: "bauta", material: "gold-leaf", ornament: "rosette", symbol: "star" },
  ink: defaultMaskDesign,
};

export function maskDesignForTheme(theme: MaskTheme): VenetianMaskDesign {
  return { ...designsByTheme[theme] };
}

export const maskHistoryStorageKey = "carnival-mask-history-v1";
export const maskDesignStorageKey = "carnival-mask-design-v1";

export function isVenetianMaskDesign(value: unknown): value is VenetianMaskDesign {
  if (!value || typeof value !== "object") return false;
  const design = value as Record<string, unknown>;
  return maskThemes.includes(design.theme as MaskTheme)
    && maskStyles.includes(design.style as VenetianMaskStyle)
    && maskMaterials.includes(design.material as VenetianMaterial)
    && maskOrnaments.includes(design.ornament as VenetianOrnament)
    && maskSymbols.includes(design.symbol as VenetianSymbol);
}

export function readMaskHistory(value: string | null): MaskVersion[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is MaskVersion => {
      if (!item || typeof item !== "object") return false;
      const version = item as Record<string, unknown>;
      return typeof version.id === "string" && typeof version.createdAt === "string" && Number.isFinite(Date.parse(version.createdAt)) && isVenetianMaskDesign(version.design);
    }).slice(0, 12);
  } catch {
    return [];
  }
}
