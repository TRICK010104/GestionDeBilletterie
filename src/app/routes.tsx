import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleUserRound,
  Clock3,
  CreditCard,
  Home,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Moon,
  Plus,
  ScanLine,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Ticket,
  UserRound,
  Users,
  WifiOff,
  X,
  Zap,
} from "lucide-react";
import {
  createBrowserRouter,
  Link,
  Navigate,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router";
import { QRCodeSVG } from "qrcode.react";
import DesignSystemPage from "../design-system/DesignSystemPage";
import { readLocal, useLocalState, writeLocal } from "./local-store";

type TicketType = "solo" | "duo";
type PaymentMethod = "mtn" | "orange" | "card";

type DemoSession = {
  id: string;
  name: string;
  contact: string;
  createdAt: string;
};

type EventRecord = {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  city: string;
  venue: string;
  description: string;
  soloPrice: string;
  duoPrice: string;
  capacity: string;
  published?: boolean;
};

type ReservationDraft = {
  pass: TicketType;
  contact: string;
  channel: "sms" | "email";
  participantOne: string;
  participantTwo: string;
  paymentMethod: PaymentMethod;
};

const defaultEvent: EventRecord = {
  id: "douala-music-night",
  title: "Douala Music Night",
  category: "Concert",
  date: "2026-05-24",
  time: "19:00",
  city: "Douala",
  venue: "CanalOlympia Bessengué",
  description:
    "Une soirée live entre afro-fusion, makossa et nouvelles voix de Douala. Les portes ouvrent à 18h30.",
  soloPrice: "5000",
  duoPrice: "9000",
  capacity: "120",
  published: true,
};

const initialReservation: ReservationDraft = {
  pass: "solo",
  contact: "",
  channel: "sms",
  participantOne: "",
  participantTwo: "",
  paymentMethod: "mtn",
};

const categories = ["Tous", "Concert", "Humour", "Brunch", "Sport"];

function formatMoney(value: string | number) {
  return `${Number(value || 0).toLocaleString("fr-FR")} FCFA`;
}

function formatDate(value: string) {
  if (!value) return "Date à confirmer";
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(`${value}T12:00:00`));
}

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Korapass, accueil">
      <span className="brand-mark">
        <Ticket aria-hidden="true" />
      </span>
      <span>korapass</span>
    </Link>
  );
}

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }
  return (
    <button
      className="icon-button"
      onClick={toggle}
      aria-label={dark ? "Activer le thème clair" : "Activer le thème sombre"}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}

function AppLayout() {
  const location = useLocation();
  const isOrganizer = location.pathname.startsWith("/organisateur");
  const session = readLocal<DemoSession | null>("korapass.session", null);
  return (
    <div className="app-shell">
      <header className="app-header">
        <Brand />
        <div className="header-actions">
          <span className="network-pill">
            <WifiOff /> Mode démo local
          </span>
          {session ? (
            <Link className="account-chip" to="/compte">
              <span>{session.name.charAt(0).toUpperCase()}</span>
              <strong>{session.name.split(" ")[0]}</strong>
            </Link>
          ) : (
            <Link className="header-login" to="/connexion">
              Se connecter
            </Link>
          )}
          <ThemeButton />
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <nav className="mobile-nav" aria-label="Navigation principale">
        <NavLink to="/" end>
          <Home />
          <span>Découvrir</span>
        </NavLink>
        <NavLink to="/mes-billets">
          <Ticket />
          <span>Mes billets</span>
        </NavLink>
        <NavLink to="/organisateur">
          <LayoutDashboard />
          <span>Organiser</span>
        </NavLink>
        <NavLink to="/compte">
          <CircleUserRound />
          <span>Compte</span>
        </NavLink>
      </nav>
      <aside className="desktop-rail">
        <div>
          <span className="rail-label">{isOrganizer ? "Espace organisateur" : "Pour vous"}</span>
          <NavLink to="/" end>
            <Home />
            Découvrir
          </NavLink>
          <NavLink to="/mes-billets">
            <Ticket />
            Mes billets
          </NavLink>
          <NavLink to="/organisateur">
            <LayoutDashboard />
            Tableau de bord
          </NavLink>
          <NavLink to="/organisateur/scanner">
            <ScanLine />
            Scanner
          </NavLink>
          <NavLink to="/compte">
            <CircleUserRound />
            Mon compte
          </NavLink>
        </div>
        <Link className="rail-create" to="/organisateur/evenements/nouveau/type">
          <Plus />
          Créer un événement
        </Link>
      </aside>
    </div>
  );
}

function PageIntro({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="page-intro">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </header>
  );
}

function Poster({
  variant = "blue",
  title = "LIVE",
}: {
  variant?: "blue" | "orange" | "violet";
  title?: string;
}) {
  return (
    <div className={`poster poster--${variant}`} aria-hidden="true">
      <span className="poster-city">CM · 237</span>
      <span className="poster-ring" />
      <strong>{title}</strong>
      <i>24 / 05</i>
    </div>
  );
}

function TicketCuts() {
  return (
    <span className="ticket-cuts" aria-hidden="true">
      <i />
      <b />
      <i />
    </span>
  );
}

function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const created = readLocal<EventRecord[]>("korapass.events", []);
  const allEvents = [
    defaultEvent,
    {
      ...defaultEvent,
      id: "rire-en-grand",
      title: "Le rire en grand",
      category: "Humour",
      city: "Yaoundé",
      venue: "Institut français",
      date: "2026-06-07",
      soloPrice: "3500",
    },
    {
      ...defaultEvent,
      id: "afro-brunch",
      title: "Afro Brunch",
      category: "Brunch",
      city: "Douala",
      venue: "Bonapriso",
      date: "2026-06-15",
      soloPrice: "7500",
    },
    ...created.filter((event) => event.published),
  ];
  const filtered = allEvents.filter((event) => {
    const matchesCategory = category === "Tous" || event.category === category;
    const matchesQuery = `${event.title} ${event.city} ${event.venue}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="page catalog-page">
      <section className="catalog-hero">
        <div className="hero-copy">
          <span className="live-label">
            <Zap /> Billets instantanés, même avec peu de réseau
          </span>
          <h1>
            Ce soir peut
            <br />
            <em>devenir un souvenir.</em>
          </h1>
          <p>Découvrez les concerts, spectacles et rendez-vous qui font vibrer le Cameroun.</p>
          <label className="hero-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Rechercher un événement ou une ville</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Un artiste, une ville, une ambiance…"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Effacer la recherche">
                <X />
              </button>
            )}
          </label>
        </div>
        <div className="hero-ticket">
          <Poster />
          <TicketCuts />
          <div className="hero-ticket-info">
            <span>Prochain arrêt</span>
            <strong>Douala Music Night</strong>
            <div>
              <CalendarDays />
              24 mai · 19:00
            </div>
          </div>
        </div>
      </section>

      <section className="catalog-content">
        <div className="category-strip" aria-label="Filtrer par catégorie">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="section-title">
          <div>
            <span className="eyebrow">À l’affiche</span>
            <h2>Choisissez votre sortie</h2>
          </div>
          <span>
            {filtered.length} événement{filtered.length > 1 ? "s" : ""}
          </span>
        </div>
        {filtered.length ? (
          <div className="event-grid">
            {filtered.map((event, index) => (
              <Link
                className="event-card"
                to={`/evenements/${event.id}`}
                key={`${event.id}-${index}`}
              >
                <Poster
                  variant={index % 3 === 1 ? "orange" : index % 3 === 2 ? "violet" : "blue"}
                  title={
                    event.category === "Humour"
                      ? "RIRE"
                      : event.category === "Brunch"
                        ? "SUN"
                        : "LIVE"
                  }
                />
                <div className="event-card-copy">
                  <span className="event-date">{formatDate(event.date)}</span>
                  <h3>{event.title}</h3>
                  <p>
                    <MapPin />
                    {event.venue}, {event.city}
                  </p>
                  <div>
                    <strong>Dès {formatMoney(event.soloPrice)}</strong>
                    <ChevronRight />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search />}
            title="Aucune sortie trouvée"
            text="Essayez une autre ville ou retirez un filtre."
            action={
              <button
                className="button button--secondary"
                onClick={() => {
                  setQuery("");
                  setCategory("Tous");
                }}
              >
                Tout afficher
              </button>
            }
          />
        )}
      </section>
    </div>
  );
}

function getEvent(id?: string) {
  const created = readLocal<EventRecord[]>("korapass.events", []);
  return created.find((event) => event.id === id) ?? defaultEvent;
}

function EventPage() {
  const location = useLocation();
  const id = location.pathname.split("/").pop();
  const event = getEvent(id);
  return (
    <div className="page event-page">
      <Link className="back-link" to="/">
        <ArrowLeft />
        Retour aux événements
      </Link>
      <div className="event-detail">
        <Poster />
        <div className="event-detail-copy">
          <span className="eyebrow">
            {event.category} · {event.city}
          </span>
          <h1>{event.title}</h1>
          <p className="event-lead">{event.description}</p>
          <div className="event-facts">
            <div>
              <CalendarDays />
              <span>
                <small>Date</small>
                <strong>
                  {formatDate(event.date)} · {event.time}
                </strong>
              </span>
            </div>
            <div>
              <MapPin />
              <span>
                <small>Lieu</small>
                <strong>
                  {event.venue}, {event.city}
                </strong>
              </span>
            </div>
          </div>
          <div className="low-network-note">
            <WifiOff />
            <span>
              <strong>Billets disponibles hors ligne</strong>Une fois chargé, votre QR reste sur cet
              appareil.
            </span>
          </div>
          <Link className="button button--primary button--wide" to="/reservation/pass">
            Choisir mon pass <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}

function FlowShell({
  step,
  total = 4,
  title,
  children,
  backTo,
}: {
  step: number;
  total?: number;
  title: string;
  children: ReactNode;
  backTo: string;
}) {
  return (
    <div className="flow-page">
      <div className="flow-topline">
        <Link className="back-link" to={backTo}>
          <ArrowLeft />
          Retour
        </Link>
        <span>
          Étape {step} sur {total}
        </span>
      </div>
      <div className="step-track">
        <i style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <div className="flow-card">
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

function PassPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.reservation", initialReservation);
  const [busy, setBusy] = useState(false);
  function next() {
    if (busy) return;
    setBusy(true);
    window.setTimeout(() => navigate("/reservation/connexion"), 450);
  }
  return (
    <FlowShell step={1} title="Avec qui venez-vous ?" backTo="/evenements/douala-music-night">
      <p className="flow-help">
        Choisissez un pass. Les places sont gardées pendant 10 minutes à l’étape suivante.
      </p>
      <div className="choice-list">
        {[
          {
            id: "solo" as const,
            label: "Pass Solo",
            note: "1 personne · 1 billet",
            price: "5 000 FCFA",
            icon: <CircleUserRound />,
          },
          {
            id: "duo" as const,
            label: "Pass Duo",
            note: "2 personnes · 2 billets",
            price: "9 000 FCFA",
            icon: <Users />,
          },
        ].map((pass) => (
          <button
            key={pass.id}
            className={`choice-card ${draft.pass === pass.id ? "selected" : ""}`}
            onClick={() => setDraft({ ...draft, pass: pass.id })}
          >
            <span className="choice-icon">{pass.icon}</span>
            <span>
              <strong>{pass.label}</strong>
              <small>{pass.note}</small>
            </span>
            <b>{pass.price}</b>
            <i>{draft.pass === pass.id && <Check />}</i>
          </button>
        ))}
      </div>
      <div className="flow-total">
        <span>Total</span>
        <strong>{draft.pass === "duo" ? "9 000" : "5 000"} FCFA</strong>
      </div>
      <button className="button button--primary button--wide" disabled={busy} onClick={next}>
        {busy ? "Réservation…" : "Garder mes places"}
        <ArrowRight />
      </button>
    </FlowShell>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.reservation", initialReservation);
  const [error, setError] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (draft.contact.trim().length < 6) {
      setError("Saisissez un numéro ou une adresse e-mail valide.");
      return;
    }
    setError("");
    navigate("/reservation/participants");
  }
  return (
    <FlowShell step={2} title="Où envoyer vos billets ?" backTo="/reservation/pass">
      <div className="segmented">
        <button
          className={draft.channel === "sms" ? "active" : ""}
          onClick={() => setDraft({ ...draft, channel: "sms", contact: "" })}
        >
          <Smartphone />
          SMS
        </button>
        <button
          className={draft.channel === "email" ? "active" : ""}
          onClick={() => setDraft({ ...draft, channel: "email", contact: "" })}
        >
          <Mail />
          E-mail
        </button>
      </div>
      <form className="form-stack" onSubmit={submit}>
        <Field
          label={draft.channel === "sms" ? "Numéro de téléphone" : "Adresse e-mail"}
          hint="Enregistré uniquement sur cet appareil pour cette démo."
          error={error}
        >
          <input
            type={draft.channel === "sms" ? "tel" : "email"}
            value={draft.contact}
            onChange={(event) => setDraft({ ...draft, contact: event.target.value })}
            placeholder={draft.channel === "sms" ? "+237 6 99 00 00 00" : "vous@exemple.com"}
          />
        </Field>
        <button className="button button--primary button--wide" type="submit">
          Continuer <ArrowRight />
        </button>
      </form>
      <ReservationTimer />
    </FlowShell>
  );
}

function ParticipantsPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.reservation", initialReservation);
  const [error, setError] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!draft.participantOne.trim() || (draft.pass === "duo" && !draft.participantTwo.trim())) {
      setError("Ajoutez le nom de chaque participant.");
      return;
    }
    setError("");
    navigate("/reservation/paiement");
  }
  return (
    <FlowShell
      step={3}
      title={draft.pass === "duo" ? "Qui utilisera les 2 billets ?" : "Qui utilisera ce billet ?"}
      backTo="/reservation/connexion"
    >
      <form className="form-stack" onSubmit={submit}>
        <Field label="Participant 1" hint="Le nom sera affiché sur le billet.">
          <input
            value={draft.participantOne}
            onChange={(event) => setDraft({ ...draft, participantOne: event.target.value })}
            placeholder="Nom et prénom"
          />
        </Field>
        {draft.pass === "duo" && (
          <Field label="Participant 2">
            <input
              value={draft.participantTwo}
              onChange={(event) => setDraft({ ...draft, participantTwo: event.target.value })}
              placeholder="Nom et prénom"
            />
          </Field>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button button--primary button--wide" type="submit">
          Choisir le paiement <ArrowRight />
        </button>
      </form>
      <ReservationTimer />
    </FlowShell>
  );
}

function PaymentPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.reservation", initialReservation);
  const [status, setStatus] = useState<"idle" | "pending" | "confirmed" | "refused" | "expired">(
    "idle",
  );
  const methods = [
    { id: "mtn" as const, label: "MTN MoMo", note: "Validez sur votre téléphone", mark: "MTN" },
    {
      id: "orange" as const,
      label: "Orange Money",
      note: "Validez avec votre code secret",
      mark: "OM",
    },
    { id: "card" as const, label: "Carte bancaire", note: "Visa ou Mastercard", mark: "VISA" },
  ];
  function pay() {
    if (status !== "idle") return;
    setStatus("pending");
  }
  function confirmPayment() {
    const participants = [
      draft.participantOne || "Participant démo",
      ...(draft.pass === "duo" ? [draft.participantTwo || "Second participant"] : []),
    ];
    writeLocal(
      "korapass.tickets",
      participants.map((name, index) => ({
        name,
        code: `KORAPASS-DMN-${Date.now()}-${index + 1}`,
      })),
    );
    setStatus("confirmed");
  }
  return (
    <FlowShell
      step={4}
      title={
        status === "pending"
          ? "Validez sur votre téléphone"
          : status === "confirmed"
            ? "Paiement confirmé"
            : status === "refused"
              ? "Paiement refusé"
              : status === "expired"
                ? "Demande expirée"
                : "Comment voulez-vous payer ?"
      }
      backTo="/reservation/participants"
    >
      {status === "idle" ? (
        <>
          <div className="payment-list">
            {methods.map((method) => (
              <button
                key={method.id}
                className={`payment-card ${draft.paymentMethod === method.id ? "selected" : ""}`}
                onClick={() => setDraft({ ...draft, paymentMethod: method.id })}
              >
                <span>{method.mark}</span>
                <span>
                  <strong>{method.label}</strong>
                  <small>{method.note}</small>
                </span>
                {draft.paymentMethod === method.id && <CheckCircle2 />}
              </button>
            ))}
          </div>
          <div className="flow-total">
            <span>À payer</span>
            <strong>{draft.pass === "duo" ? "9 000" : "5 000"} FCFA</strong>
          </div>
          <button className="button button--primary button--wide" onClick={pay}>
            Payer maintenant <ShieldCheck />
          </button>
        </>
      ) : (
        <div className={`payment-wait ${status}`}>
          {status === "pending" ? (
            <>
              <span className="phone-pulse">
                <Smartphone />
              </span>
              <p>Une demande a été envoyée. Revenez ici après validation.</p>
              <div className="loading-dots">
                <i />
                <i />
                <i />
              </div>
              <div className="demo-results" aria-label="Simuler le résultat du paiement">
                <span>Résultat de démonstration</span>
                <button onClick={confirmPayment}>Confirmer</button>
                <button onClick={() => setStatus("refused")}>Refuser</button>
                <button onClick={() => setStatus("expired")}>Expirer</button>
              </div>
            </>
          ) : status === "confirmed" ? (
            <>
              <span className="success-seal">
                <Check />
              </span>
              <p>Vos billets sont prêts.</p>
              <button
                className="button button--primary"
                onClick={() => navigate("/reservation/demo/billets")}
              >
                Voir mes billets <ArrowRight />
              </button>
            </>
          ) : (
            <>
              <span className="payment-failure">
                <X />
              </span>
              <p>
                {status === "refused"
                  ? "Aucun montant n’a été débité. Vérifiez votre solde puis réessayez."
                  : "La validation a pris trop de temps. Lancez une nouvelle demande."}
              </p>
              <button className="button button--primary" onClick={() => setStatus("idle")}>
                Réessayer
              </button>
            </>
          )}
        </div>
      )}
    </FlowShell>
  );
}

function ReservationTimer() {
  const [seconds, setSeconds] = useState(600);
  useEffect(() => {
    const interval = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(interval);
  }, []);
  return (
    <div className="timer">
      <Clock3 />
      <span>Places gardées</span>
      <strong>
        {Math.floor(seconds / 60)
          .toString()
          .padStart(2, "0")}
        :{(seconds % 60).toString().padStart(2, "0")}
      </strong>
    </div>
  );
}

function TicketsPage() {
  const tickets = readLocal<{ name: string; code: string }[]>("korapass.tickets", []);
  const displayTickets = tickets.length
    ? tickets
    : [{ name: "Votre billet démo", code: "KORAPASS-DEMO-DMN-001" }];
  return (
    <div className="page tickets-page">
      <PageIntro
        eyebrow="Disponible hors ligne"
        title={displayTickets.length > 1 ? "Vos billets sont prêts" : "Votre billet est prêt"}
        description="Gardez cette page sur votre téléphone. Chaque QR est unique."
      />
      <div className="offline-banner">
        <WifiOff />
        <span>
          <strong>Enregistré sur cet appareil</strong>Le QR reste lisible sans réseau une fois
          chargé.
        </span>
      </div>
      <div className="ticket-grid">
        {displayTickets.map((ticket, index) => (
          <article className="qr-ticket" key={ticket.code}>
            <div className="qr-ticket-head">
              <span>DOUALA · 24 MAI</span>
              <strong>
                Douala
                <br />
                Music Night
              </strong>
              <small>CanalOlympia Bessengué · 19:00</small>
            </div>
            <TicketCuts />
            <div className="qr-ticket-code">
              <QRCodeSVG value={ticket.code} size={176} level="H" />
              <strong>{ticket.name}</strong>
              <span>
                Pass {displayTickets.length > 1 ? "Duo" : "Solo"} · Billet {index + 1}/
                {displayTickets.length}
              </span>
            </div>
          </article>
        ))}
      </div>
      <Link className="button button--secondary" to="/">
        Découvrir d’autres événements
      </Link>
    </div>
  );
}

function OrganizerHomePage() {
  const events = readLocal<EventRecord[]>("korapass.events", []);
  const active = events.find((event) => event.published) ?? defaultEvent;
  return (
    <div className="page organizer-page">
      <PageIntro
        eyebrow="Bonjour, Mireille"
        title="La salle se remplit."
        description="Suivez vos ventes ou préparez votre prochain événement."
        action={
          <Link className="button button--primary" to="/organisateur/evenements/nouveau/type">
            <Plus />
            Créer un événement
          </Link>
        }
      />
      <div className="metric-grid">
        <article className="metric metric--hero">
          <span>Recettes</span>
          <strong>486 500</strong>
          <small>FCFA encaissés</small>
          <i>+18% cette semaine</i>
        </article>
        <article className="metric">
          <Ticket />
          <span>Billets vendus</span>
          <strong>73</strong>
          <small>sur {active.capacity}</small>
        </article>
        <article className="metric">
          <Users />
          <span>Entrées scannées</span>
          <strong>18</strong>
          <small>ce soir</small>
        </article>
      </div>
      <section className="dashboard-event">
        <Poster />
        <div>
          <span className="status status--live">
            <i />
            En vente
          </span>
          <h2>{active.title}</h2>
          <p>
            <CalendarDays />
            {formatDate(active.date)} · {active.time}
          </p>
          <div className="sales-progress">
            <span>
              <i />
            </span>
            <small>73 billets vendus sur {active.capacity}</small>
          </div>
          <div className="dashboard-actions">
            <Link className="button button--primary" to="/organisateur/scanner">
              <ScanLine />
              Scanner
            </Link>
            <Link className="button button--secondary" to="/organisateur/ventes">
              <BarChart3 />
              Voir les ventes
            </Link>
          </div>
        </div>
      </section>
      {events.length > 0 && (
        <section className="saved-drafts">
          <div className="section-title">
            <div>
              <span className="eyebrow">Sur cet appareil</span>
              <h2>Vos événements</h2>
            </div>
          </div>
          {events.map((event) => (
            <div className="saved-row" key={event.id}>
              <span className={event.published ? "published" : ""}>
                <Ticket />
              </span>
              <div>
                <strong>{event.title}</strong>
                <small>
                  {event.published ? "Publié" : "Brouillon"} · {event.city}
                </small>
              </div>
              <ChevronRight />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

// REMOVED: the organizer-only login was replaced by the shared /connexion and /inscription flow.

function OrganizerFlow({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  const labels = ["Type", "Détails", "Pass", "Vérification"];
  return (
    <div className="page organizer-flow">
      <Link
        className="back-link"
        to={
          step === 1
            ? "/organisateur"
            : [
                "/organisateur",
                "/organisateur/evenements/nouveau/type",
                "/organisateur/evenements/nouveau/details",
                "/organisateur/evenements/nouveau/pass",
              ][step - 1]
        }
      >
        <ArrowLeft />
        Retour
      </Link>
      <div className="organizer-steps">
        {labels.map((label, index) => (
          <div className={index + 1 <= step ? "active" : ""} key={label}>
            <span>{index + 1 < step ? <Check /> : index + 1}</span>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className="organizer-form-card">
        <span className="eyebrow">Étape {step} sur 4</span>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

function EventTypePage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.eventDraft", defaultEvent);
  return (
    <OrganizerFlow step={1} title="Quel moment préparez-vous ?">
      <p className="flow-help">Le type nous aide à présenter votre événement clairement.</p>
      <div className="type-grid">
        {["Concert", "Humour", "Brunch", "Sport"].map((type) => (
          <button
            className={draft.category === type ? "selected" : ""}
            key={type}
            onClick={() => setDraft({ ...draft, category: type })}
          >
            <span>
              {type === "Concert" ? (
                <Sparkles />
              ) : type === "Humour" ? (
                <Zap />
              ) : type === "Sport" ? (
                <Users />
              ) : (
                <Sun />
              )}
            </span>
            <strong>{type}</strong>
            {draft.category === type && <Check />}
          </button>
        ))}
      </div>
      <button
        className="button button--primary button--wide"
        onClick={() => navigate("/organisateur/evenements/nouveau/details")}
      >
        Décrire l’événement <ArrowRight />
      </button>
    </OrganizerFlow>
  );
}

function EventDetailsPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.eventDraft", defaultEvent);
  function update(field: keyof EventRecord, value: string) {
    setDraft({ ...draft, [field]: value });
  }
  return (
    <OrganizerFlow step={2} title="Donnez envie de venir.">
      <form
        className="form-stack two-column-form"
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/organisateur/evenements/nouveau/pass");
        }}
      >
        <Field label="Nom de l’événement" className="field-full">
          <input
            required
            value={draft.title}
            onChange={(event) => update("title", event.target.value)}
            placeholder="Ex. Douala Music Night"
          />
        </Field>
        <Field label="Date">
          <input
            required
            type="date"
            value={draft.date}
            onChange={(event) => update("date", event.target.value)}
          />
        </Field>
        <Field label="Heure">
          <input
            required
            type="time"
            value={draft.time}
            onChange={(event) => update("time", event.target.value)}
          />
        </Field>
        <Field label="Ville">
          <input
            required
            value={draft.city}
            onChange={(event) => update("city", event.target.value)}
            placeholder="Douala"
          />
        </Field>
        <Field label="Lieu">
          <input
            required
            value={draft.venue}
            onChange={(event) => update("venue", event.target.value)}
            placeholder="Nom de la salle"
          />
        </Field>
        <Field
          label="Description"
          hint="Une phrase courte suffit pour cette démo."
          className="field-full"
        >
          <textarea
            value={draft.description}
            onChange={(event) => update("description", event.target.value)}
            rows={4}
          />
        </Field>
        <button className="button button--primary button--wide field-full" type="submit">
          Configurer les pass <ArrowRight />
        </button>
      </form>
    </OrganizerFlow>
  );
}

function EventPassPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalState("korapass.eventDraft", defaultEvent);
  function update(field: keyof EventRecord, value: string) {
    setDraft({ ...draft, [field]: value });
  }
  return (
    <OrganizerFlow step={3} title="Fixez vos prix et vos places.">
      <form
        className="form-stack"
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/organisateur/evenements/nouveau/recapitulatif");
        }}
      >
        <div className="pass-editor">
          <div>
            <span className="choice-icon">
              <CircleUserRound />
            </span>
            <span>
              <strong>Pass Solo</strong>
              <small>Pour une personne</small>
            </span>
          </div>
          <Field label="Prix en FCFA">
            <input
              type="number"
              min="0"
              required
              value={draft.soloPrice}
              onChange={(event) => update("soloPrice", event.target.value)}
            />
          </Field>
        </div>
        <div className="pass-editor">
          <div>
            <span className="choice-icon">
              <Users />
            </span>
            <span>
              <strong>Pass Duo</strong>
              <small>Deux noms, deux QR</small>
            </span>
          </div>
          <Field label="Prix en FCFA">
            <input
              type="number"
              min="0"
              required
              value={draft.duoPrice}
              onChange={(event) => update("duoPrice", event.target.value)}
            />
          </Field>
        </div>
        <Field label="Capacité totale" hint="Nombre maximum de personnes admises.">
          <input
            type="number"
            min="1"
            required
            value={draft.capacity}
            onChange={(event) => update("capacity", event.target.value)}
          />
        </Field>
        <button className="button button--primary button--wide" type="submit">
          Vérifier l’événement <ArrowRight />
        </button>
      </form>
    </OrganizerFlow>
  );
}

function EventSummaryPage() {
  const navigate = useNavigate();
  const [draft] = useLocalState("korapass.eventDraft", defaultEvent);
  function publish() {
    const events = readLocal<EventRecord[]>("korapass.events", []);
    const record = {
      ...draft,
      id: draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      published: true,
    };
    writeLocal("korapass.events", [...events.filter((event) => event.id !== record.id), record]);
    navigate("/organisateur/evenements/nouveau/confirmation");
  }
  return (
    <OrganizerFlow step={4} title="Tout est prêt à être publié.">
      <div className="summary-ticket">
        <Poster title={draft.category === "Humour" ? "RIRE" : "LIVE"} />
        <div>
          <span className="status status--draft">Aperçu</span>
          <h2>{draft.title}</h2>
          <p>
            <CalendarDays />
            {formatDate(draft.date)} · {draft.time}
          </p>
          <p>
            <MapPin />
            {draft.venue}, {draft.city}
          </p>
        </div>
      </div>
      <div className="summary-list">
        <div>
          <span>Pass Solo</span>
          <strong>{formatMoney(draft.soloPrice)}</strong>
        </div>
        <div>
          <span>Pass Duo</span>
          <strong>{formatMoney(draft.duoPrice)}</strong>
        </div>
        <div>
          <span>Capacité</span>
          <strong>{draft.capacity} personnes</strong>
        </div>
      </div>
      <p className="local-disclaimer">
        <WifiOff />
        Cette publication est enregistrée uniquement dans ce navigateur.
      </p>
      <button className="button button--primary button--wide" onClick={publish}>
        Publier l’événement <Sparkles />
      </button>
    </OrganizerFlow>
  );
}

function EventConfirmationPage() {
  const [draft] = useLocalState("korapass.eventDraft", defaultEvent);
  return (
    <div className="celebration-page">
      <span className="success-seal">
        <Check />
      </span>
      <span className="eyebrow">Événement publié localement</span>
      <h1>
        {draft.title}
        <br />
        est prêt à accueillir du monde.
      </h1>
      <p>Il apparaît maintenant dans le catalogue de cet appareil.</p>
      <div>
        <Link className="button button--primary" to="/">
          Voir dans le catalogue
        </Link>
        <Link className="button button--secondary" to="/organisateur">
          Retour au tableau de bord
        </Link>
      </div>
    </div>
  );
}

function SalesPage() {
  return (
    <div className="page">
      <PageIntro
        eyebrow="Douala Music Night"
        title="73 billets vendus"
        description="486 500 FCFA encaissés sur cet appareil de démonstration."
        action={
          <Link className="button button--primary" to="/organisateur/scanner">
            <ScanLine />
            Scanner
          </Link>
        }
      />
      <div className="sales-table">
        <div className="sales-table-head">
          <span>Acheteur</span>
          <span>Pass</span>
          <span>Montant</span>
          <span>État</span>
        </div>
        {[
          ["Jules N.", "Solo", "5 000 FCFA"],
          ["Aïcha M.", "Duo", "9 000 FCFA"],
          ["Serge K.", "Solo", "5 000 FCFA"],
          ["Marthe E.", "Duo", "9 000 FCFA"],
        ].map((row, index) => (
          <div className="sales-table-row" key={row[0]}>
            <span>
              <i>
                {row[0]
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </i>
              <strong>{row[0]}</strong>
            </span>
            <span>{row[1]}</span>
            <span>{row[2]}</span>
            <span className="status status--paid">
              <Check />
              Payé
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScannerPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<"idle" | "valid" | "invalid">("idle");
  function validate() {
    setResult(code.trim().length > 5 ? "valid" : "invalid");
  }
  return (
    <div className="scanner-page">
      <header>
        <Link to="/organisateur">
          <ArrowLeft />
        </Link>
        <strong>Contrôle des billets</strong>
        <span className="status status--live">
          <i />
          Prêt
        </span>
      </header>
      <div className="scanner-body">
        <div className="camera-frame">
          <span />
          <span />
          <span />
          <span />
          <ScanLine />
        </div>
        <h1>Placez le QR dans le cadre</h1>
        <p>La caméra sera connectée au backend plus tard. Testez l’interface avec un code.</p>
        <label className="scanner-input">
          <span>Code du billet</span>
          <input
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setResult("idle");
            }}
            placeholder="Ex. KORAPASS-DMN-001"
          />
        </label>
        <button className="button button--primary" onClick={validate}>
          <Camera />
          Valider ce code
        </button>
      </div>
      {result !== "idle" && (
        <div className={`scan-toast ${result}`}>
          <span>{result === "valid" ? <Check /> : <X />}</span>
          <div>
            <strong>{result === "valid" ? "Billet valide" : "Code incomplet"}</strong>
            <p>
              {result === "valid"
                ? "Jules N. · Pass Solo · Entrée autorisée"
                : "Saisissez au moins 6 caractères puis réessayez."}
            </p>
          </div>
          <button
            onClick={() => {
              setResult("idle");
              setCode("");
            }}
          >
            Continuer
          </button>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  hint,
  error,
  className = "",
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      <div className={error ? "has-error" : ""}>{children}</div>
      {(error || hint) && <small className={error ? "error" : ""}>{error || hint}</small>}
    </label>
  );
}

function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span>{icon}</span>
      <h2>{title}</h2>
      <p>{text}</p>
      {action}
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="not-found">
      <span>404</span>
      <h1>Ce billet ne mène nulle part.</h1>
      <p>La page demandée n’existe pas ou a été déplacée.</p>
      <Link className="button button--primary" to="/">
        Retour aux événements
      </Link>
    </div>
  );
}

// [ADDED · BLUE] Route-level session guard for every protected Korapass screen.
function ProtectedRoutes() {
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  const [session, setSession] = useState<DemoSession | null>(null);

  useEffect(() => {
    setSession(readLocal<DemoSession | null>("korapass.session", null));
    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div className="session-loading" role="status" aria-live="polite">
        <span className="brand-mark">
          <Ticket aria-hidden="true" />
        </span>
        <strong>Vérification de votre session…</strong>
        <i />
      </div>
    );
  }

  if (!session) {
    return (
      <Navigate
        to="/connexion"
        replace
        state={{ from: `${location.pathname}${location.search}${location.hash}` }}
      />
    );
  }

  return <Outlet />;
}

// [ADDED · BLUE] Shared French connection and registration experience.
function AuthAccessPage({ mode }: { mode: "connexion" | "inscription" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = mode === "inscription";
  const destination = (location.state as { from?: string } | null)?.from ?? "/compte";
  const existingProfile = readLocal<DemoSession | null>("korapass.profile", null);
  const [name, setName] = useState(existingProfile?.name ?? "");
  const [contact, setContact] = useState(existingProfile?.contact ?? "");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (readLocal<DemoSession | null>("korapass.session", null)) {
      navigate(destination, { replace: true });
    }
  }, [destination, navigate]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const cleanContact = contact.trim();
    const cleanName = name.trim();

    if (isSignup && cleanName.length < 2) {
      setError("Indiquez votre nom pour personnaliser votre compte.");
      return;
    }
    if (cleanContact.length < 6) {
      setError("Saisissez un numéro ou une adresse e-mail valide.");
      return;
    }
    if (password.length < 6) {
      setError("Utilisez au moins 6 caractères pour cette démonstration.");
      return;
    }
    if (isSignup && password !== confirmation) {
      setError("Les deux mots de passe ne correspondent pas.");
      return;
    }
    if (isSignup && !accepted) {
      setError("Acceptez les conditions pour créer le compte de démonstration.");
      return;
    }

    setError("");
    setBusy(true);
    const displayName =
      cleanName ||
      existingProfile?.name ||
      cleanContact.split("@")[0].replace(/[._-]+/g, " ") ||
      "Invité";
    const session: DemoSession = {
      id: existingProfile?.id ?? crypto.randomUUID(),
      name: displayName,
      contact: cleanContact,
      createdAt: existingProfile?.createdAt ?? new Date().toISOString(),
    };

    window.setTimeout(() => {
      writeLocal("korapass.profile", session);
      writeLocal("korapass.session", session);
      navigate(destination, { replace: true });
    }, 450);
  }

  return (
    <main className="access-page">
      <section className="access-story">
        <Brand />
        <div className="access-story-copy">
          <span className="eyebrow">Votre place vous attend</span>
          <h1>
            Un compte.
            <br />
            Tous vos <em>moments.</em>
          </h1>
          <p>Retrouvez vos billets, vos réservations et vos événements sur cet appareil.</p>
          <div className="access-ticket-strip">
            <span>
              <Ticket /> Billets regroupés
            </span>
            <span>
              <WifiOff /> QR accessibles hors ligne
            </span>
          </div>
        </div>
        <small>Korapass · Billetterie locale de démonstration</small>
      </section>

      <section className="access-panel">
        <div className="access-panel-inner">
          <Link className="back-link" to="/">
            <ArrowLeft /> Retour au catalogue
          </Link>
          <span className="eyebrow">
            {isSignup ? "Nouveau sur Korapass" : "Heureux de vous revoir"}
          </span>
          <h2>{isSignup ? "Créer votre compte" : "Se connecter"}</h2>
          <p>
            {isSignup
              ? "Vos informations restent dans ce navigateur pour la démonstration."
              : "Accédez à vos billets et continuez là où vous vous étiez arrêté."}
          </p>

          <form className="access-form" onSubmit={submit} noValidate>
            {isSignup && (
              <Field label="Nom complet">
                <span className="field-icon">
                  <UserRound />
                </span>
                <input
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Ex. Mireille N."
                />
              </Field>
            )}
            <Field label="Téléphone ou e-mail">
              <span className="field-icon">
                <Mail />
              </span>
              <input
                autoComplete="username"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder="+237 6 99 00 00 00"
              />
            </Field>
            <Field label="Mot de passe" hint="Il n’est jamais enregistré dans le navigateur.">
              <span className="field-icon">
                <LockKeyhole />
              </span>
              <input
                type="password"
                autoComplete={isSignup ? "new-password" : "current-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="6 caractères minimum"
              />
            </Field>
            {isSignup && (
              <>
                <Field label="Confirmer le mot de passe">
                  <span className="field-icon">
                    <ShieldCheck />
                  </span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmation}
                    onChange={(event) => setConfirmation(event.target.value)}
                    placeholder="Saisissez-le à nouveau"
                  />
                </Field>
                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                  />
                  <span>J’accepte les conditions de cette démonstration locale.</span>
                </label>
              </>
            )}
            {error && (
              <p className="access-error" role="alert">
                {error}
              </p>
            )}
            <button className="button button--primary button--wide" type="submit" disabled={busy}>
              {busy
                ? isSignup
                  ? "Création du compte…"
                  : "Connexion…"
                : isSignup
                  ? "Créer mon compte"
                  : "Se connecter"}
              {!busy && <ArrowRight />}
            </button>
          </form>

          <p className="access-switch">
            {isSignup ? "Vous avez déjà un compte ?" : "Pas encore de compte ?"}
            <Link to={isSignup ? "/connexion" : "/inscription"} state={location.state}>
              {isSignup ? "Se connecter" : "Créer un compte"}
            </Link>
          </p>
          <div className="demo-security-note">
            <ShieldCheck />
            <span>
              <strong>Session de démonstration</strong>Ce garde organise l’interface, mais ne
              remplace pas une sécurité backend.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

// [ADDED · BLUE] Local account screen and session logout action.
function AccountPage() {
  const navigate = useNavigate();
  const session = readLocal<DemoSession | null>("korapass.session", null);
  const tickets = readLocal<{ name: string; code: string }[]>("korapass.tickets", []);
  const events = readLocal<EventRecord[]>("korapass.events", []);

  function logout() {
    window.localStorage.removeItem("korapass.session");
    navigate("/connexion", { replace: true });
  }

  if (!session) return null;

  return (
    <div className="page account-page">
      <PageIntro
        eyebrow="Votre espace"
        title={`Bonjour, ${session.name.split(" ")[0]}.`}
        description="Vos informations de démonstration sont conservées uniquement sur cet appareil."
        action={
          <button className="button button--secondary" onClick={logout}>
            <LogOut /> Se déconnecter
          </button>
        }
      />
      <section className="account-profile">
        <div className="account-avatar">{session.name.charAt(0).toUpperCase()}</div>
        <div>
          <span>Compte Korapass</span>
          <h2>{session.name}</h2>
          <p>{session.contact}</p>
        </div>
        <span className="status status--paid">
          <Check />
          Session active
        </span>
      </section>
      <div className="account-grid">
        <Link to="/mes-billets">
          <span>
            <Ticket />
          </span>
          <div>
            <strong>Mes billets</strong>
            <small>
              {tickets.length} billet{tickets.length > 1 ? "s" : ""} enregistré
              {tickets.length > 1 ? "s" : ""}
            </small>
          </div>
          <ChevronRight />
        </Link>
        <Link to="/organisateur">
          <span>
            <LayoutDashboard />
          </span>
          <div>
            <strong>Mes événements</strong>
            <small>
              {events.length} événement{events.length > 1 ? "s" : ""} local
              {events.length > 1 ? "aux" : ""}
            </small>
          </div>
          <ChevronRight />
        </Link>
      </div>
      <div className="account-local-note">
        <WifiOff />
        <div>
          <strong>Données locales</strong>
          <p>
            Supprimer les données du navigateur effacera cette session, les brouillons et les
            billets de démonstration.
          </p>
        </div>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: CatalogPage },
      // [ADDED · BLUE] All business routes are nested under the session guard.
      {
        Component: ProtectedRoutes,
        children: [
          { path: "compte", Component: AccountPage },
          { path: "evenements/:eventId", Component: EventPage },
          { path: "reservation/pass", Component: PassPage },
          { path: "reservation/connexion", Component: LoginPage },
          { path: "reservation/participants", Component: ParticipantsPage },
          { path: "reservation/paiement", Component: PaymentPage },
          { path: "reservation/:reservationId/billets", Component: TicketsPage },
          { path: "mes-billets", Component: TicketsPage },
          { path: "organisateur", Component: OrganizerHomePage },
          { path: "organisateur/ventes", Component: SalesPage },
          { path: "organisateur/evenements/nouveau/type", Component: EventTypePage },
          { path: "organisateur/evenements/nouveau/details", Component: EventDetailsPage },
          { path: "organisateur/evenements/nouveau/pass", Component: EventPassPage },
          {
            path: "organisateur/evenements/nouveau/recapitulatif",
            Component: EventSummaryPage,
          },
          {
            path: "organisateur/evenements/nouveau/confirmation",
            Component: EventConfirmationPage,
          },
        ],
      },
    ],
  },
  // [ADDED · BLUE] Public authentication routes.
  { path: "/connexion", element: <AuthAccessPage mode="connexion" /> },
  { path: "/inscription", element: <AuthAccessPage mode="inscription" /> },
  {
    Component: ProtectedRoutes,
    children: [
      { path: "/organisateur/scanner", Component: ScannerPage },
      { path: "/design-system", Component: DesignSystemPage },
    ],
  },
  { path: "*", Component: NotFoundPage },
]);
