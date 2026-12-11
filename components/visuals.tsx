import type { ReactNode } from "react";
import type { MaskTheme } from "@/lib/demo-data";
import type { VenetianMaskDesign } from "@/lib/mask-design";

export type IconName =
  | "compass"
  | "users"
  | "message"
  | "waves"
  | "sliders"
  | "settings"
  | "search"
  | "bell"
  | "arrow"
  | "chevron"
  | "plus"
  | "heart"
  | "sparkle"
  | "globe"
  | "shield"
  | "lock"
  | "send"
  | "translate"
  | "check"
  | "menu"
  | "close"
  | "bookmark"
  | "filter"
  | "camera"
  | "more"
  | "smile"
  | "logout"
  | "sun"
  | "mic"
  | "pause"
  | "play";

const glyphs: Record<IconName, ReactNode> = {
  compass: <><circle cx="12" cy="12" r="8.6" /><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z" /></>,
  users: <><path d="M16 20v-1.4a3.4 3.4 0 0 0-3.4-3.4H6.4A3.4 3.4 0 0 0 3 18.6V20" /><circle cx="9.5" cy="7" r="3.4" /><path d="M17 3.8a3.5 3.5 0 0 1 0 6.8M21 20v-1.4a3.4 3.4 0 0 0-2.7-3.3" /></>,
  message: <><path d="M20.5 11.5a7.8 7.8 0 0 1-8 7.5 8.7 8.7 0 0 1-3.5-.7L4 20l1.3-4.2a7.1 7.1 0 0 1-.9-3.4A7.8 7.8 0 0 1 12.5 5h.3a7.7 7.7 0 0 1 7.7 6.5Z" /><path d="M8.5 11.5h.1m3.9 0h.1m3.9 0h.1" /></>,
  waves: <><path d="M3 8c2.4 0 2.4 2 4.8 2s2.4-2 4.8-2 2.4 2 4.8 2 2.4-2 4.8-2M3 14c2.4 0 2.4 2 4.8 2s2.4-2 4.8-2 2.4 2 4.8 2 2.4-2 4.8-2" /><path d="M3 20h18" /></>,
  sliders: <><path d="M4 7h8m4 0h4M4 17h4m4 0h8" /><circle cx="14" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.3 1-1.4 2.4-1.6-.6a7.6 7.6 0 0 1-1.8 1.1l-.3 1.7h-2.8l-.3-1.7a7.6 7.6 0 0 1-1.8-1.1l-1.6.6-1.4-2.4 1.3-1a7.1 7.1 0 0 1 0-2l-1.3-1L7.2 9.6l1.6.6a7.6 7.6 0 0 1 1.8-1.1l.3-1.7h2.8l.3 1.7a7.6 7.6 0 0 1 1.8 1.1l1.6-.6 1.4 2.4-1.3 1a7.1 7.1 0 0 1-.1 2Z" transform="translate(-1 -1) scale(1.08)" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.2 4.2" /></>,
  bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  heart: <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.4Z" />,
  sparkle: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  shield: <><path d="M12 3 20 6v5.5c0 4.5-3.2 7.8-8 9.5-4.8-1.7-8-5-8-9.5V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  lock: <><rect x="4.5" y="10" width="15" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" /></>,
  send: <><path d="m21 3-7.3 18-3.9-7.8L2 9.3 21 3Z" /><path d="M9.8 13.2 15 8" /></>,
  translate: <><path d="M4 5h11M9.5 3v2m3.8 0c-.6 4.1-3.3 7.6-7.3 9.5M6 8c1.1 2.6 3.1 4.7 5.6 6.1M14 21l4-10 4 10m-6.5-3.5h5" /></>,
  check: <path d="m5 12 4.3 4.3L19 6.8" />,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  bookmark: <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />,
  filter: <><path d="M4 6h16M7 12h10m-7 6h4" /><circle cx="8" cy="6" r="1.5" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none" /></>,
  camera: <><path d="M4 7.5h3l1.4-2h7.2l1.4 2h3A1.5 1.5 0 0 1 21.5 9v9a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5Z" /><circle cx="12" cy="13.5" r="3.4" /></>,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  smile: <><circle cx="12" cy="12" r="9" /><path d="M8 14.5s1.3 2.2 4 2.2 4-2.2 4-2.2M9 9h.1m5.8 0h.1" /></>,
  logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8" /></>,
  pause: <><path d="M8 5v14m8-14v14" /></>,
  play: <path d="m8 5 12 7-12 7V5Z" />,
};

export function Icon({
  name,
  size = 18,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyphs[name]}
    </svg>
  );
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`brand-mark${light ? " brand-mark--light" : ""}`}
      viewBox="0 0 44 32"
      fill="none"
    >
      <path
        d="M2.4 10.2C8.2 3.9 14.3 2.6 22 6.1c7.7-3.5 13.8-2.2 19.6 4.1L37 17.8c-2.4 3.7-5 5.5-8.2 5.5-2.4 0-4.6-1.3-6.8-3.8-2.2 2.5-4.4 3.8-6.8 3.8-3.2 0-5.8-1.8-8.2-5.5L2.4 10.2Z"
        fill="currentColor"
      />
      <path d="m8.1 11.8 7.3-1.2-1.6 5.1c-2.7.1-4.6-1.2-5.7-3.9Z" fill="var(--mark-cutout)" />
      <path d="m35.9 11.8-7.3-1.2 1.6 5.1c2.7.1 4.6-1.2 5.7-3.9Z" fill="var(--mark-cutout)" />
      <path d="M19.8 17.7h4.4" stroke="var(--mark-cutout)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function MaskAvatar({
  theme = "sage",
  design,
  size = "regular",
  className = "",
}: {
  theme?: MaskTheme;
  design?: VenetianMaskDesign;
  size?: "small" | "regular" | "large" | "hero";
  className?: string;
}) {
  const activeTheme = design?.theme ?? theme;
  const style = design?.style ?? "colombina";
  const shapes = {
    colombina: "M11 31C19 18 28 13 40 18c12-5 21 0 29 13l-8 11c-3.8 5.2-8 7.8-12.8 7.8-3.3 0-6-1.4-8.2-4.2-2.2 2.8-4.9 4.2-8.2 4.2-4.8 0-9-2.6-12.8-7.8L11 31Z",
    bauta: "M12 24c7-9 17-13 28-10 11-3 21 1 28 10l-5 20c-2 9-7 13-15 15l-8-8-8 8c-8-2-13-6-15-15l-5-20Z",
    volto: "M18 15c7-5 14-7 22-6 8-1 15 1 22 6 6 9 7 22 2 34-4 9-12 16-24 21-12-5-20-12-24-21-5-12-4-25 2-34Z",
  } satisfies Record<NonNullable<VenetianMaskDesign["style"]>, string>;

  return (
    <span className={`mask-avatar mask-avatar--${activeTheme} mask-avatar--${size}${design ? ` mask-avatar--material-${design.material} mask-avatar--style-${design.style} mask-avatar--ornament-${design.ornament}` : ""} ${className}`}>
      <span className="mask-avatar__glow" />
      <svg aria-hidden="true" viewBox="0 0 80 80" className="mask-avatar__art">
        <path className="mask-avatar__silhouette" d={shapes[style]} />
        <path className="mask-avatar__eye" d="m19 30 14-2.4-3.5 9.1c-4.8.3-8.3-2-10.5-6.7Z" />
        <path className="mask-avatar__eye" d="m61 30-14-2.4 3.5 9.1c4.8.3 8.3-2 10.5-6.7Z" />
        <path className="mask-avatar__detail" d="M35 42h10M40 18v-6m-4 0h8" />
        {design?.ornament === "filigree" && <g className="mask-avatar__ornament"><path d="M16 37c-5-4-5-10 0-12 4-1 6 3 3 5-2 1-3-1-2-2m47 9c5-4 5-10 0-12-4-1-6 3-3 5 2 1 3-1 2-2" /><path d="M20 43c-1 4 1 6 4 6m36-6c1 4-1 6-4 6" /></g>}
        {design?.ornament === "feather" && <g className="mask-avatar__ornament"><path d="M40 17c-7-7-6-13-2-16 7 5 9 10 6 16m-5-7 5 5m-7-9 6 5m-28 23c-3-3-5-7-4-10m55 10c3-3 5-7 4-10" /></g>}
        {design?.ornament === "rosette" && <g className="mask-avatar__ornament"><circle cx="40" cy="14" r="5" /><circle cx="40" cy="14" r="2" /><path d="m40 7 1.5 3.5L45 12l-3.5 1.5L40 17l-1.5-3.5L35 12l3.5-1.5L40 7Z" /></g>}
        {design?.symbol === "moon" && <path className="mask-avatar__symbol" d="M42 56a6 6 0 0 1-7-8 7 7 0 1 0 7 8Z" />}
        {design?.symbol === "lion" && <g className="mask-avatar__symbol"><circle cx="40" cy="59" r="4" /><path d="M37 59h6m-3-3v6m-5-8-2-2m12 2 2-2" /></g>}
        {(!design || design.symbol === "star") && <path className="mask-avatar__star" d="m40 54 1.4 3.2 3.6 1.2-3.6 1.3L40 63l-1.4-3.3-3.6-1.3 3.6-1.2L40 54Z" />}
      </svg>
      <span className="sr-only">Máscara ilustrada</span>
    </span>
  );
}
