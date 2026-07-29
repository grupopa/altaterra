import { type ReactNode } from "react";

type Variant = "default" | "secondary" | "dark" | "navy";

interface SectionProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  id?: string;
  /** Reduce vertical padding */
  compact?: boolean;
}

const variantStyles: Record<Variant, string> = {
  default: "bg-[var(--color-surface)]",
  secondary: "bg-[var(--color-surface-secondary)]",
  dark: "bg-[var(--color-text-primary)] text-[var(--color-text-inverse)]",
  navy: "bg-[var(--color-deep-navy)] text-[var(--color-text-inverse)]",
};

export function Section({
  children,
  variant = "default",
  className = "",
  id,
  compact = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        variantStyles[variant],
        compact ? "py-16" : "py-24",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-[var(--grid-container)] px-[var(--grid-gutter)]">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={[
        "mb-16 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        className={[
          "block mb-3 text-[length:var(--text-caption)] font-medium uppercase tracking-[var(--tracking-caps)]",
          dark
            ? "text-[var(--color-technical-cyan)]"
            : "text-[var(--color-technical-cyan)]",
        ].join(" ")}
      >
        {label}
      </span>
      <h2
        className={[
          "text-[length:var(--text-headline)] font-extrabold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] mb-4",
          dark
            ? "text-[var(--color-text-inverse)]"
            : "text-[var(--color-text-primary)]",
        ].join(" ")}
      >
        {title}
      </h2>
      {description && (
        <p
          className={[
            "text-[length:var(--text-subtitle)] leading-[var(--leading-relaxed)]",
            dark
              ? "text-[var(--color-text-on-dark)]"
              : "text-[var(--color-text-secondary)]",
          ].join(" ")}
        >
          {description}
        </p>
      )}
    </div>
  );
}
