"use client";

import Link from "next/link";
import { BrandMark, Icon, MaskAvatar, type IconName } from "@/components/visuals";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import type { TranslationKey } from "@/lib/i18n";

const features: ReadonlyArray<{ id: string; title: TranslationKey; body: TranslationKey; icon: IconName; accent: string }> = [
  { id: "discover", title: "landing.discover.title", body: "landing.discover.body", icon: "compass", accent: "sage" },
  { id: "agora", title: "landing.agora.title", body: "landing.agora.body", icon: "waves", accent: "sand" },
  { id: "conversations", title: "landing.conversations.title", body: "landing.conversations.body", icon: "message", accent: "violet" },
  { id: "masks", title: "landing.masks.title", body: "landing.masks.body", icon: "smile", accent: "rose" },
  { id: "reveal", title: "landing.reveal.title", body: "landing.reveal.body", icon: "lock", accent: "ink" },
];

export default function LandingPage() {
  const { t } = useLocale();

  return (
    <main className="landing-shell">
      <header className="landing-header">
        <Link className="brand landing-brand" href="/" aria-label={t("landing.brand.aria")}>
          <span className="brand__symbol"><BrandMark /></span>
          <span className="brand__text"><strong>CARNIVAL</strong><small>{t("brand.tagline")}</small></span>
        </Link>
        <nav className="landing-nav" aria-label={t("landing.nav.purpose")}>
          <a href="#idea">{t("landing.nav.purpose")}</a>
          <a href="#encuentros">{t("landing.nav.discover")}</a>
          <a href="#agora">{t("landing.nav.agora")}</a>
        </nav>
        <div className="landing-header__actions">
          <LanguageSwitcher compact />
          <Link className="landing-login" href="/login">{t("landing.nav.login")}</Link>
          <Link className="button button--dark landing-join" href="/register">{t("landing.nav.join")} <Icon name="arrow" size={14} /></Link>
        </div>
      </header>

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <div className="eyebrow"><span className="eyebrow__line" />{t("landing.hero.eyebrow")}</div>
          <h1 id="landing-title">{t("landing.hero.title")}</h1>
          <p>{t("landing.hero.body")}</p>
          <div className="landing-hero__actions">
            <Link className="button button--dark landing-primary" href="/register">{t("landing.hero.cta")} <Icon name="arrow" size={16} /></Link>
            <Link className="landing-secondary" href="/app">{t("landing.hero.secondary")} <Icon name="chevron" size={14} /></Link>
          </div>
          <div className="landing-hero__foot"><span className="landing-hero__seal"><BrandMark /></span><span>{t("landing.hero.stat")}</span></div>
        </div>

        <div className="landing-art" aria-hidden="true">
          <div className="landing-art__halo landing-art__halo--outer" />
          <div className="landing-art__halo landing-art__halo--inner" />
          <div className="landing-art__orbit"><span /><span /><span /></div>
          <div className="landing-art__mask"><MaskAvatar theme="violet" size="hero" /></div>
          <div className="landing-art__card landing-art__card--top"><span className="art-kicker">{t("landing.art.kicker")}</span><p>{t("landing.art.question")}</p><span className="art-card__line" /></div>
          <div className="landing-art__card landing-art__card--bottom"><span className="art-dot" /><span>{t("landing.art.caption")}</span><Icon name="sparkle" size={15} /></div>
          <span className="landing-art__wordmark">{t("landing.hero.note")}</span>
        </div>
      </section>

      <div className="landing-marquee" aria-label={t("landing.mission.eyebrow")}>
        <span>{t("landing.marquee.ideas")}</span><i>✳</i><span>{t("landing.marquee.values")}</span><i>✳</i><span>{t("landing.marquee.listening")}</span><i>✳</i><span>{t("landing.marquee.curiosity")}</span><i>✳</i><span>{t("landing.marquee.ideas")}</span><i>✳</i><span>{t("landing.marquee.values")}</span>
      </div>

      <section className="landing-mission" id="idea">
        <div className="landing-mission__ornament" aria-hidden="true"><span /><span /><span /></div>
        <div className="landing-mission__copy">
          <div className="eyebrow"><span className="eyebrow__line" />{t("landing.mission.eyebrow")}</div>
          <h2>{t("landing.mission.title")}</h2>
          <p>{t("landing.mission.body")}</p>
          <div className="landing-mission__note"><Icon name="sparkle" size={16} /><span>{t("landing.mission.note")}</span></div>
        </div>
        <div className="landing-mission__quote"><span>“</span><blockquote>{t("landing.values.quote")}</blockquote><div><i /> {t("landing.principle")}</div></div>
      </section>

      <section className="landing-features" id="encuentros">
        <div className="landing-section-heading"><div><div className="eyebrow"><span className="eyebrow__line" />{t("landing.features.eyebrow")}</div><h2>{t("landing.features.title")}</h2></div><Link href="/app" className="landing-text-link">{t("landing.hero.secondary")} <Icon name="arrow" size={15} /></Link></div>
        <div className="landing-feature-grid">
          {features.map((feature, index) => (
            <article className={`landing-feature landing-feature--${feature.accent}`} id={feature.id === "agora" ? "agora" : undefined} key={feature.id}>
              <div className="landing-feature__top"><span className="landing-feature__icon"><Icon name={feature.icon} size={19} /></span><span>0{index + 1}</span></div>
              <h3>{t(feature.title)}</h3>
              <p>{t(feature.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-values">
        <div className="landing-values__art" aria-hidden="true"><span className="values-orbit values-orbit--one" /><span className="values-orbit values-orbit--two" /><MaskAvatar theme="sage" size="hero" /><span className="values-seal"><Icon name="lock" size={17} /></span></div>
        <div className="landing-values__copy"><div className="eyebrow"><span className="eyebrow__line" />{t("landing.values.eyebrow")}</div><h2>{t("landing.values.title")}</h2><p>{t("landing.values.body")}</p><div className="landing-values__tags"><span><Icon name="shield" size={14} /> {t("landing.footer.privacy")}</span><span><Icon name="users" size={14} /> {t("landing.discover.title")}</span></div></div>
      </section>

      <section className="landing-cta">
        <div className="landing-cta__ornament" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="eyebrow"><span className="eyebrow__line" />WHERE MINDS MEET</div>
        <h2>{t("landing.cta.title")}</h2><p>{t("landing.cta.body")}</p>
        <Link className="button button--dark landing-primary" href="/register">{t("landing.cta.button")} <Icon name="arrow" size={16} /></Link>
      </section>

      <footer className="landing-footer">
        <Link className="brand landing-brand" href="/" aria-label={t("landing.brand.aria")}><span className="brand__symbol"><BrandMark /></span><span className="brand__text"><strong>CARNIVAL</strong><small>{t("brand.tagline")}</small></span></Link>
        <span>{t("landing.footer.note")}</span>
        <div><a href="#idea">{t("landing.nav.purpose")}</a><a href="/login">{t("landing.nav.login")}</a><a href="/register">{t("landing.nav.join")}</a><Link href="/app">{t("landing.hero.secondary")}</Link></div>
        <small>© 2026 CARNIVAL</small>
      </footer>
    </main>
  );
}
