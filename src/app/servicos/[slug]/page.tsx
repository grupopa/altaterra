import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";

const site = "https://altaterraengenharia.com.br";
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  const url = `${site}/servicos/${slug}`;
  return {
    title: `${service.title} | AltaTerra`,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.description, url, locale: "pt_BR", type: "website" }
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${site}/servicos/${slug}`,
    provider: {
      "@type": "Organization",
      name: "AltaTerra Engenharia & Tecnologia",
      url: site
    }
  };
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
        <Link href="/" className="font-bold tracking-wide text-green-400">ALTATERRA</Link>
        <nav aria-label="Navegação" className="mt-6 text-sm text-gray-400">
          <Link href="/">Início</Link> / <Link href="/#servicos">Serviços</Link> / {service.title}
        </nav>
        <h1 className="mt-8 text-4xl font-bold sm:text-5xl">{service.title}</h1>
        <p className="mt-5 text-lg leading-8 text-gray-300">{service.intro}</p>
        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Como funciona o atendimento</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-6 text-gray-300">
            {service.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Informações para solicitar orçamento</h2>
          <p className="mt-3 leading-7 text-gray-300">{service.prepare}</p>
        </section>
        <section className="mt-10">
          <h2 className="text-2xl font-semibold">{service.question}</h2>
          <p className="mt-3 leading-7 text-gray-300">{service.answer}</p>
        </section>
        <a href={`https://wa.me/5538920007215?text=${encodeURIComponent(`Olá, gostaria de conversar sobre ${service.title}.`)}`} className="mt-10 inline-block rounded-lg bg-green-500 px-5 py-3 font-semibold text-black">
          Solicitar orçamento pelo WhatsApp
        </a>
        <nav aria-label="Outros serviços" className="mt-12 border-t border-white/20 pt-6">
          <h2 className="text-xl font-semibold">Outros serviços</h2>
          <ul className="mt-3 space-y-2 text-green-400">
            {services.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug}><Link href={`/servicos/${item.slug}`}>{item.title}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
