"use client";

import { useMemo } from "react";
import { useLocale } from "@/components/locale-provider";
import { Icon, MaskAvatar } from "@/components/visuals";
import type { TranslationKey } from "@/lib/i18n";
import { createMaskProposals } from "@/lib/mask-proposals.mjs";
import {
  maskThemes,
  type MaskVersion,
  type VenetianMaskDesign,
} from "@/lib/mask-design";

export function MaskAtelier({
  design,
  history = [],
  onChange,
  onSave,
  compact = false,
}: {
  design: VenetianMaskDesign;
  history?: MaskVersion[];
  onChange: (design: VenetianMaskDesign) => void;
  onSave?: () => void;
  compact?: boolean;
}) {
  const { t, locale } = useLocale();
  const proposals = useMemo(() => createMaskProposals(design), [design]);
  const styles = ["colombina", "bauta", "volto"] as const;
  const materials = ["porcelain", "velvet", "gold-leaf"] as const;
  const ornaments = ["filigree", "feather", "rosette"] as const;
  const symbols = ["star", "moon", "lion"] as const;
  const colorLabels: Record<VenetianMaskDesign["theme"], TranslationKey> = {
    sage: "atelier.color.sage", violet: "atelier.color.violet", sand: "atelier.color.sand", blue: "atelier.color.blue", rose: "atelier.color.rose", ink: "atelier.color.ink",
  };
  const styleLabels: Record<VenetianMaskDesign["style"], TranslationKey> = {
    colombina: "atelier.style.colombina", bauta: "atelier.style.bauta", volto: "atelier.style.volto",
  };
  const materialLabels: Record<VenetianMaskDesign["material"], TranslationKey> = {
    porcelain: "atelier.material.porcelain", velvet: "atelier.material.velvet", "gold-leaf": "atelier.material.gold-leaf",
  };
  const ornamentLabels: Record<VenetianMaskDesign["ornament"], TranslationKey> = {
    filigree: "atelier.ornament.filigree", feather: "atelier.ornament.feather", rosette: "atelier.ornament.rosette",
  };
  const symbolLabels: Record<VenetianMaskDesign["symbol"], TranslationKey> = {
    star: "atelier.symbol.star", moon: "atelier.symbol.moon", lion: "atelier.symbol.lion",
  };

  function update<K extends keyof VenetianMaskDesign>(key: K, value: VenetianMaskDesign[K]) {
    onChange({ ...design, [key]: value });
  }

  return (
    <section className={`mask-atelier${compact ? " mask-atelier--compact" : ""}`} aria-labelledby="mask-atelier-title">
      <div className="mask-atelier__preview">
        <div className="preview-orbit preview-orbit--one" /><div className="preview-orbit preview-orbit--two" />
        <MaskAvatar design={design} size="hero" />
        <span className="mask-atelier__preview-caption">{t("atelier.preview")}</span>
      </div>
      <div className="mask-atelier__controls">
        <div className="mask-atelier__heading"><span className="eyebrow eyebrow--small">{t("atelier.eyebrow")}</span><h3 id="mask-atelier-title">{t("atelier.title")}</h3><p>{t("atelier.body")}</p></div>

        <fieldset className="mask-atelier__field">
          <legend>{t("atelier.color")}</legend>
          <div className="mask-atelier__swatches">{maskThemes.map((theme) => <button key={theme} type="button" className={`mask-swatch mask-swatch--${theme}${design.theme === theme ? " mask-swatch--selected" : ""}`} aria-label={`${t(colorLabels[theme])} ${t("atelier.color")}`} aria-pressed={design.theme === theme} onClick={() => update("theme", theme)}><span /></button>)}</div>
        </fieldset>

        <label className="mask-atelier__select">{t("atelier.style")}<select value={design.style} onChange={(event) => update("style", event.target.value as VenetianMaskDesign["style"])}>{styles.map((style) => <option value={style} key={style}>{t(styleLabels[style])}</option>)}</select></label>
        <label className="mask-atelier__select">{t("atelier.material")}<select value={design.material} onChange={(event) => update("material", event.target.value as VenetianMaskDesign["material"])}>{materials.map((material) => <option value={material} key={material}>{t(materialLabels[material])}</option>)}</select></label>
        <label className="mask-atelier__select">{t("atelier.ornament")}<select value={design.ornament} onChange={(event) => update("ornament", event.target.value as VenetianMaskDesign["ornament"])}>{ornaments.map((ornament) => <option value={ornament} key={ornament}>{t(ornamentLabels[ornament])}</option>)}</select></label>
        <label className="mask-atelier__select">{t("atelier.symbol")}<select value={design.symbol} onChange={(event) => update("symbol", event.target.value as VenetianMaskDesign["symbol"])}>{symbols.map((symbol) => <option value={symbol} key={symbol}>{t(symbolLabels[symbol])}</option>)}</select></label>

        <div className="mask-atelier__proposal-head"><span>{t("atelier.proposals")}</span><small><Icon name="sparkle" size={12} /> {t("atelier.curated")}</small></div>
        <div className="mask-atelier__proposals">{proposals.map((proposal, index) => <button type="button" key={`${proposal.style}-${proposal.material}-${proposal.ornament}`} className="mask-atelier__proposal" aria-label={`${t("atelier.chooseProposal")} ${index + 1}`} aria-pressed={JSON.stringify(proposal) === JSON.stringify(design)} onClick={() => onChange(proposal)}><MaskAvatar design={proposal} size="regular" /><span>{t(styleLabels[proposal.style])}</span></button>)}</div>

        <button className="mask-atelier__ai" type="button" disabled title={t("atelier.ai.disabled")}><Icon name="sparkle" size={14} /> {t("atelier.ai.button")}</button>
        <p className="mask-atelier__honesty" role="note">{t("atelier.ai.disabled")}</p>
        {onSave && <button className="button button--dark button--wide" type="button" onClick={onSave}>{t("atelier.save")} <Icon name="check" size={15} /></button>}

        {history.length > 0 && <div className="mask-atelier__history"><h4>{t("atelier.history")}</h4><div>{history.map((version) => <button type="button" key={version.id} className="mask-atelier__version" onClick={() => onChange(version.design)}><MaskAvatar design={version.design} size="small" /><span>{t(styleLabels[version.design.style])}</span><time dateTime={version.createdAt}>{new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(version.createdAt))}</time></button>)}</div></div>}
      </div>
    </section>
  );
}
