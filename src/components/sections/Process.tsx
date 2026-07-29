"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

const STEPS = [
  {
    num: "01",
    title: "Contato Inicial",
    desc: "Entendemos suas necessidades e objetivos do projeto",
  },
  {
    num: "02",
    title: "Proposta Técnica",
    desc: "Apresentamos escopo, cronograma e investimento detalhado",
  },
  {
    num: "03",
    title: "Execução",
    desc: "Desenvolvimento do projeto com acompanhamento constante",
  },
  {
    num: "04",
    title: "Entrega & Suporte",
    desc: "Documentação completa, treinamento e suporte pós-entrega",
  },
];

export function Process() {
  return (
    <Section id="processo">
      <ScrollReveal>
        <SectionHeader
          label="Metodologia"
          title="Seu projeto em 4 etapas"
          description="Processo claro e transparente do primeiro contato até a entrega."
          align="center"
        />
      </ScrollReveal>

      <StaggerContainer className="grid md:grid-cols-4 gap-8" staggerDelay={0.12}>
        {STEPS.map((s, i) => (
          <StaggerItem key={s.num}>
            <div className="text-center relative">
              {/* Number circle */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-[var(--color-engineering-green)] to-[var(--color-technical-cyan)] flex items-center justify-center text-white text-lg font-extrabold shadow-[var(--shadow-card)]">
                {s.num}
              </div>
              {/* Connector line (except last) */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-[2px] bg-gradient-to-r from-[var(--color-engineering-green)] to-[var(--color-technical-cyan)] opacity-30" />
              )}
              <h4 className="text-[length:var(--text-subtitle)] font-bold text-[var(--color-text-primary)] mb-2">
                {s.title}
              </h4>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {s.desc}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
