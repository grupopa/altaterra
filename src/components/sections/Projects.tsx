"use client";

import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

const PROJECTS = [
  {
    image: "/images/projects/software-01.webp",
    title: "Sistema de Gestão Mineral",
    category: "Software",
    desc: "Sistema web para gestão e monitoramento de operações de lavra e áreas de mineração.",
    tags: ["Web App", "Dashboard", "Monitoramento"],
  },
  {
    image: "/images/projects/engineering-01.webp",
    title: "Plano de Aproveitamento Mineral",
    category: "Engenharia",
    desc: "Projeto técnico de viabilidade e plano de lavra para extração de minério em região do Noroeste de Minas.",
    tags: ["Mineração", "Projeto Técnico", "Viabilidade"],
  },
  {
    image: "/images/projects/tech-01.webp",
    title: "Infraestrutura de TI Corporativa",
    category: "Tecnologia",
    desc: "Fornecimento de equipamentos e suporte técnico para modernização de infraestrutura de TI empresarial.",
    tags: ["Hardware", "Suporte", "Rede"],
  },
  {
    image: "/images/projects/environmental-01.webp",
    title: "Estudo de Impacto Ambiental",
    category: "Ambiental",
    desc: "Relatório de impacto ambiental e plano de mitigação para projeto de infraestrutura.",
    tags: ["EIA/RIMA", "Meio Ambiente", "Sustentabilidade"],
  },
  {
    image: "/images/projects/software-02.webp",
    title: "Software de Controle Patrimonial",
    category: "Software",
    desc: "Sistema sob encomenda para controle de ativos e patrimônio corporativo.",
    tags: ["Sob Encomenda", "Gestão", "Web App"],
  },
  {
    image: "/images/projects/engineering-02.webp",
    title: "Consultoria Técnica em Barragens",
    category: "Engenharia",
    desc: "Assistência técnica e pareceres para barragens de rejeitos conforme normas técnicas.",
    tags: ["Barragens", "Segurança", "Perícia"],
  },
];

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Software: {
    bg: "bg-[var(--color-cyan-50)]",
    text: "text-[var(--color-cyan-700)]",
    border: "border-l-[var(--color-technical-cyan)]",
  },
  Engenharia: {
    bg: "bg-[var(--color-green-50)]",
    text: "text-[var(--color-green-700)]",
    border: "border-l-[var(--color-engineering-green)]",
  },
  Tecnologia: {
    bg: "bg-[var(--color-navy-50)]",
    text: "text-[var(--color-navy-600)]",
    border: "border-l-[var(--color-deep-navy)]",
  },
  Ambiental: {
    bg: "bg-[var(--color-green-50)]",
    text: "text-[var(--color-green-700)]",
    border: "border-l-[var(--color-engineering-green)]",
  },
};

export function Projects() {
  return (
    <Section variant="secondary" id="projetos">
      <ScrollReveal>
        <SectionHeader
          label="Portfólio"
          title="Projetos e Atuações"
          description="Soluções entregues em tecnologia e engenharia."
          align="center"
        />
      </ScrollReveal>

      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.08}>
        {PROJECTS.map((p) => {
          const color = CATEGORY_COLORS[p.category] || CATEGORY_COLORS.Software;
          return (
            <StaggerItem key={p.title}>
              <Card className={`border-l-4 ${color.border} flex flex-col h-full p-0 overflow-hidden`}>
                {/* Thumbnail */}
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-semibold ${color.bg} ${color.text}`}
                  >
                    {p.category}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h4 className="text-[length:var(--text-subtitle)] font-bold text-[var(--color-text-primary)] mb-2">
                    {p.title}
                  </h4>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4 flex-1">
                    {p.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[var(--color-neutral-100)] text-[var(--color-text-tertiary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}
