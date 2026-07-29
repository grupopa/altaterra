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