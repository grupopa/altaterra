import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Dark background card (for dark sections) */
  dark?: boolean;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = {
  sm: "p-5",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className = "",
  dark = false,
  hover = true,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={[
        "rounded-[var(--radius-lg)] border transition-all",
        "duration-[var(--duration-normal)] ease-[var(--ease-out)]",
        paddingMap[padding],
        dark
          ? "border-white/10 bg-white/5 hover:bg-white/8"
          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-technical-cyan)]/50",
        hover && !dark && "hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5",
        hover && dark && "hover:bg-white/10",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

interface CardIconProps {
  children: ReactNode;
  dark?: boolean;
}

export function CardIcon({ children, dark = false }: CardIconProps) {
  return (
    <div
      className={[
        "w-12 h-12 rounded-[var(--radius-md)] flex items-center justify-center mb-4",
        dark
          ? "bg-[var(--color-technical-cyan)]/10 text-[var(--color-technical-cyan)]"
          : "bg-[var(--color-cyan-50)] text-[var(--color-technical-cyan)]",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  value: string;
  label: string;
  dark?: boolean;
}

export function StatCard({ value, label, dark = false }: StatCardProps) {
  return (
    <div className="text-center">
      <div
        className={[
          "text-[length:var(--text-headline)] font-extrabold leading-none mb-1",
          dark
            ? "text-[var(--color-technical-cyan)]"
            : "text-[var(--color-text-primary)]",
        ].join(" ")}
      >
        {value}
      </div>
      <div
        className={[
          "text-[length:var(--text-small)] tracking-[var(--tracking-wide)]",
          dark
            ? "text-[var(--color-text-on-dark)]"
            : "text-[var(--color-text-secondary)]",
        ].join(" ")}
      >
        {label}
      </div>
    </div>
  );
}