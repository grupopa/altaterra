"use client";

import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Software & Hardware",
    desc: "Desenvolvimento de sistemas, venda de computadores, notebooks e periféricos",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Engenharia",
    desc: "Minas, ambiental — projetos, laudos e consultoria técnica",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Manutenção & Suporte",
    desc: "Reparação de computadores, suporte técnico e manutenção de equipamentos",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: "Consultoria Integrada",
    desc: "Tecnologia e engenharia combinadas para soluções completas",
  },
];

export function About() {
  return (
    <Section id="sobre">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — content */}
        <div>
          <ScrollReveal>
            <SectionHeader
              label="Sobre Nós"
              title="Engenharia resolvida com rigor técnico e velocidade operacional."
              description="A AltaTerra nasceu da união entre engenharia de campo e tecnologia de ponta. Não somos uma empresa de tecnologia que faz engenharia. Somos engenheiros que construíram tecnologia para entregar projetos melhores, mais rápido."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="flex gap-3 p-3 rounded-lg hover:bg-[var(--color-surface-tertiary)] transition-colors duration-[var(--duration-fast)]"
                >
                  <span className="w-10 h-10 rounded-lg bg-[var(--color-cyan-50)] flex items-center justify-center shrink-0 text-[var(--color-technical-cyan)]">
                    {f.icon}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {f.title}
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Right — visual */}
        <ScrollReveal delay={0.2}>
          <div className="relative">
            {/* Main card with image */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src="/images/about/team.webp"
                alt="Equipe de engenheiros em escritório técnico com monitores exibindo dados geológicos"
                width={800}
                height={500}
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-navy)] via-[var(--color-deep-navy)]/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-extrabold mb-3 text-white">
                  Nossa Essência
                </h3>
                <p className="text-white/80 leading-relaxed mb-3 max-w-lg text-sm">
                  A AltaTerra representa a união do sólido (a terra, a
                  engenharia, a mineração) com o digital (a tecnologia, a
                  inovação, o futuro). Somos a ponte entre desafios reais
                  e soluções técnicas eficientes.
                </p>
                <p className="text-white/50 text-xs">
                  📍 João Pinheiro/MG — Noroeste de Minas
                </p>
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-4 left-6 right-6 bg-[var(--color-surface-elevated)]/80 backdrop-blur-md border border-[var(--color-border)] rounded-xl p-4 shadow-[var(--shadow-elevated)] flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-technical-cyan)] to-[var(--color-cyan-600)] flex items-center justify-center text-white text-lg shrink-0">
                📍
              </span>
              <div>
                <div className="font-extrabold text-white">
                  João Pinheiro
                </div>
                <div className="text-xs text-[var(--color-text-secondary)] font-mono">
                  CNPJ 66.437.101/0001-32
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}