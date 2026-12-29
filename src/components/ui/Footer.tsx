import { Section } from "./Section";

const FOOTER_SECTIONS = [
  {
    title: "Empresa",
    links: [
      { label: "Sobre Nós", href: "#sobre" },
      { label: "Serviços", href: "#servicos" },
      { label: "Projetos", href: "#projetos" },
      { label: "Blog", href: "#blog" },
    ],
  },
  {
    title: "Serviços",
    links: [
      { label: "Engenharia Consultiva", href: "#" },
      { label: "Gerenciamento", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Tecnologia", href: "#" },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "contato@altaterraengenharia.com.br", href: "mailto:contato@altaterraengenharia.com.br" },
      { label: "+55 (38) 92000-7215", href: "tel:+5538920007215" },
      { label: "João Pinheiro, MG", href: "#" },
      { label: "WhatsApp", href: "https://wa.me/5538920007215" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de Privacidade", href: "#" },
      { label: "Termos de Uso", href: "#" },
      { label: "LGPD", href: "#" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-surface-secondary)] text-white/80 border-t border-[var(--color-border-subtle)]">
      <Section variant="navy" compact>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8">
          {FOOTER_SECTIONS.map((group) => (
            <div key={group.title}>
              <h4 className="text-white text-[length:var(--text-small)] font-semibold tracking-[var(--tracking-wide)] uppercase mb-4">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-[var(--color-technical-cyan)] transition-colors duration-[var(--duration-fast)] no-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--color-border)] pt-8 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <span>© {year} AltaTerra Engenharia & Tecnologia. Todos os direitos reservados.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/60 transition-colors" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white/60 transition-colors" aria-label="Instagram">
              Instagram
            </a>
            <a href="#" className="hover:text-white/60 transition-colors" aria-label="YouTube">
              YouTube
            </a>
          </div>
        </div>
      </Section>
    </footer>
  );
}
