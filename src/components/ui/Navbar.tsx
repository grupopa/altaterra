"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Início", href: "#hero" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-[var(--duration-normal)]",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[var(--shadow-subtle)]"
          : "bg-white",
      ].join(" ")}
    >
      <nav className="mx-auto max-w-[var(--grid-container)] px-[var(--grid-gutter)] flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="text-xl font-extrabold text-[var(--color-deep-navy)] tracking-tight no-underline select-none"
        >
          ALTATERRA
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="inline-flex items-center h-10 px-4 text-[length:var(--text-small)] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-deep-navy)] rounded-[var(--radius-sm)] transition-colors duration-[var(--duration-fast)] no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="ml-4">
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contato");
              }}
              className="inline-flex items-center h-10 px-5 bg-[var(--color-deep-navy)] text-white rounded-[var(--radius-md)] font-semibold text-[length:var(--text-small)] hover:bg-[var(--color-navy-700)] transition-colors duration-[var(--duration-normal)] no-underline"
            >
              Fale Conosco
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative w-8 h-8 flex items-center justify-center text-[var(--color-text-primary)]"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          <div className="flex flex-col gap-1.5">
            <motion.span
              className="block w-5 h-0.5 bg-current rounded-full origin-center"
              animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-5 h-0.5 bg-current rounded-full origin-center"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="block w-5 h-0.5 bg-current rounded-full origin-center"
              animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden absolute top-16 inset-x-0 bg-white border-t border-[var(--color-border)] shadow-[var(--shadow-elevated)]"
          >
            <ul className="flex flex-col p-4 gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="flex items-center h-12 px-4 text-[length:var(--text-body)] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-deep-navy)] hover:bg-[var(--color-neutral-100)] rounded-[var(--radius-md)] transition-colors duration-[var(--duration-fast)] no-underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
