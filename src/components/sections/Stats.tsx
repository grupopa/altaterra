"use client";

import { Section } from "@/components/ui/Section";
import { StatCard } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const STATS = [
  { value: "50% / 50%", label: "Engenharia & Tecnologia" },
  { value: "15+", label: "Anos de Mercado" },
  { value: "200+", label: "Projetos Entregues" },
  { value: "CREA-MG", label: "Registro Profissional" },
];

export function Stats() {
  return (
    <Section variant="navy" compact>
      <ScrollReveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-4">
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} dark />
          ))}
        </div>
      </ScrollReveal>
    </Section>
  );
}