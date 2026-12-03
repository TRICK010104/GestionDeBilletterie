import { useState } from "react";
import { ArrowLeft, ArrowRight, Mail, Moon, Search, Sun } from "lucide-react";
import {
  Badge,
  BrandLockup,
  Button,
  ButtonLink,
  Card,
  Eyebrow,
  Heading,
  Stack,
  StatePanel,
  Text,
  TextField,
} from "./components";
import "./design-system.css";
import "./showcase.css";

const colors = [
  ["Marque", "brand"],
  ["Accent", "accent"],
  ["Succès", "success"],
  ["Attention", "warning"],
  ["Danger", "danger"],
  ["Encre", "ink"],
];

export default function DesignSystemPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  function changeTheme(nextTheme: "light" | "dark") {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  return (
    <main className="ds-showcase">
      <header className="ds-showcase__header">
        <BrandLockup />
        <Stack gap="sm" className="ds-theme-controls">
          <Button
            size="sm"
            variant={theme === "light" ? "secondary" : "quiet"}
            onClick={() => changeTheme("light")}
            aria-pressed={theme === "light"}
          >
            <Sun /> Clair
          </Button>
          <Button
            size="sm"
            variant={theme === "dark" ? "secondary" : "quiet"}
            onClick={() => changeTheme("dark")}
            aria-pressed={theme === "dark"}
          >
            <Moon /> Sombre
          </Button>
        </Stack>
      </header>

      <section className="ds-showcase__hero">
        <Stack gap="md">
          <Eyebrow>Design system · Version 1.0</Eyebrow>
          <Heading level={1}>
            Rapide à comprendre.
            <br />
            Fiable sur le terrain.
          </Heading>
          <Text tone="muted" size="lg">
            Les fondations visuelles et interactives de Korapass, pensées pour acheter, vendre et
            scanner des billets avec peu de réseau.
          </Text>
          <ButtonLink to="/" variant="quiet">
            <ArrowLeft /> Retour à l’application
          </ButtonLink>
        </Stack>
        <Card elevated className="ds-principles">
          <Eyebrow>Principes</Eyebrow>
          <Heading level={3}>Une décision par écran</Heading>
          <Text tone="muted">
            Une action principale, des mots simples et des cibles tactiles généreuses.
          </Text>
          <Heading level={3}>L’état est toujours visible</Heading>
          <Text tone="muted">
            Chargement, erreur, complet et hors ligne ne sont jamais laissés au hasard.
          </Text>
        </Card>
      </section>

      <section className="ds-showcase__section">
        <div className="ds-section-title">
          <Eyebrow>01 · Fondations</Eyebrow>
          <Heading>Couleurs sémantiques</Heading>
          <Text tone="muted">Les noms décrivent un rôle, jamais une couleur arbitraire.</Text>
        </div>
        <div className="ds-color-grid">
          {colors.map(([label, token]) => (
            <Card key={token} className="ds-swatch-card">
              <span className={`ds-swatch ds-swatch--${token}`} />
              <Text size="sm">{label}</Text>
              <Text size="sm" tone="muted">
                --ds-color-{token}
              </Text>
            </Card>
          ))}
        </div>
      </section>

      <section className="ds-showcase__section">
        <div className="ds-section-title">
          <Eyebrow>02 · Typographie</Eyebrow>
          <Heading>Une voix directe</Heading>
        </div>
        <Card className="ds-type-specimen">
          <Heading level={1}>Votre prochaine sortie.</Heading>
          <Heading level={2}>Douala Music Night</Heading>
          <Heading level={3}>Samedi 24 mai, 19:00</Heading>
          <Text>
            DM Sans accompagne les contenus fonctionnels et reste lisible sur petit écran.
          </Text>
          <Text size="sm" tone="muted">
            Dès 5 000 FCFA · CanalOlympia Bessengué
          </Text>
        </Card>
      </section>

      <section className="ds-showcase__section">
        <div className="ds-section-title">
          <Eyebrow>03 · Actions</Eyebrow>
          <Heading>Boutons</Heading>
          <Text tone="muted">Hauteur minimale de 44 px et libellés orientés action.</Text>
        </div>
        <Card>
          <div className="ds-component-row">
            <Button>
              Réserver <ArrowRight />
            </Button>
            <Button variant="secondary">Voir les ventes</Button>
            <Button variant="quiet">Annuler</Button>
            <Button variant="danger">Supprimer</Button>
            <Button loading>Réservation</Button>
            <Button disabled>Indisponible</Button>
          </div>
        </Card>
      </section>

      <section className="ds-showcase__section">
        <div className="ds-section-title">
          <Eyebrow>04 · Saisie</Eyebrow>
          <Heading>Champs de formulaire</Heading>
        </div>
        <div className="ds-two-columns">
          <TextField
            label="Adresse e-mail"
            placeholder="vous@exemple.com"
            hint="Nous enverrons votre code de connexion."
            leadingIcon={<Mail />}
          />
          <TextField
            label="Rechercher un événement"
            defaultValue="Festival"
            error="Aucun événement trouvé. Essayez un autre mot."
            leadingIcon={<Search />}
          />
        </div>
      </section>

      <section className="ds-showcase__section">
        <div className="ds-section-title">
          <Eyebrow>05 · Statuts</Eyebrow>
          <Heading>Badges</Heading>
        </div>
        <Card>
          <div className="ds-component-row">
            <Badge>À venir</Badge>
            <Badge tone="brand">En vente</Badge>
            <Badge tone="success">Confirmé</Badge>
            <Badge tone="warning">En attente</Badge>
            <Badge tone="danger">Complet</Badge>
          </div>
        </Card>
      </section>

      <section className="ds-showcase__section">
        <div className="ds-section-title">
          <Eyebrow>06 · Retours système</Eyebrow>
          <Heading>États obligatoires</Heading>
          <Text tone="muted">
            Chaque écran métier compose l’un de ces états avec une prochaine action claire.
          </Text>
        </div>
        <div className="ds-state-grid">
          <StatePanel
            state="loading"
            title="Chargement…"
            description="Nous récupérons les événements."
          />
          <StatePanel
            state="empty"
            title="Aucun billet"
            description="Vos prochains billets apparaîtront ici."
            action={<Button variant="secondary">Voir les événements</Button>}
          />
          <StatePanel
            state="error"
            title="Connexion interrompue"
            description="Vérifiez le réseau puis réessayez."
            action={<Button variant="quiet">Réessayer</Button>}
          />
          <StatePanel
            state="success"
            title="Billet enregistré"
            description="Le QR reste disponible sans connexion."
          />
        </div>
      </section>

      <footer className="ds-showcase__footer">
        <BrandLockup />
        <Text size="sm" tone="muted">
          Tokens et composants accessibles pour toute l’équipe produit.
        </Text>
      </footer>
    </main>
  );
}
