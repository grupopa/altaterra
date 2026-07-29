"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type Variant = "primary" | "outline" | "ghost" | "nav" | "inverse";
type Size = "sm" | "md" | "lg";

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant?: Variant;
  size?: Size;
  label: string;
  icon?: React.ReactNode;
  iconRight?: boolean;
  fullWidth?: boolean;
  href?: string;
}

const variants: Record<Variant, string> = {
  primary: [
    "bg-[var(--color-technical-cyan)] text-white",
    "hover:bg-[var(--color-cyan-600)]",
    "active:bg-[var(--color-cyan-700)]",
    "shadow-[0_0_0_1px_rgba(0,200,83,0.3)] hover:shadow-[0_0_20px_rgba(0,200,83,0.4)]",
    "transition-all duration-[var(--duration-normal)]",
    "rounded-[var(--radius-md)]",
    "font-semibold",
  ].join(" "),
  outline: [
    "border-2 border-[var(--color-technical-cyan)] text-[var(--color-technical-cyan)]",
    "bg-transparent",
    "hover:bg-[var(--color-technical-cyan)] hover:text-white",
    "active:bg-[var(--color-cyan-700)] active:text-white",
    "rounded-[var(--radius-md)]",
    "font-semibold",
  ].join(" "),
  ghost: [
    "text-[var(--color-text-secondary)]",
    "hover:text-[var(--color-text-primary)] hover:bg-[var(--color-neutral-100)]",
    "rounded-[var(--radius-md)]",
  ].join(" "),
  nav: [
    "text-[var(--color-text-secondary)]",
    "hover:text-[var(--color-technical-cyan)]",
    "transition-colors duration-[var(--duration-fast)]",
    "rounded-[var(--radius-sm)]",
    "px-3 py-2",
    "text-[length:var(--text-small)] font-medium tracking-[var(--tracking-wide)]",
  ].join(" "),
  inverse: [
    "bg-white text-[var(--color-deep-navy)]",
    "hover:bg-[var(--color-neutral-100)]",
    "rounded-[var(--radius-md)]",
    "font-semibold",
  ].join(" "),
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[length:var(--text-small)] gap-1.5",
  md: "h-11 px-6 text-[length:var(--text-small)] gap-2",
  lg: "h-12 px-8 text-[length:var(--text-body)] gap-2.5",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      label,
      icon,
      iconRight = false,
      fullWidth = false,
      className = "",
      href,
      ...props
    },
    ref,
  ) => {
    const classes = [
      "inline-flex items-center justify-center select-none cursor-pointer",
      "font-sans font-medium",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-technical-cyan)]",
      "disabled:opacity-40 disabled:pointer-events-none",
      variants[variant],
      sizes[size],
      fullWidth ? "w-full" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const content = (
      <>
        {icon && !iconRight && <span className="shrink-0">{icon}</span>}
        <span>{label}</span>
        {icon && iconRight && <span className="shrink-0">{icon}</span>}
      </>
    );

    if (href) {
      return (
        <motion.a
          href={href}
          className={classes}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        {...(props as HTMLMotionProps<"button">)}
      >
        {content}
      </motion.button>
    );
  },
);

Button.displayName = "Button";
export { Button, type ButtonProps, type Variant as ButtonVariant, type Size as ButtonSize };