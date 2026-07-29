"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardIcon } from "@/components/ui/Card";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

const TECH_SERVICES = [
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    title: "Automação de Processos de Engenharia",
    desc: "Geração automática de relatórios técnicos (RCA, RAS, monitoramento), preenchimento de formulários regulatórios, integração de dados de campo com templates de entregáveis. Redução de 70% no tempo de escrituração.",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "GIS, Sensoriamento Remoto e Drones",
    desc: "Voos com RTK/PPK, ortomosaicos, nuvens de pontos, MDT/MDS, monitoramento de evolução de cava, pilhas e barragens; processamento fotogramétrico e LiDAR. Cobertura total em dias, precisão centimétrica.",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: "Gestão de Dados Geoespaciais e Documentais",
    desc: "Plataforma centralizada (desenvolvida internamente) para versionamento de projetos, controle de ARTs, gestão de condicionantes, repositório de laudos e relatórios com busca full-text. Auditoria instantânea, zero perda de documento, conformidade LGPD/ISO.",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Monitoramento Remoto e Alertas",
    desc: "Sensores IoT (piezômetros, inclinoímetros, radar, câmeras), aquisição contínua, processamento em nuvem, alertas automáticos por thresholds configuráveis. Dashboard em tempo real, relatórios periódicos, protocolo de emergência integrado. Detecção precoce, menos inspeções presenciais, conformidade PNSB.",
  },
];

const ENG_SERVICES = [
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Engenharia de Minas",
    desc: "Projetos de extração a céu aberto e subterrânea, pesquisa mineral",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Engenharia Ambiental",
    desc: "Laudos, estudos de impacto e consultoria ambiental para projetos",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Projetos Técnicos",
    desc: "Documentação técnica, laudos e projetos de engenharia especializada",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Consultoria Técnica",
    desc: "Perícias, pareceres e assistência técnica para projetos complexos",
  },
];

function ServiceCard({
  icon,
  title,
  desc,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  accent: "cyan" | "green";
}) {
  return (
    <StaggerItem>
      <Card className="flex gap-4 items-start group">
        <CardIcon dark={false}>
          <span
            className={
              accent === "cyan"
                ? "text-[var(--color-technical-cyan)]"
                : "text-[var(--color-engineering-green)]"
            }
          >
            {icon}
          </span>
        </CardIcon>
        <div className="flex-1 min-w-0">
          <h4 className="text-[length:var(--text-subtitle)] font-bold text-white mb-1 group-hover:text-[var(--color-technical-cyan)] transition-colors duration-[var(--duration-fast)]">
            {title}
          </h4>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            {desc}
          </p>
        </div>
      </Card>
    </StaggerItem>
  );
}

export function Services() {
  return (
    <Section variant="secondary" id="servicos">
      <ScrollReveal>
        <SectionHeader
          label="Nossos Serviços"
          title="Engenharia com tecnologia embarcada."
          description="Cada serviço combina conhecimento técnico especializado com ferramentas digitais próprias para entregar mais precisão, menos prazo e rastreabilidade total."
          align="center"
        />
      </ScrollReveal>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Engineering pillar */}
        <ScrollReveal delay={0.1}>
          <div className="mb-6 pb-4 border-b-2 border-[var(--color-engineering-green)]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-[var(--color-green-50)] flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="var(--color-engineering-green)"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[var(--color-engineering-green)]">
                  Engenharia
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Minas, ambiental, barragens e projetos técnicos
                </p>
              </div>
            </div>
          </div>
          <StaggerContainer className="flex flex-col gap-4" staggerDelay={0.08}>
            {ENG_SERVICES.map((s) => (
              <ServiceCard key={s.title} {...s} accent="green" />
            ))}
          </StaggerContainer>
        </ScrollReveal>

        {/* Technology pillar */}
        <ScrollReveal delay={0.2}>
          <div className="mb-6 pb-4 border-b-2 border-[var(--color-technical-cyan)]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-[var(--color-cyan-50)] flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="var(--color-technical-cyan)"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[var(--color-technical-cyan)]">
                  Tecnologia Aplicada
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Ferramentas digitais que aceleram a engenharia
                </p>
              </div>
            </div>
          </div>
          <StaggerContainer className="flex flex-col gap-4" staggerDelay={0.08}>
            {TECH_SERVICES.map((s) => (
              <ServiceCard key={s.title} {...s} accent="cyan" />
            ))}
          </StaggerContainer>
        </ScrollReveal>
      </div>
    </Section>
  );
}