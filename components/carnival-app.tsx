"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { agoraPosts, initialConversations, people, type MaskTheme, type Person } from "@/lib/demo-data";
import { BrandMark, Icon, type IconName, MaskAvatar } from "@/components/visuals";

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

const navigation: { id: Section; label: string; icon: IconName; count?: string }[] = [
  { id: "discover", label: "Descubrir", icon: "compass" },
  { id: "connections", label: "Conexiones", icon: "users", count: "3" },
  { id: "messages", label: "Mensajes", icon: "message", count: "2" },
  { id: "agora", label: "Ágora", icon: "waves" },
];

const sectionNames: Record<Section, string> = {
  discover: "Descubrir",
  connections: "Conexiones",
  messages: "Mensajes",
  agora: "Ágora",
  preferences: "Preferencias",
  settings: "Configuración",
  profile: "Mi perfil",
};

export default function CarnivalApp() {
  const [section, setSection] = useState<Section>("discover");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const connected = ["maia", "leo", "sam"];
  const [invitations, setInvitations] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [activeConversation, setActiveConversation] = useState("maia");
  const [conversations, setConversations] = useState(initialConversations);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [countryFilter, setCountryFilter] = useState("Todos los países");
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
    notify(`Invitación enviada a ${person.name}`);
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
              time: "Ahora",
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
        location: "Ahora mismo",
        topic: "PREGUNTA ABIERTA",
        text,
        replies: 0,
      },
      ...current,
    ]);
    setComposer("");
    notify("Tu pensamiento ya está en el Ágora");
  }

  const navClass = (id: Section) => `nav-item${section === id ? " nav-item--active" : ""}`;
  const countryOptions = ["Todos los países", ...Array.from(new Set(people.map((person) => person.country)))];
  const filteredPeople = people.filter((person) => {
    const matchesCountry = countryFilter === "Todos los países" || person.country === countryFilter;
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    const searchable = `${person.name} ${person.city} ${person.country} ${person.interests.join(" ")} ${person.values.join(" ")}`.toLocaleLowerCase("es");
    const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
    const matchesTopic = activeFilter === "Todos" || person.interests.some((interest) => interest.toLocaleLowerCase("es").includes(activeFilter.toLocaleLowerCase("es")));
    return matchesCountry && matchesQuery && matchesTopic;
  });

  const currentConversation = conversations.find((conversation) => conversation.id === activeConversation) ?? conversations[0];
  const matchedPerson = people.find((person) => person.id === currentConversation?.id);

  return (
    <div className="app-shell">
      <button
        className={`mobile-scrim${mobileMenuOpen ? " mobile-scrim--visible" : ""}`}
        aria-label="Cerrar menú"
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside className={`sidebar${mobileMenuOpen ? " sidebar--open" : ""}`} aria-label="Navegación principal">
        <a className="brand" href="#inicio" onClick={(event) => { event.preventDefault(); goTo("discover"); }}>
          <span className="brand__symbol"><BrandMark /></span>
          <span className="brand__text"><strong>CARNIVAL</strong><small>WHERE MINDS MEET</small></span>
        </a>

        <div className="sidebar__label">TU ESPACIO</div>
        <nav className="main-nav" aria-label="Secciones">
          {navigation.map((item) => (
            <button key={item.id} className={navClass(item.id)} aria-current={section === item.id ? "page" : undefined} onClick={() => goTo(item.id)}>
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.count && <span className="nav-item__count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar__divider" />
        <div className="sidebar__label">TU CUENTA</div>
        <nav className="main-nav" aria-label="Cuenta">
          <button className={navClass("profile")} aria-current={section === "profile" ? "page" : undefined} onClick={() => goTo("profile")}>
            <Icon name="smile" size={18} /><span>Mi perfil</span>
          </button>
          <button className={navClass("preferences")} aria-current={section === "preferences" ? "page" : undefined} onClick={() => goTo("preferences")}>
            <Icon name="sliders" size={18} /><span>Preferencias</span>
          </button>
          <button className={navClass("settings")} aria-current={section === "settings" ? "page" : undefined} onClick={() => goTo("settings")}>
            <Icon name="settings" size={18} /><span>Configuración</span>
          </button>
        </nav>

        <div className="sidebar__bottom">
          <div className="premium-mini">
            <div className="premium-mini__icon"><Icon name="sparkle" size={16} /></div>
            <div><strong>Un mundo de posibilidades</strong><p>Carnival Premium</p></div>
            <button aria-label="Conocer Carnival Premium" onClick={() => goTo("preferences")}><Icon name="arrow" size={15} /></button>
          </div>
          <button className="account-chip" onClick={() => goTo("profile")}>
            <MaskAvatar theme={maskTheme} size="small" />
            <span className="account-chip__copy"><strong>Alex Rivera</strong><small>Cuenta demo</small></span>
            <Icon name="more" size={18} />
          </button>
        </div>
      </aside>

      <main className="main-column" id="inicio">
        <header className="topbar">
          <button className="mobile-menu-button icon-button" aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={20} />
          </button>
          <div className="topbar__crumb"><span>Tu espacio</span><Icon name="chevron" size={13} /><strong>{sectionNames[section]}</strong></div>
          <div className="topbar__actions">
            <button className="language-pill" aria-label="Idioma: español" onClick={() => notify("Pronto podrás cambiar el idioma de la interfaz")}><Icon name="globe" size={15} /><span>ES</span><span className="language-pill__dot" /></button>
            <button className="icon-button notification-button" aria-label="Notificaciones" onClick={() => notify("Estás al día con tus notificaciones")}><Icon name="bell" size={18} /><i /></button>
            <button className="topbar__profile" aria-label="Abrir mi perfil" onClick={() => goTo("profile")}><MaskAvatar theme={maskTheme} size="small" /></button>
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
            onTranslate={() => notify("La traducción estará disponible al conectar el servicio")}
            onReveal={() => notify("La revelación de fotos requiere autorización mutua")}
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
            onPremium={() => notify("Carnival Premium estará disponible pronto")}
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
          <ProfileView theme={maskTheme} setTheme={setMaskTheme} onSave={() => notify("Cambios guardados en esta demostración")} onEdit={() => notify("Edición de datos disponible en la siguiente fase")} />
        )}

        <footer className="page-footer"><span>Hecho para encontrarnos con más calma.</span><span>© 2026 CARNIVAL</span></footer>
      </main>

      <aside className="insight-column" aria-label="Tu espacio personal">
        <div className="insight-column__top"><span className="today-label">JUEVES, 10 DE DICIEMBRE</span><span className="status-dot" /> <span className="status-copy">Tu espacio está en calma</span></div>
        <div className="compass-card">
          <div className="compass-card__top"><span>BRÚJULA INTERIOR</span><Icon name="sparkle" size={16} /></div>
          <div className="compass-card__orb"><span className="orb-ring orb-ring--one" /><span className="orb-ring orb-ring--two" /><MaskAvatar theme="violet" size="hero" /></div>
          <h2>Una buena conexión<br />empieza contigo.</h2>
          <p>Tu perfil está creando espacio para conversaciones que importan.</p>
          <div className="profile-progress"><span><i /></span><strong>Perfil completo</strong><b>82%</b></div>
          <button className="text-link" onClick={() => goTo("profile")}>Completar mi perfil <Icon name="arrow" size={14} /></button>
        </div>

        <div className="today-prompt">
          <div className="today-prompt__head"><span>UNA PREGUNTA PARA HOY</span><span className="tiny-spark">✳</span></div>
          <p>¿Qué te gustaría aprender de alguien cuya vida es distinta a la tuya?</p>
          <button onClick={() => goTo("agora")}>Llevar al Ágora <Icon name="arrow" size={13} /></button>
        </div>

        <div className="plan-card">
          <div className="plan-card__top"><div className="plan-card__mark"><Icon name="sparkle" size={16} /></div><span>PARA SEGUIR EXPLORANDO</span></div>
          <h3>Carnival <em>Premium</em></h3>
          <p>Más formas de encontrar afinidades y conversaciones.</p>
          <div className="plan-card__price"><strong>$7.99</strong><span>/ mes<br /><small>o $59.99 al año</small></span></div>
          <button onClick={() => goTo("preferences")}>Descubrir Premium <Icon name="arrow" size={14} /></button>
          <small className="plan-card__foot">El mismo precio para todas las personas.</small>
        </div>

        <div className="privacy-note"><Icon name="lock" size={14} /><span>Tu privacidad va primero. Tú eliges qué compartir.</span></div>
      </aside>

      <nav className="mobile-dock" aria-label="Navegación móvil">
        {navigation.map((item) => (
          <button key={item.id} className={section === item.id ? "mobile-dock__item mobile-dock__item--active" : "mobile-dock__item"} aria-label={item.label} aria-current={section === item.id ? "page" : undefined} onClick={() => goTo(item.id)}>
            <Icon name={item.icon} size={19} /><span>{item.label}</span>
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
  const topics = ["Todos", "Filosofía", "Arte", "Música", "Naturaleza"];
  return (
    <div className="content-wrap discover-page">
      <div className="page-intro">
        <div><div className="eyebrow"><span className="eyebrow__line" /> UN ENCUENTRO A LA VEZ</div><h1>Encuentros que empiezan<br className="desktop-break" /> en la mente.</h1><p>Personas que te encuentran por lo que piensas, sientes y valoras.</p></div>
        <button className="intro-action" onClick={() => setActiveFilter("Todos")}><span className="intro-action__icon"><Icon name="sparkle" size={17} /></span><span><strong>Sin prisa, sin máscaras</strong><small>La apariencia puede esperar.</small></span><Icon name="arrow" size={16} /></button>
      </div>

      <div className="discovery-toolbar">
        <div className="toolbar-search"><Icon name="search" size={17} /><input aria-label="Buscar por intereses, valores o lugar" placeholder="Intereses, valores o lugar…" value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></div>
        <label className="country-select"><Icon name="globe" size={16} /><select aria-label="Filtrar por país" value={countryFilter} onChange={(event) => setCountryFilter(event.target.value)}>{countryOptions.map((country) => <option key={country}>{country}</option>)}</select><Icon name="chevron" size={14} /></label>
        <button className="filter-button" onClick={() => setActiveFilter("Todos")}><Icon name="filter" size={16} /><span>Filtros</span><span className="filter-button__count">2</span></button>
      </div>

      <div className="section-row"><div className="filter-chips" aria-label="Filtrar por interés">{topics.map((topic) => <button key={topic} className={`filter-chip${activeFilter === topic ? " filter-chip--active" : ""}`} aria-pressed={activeFilter === topic} onClick={() => setActiveFilter(topic)}>{topic === "Todos" && <span className="chip-star">✳</span>}{topic}</button>)}</div><span className="results-count">{filteredPeople.length} personas con afinidad</span></div>

      <div className="people-grid">
        {filteredPeople.map((person) => (
          <PersonCard key={person.id} person={person} requested={invitations.includes(person.id)} saved={saved.includes(person.id)} canMessage={connected.includes(person.id)} onSave={() => onSave(person.id)} onConnect={() => onConnect(person)} onMessage={() => onMessage(person.id)} />
        ))}
        {filteredPeople.length === 0 && <div className="empty-state"><span className="empty-state__icon"><Icon name="search" size={20} /></span><h2>No encontramos coincidencias</h2><p>Prueba con otro interés, valor o país.</p><button className="button button--dark" onClick={() => { setQuery(""); setCountryFilter("Todos los países"); setActiveFilter("Todos"); }}>Ver todas las personas</button></div>}
      </div>

      <div className="discover-bottom"><div className="privacy-line"><Icon name="lock" size={14} /><span>Las fotos son opcionales y permanecen ocultas hasta que ambas personas quieran compartirlas.</span></div><button className="load-more" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Has llegado al comienzo <span>↑</span></button></div>
    </div>
  );
}

function PersonCard({ person, requested, saved, canMessage, onSave, onConnect, onMessage }: { person: Person; requested: boolean; saved: boolean; canMessage: boolean; onSave: () => void; onConnect: () => void; onMessage: () => void }) {
  return (
    <article className="person-card">
      <div className="person-card__art"><div className="person-card__halo" /><MaskAvatar theme={person.theme} size="large" /><span className="match-pill"><Icon name="sparkle" size={12} />{person.match}% afinidad</span><button className={`save-button${saved ? " save-button--active" : ""}`} aria-label={saved ? `Quitar a ${person.name} de guardados` : `Guardar a ${person.name}`} aria-pressed={saved} onClick={onSave}><Icon name="bookmark" size={16} /></button>{person.online && <span className="online-indicator"><i /> Disponible ahora</span>}</div>
      <div className="person-card__body"><div className="person-card__identity"><div><h2>{person.name}<span>, {person.age}</span></h2><p>{person.pronouns} <span className="identity-dot">·</span> {person.city}, {person.country}</p></div><span className="language-badge">{person.language}</span></div>
        <p className="person-card__note">“{person.note}”</p>
        <div className="person-card__tags">{person.interests.slice(0, 3).map((interest) => <span key={interest}>{interest}</span>)}</div>
        <div className="person-card__values"><span>VALORA</span>{person.values.map((value) => <b key={value}>{value}</b>)}</div>
        <div className="person-card__actions"><button className={requested ? "button button--sent" : "button button--dark"} onClick={onConnect} disabled={requested}>{requested ? <><Icon name="check" size={15} /> Invitación enviada</> : <>Conectar <Icon name="arrow" size={15} /></>}</button><button className="message-icon-button" aria-label={canMessage ? `Ver conversación con ${person.name}` : `Conecta con ${person.name} para conversar`} title={canMessage ? "Abrir conversación" : "La conversación empieza con una conexión mutua"} onClick={onMessage} disabled={!canMessage}><Icon name="message" size={17} /></button></div>
      </div>
    </article>
  );
}

function ConnectionsView({ connected, invitations, onMessage, onDiscover }: { connected: string[]; invitations: string[]; onMessage: (id: string) => void; onDiscover: () => void }) {
  const currentConnections = people.filter((person) => connected.includes(person.id));
  const sentInvitations = people.filter((person) => invitations.includes(person.id));
  return (
    <div className="content-wrap secondary-page">
      <PageHeading eyebrow="PERSONAS QUE ELEGIMOS CONOCER" title="Conexiones" description="Cada conversación empieza con un sí de ambas partes." />
      <div className="summary-strip"><div><span>CONEXIONES</span><strong>{currentConnections.length.toString().padStart(2, "0")}</strong></div><div><span>INVITACIONES</span><strong>{sentInvitations.length.toString().padStart(2, "0")}</strong></div><div><span>REVELACIONES</span><strong>00</strong></div><p><Icon name="lock" size={15} /> Tus conexiones siempre son mutuas.</p></div>
      <div className="subsection-head"><div><span className="eyebrow eyebrow--small">UN VÍNCULO A LA VEZ</span><h2>Conversaciones abiertas</h2></div><button className="quiet-link" onClick={onDiscover}>Descubrir más <Icon name="arrow" size={14} /></button></div>
      {currentConnections.length ? <div className="connections-grid">{currentConnections.map((person) => <article className="connection-card" key={person.id}><div className={`connection-card__cover connection-card__cover--${person.theme}`}><MaskAvatar theme={person.theme} size="large" /><span className="connection-card__since">CONEXIÓN MUTUA</span></div><div className="connection-card__body"><div><h3>{person.name}, {person.age}</h3><p>{person.city}, {person.country}</p></div><span className="match-pill match-pill--plain"><Icon name="sparkle" size={12} />{person.match}%</span><p className="connection-card__quote">“{person.note}”</p><button className="button button--dark button--wide" onClick={() => onMessage(person.id)}>Continuar conversación <Icon name="arrow" size={14} /></button></div></article>)}</div> : <EmptyBlock title="Tu siguiente conexión empieza aquí" text="Explora personas por intereses, valores y curiosidad compartida." action="Descubrir personas" onAction={onDiscover} />}
      <div className="subsection-head subsection-head--later"><div><span className="eyebrow eyebrow--small">A TU RITMO</span><h2>Invitaciones enviadas</h2></div><span className="muted-caption">Solo tú puedes ver esto</span></div>
      {sentInvitations.length ? <div className="invitation-list">{sentInvitations.map((person) => <div className="invitation-row" key={person.id}><MaskAvatar theme={person.theme} size="small" /><div><strong>{person.name}</strong><span>{person.city}, {person.country}</span></div><span className="invitation-status">En espera</span></div>)}</div> : <p className="empty-inline">Todavía no has enviado invitaciones. No hay prisa.</p>}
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
  return (
    <div className="content-wrap messages-page">
      <div className="messages-heading"><div><div className="eyebrow"><span className="eyebrow__line" /> CONVERSACIONES MUTUAS</div><h1>Mensajes</h1><p>Un espacio privado para descubrir cómo piensa alguien.</p></div><button className="icon-button messages-help" aria-label="Información sobre privacidad" onClick={onReveal}><Icon name="lock" size={17} /></button></div>
      <div className="chat-layout">
        <aside className="conversation-list" aria-label="Lista de conversaciones"><div className="conversation-list__head"><span>TUS CONVERSACIONES</span><button aria-label="Buscar conversación" onClick={() => demoNotice("La búsqueda estará disponible pronto") }><Icon name="search" size={16} /></button></div>{conversations.map((conversation) => <button key={conversation.id} className={`conversation-item${activeConversation === conversation.id ? " conversation-item--active" : ""}`} onClick={() => onSelect(conversation.id)}><span className="conversation-item__avatar"><MaskAvatar theme={conversation.theme} size="regular" />{conversation.online && <i />}</span><span className="conversation-item__copy"><span className="conversation-item__top"><strong>{conversation.name}</strong><small>{conversation.time}</small></span><span className="conversation-item__preview">{conversation.preview}</span></span>{conversation.unread > 0 && <span className="unread-dot">{conversation.unread}</span>}</button>)}<div className="conversation-list__note"><Icon name="shield" size={15} />Las fotos siguen ocultas.</div></aside>
        <section className="chat-room" aria-label={`Conversación con ${currentConversation?.name ?? "persona"}`}>
          <div className="chat-room__header"><MaskAvatar theme={currentConversation?.theme} size="regular" /><div><strong>{currentConversation?.name}</strong><span><i /> Conexión mutua · {matchedPerson?.match ?? 92}% de afinidad</span></div><button className="chat-room__more icon-button" aria-label="Más opciones" onClick={() => demoNotice("Las opciones de conversación estarán disponibles pronto")}><Icon name="more" size={19} /></button></div>
          <div className="chat-context"><span>✳</span><p><strong>Una conversación creada desde la curiosidad.</strong><small>Las afinidades muestran puntos de encuentro, nunca definen a una persona.</small></p><button aria-label="Conoce cómo funciona la afinidad" onClick={() => demoNotice("La afinidad muestra puntos de encuentro, nunca define a una persona")}><Icon name="sparkle" size={16} /></button></div>
          <div className="chat-messages"><div className="chat-day-label"><span /> HOY <span /></div>{currentConversation?.messages.map((message, index) => <div className={`chat-bubble-row${message.from === "me" ? " chat-bubble-row--mine" : ""}`} key={`${currentConversation.id}-${index}`}><div className={`chat-bubble chat-bubble--${message.from}`}>{message.text}<small>{message.from === "me" ? "10:40" : index === currentConversation.messages.length - 1 ? currentConversation.time : "10:36"}</small></div></div>)}<div className="chat-safety"><Icon name="lock" size={13} /> Conversación privada entre ustedes.</div></div>
          <form className="chat-composer" onSubmit={onSend}><button type="button" aria-label="Opciones para compartir una foto" className="chat-composer__icon" onClick={onReveal}><Icon name="camera" size={18} /></button><input aria-label="Escribe un mensaje" placeholder="Escribe algo que quieras compartir…" value={draft} onChange={(event) => setDraft(event.target.value)} /><button type="button" aria-label="Traducir mensaje" className="chat-composer__icon chat-composer__translate" onClick={onTranslate}><Icon name="translate" size={17} /></button><button className="chat-send" aria-label="Enviar mensaje" disabled={!draft.trim()}><Icon name="send" size={17} /></button></form>
          <button className="reveal-note" onClick={onReveal}><Icon name="lock" size={13} /> Proponer revelación de foto <span>Solo con permiso mutuo</span></button>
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
  return (
    <div className="content-wrap secondary-page agora-page">
      <PageHeading eyebrow="UN LUGAR PARA PENSAR EN VOZ ALTA" title="Ágora" description="Ideas abiertas, conversaciones generosas y espacio para disentir." />
      <div className="agora-intro"><div className="agora-intro__symbol"><Icon name="waves" size={22} /></div><p><strong>La conversación no necesita ser perfecta.</strong><span>Solo necesita curiosidad, respeto y ganas de escuchar.</span></p><span className="agora-intro__count">GLOBAL <b>·</b> 18 idiomas</span></div>
      <form className="thought-composer" onSubmit={onPublish}><MaskAvatar theme="ink" size="regular" /><div className="thought-composer__field"><label htmlFor="thought">¿Qué pregunta te acompaña hoy?</label><textarea id="thought" rows={2} maxLength={320} placeholder="Deja una idea, una pregunta o algo que estés pensando…" value={composer} onChange={(event) => setComposer(event.target.value)} /></div><div className="thought-composer__bottom"><span>{composer.length}/320 · Comparte con respeto</span><button className="button button--dark" disabled={!composer.trim()}>Publicar <Icon name="arrow" size={14} /></button></div></form>
      <div className="agora-feed-head"><div><span className="eyebrow eyebrow--small">CONVERSACIONES ABIERTAS</span><h2>Lo que estamos pensando</h2></div><button className="feed-sort" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Más recientes <Icon name="chevron" size={13} /></button></div>
      <div className="agora-feed">{posts.map((post) => <article className="thought-card" key={post.id}><div className="thought-card__author"><MaskAvatar theme={post.theme} size="small" /><div><strong>{post.author}</strong><span>{post.location}</span></div><button className="thought-card__more" aria-label={`Más opciones sobre la publicación de ${post.author}`} onClick={() => demoNotice("Las opciones de moderación estarán disponibles pronto")}><Icon name="more" size={17} /></button></div><span className="topic-label"><i />{post.topic}</span><p className="thought-card__text">{post.text}</p><div className="thought-card__actions"><button className={likedPosts.includes(post.id) ? "thought-reaction thought-reaction--active" : "thought-reaction"} aria-pressed={likedPosts.includes(post.id)} onClick={() => onLike(post.id)}><Icon name="heart" size={16} /> Me hizo pensar</button><button onClick={() => demoNotice("Los hilos de conversación estarán disponibles pronto")}><Icon name="message" size={16} /> {post.replies} respuestas</button><button className="thought-card__share" onClick={() => demoNotice("Compartir estará disponible pronto")}><Icon name="arrow" size={15} /></button></div></article>)}</div>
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
  const [selectedPeople, setSelectedPeople] = useState("Todas las personas");
  const [selectedLanguages, setSelectedLanguages] = useState("Cualquier idioma");
  return (
    <div className="content-wrap secondary-page preferences-page">
      <PageHeading eyebrow="TÚ MARCAS EL RITMO" title="Preferencias" description="Ajusta tu espacio para encontrar personas desde la apertura y la curiosidad." />
      <div className="preferences-layout"><div className="preferences-main">
        <PreferenceGroup title="A quién quieres conocer" description="Tus preferencias son privadas y las puedes cambiar cuando quieras.">
          <div className="choice-grid">{["Todas las personas", "Mujeres", "Hombres", "Personas no binarias"].map((option) => <button className={`choice-card${selectedPeople === option ? " choice-card--selected" : ""}`} key={option} aria-pressed={selectedPeople === option} onClick={() => setSelectedPeople(option)}><span className="choice-card__radio" />{option}{option === "Todas las personas" && <small>Abierto a cualquier género</small>}</button>)}</div>
        </PreferenceGroup>
        <PreferenceGroup title="Tu horizonte" description="Las conexiones pueden venir de cualquier lugar.">
          <div className="select-row"><span><Icon name="globe" size={17} /><span><strong>Países</strong><small>Sin límites geográficos</small></span></span><select aria-label="Preferencia de país"><option>Todos los países</option><option>Solo en mi región</option><option>Elegir países</option></select></div>
          <div className="select-row"><span><Icon name="message" size={17} /><span><strong>Idiomas</strong><small>Elige cómo conversar</small></span></span><select aria-label="Preferencia de idioma" value={selectedLanguages} onChange={(event) => setSelectedLanguages(event.target.value)}><option>Cualquier idioma</option><option>Español</option><option>Español e inglés</option><option>Idiomas que hablo</option></select></div>
          <div className="language-tags"><span>ES · Español</span><span>EN · English</span><button aria-label="Añadir idioma"><Icon name="plus" size={14} /></button></div>
        </PreferenceGroup>
        <PreferenceGroup title="Tu manera de estar" description="Comparte solo lo que se sienta bien para ti.">
          <ToggleRow title="Mostrar disponibilidad" description="Indica cuándo estás en línea." value={showOnline} onChange={setShowOnline} />
          <ToggleRow title="Modo tranquilo" description="Pausa las notificaciones y nuevas invitaciones." value={quietMode} onChange={setQuietMode} />
          <ToggleRow title="Descubrir personas nuevas" description="Tu perfil puede aparecer en el descubrimiento." value={openToEveryone} onChange={setOpenToEveryone} />
        </PreferenceGroup>
        <button className="button button--dark preferences-save" onClick={() => demoNotice("Preferencias guardadas en esta demostración")}>Guardar preferencias <Icon name="check" size={15} /></button>
      </div><aside className="preferences-side"><div className="premium-feature"><span className="premium-feature__icon"><Icon name="sparkle" size={20} /></span><span className="eyebrow eyebrow--small">CARNIVAL PREMIUM</span><h3>Más afinidad.<br />Más profundidad.</h3><p>Explora intereses con más detalle, descubre afinidades y conversa sin límites.</p><div className="premium-feature__price"><strong>$7.99</strong><span>USD / mes<br /><small>$59.99 USD al año</small></span></div><button className="button button--dark button--wide" onClick={onPremium}>Conocer Premium <Icon name="arrow" size={14} /></button><small>Precio igual para todas las personas.</small></div><div className="preference-promise"><Icon name="shield" size={17} /><p><strong>Un espacio inclusivo</strong><span>Carnival no favorece ni penaliza por género. Tú defines qué significa una buena conexión.</span></p></div></aside></div>
    </div>
  );
}

function SettingsView({ privacyMode, setPrivacyMode, onAction }: { privacyMode: boolean; setPrivacyMode: (value: boolean) => void; onAction: (message: string) => void }) {
  return (
    <div className="content-wrap secondary-page settings-page">
      <PageHeading eyebrow="TU ESPACIO, TUS REGLAS" title="Configuración" description="Privacidad, confianza y control siempre a tu alcance." />
      <div className="settings-layout"><div className="settings-main">
        <PreferenceGroup title="Privacidad y visibilidad" description="Elige quién puede encontrarte y qué puedes compartir.">
          <ToggleRow title="Perfil visible en Descubrir" description="Puedes pausar tu perfil sin perder tus conexiones." value={privacyMode} onChange={setPrivacyMode} />
          <button className="settings-link" onClick={() => onAction("Las fotos solo se muestran con permiso mutuo")}><span className="settings-link__icon"><Icon name="camera" size={17} /></span><span><strong>Revelación de fotos</strong><small>Ambas personas deben aceptar antes de verlas.</small></span><Icon name="chevron" size={16} /></button>
          <button className="settings-link" onClick={() => onAction("La verificación privada se habilitará pronto")}><span className="settings-link__icon"><Icon name="shield" size={17} /></span><span><strong>Verificación privada</strong><small>Ayuda a cuidar la comunidad sin exponer tu identidad.</small></span><span className="coming-soon">PRONTO</span></button>
        </PreferenceGroup>
        <PreferenceGroup title="Seguridad de la comunidad" description="Tu bienestar y el de las demás personas importa.">
          <button className="settings-link" onClick={() => onAction("Tu lista de personas bloqueadas está vacía")}><span className="settings-link__icon"><Icon name="lock" size={17} /></span><span><strong>Personas bloqueadas</strong><small>Administra quién puede ponerse en contacto contigo.</small></span><Icon name="chevron" size={16} /></button>
          <button className="settings-link" onClick={() => onAction("Puedes denunciar desde el menú de cada publicación o conversación")}><span className="settings-link__icon"><Icon name="shield" size={17} /></span><span><strong>Centro de ayuda y denuncias</strong><small>Reporta un comportamiento que te preocupe.</small></span><Icon name="chevron" size={16} /></button>
        </PreferenceGroup>
        <PreferenceGroup title="Tu cuenta" description="Gestiona tus datos y el acceso a Carnival.">
          <button className="settings-link" onClick={() => onAction("Inicio de sesión de demostración")}><span className="settings-link__icon"><Icon name="users" size={17} /></span><span><strong>Inicio de sesión y dispositivos</strong><small>Apple, Google y correo electrónico.</small></span><span className="coming-soon">PRONTO</span></button>
          <button className="settings-link" onClick={() => onAction("Exportación de datos disponible en una fase futura")}><span className="settings-link__icon"><Icon name="arrow" size={17} /></span><span><strong>Descargar mis datos</strong><small>Solicita una copia de la información de tu cuenta.</small></span><Icon name="chevron" size={16} /></button>
        </PreferenceGroup>
        <button className="signout-button" onClick={() => onAction("Esta cuenta es solo de demostración")}><Icon name="logout" size={16} /> Cerrar sesión</button>
      </div><aside className="settings-side"><div className="safety-card"><div className="safety-card__seal"><Icon name="shield" size={23} /></div><span className="eyebrow eyebrow--small">CONFIANZA POR DISEÑO</span><h3>La privacidad<br />no es un extra.</h3><p>Tu foto, identidad y datos personales están bajo tu control. En Carnival primero conocemos la mente.</p><span className="safety-card__foot"><Icon name="lock" size={13} /> Un espacio cuidado empieza con límites claros.</span></div></aside></div>
    </div>
  );
}

function ProfileView({ theme, setTheme, onSave, onEdit }: { theme: MaskTheme; setTheme: (value: MaskTheme) => void; onSave: () => void; onEdit: () => void }) {
  const themes: MaskTheme[] = ["ink", "sage", "violet", "sand", "blue", "rose"];
  return (
    <div className="content-wrap secondary-page profile-page">
      <PageHeading eyebrow="UNA VENTANA A TU MUNDO" title="Mi perfil" description="Comparte tus ideas y deja que tu máscara hable por ti." />
      <div className="profile-layout"><section className="profile-card"><div className="profile-card__cover"><span className="eyebrow eyebrow--small">TU PRESENCIA EN CARNIVAL</span><span className="profile-card__public"><i /> VISIBLE EN DESCUBRIR</span></div><div className="profile-card__main"><MaskAvatar theme={theme} size="hero" /><div><h2>Alex Rivera <span>· 30</span></h2><p>San José, Costa Rica <span>·</span> ES · EN</p><div className="profile-pronouns"><span>elle · they</span><span>Cuenta demo</span></div></div><button className="profile-edit-button" onClick={onEdit}><Icon name="sliders" size={15} /> Editar datos</button></div><div className="profile-card__content"><div className="profile-field"><span className="eyebrow eyebrow--small">SOBRE MÍ</span><p>Me gusta escuchar con tiempo, cambiar de opinión cuando aprendo algo nuevo y encontrar belleza en las preguntas difíciles.</p></div><div className="profile-field"><span className="eyebrow eyebrow--small">LO QUE ME MUEVE</span><div className="profile-tags">{["Filosofía", "Naturaleza", "Cine", "Conversaciones largas", "Café"].map((interest) => <span key={interest}>{interest}</span>)}</div></div><div className="profile-field"><span className="eyebrow eyebrow--small">MIS VALORES</span><div className="profile-tags profile-tags--value">{["Curiosidad", "Empatía"].map((value) => <span key={value}><Icon name="sparkle" size={12} />{value}</span>)}</div></div><div className="profile-field profile-field--photo"><span className="photo-lock"><Icon name="lock" size={16} /></span><div><strong>La apariencia puede esperar.</strong><p>No hay fotos públicas en tu perfil. Si dos personas quieren, pueden revelarlas en privado.</p></div></div></div></section>
      <aside className="mask-customizer"><div className="mask-customizer__preview"><div className="preview-orbit preview-orbit--one"/><div className="preview-orbit preview-orbit--two"/><MaskAvatar theme={theme} size="hero" /></div><span className="eyebrow eyebrow--small">TU MÁSCARA</span><h3>Elige cómo<br />presentarte.</h3><p>Tu máscara representa tu presencia sin mostrar una fotografía.</p><div className="mask-swatches" aria-label="Personalizar máscara">{themes.map((option) => <button className={`mask-swatch mask-swatch--${option}${theme === option ? " mask-swatch--selected" : ""}`} key={option} aria-label={`Máscara ${option}`} aria-pressed={theme === option} onClick={() => setTheme(option)}><span /></button>)}</div><button className="button button--dark button--wide" onClick={onSave}>Guardar perfil <Icon name="check" size={15} /></button><small><Icon name="lock" size={12} /> Solo tú decides qué revelar.</small></aside></div>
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
