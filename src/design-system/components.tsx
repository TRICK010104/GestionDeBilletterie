import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  LabelHTMLAttributes,
  ReactNode,
} from "react";
import { AlertTriangle, CheckCircle2, LoaderCircle, Ticket, WifiOff } from "lucide-react";
import { Link } from "react-router";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`ds-button ds-button--${variant} ds-button--${size} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoaderCircle className="ds-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
};

export function ButtonLink({
  to,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link className={`ds-button ds-button--${variant} ds-button--${size} ${className}`} to={to}>
      {children}
    </Link>
  );
}

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "brand" | "success" | "warning" | "danger";
};

export function Badge({ tone = "neutral", children, className = "", ...props }: BadgeProps) {
  return (
    <span className={`ds-badge ds-badge--${tone} ${className}`} {...props}>
      {children}
    </span>
  );
}

type CardProps = HTMLAttributes<HTMLElement> & {
  elevated?: boolean;
};

export function Card({ elevated = false, children, className = "", ...props }: CardProps) {
  return (
    <article className={`ds-card ${elevated ? "ds-card--elevated" : ""} ${className}`} {...props}>
      {children}
    </article>
  );
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label: string;
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
};

export function TextField({
  label,
  hint,
  error,
  leadingIcon,
  id,
  className = "",
  ...props
}: TextFieldProps) {
  const inputId = id ?? `field-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const helpId = `${inputId}-help`;
  return (
    <label className={`ds-field ${className}`} htmlFor={inputId}>
      <span className="ds-field__label">{label}</span>
      <span className={`ds-field__control ${error ? "ds-field__control--error" : ""}`}>
        {leadingIcon}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? helpId : undefined}
          {...props}
        />
      </span>
      {(hint || error) && (
        <span className={`ds-field__help ${error ? "ds-field__help--error" : ""}`} id={helpId}>
          {error ?? hint}
        </span>
      )}
    </label>
  );
}

type StatePanelProps = {
  state: "loading" | "empty" | "error" | "offline" | "success";
  title: string;
  description: string;
  action?: ReactNode;
};

const stateIcons = {
  loading: LoaderCircle,
  empty: Ticket,
  error: AlertTriangle,
  offline: WifiOff,
  success: CheckCircle2,
};

export function StatePanel({ state, title, description, action }: StatePanelProps) {
  const Icon = stateIcons[state];
  return (
    <section className={`ds-state ds-state--${state}`} aria-live="polite">
      <span className="ds-state__icon">
        <Icon className={state === "loading" ? "ds-spin" : ""} aria-hidden="true" />
      </span>
      <Heading level={3}>{title}</Heading>
      <Text tone="muted">{description}</Text>
      {action}
    </section>
  );
}

type HeadingProps = {
  level?: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
};

export function Heading({ level = 2, children, className = "" }: HeadingProps) {
  const Component = `h${level}` as "h1" | "h2" | "h3";
  return (
    <Component className={`ds-heading ds-heading--${level} ${className}`}>{children}</Component>
  );
}

type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  tone?: "default" | "muted" | "brand";
  size?: "sm" | "md" | "lg";
};

export function Text({
  tone = "default",
  size = "md",
  children,
  className = "",
  ...props
}: TextProps) {
  return (
    <p className={`ds-text ds-text--${tone} ds-text--${size} ${className}`} {...props}>
      {children}
    </p>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="ds-eyebrow">{children}</span>;
}

export function Stack({
  children,
  gap = "md",
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & { gap?: "sm" | "md" | "lg" }) {
  return (
    <div className={`ds-stack ds-stack--${gap} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function BrandLockup() {
  return (
    <Link className="ds-brand" to="/" aria-label="Korapass, accueil">
      <span className="ds-brand__mark">
        <Ticket aria-hidden="true" />
      </span>
      <span>korapass</span>
    </Link>
  );
}

export type { LabelHTMLAttributes };
