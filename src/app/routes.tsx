import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Home,
  MapPin,
  ScanLine,
  Search,
  SignalLow,
  Ticket,
  Users,
  WalletCards,
} from "lucide-react";
import { createBrowserRouter, Link, NavLink, Outlet, useNavigate } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import DesignSystemPage from "../design-system/DesignSystemPage";

type EventCardProps = {
  date: string;
  day: string;
  title: string;
  venue: string;
  price: string;
  tone: "blue" | "orange" | "purple";
  soldOut?: boolean;
};

const events: EventCardProps[] = [
  {
    date: "24",
    day: "MAI",
    title: "Douala Music Night",
    venue: "CanalOlympia Bessengué",
    price: "Dès 5 000 FCFA",
    tone: "blue",
  },
  {
    date: "07",
    day: "JUIN",
    title: "Le rire en grand",
    venue: "Institut français, Yaoundé",
    price: "Dès 3 500 FCFA",
    tone: "orange",
  },
  {
    date: "15",
    day: "JUIN",
    title: "Afro Brunch",
    venue: "Bonapriso, Douala",
    price: "Complet",
    tone: "purple",
    soldOut: true,
  },
];

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Ticketi, accueil">
      <span className="brand-mark">
        <Ticket size={19} strokeWidth={2.6} />
      </span>
      <span>ticketi</span>
    </Link>
  );
}

function RootLayout() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Brand />
        <Link className="avatar-button" to="/organisateur" aria-label="Espace organisateur">
          <CircleUserRound size={23} />
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
      <nav className="bottom-nav" aria-label="Navigation principale">
        <NavLink to="/" end>
          <Home />
          <span>Découvrir</span>
        </NavLink>
        <NavLink to="/mes-billets">
          <Ticket />
          <span>Mes billets</span>
        </NavLink>
        <NavLink to="/organisateur">
          <CircleUserRound />
          <span>Organiser</span>
        </NavLink>
      </nav>
    </div>
  );
}

function EventArtwork({
  tone,
  compact = false,
}: {
  tone: EventCardProps["tone"];
  compact?: boolean;
}) {
  return (
    <div className={`event-art event-art--${tone} ${compact ? "event-art--compact" : ""}`}>
      <div className="art-orbit art-orbit--one" />
      <div className="art-orbit art-orbit--two" />
      <span className="art-word">
        {tone === "orange" ? "RIRE" : tone === "purple" ? "AFRO" : "LIVE"}
      </span>
      <span className="art-note">
        {tone === "blue" ? "DOUALA" : tone === "orange" ? "YAOUNDÉ" : "SUNDAY"}
      </span>
    </div>
  );
}

function EventCard(props: EventCardProps) {
  return (
    <article className={`event-card ${props.soldOut ? "is-sold-out" : ""}`}>
      <Link to="/evenements/douala-music-night" aria-label={`Voir ${props.title}`}>
        <EventArtwork tone={props.tone} />
        <div className="event-card-body">
          <div className="date-block">
            <strong>{props.date}</strong>
            <span>{props.day}</span>
          </div>
          <div className="event-copy">
            <h3>{props.title}</h3>
            <p>
              <MapPin size={15} />
              {props.venue}
            </p>
            <strong className={props.soldOut ? "sold-out" : ""}>{props.price}</strong>
          </div>
          <ChevronRight className="event-chevron" />
        </div>
      </Link>
    </article>
  );
}

function CatalogPage() {
  const [query, setQuery] = useState("");
  const filtered = events.filter((event) =>
    `${event.title} ${event.venue}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <section className="hero">
        <div className="hero-kicker">
          <SignalLow size={16} />
          Pensé pour rester léger, même avec peu de réseau
        </div>
        <h1>
          Votre prochaine
          <br />
          sortie est ici.
        </h1>
        <p>Concerts, spectacles et moments à vivre près de vous.</p>
        <label className="search-field">
          <Search size={20} />
          <span className="sr-only">Rechercher un événement</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher à Douala, Yaoundé…"
          />
        </label>
      </section>

      <section className="content-section event-list-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">À l’affiche</span>
            <h2>Les événements</h2>
          </div>
          <span className="event-count">{filtered.length}</span>
        </div>

        <div className="event-grid">
          {filtered.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">
            <Search size={28} />
            <h3>Aucun événement trouvé</h3>
            <p>Essayez un autre nom ou une autre ville.</p>
            <button className="text-button" onClick={() => setQuery("")}>
              Effacer la recherche
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function EventPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("solo");
  const [submitting, setSubmitting] = useState(false);

  function reserve() {
    if (submitting) return;
    setSubmitting(true);
    window.setTimeout(() => navigate("/reservation/demo/billets"), 650);
  }

  return (
    <div className="detail-page">
      <div className="detail-hero">
        <EventArtwork tone="blue" compact />
        <Link className="floating-back" to="/" aria-label="Retour">
          <ArrowLeft size={21} />
        </Link>
      </div>
      <section className="detail-content">
        <span className="event-label">Concert · Musique live</span>
        <h1>Douala Music Night</h1>
        <div className="info-row">
          <CalendarDays />
          <div>
            <strong>Samedi 24 mai</strong>
            <span>Ouverture à 18h30</span>
          </div>
        </div>
        <div className="info-row">
          <MapPin />
          <div>
            <strong>CanalOlympia Bessengué</strong>
            <span>Douala, Littoral</span>
          </div>
        </div>
        <div className="divider" />
        <div className="section-heading">
          <div>
            <span className="eyebrow">Choisissez</span>
            <h2>Votre pass</h2>
          </div>
        </div>
        <div className="pass-list">
          <button
            className={`pass-option ${selected === "solo" ? "selected" : ""}`}
            onClick={() => setSelected("solo")}
          >
            <span className="radio-dot">{selected === "solo" && <Check size={14} />}</span>
            <span>
              <strong>Pass Solo</strong>
              <small>1 personne · QR individuel</small>
            </span>
            <b>
              5 000 <small>FCFA</small>
            </b>
          </button>
          <button
            className={`pass-option ${selected === "duo" ? "selected" : ""}`}
            onClick={() => setSelected("duo")}
          >
            <span className="radio-dot">{selected === "duo" && <Check size={14} />}</span>
            <span>
              <strong>Pass Duo</strong>
              <small>2 personnes · 2 QR</small>
            </span>
            <b>
              9 000 <small>FCFA</small>
            </b>
          </button>
        </div>
      </section>
      <div className="sticky-action">
        <div>
          <span>Total</span>
          <strong>{selected === "duo" ? "9 000" : "5 000"} FCFA</strong>
        </div>
        <button className="primary-button" disabled={submitting} onClick={reserve}>
          {submitting ? "Réservation…" : "Réserver"} <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}

function Countdown() {
  const [seconds, setSeconds] = useState(600);
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const rest = (seconds % 60).toString().padStart(2, "0");
  return (
    <strong>
      {minutes}:{rest}
    </strong>
  );
}

function TicketsPage() {
  return (
    <div className="tickets-page content-section">
      <div className="page-title-row">
        <Link to="/" className="icon-button" aria-label="Retour">
          <ArrowLeft />
        </Link>
        <div>
          <span className="eyebrow">Réservation confirmée</span>
          <h1>Votre billet</h1>
        </div>
      </div>
      <div className="offline-note">
        <Check size={17} />
        <span>Billet enregistré sur cet appareil</span>
      </div>
      <article className="ticket-card">
        <div className="ticket-top">
          <span>24 MAI · 19:00</span>
          <h2>
            Douala
            <br />
            Music Night
          </h2>
          <p>CanalOlympia Bessengué</p>
        </div>
        <div className="ticket-cut">
          <i />
          <span />
          <i />
        </div>
        <div className="ticket-bottom">
          <QRCodeSVG value="TICKETI:DEMO:DMN24:SOLO:001" size={180} level="H" />
          <strong>Jules N.</strong>
          <span>Pass Solo · N° 00184</span>
        </div>
      </article>
      <p className="ticket-help">Présentez ce QR à l’entrée. Il reste disponible sans connexion.</p>
      <div className="reservation-clock">
        <Clock3 size={18} />
        <span>Places gardées encore</span>
        <Countdown />
      </div>
    </div>
  );
}

function OrganizerPage() {
  return (
    <div className="organizer-page content-section">
      <div className="organizer-greeting">
        <div>
          <span className="eyebrow">Bonjour, Mireille</span>
          <h1>Vos ventes</h1>
        </div>
        <Link className="primary-button compact" to="/organisateur/scanner">
          <ScanLine size={18} /> Scanner
        </Link>
      </div>
      <div className="stats-grid">
        <article className="stat-card stat-card--accent">
          <span>Recettes</span>
          <strong>486 500</strong>
          <small>FCFA</small>
        </article>
        <article className="stat-card">
          <span>Billets vendus</span>
          <strong>73</strong>
          <small>sur 120</small>
        </article>
      </div>
      <div className="sales-card">
        <div className="sales-head">
          <div>
            <span className="eyebrow">Événement actif</span>
            <h2>Douala Music Night</h2>
          </div>
          <span className="live-badge">En vente</span>
        </div>
        <div className="progress-label">
          <span>73 billets vendus</span>
          <strong>61%</strong>
        </div>
        <div className="progress-track">
          <i />
        </div>
        <div className="sales-actions">
          <span>
            <Users size={18} />
            47 places restantes
          </span>
          <Link to="/organisateur/scanner">
            Voir les ventes <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <h2 className="subheading">Dernières ventes</h2>
      <div className="order-list">
        {[
          ["JN", "Jules N.", "Pass Solo", "5 000 FCFA"],
          ["AM", "Aïcha M.", "Pass Duo", "9 000 FCFA"],
          ["SK", "Serge K.", "Pass Solo", "5 000 FCFA"],
        ].map(([initials, name, pass, amount]) => (
          <div className="order-row" key={name}>
            <span className="order-avatar">{initials}</span>
            <span>
              <strong>{name}</strong>
              <small>{pass} · Aujourd’hui</small>
            </span>
            <b>{amount}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScannerPage() {
  const [scanned, setScanned] = useState(false);
  return (
    <div className="scanner-page">
      <div className="scanner-header">
        <Link to="/organisateur" aria-label="Retour">
          <ArrowLeft />
        </Link>
        <strong>Scanner les billets</strong>
        <span />
      </div>
      <div className="camera-view">
        <div className="scan-corners">
          <i />
          <i />
          <i />
          <i />
          <ScanLine />
        </div>
        <p>Placez le QR dans le cadre</p>
        <button className="scan-demo" onClick={() => setScanned(true)}>
          <Camera size={18} /> Simuler un scan
        </button>
      </div>
      {scanned && (
        <div className="scan-result">
          <span className="success-icon">
            <Check />
          </span>
          <div>
            <span>Billet valide</span>
            <strong>Jules N. · Pass Solo</strong>
          </div>
          <button onClick={() => setScanned(false)}>Continuer</button>
        </div>
      )}
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="empty-state full-state">
      <Ticket size={36} />
      <h1>Cette page n’existe pas</h1>
      <p>Revenez aux événements disponibles.</p>
      <Link className="primary-button" to="/">
        Voir les événements
      </Link>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: CatalogPage },
      { path: "evenements/:eventId", Component: EventPage },
      { path: "reservation/:reservationId/billets", Component: TicketsPage },
      { path: "mes-billets", Component: TicketsPage },
      { path: "organisateur", Component: OrganizerPage },
    ],
  },
  { path: "/organisateur/scanner", Component: ScannerPage },
  { path: "/design-system", Component: DesignSystemPage },
  { path: "*", Component: NotFoundPage },
]);
