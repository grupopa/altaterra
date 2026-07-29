"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Contact() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    empresa: "",
    mensagem: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ nome: "", email: "", telefone: "", empresa: "", mensagem: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section variant="secondary" id="contato">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left — Info */}
        <div>
          <ScrollReveal>
            <SectionHeader
              label="Contato"
              title="Vamos conversar sobre seu projeto?"
              description="Preencha o formulário ou use nossos canais diretos. Respondemos em até 24h úteis."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-cyan-50)] flex items-center justify-center shrink-0 text-[var(--color-technical-cyan)]">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-text-primary)]">Email</h4>
                  <a href="mailto:contato@altaterra.eng.br" className="text-[var(--color-text-secondary)] hover:text-[var(--color-technical-cyan)] transition-colors">
                    contato@altaterra.eng.br
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-cyan-50)] flex items-center justify-center shrink-0 text-[var(--color-technical-cyan)]">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-text-primary)]">Telefone</h4>
                  <a href="tel:+553130915390" className="text-[var(--color-text-secondary)] hover:text-[var(--color-technical-cyan)] transition-colors">
                    +55 (31) 3091-5390
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-cyan-50)] flex items-center justify-center shrink-0 text-[var(--color-technical-cyan)]">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-text-primary)]">WhatsApp</h4>
                  <a href="https://wa.me/553130915390" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-secondary)] hover:text-[var(--color-technical-cyan)] transition-colors">
                    (31) 3091-5390
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-cyan-50)] flex items-center justify-center shrink-0 text-[var(--color-technical-cyan)]">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-text-primary)]">Endereço</h4>
                  <address className="text-[var(--color-text-secondary)] not-italic">
                    Rua Albertino Maia, 460, Loja 1<br />
                    João Pinheiro, MG — 38.770-000
                  </address>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right — Form */}
        <ScrollReveal delay={0.2}>
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 shadow-[var(--shadow-card)] border border-[var(--color-border)]">
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-lg bg-[var(--color-success-light)] border border-[var(--color-success)] text-[var(--color-success)]"
              >
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span className="font-medium">Mensagem enviada! Entraremos em contato em breve.</span>
                </div>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-lg bg-[var(--color-error-light)] border border-[var(--color-error)] text-[var(--color-error)]"
              >
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                  <span className="font-medium">Erro ao enviar. Tente novamente ou use WhatsApp.</span>
                </div>
              </motion.div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="nome" className="block text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">
                  Nome completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-technical-cyan)] focus:ring-2 focus:ring-[var(--color-cyan-200)] transition-all duration-[var(--duration-fast)]"
                  placeholder="Seu nome completo"
                  disabled={status === "loading"}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-technical-cyan)] focus:ring-2 focus:ring-[var(--color-cyan-200)] transition-all duration-[var(--duration-fast)]"
                  placeholder="seu@email.com"
                  disabled={status === "loading"}
                />
              </div>
              <div>
                <label htmlFor="telefone" className="block text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-technical-cyan)] focus:ring-2 focus:ring-[var(--color-cyan-200)] transition-all duration-[var(--duration-fast)]"
                  placeholder="(31) 99999-9999"
                  disabled={status === "loading"}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="empresa" className="block text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">
                  Órgão / Empresa *
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  required
                  value={formData.empresa}
                  onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-technical-cyan)] focus:ring-2 focus:ring-[var(--color-cyan-200)] transition-all duration-[var(--duration-fast)]"
                  placeholder="Nome do órgão ou empresa"
                  disabled={status === "loading"}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="mensagem" className="block text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">
                  Mensagem *
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={5}
                  value={formData.mensagem}
                  onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-technical-cyan)] focus:ring-2 focus:ring-[var(--color-cyan-200)] transition-all duration-[var(--duration-fast)] resize-none"
                  placeholder="Descreva brevemente seu projeto ou necessidade..."
                  disabled={status === "loading"}
                />
              </div>
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              className="mt-6"
              label={status === "loading" ? "Enviando..." : "Enviar Mensagem"}
              disabled={status === "loading"}
            />
            <p className="text-center text-xs text-[var(--color-text-tertiary)] mt-4">
              Ao enviar, você concorda com nossa{" "}
              <a href="#" className="underline hover:text-[var(--color-technical-cyan)]">
                Política de Privacidade
              </a>
            </p>
          </form>
        </ScrollReveal>
      </div>
    </Section>
  );
}