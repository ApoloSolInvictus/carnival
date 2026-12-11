"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandMark, Icon, type IconName } from "@/components/visuals";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import type { TranslationKey } from "@/lib/i18n";

const features: ReadonlyArray<{ id: string; title: TranslationKey; body: TranslationKey; icon: IconName }> = [
  { id: "discover", title: "landing.discover.title", body: "landing.discover.body", icon: "compass" },
  { id: "agora", title: "landing.agora.title", body: "landing.agora.body", icon: "waves" },
  { id: "conversations", title: "landing.conversations.title", body: "landing.conversations.body", icon: "message" },
  { id: "masks", title: "landing.masks.title", body: "landing.masks.body", icon: "smile" },
  { id: "reveal", title: "landing.reveal.title", body: "landing.reveal.body", icon: "lock" },
];

const masks = [
  { src: "/images/masks/ivory-gold.png", tone: "ivory", title: "landing.venice.mask.ivory", alt: "landing.venice.mask.ivory.alt", detail: "landing.venice.mask.ivory.detail" },
  { src: "/images/masks/burgundy-gold.png", tone: "burgundy", title: "landing.venice.mask.burgundy", alt: "landing.venice.mask.burgundy.alt", detail: "landing.venice.mask.burgundy.detail" },
  { src: "/images/masks/emerald-gold.png", tone: "emerald", title: "landing.venice.mask.emerald", alt: "landing.venice.mask.emerald.alt", detail: "landing.venice.mask.emerald.detail" },
] as const satisfies ReadonlyArray<{ src: string; tone: string; title: TranslationKey; alt: TranslationKey; detail: TranslationKey }>;

export default function LandingPage() {
  const { t } = useLocale();

  return (
    <main className="landing-shell">
      <header className="landing-header">
        <Link className="brand landing-brand" href="/" aria-label={t("landing.brand.aria")}>
          <span className="brand__symbol"><BrandMark priority /></span>
          <span className="brand__text"><strong>CARNIVAL</strong><small>{t("brand.tagline")}</small></span>
        </Link>
        <nav className="landing-nav" aria-label={t("landing.nav.purpose")}>
          <a href="#idea">{t("landing.nav.purpose")}</a>
          <a href="#atelier">{t("landing.nav.discover")}</a>
          <a href="#encuentros">{t("landing.nav.agora")}</a>
        </nav>
        <div className="landing-header__actions">
          <LanguageSwitcher compact />
          <Link className="landing-login" href="/login">{t("landing.nav.login")}</Link>
          <Link className="button button--dark landing-join" href="/register">{t("landing.nav.join")} <Icon name="arrow" size={14} /></Link>
        </div>
      </header>

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <div className="eyebrow"><span className="eyebrow__line" />{t("landing.venice.hero.kicker")}</div>
          <h1 id="landing-title">{t("landing.venice.hero.title")}</h1>
          <p>{t("landing.venice.hero.body")}</p>
          <div className="landing-hero__actions">
            <Link className="button button--dark landing-primary" href="/register">{t("landing.venice.hero.primary")} <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="landing-plan-links">
            <Link href="/register#planes">{t("landing.venice.hero.free")}</Link>
            <span aria-hidden="true">·</span>
            <Link href="/register#planes">{t("landing.venice.hero.premium")}</Link>
          </div>
          <div className="landing-hero__foot"><span className="landing-hero__seal"><BrandMark /></span><span>{t("landing.venice.hero.promise")}</span></div>
        </div>

        <section className="landing-showcase" id="atelier" aria-labelledby="mask-gallery-title">
          <div className="landing-showcase__heading">
            <span className="landing-showcase__eyebrow">{t("landing.venice.gallery.kicker")}</span>
            <h2 id="mask-gallery-title">{t("landing.venice.gallery.title")}</h2>
          </div>
          <div className="landing-mask-gallery" role="list" aria-label={t("landing.venice.gallery.label")} tabIndex={0}>
            {masks.map((mask, index) => (
              <article className={`landing-mask-card landing-mask-card--${mask.tone}`} role="listitem" key={mask.src}>
                <div className="landing-mask-card__image">
                  <Image
                    src={mask.src}
                    alt={t(mask.alt)}
                    fill
                    sizes="(max-width: 700px) 72vw, (max-width: 1000px) 30vw, 19vw"
                    priority={index === 0}
                    quality={82}
                    style={{ objectFit: "cover" }}
                  />
                  <span className="landing-mask-card__index">0{index + 1}</span>
                </div>
                <div className="landing-mask-card__caption">
                  <span className="landing-mask-card__tone" aria-hidden="true" />
                  <div><h3>{t(mask.title)}</h3><p>{t(mask.detail)}</p></div>
                </div>
              </article>
            ))}
          </div>
          <p className="landing-showcase__note"><Icon name="sparkle" size={13} />{t("landing.venice.gallery.note")}</p>
        </section>
      </section>

      <div className="landing-marquee" aria-label={t("landing.mission.eyebrow")}>
        <span>{t("landing.marquee.ideas")}</span><i aria-hidden="true">✳</i><span>{t("landing.marquee.values")}</span><i aria-hidden="true">✳</i><span>{t("landing.marquee.listening")}</span><i aria-hidden="true">✳</i><span>{t("landing.marquee.curiosity")}</span>
      </div>

      <section className="landing-mission" id="idea">
        <div className="landing-mission__ornament" aria-hidden="true"><span /><span /><span /></div>
        <div className="landing-mission__copy">
          <div className="eyebrow"><span className="eyebrow__line" />{t("landing.mission.eyebrow")}</div>
          <h2>{t("landing.mission.title")}</h2>
          <p>{t("landing.mission.body")}</p>
          <div className="landing-mission__note"><Icon name="sparkle" size={16} /><span>{t("landing.mission.note")}</span></div>
        </div>
        <div className="landing-mission__quote"><span aria-hidden="true">“</span><blockquote>{t("landing.values.quote")}</blockquote><div><i />{t("landing.principle")}</div></div>
      </section>

      <section className="landing-features" id="encuentros">
        <div className="landing-section-heading">
          <div><div className="eyebrow"><span className="eyebrow__line" />{t("landing.features.eyebrow")}</div><h2>{t("landing.features.title")}</h2></div>
          <Link href="/app" className="landing-text-link">{t("landing.hero.secondary")} <Icon name="arrow" size={15} /></Link>
        </div>
        <div className="landing-feature-grid">
          {features.map((feature, index) => (
            <article className="landing-feature" id={feature.id === "agora" ? "agora" : undefined} key={feature.id}>
              <div className="landing-feature__top"><span className="landing-feature__icon"><Icon name={feature.icon} size={19} /></span><span>0{index + 1}</span></div>
              <h3>{t(feature.title)}</h3>
              <p>{t(feature.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-values">
        <div className="landing-values__art" aria-hidden="true"><span className="values-orbit values-orbit--one" /><span className="values-orbit values-orbit--two" /><BrandMark size="large" /><span className="values-seal"><Icon name="lock" size={17} /></span></div>
        <div className="landing-values__copy"><div className="eyebrow"><span className="eyebrow__line" />{t("landing.values.eyebrow")}</div><h2>{t("landing.values.title")}</h2><p>{t("landing.values.body")}</p><div className="landing-values__tags"><span><Icon name="shield" size={14} /> {t("landing.footer.privacy")}</span><span><Icon name="users" size={14} /> {t("landing.discover.title")}</span></div></div>
      </section>

      <section className="landing-cta">
        <div className="landing-cta__ornament" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="eyebrow"><span className="eyebrow__line" />{t("landing.venice.hero.note")}</div>
        <h2>{t("landing.cta.title")}</h2><p>{t("landing.cta.body")}</p>
        <Link className="button button--dark landing-primary" href="/register">{t("landing.venice.hero.primary")} <Icon name="arrow" size={16} /></Link>
      </section>

      <footer className="landing-footer">
        <Link className="brand landing-brand landing-brand--footer" href="/" aria-label={t("landing.brand.aria")}><span className="brand__symbol"><BrandMark size="large" /></span><span className="brand__text"><strong>CARNIVAL</strong><small>{t("brand.tagline")}</small></span></Link>
        <span>{t("landing.footer.note")}</span>
        <div><a href="#idea">{t("landing.nav.purpose")}</a><a href="/login">{t("landing.nav.login")}</a><a href="/register">{t("landing.nav.join")}</a><Link href="/app">{t("landing.hero.secondary")}</Link></div>
        <small>© 2026 CARNIVAL</small>
      </footer>
    </main>
  );
}
