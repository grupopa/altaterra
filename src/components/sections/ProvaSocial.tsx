"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const PARTNERS = [
  { name: "CREA-MG", type: "Conformidade" },
  { name: "ISO 9001", type: "Certificação" },
  { name: "ANM", type: "Regulador" },
  { name: "CETEM", type: "Parceria Técnica" },
  { name: "SENAI", type: "Capacitação" },
  { name: "ABPM", type: "Associação" },
];

export function ProvaSocial() {
  return (
    <Section variant="secondary" id="parceiros">
      <ScrollReveal>
        <SectionHeader
          label="Prova Social"
          title="Parceiros e Certificações"
          description="Reconhecimento técnico e conformidade regulatória."
          align="center"
        />
      </ScrollReveal>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
        {PARTNERS.map((p) => (
          <div
            key={p.name}
            className="flex flex-col items-center gap-1 p-6 rounded-xl bg-[var(--color-surface-elevated)]/50 backdrop-blur-sm border border-[var(--color-border)] hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-accent)]/5 transition-all duration-300"
          >
            <span className="font-bold text-[var(--color-text-primary)] text-base tracking-tight">
              {p.name}
            </span>
            <span className="text-[var(--color-text-tertiary)] text-xs uppercase tracking-wider">
              {p.type}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}