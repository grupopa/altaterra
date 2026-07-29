"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center bg-[var(--color-deep-navy)] overflow-hidden"
    >

      {/* Hero background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero/hero-bg.webp"
          alt="AltaTerra Engenharia - Ambiente corporativo moderno"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-surface)] via-[var(--color-surface)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-[var(--color-surface)]/40" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating gradient shapes */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-[0.08]"
        style={{
          background:
            "radial-gradient(circle, var(--color-technical-cyan), transparent 70%)",
          top: "-10%",
          right: "-10%",
        }}
        animate={{ x: [-20, 20, -20], y: [-20, 20, -20] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-[0.06]"
        style={{
          background:
            "radial-gradient(circle, var(--color-engineering-green), transparent 70%)",
          bottom: "-5%",
          left: "-10%",
        }}
        animate={{ x: [20, -20, 20], y: [15, -15, 15] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-[var(--grid-container)] px-[var(--grid-gutter)] w-full py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Headline — dual pillar */}
              <h1 className="flex items-center gap-4 mb-6 text-[length:var(--text-display)] lg:text-[4.5rem] font-extrabold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)]">
                <span className="bg-gradient-to-r from-[var(--color-technical-cyan)] to-[var(--color-cyan-300)] bg-clip-text text-transparent">
                  TECNOLOGIA
                </span>
                <span className="text-white/20 font-light select-none">|</span>
                <span className="text-white">ENGENHARIA</span>
              </h1>

              {/* Subtitle */}
              <p className="text-white/70 text-lg lg:text-xl leading-relaxed mb-8 max-w-lg">
                Soluções integradas de tecnologia e engenharia. Desenvolvimento de
                software, consultoria em TI, engenharia de minas e ambiental — tudo em uma
                empresa só.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-10">
                <Button
                  label="Solicitar Proposta"
                  variant="primary"
                  size="lg"
                  href="#contato"
                  icon={
                    <svg
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  }
                  iconRight
                />
                <Button
                  label="Nossos Serviços"
                  variant="inverse"
                  size="lg"
                  href="#servicos"
                />
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div className="text-2xl font-extrabold text-[var(--color-technical-cyan)] font-mono tabular-nums">
                  50/50
                </div>
                <div className="text-xs text-white/50 uppercase tracking-wider mt-1">
                  Engenharia & Software
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[var(--color-technical-cyan)] font-mono tabular-nums">
                  15+
                </div>
                <div className="text-xs text-white/50 uppercase tracking-wider mt-1">
                  Anos de Mercado
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[var(--color-technical-cyan)] font-mono tabular-nums">
                  200+
                </div>
                <div className="text-xs text-white/50 uppercase tracking-wider mt-1">
                  Projetos Entregues
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Hero card (glassmorphism) */}
          <motion.div
            className="hidden lg:flex justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full max-w-md p-8 rounded-2xl bg-[#1A1A1A]/60 backdrop-blur-[10px] border border-[var(--color-border)]">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-engineering-green)] to-[var(--color-technical-cyan)] flex items-center justify-center mb-6">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 48 48"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M24 4L42 12V24C42 36 24 44 24 44S6 36 6 24V12L24 4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 24L21 29L32 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3">
                Expertise Integrada
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Consultoria especializada em tecnologia e engenharia. Experiência em software, infraestrutura e
                projetos técnicos complexos.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-[var(--color-technical-cyan)]">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  CREA-MG
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-white/70">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    <path d="M12 6v6l4 4" />
                  </svg>
                  ISO 9001
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="hidden lg:flex flex-col items-center mt-16 text-white/30 text-xs tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <span className="mb-2">Role para explorar</span>
          <motion.div
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-1 h-1.5 rounded-full bg-white/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}