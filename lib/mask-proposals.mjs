export function createMaskProposals(preferences) {
  const candidates = [
    { ...preferences, style: preferences.style, material: preferences.material, ornament: "filigree", symbol: "star" },
    { ...preferences, style: "bauta", material: "velvet", ornament: "feather", symbol: "moon" },
    { ...preferences, style: "volto", material: "porcelain", ornament: "rosette", symbol: "lion" },
    { ...preferences, style: "colombina", material: "gold-leaf", ornament: "rosette", symbol: "moon" },
    { ...preferences, style: "bauta", material: "porcelain", ornament: "filigree", symbol: "lion" },
    { ...preferences, style: "volto", material: "velvet", ornament: "feather", symbol: "star" },
  ];
  const unique = new Map();
  for (const design of candidates) {
    const signature = [design.theme, design.style, design.material, design.ornament, design.symbol].join(":");
    if (!unique.has(signature)) unique.set(signature, design);
  }
  return [...unique.values()].slice(0, 3);
}
