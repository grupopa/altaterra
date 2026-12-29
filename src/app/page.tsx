import Link from "next/link";
import { services } from "@/lib/services";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Differentials } from "@/components/sections/Differentials";
import { ProvaSocial } from "@/components/sections/ProvaSocial";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <section aria-labelledby="servicos-detalhados" className="bg-[#141414] px-6 py-12 text-white">
          <div className="mx-auto max-w-5xl">
            <h2 id="servicos-detalhados" className="text-3xl font-bold">Serviços técnicos da AltaTerra</h2>
            <p className="mt-3 text-gray-300">Engenharia, meio ambiente e geotecnologia com atendimento a partir de João Pinheiro, MG.</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/servicos/${service.slug}`} className="block rounded-xl border border-white/20 p-5 hover:border-green-400">
                    <h3 className="font-semibold text-green-400">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-300">{service.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Process />
        <Projects />
        <ProvaSocial />
        <Differentials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
