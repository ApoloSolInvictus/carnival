"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { agoraPosts, initialConversations, people, type MaskTheme, type Person } from "@/lib/demo-data";
import { BrandMark, Icon, type IconName, MaskAvatar } from "@/components/visuals";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import type { TranslationKey } from "@/lib/i18n";

type Section = "discover" | "connections" | "messages" | "agora" | "preferences" | "settings" | "profile";

type AgoraPost = {
  id: string;
  author: string;
  theme: MaskTheme;
  location: string;
  topic: string;
  text: string;
  replies: number;
};

function demoNotice(message: string) {
  window.dispatchEvent(new CustomEvent("carnival:notice", { detail: message }));
}

const navigation: { id: Section; label: TranslationKey; icon: IconName; count?: string }[] = [
  { id: "discover", label: "nav.discover", icon: "compass" },
  { id: "connections", label: "nav.connections", icon: "users", count: "3" },
  { id: "messages", label: "nav.messages", icon: "message", count: "2" },
  { id: "agora", label: "nav.agora", icon: "waves" },
];

const sectionNames: Record<Section, TranslationKey> = {
  discover: "section.discover",
  connections: "section.connections",
  messages: "section.messages",
  agora: "section.agora",
  preferences: "section.preferences",
  settings: "section.settings",
  profile: "section.profile",
};

export default function CarnivalApp() {
  const { t, locale } = useLocale();
  const [section, setSection] = useState<Section>("discover");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const connected = ["maia", "leo", "sam"];
  const [invitations, setInvitations] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [activeConversation, setActiveConversation] = useState("maia");
  const [conversations, setConversations] = useState(initialConversations);
  const [activeFilter, setActiveFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("*");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const [composer, setComposer] = useState("");
  const [messageDraft, setMessageDraft] = useState("");
  const [posts, setPosts] = useState<AgoraPost[]>(agoraPosts);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [maskTheme, setMaskTheme] = useState<MaskTheme>("ink");
  const [showOnline, setShowOnline] = useState(true);
  const [openToEveryone, setOpenToEveryone] = useState(true);
  const [quietMode, setQuietMode] = useState(false);
  const [privacyMode, setPrivacyMode] = useState(true);

  useEffect(() => {
    const handleNotice = (event: Event) => {
      setToast((event as CustomEvent<string>).detail);
      window.setTimeout(() => setToast(""), 2800);
    };
    window.addEventListener("carnival:notice", handleNotice);
    return () => window.removeEventListener("carnival:notice", handleNotice);
  }, []);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  }

  function goTo(nextSection: Section) {
    setSection(nextSection);
    setMobileMenuOpen(false);
  }

  function sendConnection(person: Person) {
    if (invitations.includes(person.id)) return;
    setInvitations((current) => [...current, person.id]);
    notify(t("toast.invitation", { name: person.name }));
  }

  function startConversation(personId: string) {
    setActiveConversation(personId);
    goTo("messages");
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = messageDraft.trim();
    if (!text) return;
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeConversation
          ? {
              ...conversation,
              preview: text,
              time: locale === "en" ? "Now" : "Ahora",
              messages: [...conversation.messages, { from: "me" as const, text }],
            }
          : conversation,
      ),
    );
    setMessageDraft("");
  }

  function publishPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = composer.trim();
    if (!text) return;
    setPosts((current) => [
      {
        id: `post-${Date.now()}`,
        author: "Tu máscara",
        theme: maskTheme,
        location: locale === "en" ? "Right now" : "Ahora mismo",
        topic: t("agora.topic.question"),
        text,
        replies: 0,
      },
      ...current,
    ]);
    setComposer("");
    notify(t("toast.agora.saved"));
  }

  const navClass = (id: Section) => `nav-item${section === id ? " nav-item--active" : ""}`;
  const countryOptions = Array.from(new Set(people.map((person) => person.country)));
  const filteredPeople = people.filter((person) => {
    const matchesCountry = countryFilter === "*" || person.country === countryFilter;
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    const searchable = `${person.name} ${person.city} ${person.country} ${person.interests.join(" ")} ${person.values.join(" ")}`.toLocaleLowerCase("es");
    const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
    const filterTerms: Record<string, string> = { philosophy: "Filosofía", art: "Arte", music: "Música", nature: "Naturaleza" };
    const matchesTopic = activeFilter === "all" || person.interests.some((interest) => interest.toLocaleLowerCase("es").includes(filterTerms[activeFilter]?.toLocaleLowerCase("es") ?? ""));
    return matchesCountry && matchesQuery && matchesTopic;
  });

  const currentConversation = conversations.find((conversation) => conversation.id === activeConversation) ?? conversations[0];
  const matchedPerson = people.find((person) => person.id === currentConversation?.id);

  return (
    <div className="app-shell">
      <button
        className={`mobile-scrim${mobileMenuOpen ? " mobile-scrim--visible" : ""}`}
        aria-label={t("action.closeMenu")}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside className={`sidebar${mobileMenuOpen ? " sidebar--open" : ""}`} aria-label={t("sidebar.personal")}>
        <a className="brand" href="#inicio" onClick={(event) => { event.preventDefault(); goTo("discover"); }}>
          <span className="brand__symbol"><BrandMark /></span>
          <span className="brand__text"><strong>CARNIVAL</strong><small>WHERE MINDS MEET</small></span>
        </a>

        <div className="sidebar__label">{t("nav.space")}</div>
        <nav className="main-nav" aria-label={t("nav.sections")}>
          {navigation.map((item) => (
            <button key={item.id} className={navClass(item.id)} aria-current={section === item.id ? "page" : undefined} onClick={() => goTo(item.id)}>
              <Icon name={item.icon} size={18} />
              <span>{t(item.label)}</span>
              {item.count && <span className="nav-item__count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar__divider" />
        <div className="sidebar__label">{t("nav.account")}</div>
        <nav className="main-nav" aria-label={t("nav.account")}>
          <button className={navClass("profile")} aria-current={section === "profile" ? "page" : undefined} onClick={() => goTo("profile")}>
            <Icon name="smile" size={18} /><span>{t("nav.profile")}</span>
          </button>
          <button className={navClass("preferences")} aria-current={section === "preferences" ? "page" : undefined} onClick={() => goTo("preferences")}>
            <Icon name="sliders" size={18} /><span>{t("nav.preferences")}</span>
          </button>
          <button className={navClass("settings")} aria-current={section === "settings" ? "page" : undefined} onClick={() => goTo("settings")}>
            <Icon name="settings" size={18} /><span>{t("nav.settings")}</span>
          </button>
        </nav>

        <div className="sidebar__bottom">
          <div className="premium-mini">
            <div className="premium-mini__icon"><Icon name="sparkle" size={16} /></div>
            <div><strong>{t("sidebar.premium.title")}</strong><p>{t("sidebar.premium.name")}</p></div>
            <button aria-label={t("action.premium")} onClick={() => goTo("preferences")}><Icon name="arrow" size={15} /></button>
          </div>
          <button className="account-chip" onClick={() => goTo("profile")}>
            <MaskAvatar theme={maskTheme} size="small" />
            <span className="account-chip__copy"><strong>Alex Rivera</strong><small>{t("sidebar.demo")}</small></span>
            <Icon name="more" size={18} />
          </button>
        </div>
      </aside>

      <main className="main-column" id="inicio">
        <header className="topbar">
          <button className="mobile-menu-button icon-button" aria-label={mobileMenuOpen ? t("action.closeMenu") : t("action.openMenu")} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={20} />
          </button>
          <div className="topbar__crumb"><span>{t("sidebar.personal")}</span><Icon name="chevron" size={13} /><strong>{t(sectionNames[section])}</strong></div>
          <div className="topbar__actions">
            <LanguageSwitcher compact />
            <button className="icon-button notification-button" aria-label={t("action.notifications")} onClick={() => notify(t("toast.notifications"))}><Icon name="bell" size={18} /><i /></button>
            <button className="topbar__profile" aria-label={t("nav.profile")} onClick={() => goTo("profile")}><MaskAvatar theme={maskTheme} size="small" /></button>
          </div>
        </header>

        {section === "discover" && (
          <DiscoverView
            query={query}
            setQuery={setQuery}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            countryFilter={countryFilter}
            setCountryFilter={setCountryFilter}
            countryOptions={countryOptions}
            filteredPeople={filteredPeople}
            connected={connected}
            invitations={invitations}
            saved={saved}
            onSave={(id) => setSaved((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id])}
            onConnect={sendConnection}
            onMessage={startConversation}
          />
        )}

        {section === "connections" && <ConnectionsView connected={connected} invitations={invitations} onMessage={startConversation} onDiscover={() => goTo("discover")} />}

        {section === "messages" && (
          <MessagesView
            conversations={conversations}
            activeConversation={activeConversation}
            currentConversation={currentConversation}
            matchedPerson={matchedPerson}
            draft={messageDraft}
            setDraft={setMessageDraft}
            onSelect={setActiveConversation}
            onSend={sendMessage}
            onTranslate={() => notify(t("message.translate.pending"))}
            onReveal={() => notify(t("message.reveal.pending"))}
          />
        )}

        {section === "agora" && (
          <AgoraView
            posts={posts}
            composer={composer}
            setComposer={setComposer}
            onPublish={publishPost}
            likedPosts={likedPosts}
            onLike={(id) => setLikedPosts((current) => current.includes(id) ? current.filter((postId) => postId !== id) : [...current, id])}
          />
        )}

        {section === "preferences" && (
          <PreferencesView
            showOnline={showOnline}
            setShowOnline={setShowOnline}
            openToEveryone={openToEveryone}
            setOpenToEveryone={setOpenToEveryone}
            quietMode={quietMode}
            setQuietMode={setQuietMode}
            onPremium={() => notify(t("premium.coming"))}
          />
        )}

        {section === "settings" && (
          <SettingsView
            privacyMode={privacyMode}
            setPrivacyMode={setPrivacyMode}
            onAction={(message) => notify(message)}
          />
        )}

        {section === "profile" && (
          <ProfileView theme={maskTheme} setTheme={setMaskTheme} onSave={() => notify(t("profile.saved"))} onEdit={() => notify(t("profile.edit.pending"))} />
        )}

        <footer className="page-footer"><span>{t("footer.note")}</span><span>© 2026 CARNIVAL</span></footer>
      </main>

      <aside className="insight-column" aria-label={t("sidebar.personal")}>
        <div className="insight-column__top"><span className="today-label">{t("sidebar.today")}</span><span className="status-dot" /> <span className="status-copy">{t("sidebar.calm")}</span></div>
        <div className="compass-card">
          <div className="compass-card__top"><span>{t("sidebar.compass")}</span><Icon name="sparkle" size={16} /></div>
          <div className="compass-card__orb"><span className="orb-ring orb-ring--one" /><span className="orb-ring orb-ring--two" /><MaskAvatar theme="violet" size="hero" /></div>
          <h2>{t("sidebar.compass.title")}</h2>
          <p>{t("sidebar.compass.body")}</p>
          <div className="profile-progress"><span><i /></span><strong>{t("sidebar.complete")}</strong><b>82%</b></div>
          <button className="text-link" onClick={() => goTo("profile")}>{t("sidebar.complete.action")} <Icon name="arrow" size={14} /></button>
        </div>

        <div className="today-prompt">
          <div className="today-prompt__head"><span>{t("sidebar.prompt.title")}</span><span className="tiny-spark">✳</span></div>
          <p>{t("sidebar.prompt.body")}</p>
          <button onClick={() => goTo("agora")}>{t("sidebar.prompt.action")} <Icon name="arrow" size={13} /></button>
        </div>

        <div className="plan-card">
          <div className="plan-card__top"><div className="plan-card__mark"><Icon name="sparkle" size={16} /></div><span>{t("sidebar.premium.eyebrow")}</span></div>
          <h3>Carnival <em>Premium</em></h3>
          <p>{t("sidebar.premium.body")}</p>
          <div className="plan-card__price"><strong>$7.99</strong><span>{t("sidebar.premium.month")}<br /><small>$59.99 {t("sidebar.premium.year")}</small></span></div>
          <button onClick={() => goTo("preferences")}>{t("sidebar.premium.action")} <Icon name="arrow" size={14} /></button>
          <small className="plan-card__foot">{t("sidebar.premium.equality")}</small>
        </div>

        <div className="privacy-note"><Icon name="lock" size={14} /><span>{t("sidebar.privacy")}</span></div>
      </aside>

      <nav className="mobile-dock" aria-label={t("nav.mobile")}>
        {navigation.map((item) => (
          <button key={item.id} className={section === item.id ? "mobile-dock__item mobile-dock__item--active" : "mobile-dock__item"} aria-label={t(item.label)} aria-current={section === item.id ? "page" : undefined} onClick={() => goTo(item.id)}>
            <Icon name={item.icon} size={19} /><span>{t(item.label)}</span>
          </button>
        ))}
      </nav>

      <div className="toast" role="status" aria-live="polite" data-visible={Boolean(toast)}>{toast}</div>
    </div>
  );
}

function DiscoverView({
  query, setQuery, activeFilter, setActiveFilter, countryFilter, setCountryFilter, countryOptions, filteredPeople, connected, invitations, saved, onSave, onConnect, onMessage,
}: {
  query: string;
  setQuery: (value: string) => void;
  activeFilter: string;
  setActiveFilter: (value: string) => void;
  countryFilter: string;
  setCountryFilter: (value: string) => void;
  countryOptions: string[];
  filteredPeople: Person[];
  connected: string[];
  invitations: string[];
  saved: string[];
  onSave: (id: string) => void;
  onConnect: (person: Person) => void;
  onMessage: (id: string) => void;
}) {
  const { t } = useLocale();
  const topics = [
    { id: "all", key: "discover.topic.all" as const },
    { id: "philosophy", key: "discover.topic.philosophy" as const },
    { id: "art", key: "discover.topic.art" as const },
    { id: "music", key: "discover.topic.music" as const },
    { id: "nature", key: "discover.topic.nature" as const },
  ];
  return (
    <div className="content-wrap discover-page">
      <div className="page-intro">
        <div><div className="eyebrow"><span className="eyebrow__line" /> {t("discover.eyebrow")}</div><h1>{t("discover.title")}</h1><p>{t("discover.description")}</p></div>
        <button className="intro-action" onClick={() => setActiveFilter("all")}><span className="intro-action__icon"><Icon name="sparkle" size={17} /></span><span><strong>{t("discover.note.title")}</strong><small>{t("discover.note.body")}</small></span><Icon name="arrow" size={16} /></button>
      </div>

      <div className="discovery-toolbar">
        <div className="toolbar-search"><Icon name="search" size={17} /><input aria-label={t("discover.search")} placeholder={t("discover.search")} value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></div>
        <label className="country-select"><Icon name="globe" size={16} /><select aria-label={t("discover.country.all")} value={countryFilter} onChange={(event) => setCountryFilter(event.target.value)}><option value="*">{t("discover.country.all")}</option>{countryOptions.map((country) => <option key={country} value={country}>{country}</option>)}</select><Icon name="chevron" size={14} /></label>
        <button className="filter-button" onClick={() => setActiveFilter("all")}><Icon name="filter" size={16} /><span>{t("discover.filters")}</span></button>
      </div>

      <div className="section-row"><div className="filter-chips" aria-label={t("discover.filters")}>{topics.map((topic) => <button key={topic.id} className={`filter-chip${activeFilter === topic.id ? " filter-chip--active" : ""}`} aria-pressed={activeFilter === topic.id} onClick={() => setActiveFilter(topic.id)}>{topic.id === "all" && <span className="chip-star">✳</span>}{t(topic.key)}</button>)}</div><span className="results-count">{t("discover.results", { count: filteredPeople.length })}</span></div>

      <div className="people-grid">
        {filteredPeople.map((person) => (
          <PersonCard key={person.id} person={person} requested={invitations.includes(person.id)} saved={saved.includes(person.id)} canMessage={connected.includes(person.id)} onSave={() => onSave(person.id)} onConnect={() => onConnect(person)} onMessage={() => onMessage(person.id)} />
        ))}
        {filteredPeople.length === 0 && <div className="empty-state"><span className="empty-state__icon"><Icon name="search" size={20} /></span><h2>{t("discover.empty.title")}</h2><p>{t("discover.empty.body")}</p><button className="button button--dark" onClick={() => { setQuery(""); setCountryFilter("*"); setActiveFilter("all"); }}>{t("discover.empty.action")}</button></div>}
      </div>

      <div className="discover-bottom"><div className="privacy-line"><Icon name="lock" size={14} /><span>{t("discover.privacy")}</span></div><button className="load-more" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{t("discover.top")} <span>↑</span></button></div>
    </div>
  );
}

function PersonCard({ person, requested, saved, canMessage, onSave, onConnect, onMessage }: { person: Person; requested: boolean; saved: boolean; canMessage: boolean; onSave: () => void; onConnect: () => void; onMessage: () => void }) {
  const { t } = useLocale();
  const pronouns = t(`person.pronouns.${person.id}` as TranslationKey);
  const note = t(`person.note.${person.id}` as TranslationKey);
  return (
    <article className="person-card">
      <div className="person-card__art"><div className="person-card__halo" /><MaskAvatar theme={person.theme} size="large" /><span className="match-pill"><Icon name="sparkle" size={12} />{person.match}{t("person.match")}</span><button className={`save-button${saved ? " save-button--active" : ""}`} aria-label={saved ? `${t("person.save.remove")} ${person.name}` : `${t("person.save")} ${person.name}`} aria-pressed={saved} onClick={onSave}><Icon name="bookmark" size={16} /></button>{person.online && <span className="online-indicator"><i /> {t("person.online")}</span>}</div>
      <div className="person-card__body"><div className="person-card__identity"><div><h2>{person.name}<span>, {person.age}</span></h2><p>{pronouns} <span className="identity-dot">·</span> {person.city}, {person.country}</p></div><span className="language-badge">{person.language}</span></div>
        <p className="person-card__note">“{note}”</p>
        <div className="person-card__tags">{person.interests.slice(0, 3).map((interest) => <span key={interest}>{t(`interest.${interest}` as TranslationKey)}</span>)}</div>
        <div className="person-card__values"><span>{t("person.values")}</span>{person.values.map((value) => <b key={value}>{t(`value.${value}` as TranslationKey)}</b>)}</div>
        <div className="person-card__actions"><button className={requested ? "button button--sent" : "button button--dark"} onClick={onConnect} disabled={requested}>{requested ? <><Icon name="check" size={15} /> {t("person.invitation.sent")}</> : <>{t("person.connect")} <Icon name="arrow" size={15} /></>}</button><button className="message-icon-button" aria-label={`${canMessage ? t("person.message.open") : t("person.message.locked")} ${person.name}`} title={canMessage ? t("person.message.open") : t("person.message.locked")} onClick={onMessage} disabled={!canMessage}><Icon name="message" size={17} /></button></div>
      </div>
    </article>
  );
}

function ConnectionsView({ connected, invitations, onMessage, onDiscover }: { connected: string[]; invitations: string[]; onMessage: (id: string) => void; onDiscover: () => void }) {
  const { t } = useLocale();
  const currentConnections = people.filter((person) => connected.includes(person.id));
  const sentInvitations = people.filter((person) => invitations.includes(person.id));
  return (
    <div className="content-wrap secondary-page">
      <PageHeading eyebrow={t("connection.eyebrow")} title={t("section.connections")} description={t("connection.description")} />
      <div className="summary-strip"><div><span>{t("connection.summary.connections")}</span><strong>{currentConnections.length.toString().padStart(2, "0")}</strong></div><div><span>{t("connection.summary.invitations")}</span><strong>{sentInvitations.length.toString().padStart(2, "0")}</strong></div><div><span>{t("connection.summary.reveals")}</span><strong>00</strong></div><p><Icon name="lock" size={15} /> {t("connection.mutual")}</p></div>
      <div className="subsection-head"><div><span className="eyebrow eyebrow--small">{t("connection.one")}</span><h2>{t("connection.open")}</h2></div><button className="quiet-link" onClick={onDiscover}>{t("connection.discover")} <Icon name="arrow" size={14} /></button></div>
      {currentConnections.length ? <div className="connections-grid">{currentConnections.map((person) => <article className="connection-card" key={person.id}><div className={`connection-card__cover connection-card__cover--${person.theme}`}><MaskAvatar theme={person.theme} size="large" /><span className="connection-card__since">{t("connection.badge")}</span></div><div className="connection-card__body"><div><h3>{person.name}, {person.age}</h3><p>{person.city}, {person.country}</p></div><span className="match-pill match-pill--plain"><Icon name="sparkle" size={12} />{person.match}{t("person.match")}</span><p className="connection-card__quote">“{t(`person.note.${person.id}` as TranslationKey)}”</p><button className="button button--dark button--wide" onClick={() => onMessage(person.id)}>{t("connection.continue")} <Icon name="arrow" size={14} /></button></div></article>)}</div> : <EmptyBlock title={t("connection.empty.title")} text={t("connection.empty.body")} action={t("connection.empty.action")} onAction={onDiscover} />}
      <div className="subsection-head subsection-head--later"><div><span className="eyebrow eyebrow--small">{t("connection.pace")}</span><h2>{t("connection.sent")}</h2></div><span className="muted-caption">{t("connection.private")}</span></div>
      {sentInvitations.length ? <div className="invitation-list">{sentInvitations.map((person) => <div className="invitation-row" key={person.id}><MaskAvatar theme={person.theme} size="small" /><div><strong>{person.name}</strong><span>{person.city}, {person.country}</span></div><span className="invitation-status">{t("connection.pending")}</span></div>)}</div> : <p className="empty-inline">{t("connection.noInvites")}</p>}
    </div>
  );
}

function MessagesView({ conversations, activeConversation, currentConversation, matchedPerson, draft, setDraft, onSelect, onSend, onTranslate, onReveal }: {
  conversations: typeof initialConversations;
  activeConversation: string;
  currentConversation: (typeof initialConversations)[number] | undefined;
  matchedPerson: Person | undefined;
  draft: string;
  setDraft: (value: string) => void;
  onSelect: (id: string) => void;
  onSend: (event: FormEvent<HTMLFormElement>) => void;
  onTranslate: () => void;
  onReveal: () => void;
}) {
  const { t, locale } = useLocale();
  const demoTranslationCounts: Record<string, number> = { maia: 3, leo: 3, sam: 2 };
  const demoMessage = (conversationId: string, index: number, original: string) => locale === "en" && index < (demoTranslationCounts[conversationId] ?? 0) ? t(`message.demo.${conversationId}.${index}` as TranslationKey) : original;
  const demoPreview = (conversationId: string, original: string, time: string) => locale === "en" && time !== "Ahora" && time !== "Now" ? t(`message.preview.${conversationId}` as TranslationKey) : original;
  const demoTime = (value: string) => locale !== "en" ? value : value === "Ayer" ? t("message.time.yesterday") : value === "Mar" ? t("message.time.tuesday") : value === "Ahora" ? t("message.time.now") : value;
  return (
    <div className="content-wrap messages-page">
      <div className="messages-heading"><div><div className="eyebrow"><span className="eyebrow__line" /> {t("message.eyebrow")}</div><h1>{t("section.messages")}</h1><p>{t("message.description")}</p></div><button className="icon-button messages-help" aria-label={t("message.reveal.action")} onClick={onReveal}><Icon name="lock" size={17} /></button></div>
      <div className="chat-layout">
        <aside className="conversation-list" aria-label={t("message.list")}><div className="conversation-list__head"><span>{t("message.list")}</span><button aria-label={t("discover.search")} onClick={() => demoNotice(t("message.search.pending"))}><Icon name="search" size={16} /></button></div>{conversations.map((conversation) => <button key={conversation.id} className={`conversation-item${activeConversation === conversation.id ? " conversation-item--active" : ""}`} onClick={() => onSelect(conversation.id)}><span className="conversation-item__avatar"><MaskAvatar theme={conversation.theme} size="regular" />{conversation.online && <i />}</span><span className="conversation-item__copy"><span className="conversation-item__top"><strong>{conversation.name}</strong><small>{demoTime(conversation.time)}</small></span><span className="conversation-item__preview">{demoPreview(conversation.id, conversation.preview, conversation.time)}</span></span>{conversation.unread > 0 && <span className="unread-dot">{conversation.unread}</span>}</button>)}<div className="conversation-list__note"><Icon name="shield" size={15} />{t("message.photo.hidden")}</div></aside>
        <section className="chat-room" aria-label={t("message.conversation.with", { name: currentConversation?.name ?? "" })}>
          <div className="chat-room__header"><MaskAvatar theme={currentConversation?.theme} size="regular" /><div><strong>{currentConversation?.name}</strong><span><i /> {t("message.mutual", { match: matchedPerson?.match ?? 92 })}</span></div><button className="chat-room__more icon-button" aria-label={t("message.actions.pending")} onClick={() => demoNotice(t("message.actions.pending"))}><Icon name="more" size={19} /></button></div>
          <div className="chat-context"><span>✳</span><p><strong>{t("message.context.title")}</strong><small>{t("message.context.body")}</small></p><button aria-label={t("message.affinity.info")} onClick={() => demoNotice(t("message.affinity.info"))}><Icon name="sparkle" size={16} /></button></div>
          <div className="chat-messages"><div className="chat-day-label"><span /> {t("message.today")} <span /></div>{currentConversation?.messages.map((message, index) => <div className={`chat-bubble-row${message.from === "me" ? " chat-bubble-row--mine" : ""}`} key={`${currentConversation.id}-${index}`}><div className={`chat-bubble chat-bubble--${message.from}`}>{demoMessage(currentConversation.id, index, message.text)}<small>{message.from === "me" ? "10:40" : index === currentConversation.messages.length - 1 ? demoTime(currentConversation.time) : "10:36"}</small></div></div>)}<div className="chat-safety"><Icon name="lock" size={13} /> {t("message.private")}</div></div>
          <form className="chat-composer" onSubmit={onSend}><button type="button" aria-label={t("message.reveal.action")} className="chat-composer__icon" onClick={onReveal}><Icon name="camera" size={18} /></button><input aria-label={t("message.placeholder")} placeholder={t("message.placeholder")} value={draft} onChange={(event) => setDraft(event.target.value)} /><button type="button" aria-label={t("message.translate.pending")} className="chat-composer__icon chat-composer__translate" onClick={onTranslate}><Icon name="translate" size={17} /></button><button className="chat-send" aria-label={t("message.send")} disabled={!draft.trim()}><Icon name="send" size={17} /></button></form>
          <button className="reveal-note" onClick={onReveal}><Icon name="lock" size={13} /> {t("message.reveal.action")} <span>{t("message.reveal.mutual")}</span></button>
        </section>
      </div>
    </div>
  );
}

function AgoraView({ posts, composer, setComposer, onPublish, likedPosts, onLike }: {
  posts: AgoraPost[];
  composer: string;
  setComposer: (value: string) => void;
  onPublish: (event: FormEvent<HTMLFormElement>) => void;
  likedPosts: string[];
  onLike: (id: string) => void;
}) {
  const { t, locale } = useLocale();
  return (
    <div className="content-wrap secondary-page agora-page">
      <PageHeading eyebrow={t("agora.eyebrow")} title={t("section.agora")} description={t("agora.description")} />
      <div className="agora-intro"><div className="agora-intro__symbol"><Icon name="waves" size={22} /></div><p><strong>{t("agora.intro.title")}</strong><span>{t("agora.intro.body")}</span></p><span className="agora-intro__count">{t("agora.global")} <b>·</b> 18 {locale === "en" ? "languages" : "idiomas"}</span></div>
      <form className="thought-composer" onSubmit={onPublish}><MaskAvatar theme="ink" size="regular" /><div className="thought-composer__field"><label htmlFor="thought">{t("agora.question")}</label><textarea id="thought" rows={2} maxLength={320} placeholder={t("agora.placeholder")} value={composer} onChange={(event) => setComposer(event.target.value)} /></div><div className="thought-composer__bottom"><span>{composer.length}/320 · {t("agora.character.hint")}</span><button className="button button--dark" disabled={!composer.trim()}>{t("agora.publish")} <Icon name="arrow" size={14} /></button></div></form>
      <div className="agora-feed-head"><div><span className="eyebrow eyebrow--small">{t("agora.feed.eyebrow")}</span><h2>{t("agora.feed.title")}</h2></div><button className="feed-sort" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{t("agora.sort")} <Icon name="chevron" size={13} /></button></div>
      <div className="agora-feed">{posts.map((post) => {
        const topicKey: TranslationKey | undefined = post.id === "post-1" ? "agora.topic.question" : post.id === "post-2" ? "agora.topic.philosophy" : post.id === "post-3" ? "agora.topic.reading" : undefined;
        const textKey: TranslationKey | undefined = post.id === "post-1" ? "agora.post.1" : post.id === "post-2" ? "agora.post.2" : post.id === "post-3" ? "agora.post.3" : undefined;
        const locationKey: TranslationKey | undefined = post.id === "post-1" ? "agora.location.1" : post.id === "post-2" ? "agora.location.2" : post.id === "post-3" ? "agora.location.3" : undefined;
        return <article className="thought-card" key={post.id}><div className="thought-card__author"><MaskAvatar theme={post.theme} size="small" /><div><strong>{post.author}</strong><span>{locale === "en" && locationKey ? t(locationKey) : post.location}</span></div><button className="thought-card__more" aria-label={`${t("agora.moderation.pending")} · ${post.author}`} onClick={() => demoNotice(t("agora.moderation.pending"))}><Icon name="more" size={17} /></button></div><span className="topic-label"><i />{topicKey ? t(topicKey) : post.topic}</span><p className="thought-card__text">{locale === "en" && textKey ? t(textKey) : post.text}</p><div className="thought-card__actions"><button className={likedPosts.includes(post.id) ? "thought-reaction thought-reaction--active" : "thought-reaction"} aria-pressed={likedPosts.includes(post.id)} onClick={() => onLike(post.id)}><Icon name="heart" size={16} /> {t("agora.like")}</button><button onClick={() => demoNotice(t("agora.threads.pending"))}><Icon name="message" size={16} /> {post.replies} {t("agora.replies")}</button><button className="thought-card__share" aria-label={t("agora.share.pending")} onClick={() => demoNotice(t("agora.share.pending"))}><Icon name="arrow" size={15} /></button></div></article>;
      })}</div>
    </div>
  );
}

function PreferencesView({ showOnline, setShowOnline, openToEveryone, setOpenToEveryone, quietMode, setQuietMode, onPremium }: {
  showOnline: boolean;
  setShowOnline: (value: boolean) => void;
  openToEveryone: boolean;
  setOpenToEveryone: (value: boolean) => void;
  quietMode: boolean;
  setQuietMode: (value: boolean) => void;
  onPremium: () => void;
}) {
  const { t } = useLocale();
  const [selectedPeople, setSelectedPeople] = useState("all");
  const [selectedLanguages, setSelectedLanguages] = useState("any");
  const peopleOptions = [
    ["all", "preferences.people.all", "preferences.people.all.note"],
    ["women", "preferences.people.women", ""],
    ["men", "preferences.people.men", ""],
    ["nonbinary", "preferences.people.nonbinary", ""],
  ] as const;
  return (
    <div className="content-wrap secondary-page preferences-page">
      <PageHeading eyebrow={t("preferences.eyebrow")} title={t("section.preferences")} description={t("preferences.description")} />
      <div className="preferences-layout"><div className="preferences-main">
        <PreferenceGroup title={t("preferences.people.title")} description={t("preferences.people.body")}>
          <div className="choice-grid">{peopleOptions.map(([id, label, note]) => <button className={`choice-card${selectedPeople === id ? " choice-card--selected" : ""}`} key={id} aria-pressed={selectedPeople === id} onClick={() => setSelectedPeople(id)}><span className="choice-card__radio" />{t(label)}{note && <small>{t(note)}</small>}</button>)}</div>
        </PreferenceGroup>
        <PreferenceGroup title={t("preferences.world.title")} description={t("preferences.world.body")}>
          <div className="select-row"><span><Icon name="globe" size={17} /><span><strong>{t("preferences.country")}</strong><small>{t("preferences.country.body")}</small></span></span><select aria-label={t("preferences.country")}><option value="*">{t("discover.country.all")}</option><option value="region">{t("preferences.region")}</option><option value="choose">{t("preferences.choose.countries")}</option></select></div>
          <div className="select-row"><span><Icon name="message" size={17} /><span><strong>{t("preferences.language")}</strong><small>{t("preferences.language.body")}</small></span></span><select aria-label={t("preferences.language")} value={selectedLanguages} onChange={(event) => setSelectedLanguages(event.target.value)}><option value="any">{t("preferences.language.any")}</option><option value="es">{t("preferences.language.spanish")}</option><option value="es-en">{t("preferences.language.esen")}</option><option value="spoken">{t("preferences.language.spoken")}</option></select></div>
          <div className="language-tags"><span>ES · Español</span><span>EN · English</span><button aria-label={t("preferences.add.language")}><Icon name="plus" size={14} /></button></div>
        </PreferenceGroup>
        <PreferenceGroup title={t("preferences.presence.title")} description={t("preferences.presence.body")}>
          <ToggleRow title={t("preferences.online")} description={t("preferences.online.body")} value={showOnline} onChange={setShowOnline} />
          <ToggleRow title={t("preferences.quiet")} description={t("preferences.quiet.body")} value={quietMode} onChange={setQuietMode} />
          <ToggleRow title={t("preferences.discover")} description={t("preferences.discover.body")} value={openToEveryone} onChange={setOpenToEveryone} />
        </PreferenceGroup>
        <button className="button button--dark preferences-save" onClick={() => demoNotice(t("toast.preferences.saved"))}>{t("preferences.save")} <Icon name="check" size={15} /></button>
      </div><aside className="preferences-side"><div className="premium-feature"><span className="premium-feature__icon"><Icon name="sparkle" size={20} /></span><span className="eyebrow eyebrow--small">{t("premium.eyebrow")}</span><h3>{t("premium.title")}</h3><p>{t("premium.body")}</p><div className="premium-feature__price"><strong>$7.99</strong><span>{t("premium.month")}<br /><small>{t("premium.year")}</small></span></div><button className="button button--dark button--wide" onClick={onPremium}>{t("premium.action")} <Icon name="arrow" size={14} /></button><small>{t("premium.equality")}</small></div><div className="preference-promise"><Icon name="shield" size={17} /><p><strong>{t("preferences.inclusive.title")}</strong><span>{t("preferences.inclusive.body")}</span></p></div></aside></div>
    </div>
  );
}

function SettingsView({ privacyMode, setPrivacyMode, onAction }: { privacyMode: boolean; setPrivacyMode: (value: boolean) => void; onAction: (message: string) => void }) {
  const { t } = useLocale();
  return (
    <div className="content-wrap secondary-page settings-page">
      <PageHeading eyebrow={t("settings.eyebrow")} title={t("section.settings")} description={t("settings.description")} />
      <div className="settings-layout"><div className="settings-main">
        <PreferenceGroup title={t("settings.privacy.title")} description={t("settings.privacy.body")}>
          <ToggleRow title={t("settings.profile.visible")} description={t("settings.profile.visible.body")} value={privacyMode} onChange={setPrivacyMode} />
          <button className="settings-link" onClick={() => onAction(t("settings.photo.pending"))}><span className="settings-link__icon"><Icon name="camera" size={17} /></span><span><strong>{t("settings.photo.title")}</strong><small>{t("settings.photo.body")}</small></span><Icon name="chevron" size={16} /></button>
          <button className="settings-link" onClick={() => onAction(t("settings.verification.pending"))}><span className="settings-link__icon"><Icon name="shield" size={17} /></span><span><strong>{t("settings.verification.title")}</strong><small>{t("settings.verification.body")}</small></span><span className="coming-soon">{t("settings.coming")}</span></button>
        </PreferenceGroup>
        <PreferenceGroup title={t("settings.safety.title")} description={t("settings.safety.body")}>
          <button className="settings-link" onClick={() => onAction(t("settings.blocked.empty"))}><span className="settings-link__icon"><Icon name="lock" size={17} /></span><span><strong>{t("settings.blocked.title")}</strong><small>{t("settings.blocked.body")}</small></span><Icon name="chevron" size={16} /></button>
          <button className="settings-link" onClick={() => onAction(t("settings.report.hint"))}><span className="settings-link__icon"><Icon name="shield" size={17} /></span><span><strong>{t("settings.report.title")}</strong><small>{t("settings.report.body")}</small></span><Icon name="chevron" size={16} /></button>
        </PreferenceGroup>
        <PreferenceGroup title={t("settings.account.title")} description={t("settings.account.body")}>
          <button className="settings-link" onClick={() => onAction(t("settings.login.demo"))}><span className="settings-link__icon"><Icon name="users" size={17} /></span><span><strong>{t("settings.login.title")}</strong><small>{t("settings.login.body")}</small></span><span className="coming-soon">{t("settings.coming")}</span></button>
          <button className="settings-link" onClick={() => onAction(t("settings.data.pending"))}><span className="settings-link__icon"><Icon name="arrow" size={17} /></span><span><strong>{t("settings.data.title")}</strong><small>{t("settings.data.body")}</small></span><Icon name="chevron" size={16} /></button>
        </PreferenceGroup>
        <button className="signout-button" onClick={() => onAction(t("settings.signout.demo"))}><Icon name="logout" size={16} /> {t("settings.signout")}</button>
      </div><aside className="settings-side"><div className="safety-card"><div className="safety-card__seal"><Icon name="shield" size={23} /></div><span className="eyebrow eyebrow--small">{t("settings.trust")}</span><h3>{t("settings.trust.title")}</h3><p>{t("settings.trust.body")}</p><span className="safety-card__foot"><Icon name="lock" size={13} /> {t("settings.trust.note")}</span></div></aside></div>
    </div>
  );
}

function ProfileView({ theme, setTheme, onSave, onEdit }: { theme: MaskTheme; setTheme: (value: MaskTheme) => void; onSave: () => void; onEdit: () => void }) {
  const { t, locale } = useLocale();
  const themes: MaskTheme[] = ["ink", "sage", "violet", "sand", "blue", "rose"];
  return (
    <div className="content-wrap secondary-page profile-page">
      <PageHeading eyebrow={t("profile.eyebrow")} title={t("nav.profile")} description={t("profile.description")} />
      <div className="profile-layout"><section className="profile-card"><div className="profile-card__cover"><span className="eyebrow eyebrow--small">{t("profile.presence")}</span><span className="profile-card__public"><i /> {t("profile.visible")}</span></div><div className="profile-card__main"><MaskAvatar theme={theme} size="hero" /><div><h2>Alex Rivera <span>· 30</span></h2><p>San José, Costa Rica <span>·</span> ES · EN</p><div className="profile-pronouns"><span>{locale === "en" ? "they · them" : "elle · they"}</span><span>{t("sidebar.demo")}</span></div></div><button className="profile-edit-button" onClick={onEdit}><Icon name="sliders" size={15} /> {t("profile.edit")}</button></div><div className="profile-card__content"><div className="profile-field"><span className="eyebrow eyebrow--small">{t("profile.about")}</span><p>{t("profile.bio")}</p></div><div className="profile-field"><span className="eyebrow eyebrow--small">{t("profile.interests")}</span><div className="profile-tags">{["Filosofía", "Naturaleza", "Cine", "Conversaciones largas", "Café"].map((interest) => <span key={interest}>{interest === "Conversaciones largas" ? (locale === "en" ? "Long conversations" : interest) : t(`interest.${interest}` as TranslationKey)}</span>)}</div></div><div className="profile-field"><span className="eyebrow eyebrow--small">{t("profile.values")}</span><div className="profile-tags profile-tags--value">{["Curiosidad", "Empatía"].map((value) => <span key={value}><Icon name="sparkle" size={12} />{t(`value.${value}` as TranslationKey)}</span>)}</div></div><div className="profile-field profile-field--photo"><span className="photo-lock"><Icon name="lock" size={16} /></span><div><strong>{t("profile.photo.title")}</strong><p>{t("profile.photo.body")}</p></div></div></div></section>
      <aside className="mask-customizer"><div className="mask-customizer__preview"><div className="preview-orbit preview-orbit--one"/><div className="preview-orbit preview-orbit--two"/><MaskAvatar theme={theme} size="hero" /></div><span className="eyebrow eyebrow--small">{t("profile.mask")}</span><h3>{t("profile.mask.title")}</h3><p>{t("profile.mask.body")}</p><div className="mask-swatches" aria-label={t("profile.mask")}>{themes.map((option) => <button className={`mask-swatch mask-swatch--${option}${theme === option ? " mask-swatch--selected" : ""}`} key={option} aria-label={`${t("profile.mask")} ${option}`} aria-pressed={theme === option} onClick={() => setTheme(option)}><span /></button>)}</div><button className="button button--dark button--wide" onClick={onSave}>{t("profile.mask.save")} <Icon name="check" size={15} /></button><small><Icon name="lock" size={12} /> {t("profile.mask.privacy")}</small></aside></div>
    </div>
  );
}

function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="page-heading"><div className="eyebrow"><span className="eyebrow__line" />{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>;
}

function PreferenceGroup({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <section className="preference-group"><div className="preference-group__head"><h2>{title}</h2><p>{description}</p></div><div className="preference-group__body">{children}</div></section>;
}

function ToggleRow({ title, description, value, onChange }: { title: string; description: string; value: boolean; onChange: (value: boolean) => void }) {
  return <div className="toggle-row"><span><strong>{title}</strong><small>{description}</small></span><button className={`toggle${value ? " toggle--on" : ""}`} role="switch" aria-checked={value} aria-label={title} onClick={() => onChange(!value)}><i /></button></div>;
}

function EmptyBlock({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return <div className="empty-block"><span className="empty-block__mark"><Icon name="sparkle" size={19} /></span><h3>{title}</h3><p>{text}</p><button className="button button--dark" onClick={onAction}>{action} <Icon name="arrow" size={14} /></button></div>;
}
