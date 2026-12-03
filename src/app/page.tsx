import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClinicaScrolly } from "@/components/ClinicaScrolly";
import { PausaContemplativa } from "@/components/PausaContemplativa";
import { Oraculo } from "@/components/Oraculo";
import { Travessias } from "@/components/travessias/Travessias";
import { Sobre } from "@/components/Sobre";
import { Faq } from "@/components/Faq";
import { ConviteFinal } from "@/components/ConviteFinal";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cafe focus:px-4 focus:py-2 focus:text-areia"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <ClinicaScrolly />
        <PausaContemplativa />
        <Oraculo />
        <Travessias />
        <Sobre />
        <Faq />
        <ConviteFinal />
      </main>
      <Footer />
    </>
  );
}
