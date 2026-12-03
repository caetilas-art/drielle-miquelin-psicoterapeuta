import { ArrowUpRight } from "lucide-react";
import { MESSAGES, contactLink } from "@/config/site";
import { Reveal } from "./Reveal";

export function ConviteFinal() {
  return (
    <section aria-labelledby="convite-titulo" className="relative overflow-hidden bg-areia py-28 md:py-40">
      <svg
        viewBox="0 0 1200 200"
        className="pointer-events-none absolute inset-x-0 top-1/2 w-full -translate-y-1/2 text-terracota/30"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 120 C 200 40, 380 180, 600 100 S 1000 30, 1200 110" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <h2 id="convite-titulo" className="font-serif text-[clamp(2.4rem,6vw,5.25rem)] font-medium leading-[1] text-cafe">
            Talvez seja hora de escutar o que <em className="italic text-terracota">o corpo</em> vem dizendo.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-lg leading-relaxed text-cafe/75">
            Sem pressa e sem fórmula. Uma primeira conversa para entender se este espaço faz sentido para você.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <a
            href={contactLink(MESSAGES.default)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-terracota px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-areia transition-colors hover:bg-cafe"
          >
            Agendar conversa <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
