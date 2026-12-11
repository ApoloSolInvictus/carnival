"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BrandMark, Icon, MaskAvatar } from "@/components/visuals";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import type { MaskTheme } from "@/lib/demo-data";

type Provider = "Google" | "Apple";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const { t } = useLocale();
  const [notice, setNotice] = useState("");
  const isLogin = mode === "login";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(t("auth.notice"));
  }

  function continueWith(provider: Provider) {
    setNotice(t("toast.oauth.pending", { provider }));
  }

  return (
    <main className="auth-shell">
      <section className="auth-aside" aria-label="Carnival">
        <Link className="brand auth-brand" href="/"><span className="brand__symbol"><BrandMark light /></span><span className="brand__text"><strong>CARNIVAL</strong><small>{t("brand.tagline")}</small></span></Link>
        <div className="auth-aside__center"><div className="auth-aside__orbit"><span /><span /><MaskAvatar theme="violet" size="hero" /></div><div className="eyebrow eyebrow--light"><span className="eyebrow__line" />WHERE MINDS MEET</div><p>{t(isLogin ? "login.safety" : "register.safety")}</p></div>
        <Link className="auth-aside__back" href="/"><Icon name="arrow" size={14} /> {t("auth.back")}</Link>
      </section>

      <section className="auth-main">
        <div className="auth-main__top"><LanguageSwitcher compact /><Link href="/app" className="auth-demo-link">{t("landing.hero.secondary")} <Icon name="arrow" size={13} /></Link></div>
        <div className="auth-card">
          <div className="eyebrow"><span className="eyebrow__line" />CARNIVAL</div>
          <h1>{t(isLogin ? "auth.login.title" : "auth.register.title")}</h1>
          <p className="auth-card__intro">{t(isLogin ? "auth.login.body" : "auth.register.body")}</p>

          <form className="auth-form" onSubmit={submit}>
            <label>{t("auth.email")}<input type="email" name="email" autoComplete="email" placeholder={t("auth.email.placeholder")} required /></label>
            <label>{t("auth.password")}<input type="password" name="password" autoComplete={isLogin ? "current-password" : "new-password"} placeholder={t("auth.password.placeholder")} minLength={8} required /></label>
            {isLogin && <button className="auth-forgot" type="button" onClick={() => setNotice(t("auth.email.note"))}>{t("auth.password.forgot")}</button>}
            <button className="button button--dark auth-submit">{t(isLogin ? "auth.login.action" : "auth.continue.email")} <Icon name="arrow" size={15} /></button>
          </form>

          <div className="auth-divider"><span />{t("auth.or")}<span /></div>
          <div className="social-auth-list">
            <button className="social-auth" onClick={() => continueWith("Google")}><GoogleGlyph /><span>{t("auth.google")}</span><small>{t("auth.social.pending")}</small></button>
            <button className="social-auth" onClick={() => continueWith("Apple")}><AppleGlyph /><span>{t("auth.apple")}</span><small>{t("auth.social.pending")}</small></button>
          </div>
          <p className="auth-provider-note">{t("auth.social.note")}</p>
          <p className="auth-legal">{t("auth.terms")}</p>
          <p className="auth-switch">{t(isLogin ? "auth.no.account" : "auth.has.account")} <Link href={isLogin ? "/register" : "/login"}>{t(isLogin ? "auth.register.link" : "auth.login.link")}</Link></p>
          {notice && <div className="auth-notice" role="status" aria-live="polite"><Icon name="lock" size={15} /><span>{notice}</span></div>}
        </div>
        <p className="auth-footnote"><Icon name="lock" size={13} /> {t("auth.email.note")}</p>
      </section>
    </main>
  );
}

export function RegisterPage() {
  const { t, locale, preference, setPreference } = useLocale();
  const [plan, setPlan] = useState<"free" | "premium">("free");
  const [mask, setMask] = useState<MaskTheme>("sage");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [notice, setNotice] = useState("");

  const interests = [
    ["Filosofía", "interest.Filosofía"], ["Arte", "interest.Arte"], ["Lectura", "interest.reading"],
    ["Ciencia", "interest.science"], ["Viajes", "interest.travel"], ["Diseño", "interest.design"],
    ["Historia", "interest.history"], ["Bienestar", "interest.mindfulness"], ["Música", "interest.Música"],
    ["Naturaleza", "interest.Naturaleza"], ["Cine", "interest.Cine"], ["Poesía", "interest.Poesía"],
  ] as const;
  const masks: MaskTheme[] = ["sage", "violet", "sand", "blue", "rose", "ink"];

  function toggleInterest(interest: string) {
    setSelectedInterests((current) => current.includes(interest) ? current.filter((item) => item !== interest) : [...current, interest]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedInterests.length === 0) {
      setNotice(t("form.interest.required"));
      return;
    }
    setNotice(t("register.saved.note"));
  }

  return (
    <main className="register-shell">
      <header className="register-header">
        <Link className="brand" href="/"><span className="brand__symbol"><BrandMark /></span><span className="brand__text"><strong>CARNIVAL</strong><small>{t("brand.tagline")}</small></span></Link>
        <div className="register-header__right"><LanguageSwitcher compact /><span>{t("auth.has.account")}</span><Link href="/login">{t("auth.login.link")}</Link></div>
      </header>
      <div className="register-progress"><div /><div /><div /></div>

      <div className="register-content">
        <div className="register-heading"><div className="eyebrow"><span className="eyebrow__line" />{t("register.eyebrow")}</div><h1>{t("auth.register.title")}</h1><p>{t("auth.register.body")}</p></div>
        <form className="register-form" onSubmit={submit}>
          <section className="register-section">
            <div className="register-section__head"><span className="register-section__number">01</span><div><h2>{t("register.section.account")}</h2><p>{t("auth.email.note")}</p></div></div>
            <div className="register-grid register-grid--two">
              <label>{t("auth.email")}<input type="email" name="email" autoComplete="email" placeholder={t("auth.email.placeholder")} required /></label>
              <label>{t("auth.password")}<input type="password" name="password" autoComplete="new-password" placeholder={t("auth.password.placeholder")} minLength={8} required /></label>
            </div>
            <div className="register-socials"><button type="button" className="social-auth social-auth--inline" onClick={() => setNotice(t("toast.oauth.pending", { provider: "Google" }))}><GoogleGlyph /><span>{t("auth.google")}</span><small>{t("auth.social.pending")}</small></button><button type="button" className="social-auth social-auth--inline" onClick={() => setNotice(t("toast.oauth.pending", { provider: "Apple" }))}><AppleGlyph /><span>{t("auth.apple")}</span><small>{t("auth.social.pending")}</small></button></div>
          </section>

          <section className="register-section">
            <div className="register-section__head"><span className="register-section__number">02</span><div><h2>{t("register.section.profile")}</h2><p>{t("register.step.profile")}</p></div></div>
            <div className="register-grid register-grid--two">
              <label>{t("register.name")}<input name="displayName" autoComplete="name" placeholder={t("register.name.placeholder")} minLength={2} required /></label>
              <label>{t("register.nickname")}<input name="nickname" autoComplete="username" placeholder={t("register.nickname.placeholder")} minLength={3} pattern="[A-Za-z0-9._-]+" aria-describedby="nickname-hint" required /><small id="nickname-hint">{t("register.nickname.hint")}</small></label>
              <label>{t("register.country")}<input name="country" list="country-options" autoComplete="country-name" placeholder={t("register.country.placeholder")} required /><datalist id="country-options">{countryCodes.map((code) => <option key={code} value={new Intl.DisplayNames([locale], { type: "region" }).of(code)} />)}</datalist></label>
              <label>{t("register.language")}<select value={preference} onChange={(event) => setPreference(event.target.value as "auto" | "es" | "en")}><option value="auto">{t("language.auto")}</option><option value="es">{t("language.es")}</option><option value="en">{t("language.en")}</option></select></label>
            </div>
            <div className="register-interests"><div className="register-label-row"><strong>{t("register.interests")}</strong><small>{t("register.interests.hint")}</small></div><div className="interest-picker">{interests.map(([value, key]) => <button key={value} type="button" className={`interest-choice${selectedInterests.includes(value) ? " interest-choice--selected" : ""}`} aria-pressed={selectedInterests.includes(value)} onClick={() => toggleInterest(value)}><span>{selectedInterests.includes(value) && <Icon name="check" size={11} />}</span>{t(key)}</button>)}</div></div>
            <div className="register-mask"><div className="register-label-row"><strong>{t("register.mask")}</strong><small>{t("register.mask.hint")}</small></div><div className="register-mask-options">{masks.map((theme) => <button type="button" key={theme} className={`register-mask-option${mask === theme ? " register-mask-option--selected" : ""}`} aria-label={`${t("register.mask")} ${theme}`} aria-pressed={mask === theme} onClick={() => setMask(theme)}><MaskAvatar theme={theme} size="small" /></button>)}</div></div>
          </section>

          <section className="register-section register-section--plans">
            <div className="register-section__head"><span className="register-section__number">03</span><div><h2>{t("register.section.plan")}</h2><p>{t("register.step.plan")}</p></div></div>
            <div className="plan-choice-grid">
              <button type="button" className={`plan-choice${plan === "free" ? " plan-choice--selected" : ""}`} aria-pressed={plan === "free"} onClick={() => setPlan("free")}><span className="plan-choice__radio" /><strong>{t("register.plan.free")}</strong><p>{t("register.plan.free.body")}</p><small><Icon name="check" size={12} /> {t("plan.free.feature1")}</small><small><Icon name="check" size={12} /> {t("plan.free.feature2")}</small><small><Icon name="check" size={12} /> {t("plan.free.feature3")}</small></button>
              <button type="button" className={`plan-choice${plan === "premium" ? " plan-choice--selected" : ""}`} aria-pressed={plan === "premium"} onClick={() => setPlan("premium")}><span className="plan-choice__radio" /><strong>{t("register.plan.premium")}</strong><p>{t("register.plan.premium.body")}</p><small><Icon name="sparkle" size={12} /> {t("plan.premium.feature1")}</small><small><Icon name="sparkle" size={12} /> {t("plan.premium.feature2")}</small><small><Icon name="lock" size={12} /> {t("plan.premium.feature3")}</small></button>
            </div>
            <p className="plan-pending"><Icon name="lock" size={14} /> {t("register.plan.pending")}</p>
          </section>

          <button className="button button--dark register-submit">{t("register.submit")} <Icon name="arrow" size={15} /></button>
          <p className="register-honesty"><Icon name="shield" size={14} /> {t("register.saved.note")}</p>
          {notice && <div className="auth-notice" role="status" aria-live="polite"><Icon name="lock" size={15} /><span>{notice}</span></div>}
        </form>
      </div>
      <footer className="register-footer"><Link href="/">CARNIVAL</Link><span>{t("oauth.docs")}</span><Link href="/app">{t("landing.hero.secondary")}</Link></footer>
    </main>
  );
}

function GoogleGlyph() {
  return <span className="social-glyph social-glyph--google" aria-hidden="true">G</span>;
}

function AppleGlyph() {
  return <span className="social-glyph social-glyph--apple" aria-hidden="true"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M15.5 10.7c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.5.8-3.2.8s-1.7-.8-2.9-.8c-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7s1.8-1 2.5-2c.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.1-.8-2.1-3.8ZM13.4 4.4c.6-.8 1-1.9.9-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2.1-.5 2.7-1.3Z" transform="scale(.85) translate(1 2)" /></svg></span>;
}

const countryCodes = ["AR", "AU", "BR", "CA", "CL", "CO", "CR", "EC", "ES", "US", "FR", "GT", "IN", "IE", "IT", "JP", "MX", "NL", "PA", "PE", "PT", "GB", "KR", "UY"];
