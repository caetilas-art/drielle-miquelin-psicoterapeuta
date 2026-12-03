"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { CONTACT_CHANNEL, PRATICO } from "@/config/site";
import { Reveal } from "./Reveal";

const PERGUNTAS = [
  {
    q: "Os atendimentos são online ou presenciais?",
    a: "Os dois. Atendo presencialmente em Franca/SP e online, por videochamada, para qualquer lugar. A escolha é feita junto, a partir do que faz mais sentido para o seu momento. O grupo Travessias acontece apenas presencialmente, em Franca.",
  },
  {
    q: "Quanto tempo dura uma sessão?",
    a: `As sessões individuais têm ${PRATICO.sessaoIndividual}, com frequência ${PRATICO.frequencia}. Os encontros do Travessias duram 1h50, uma vez por semana.`,
  },
  {
    q: "Como funciona a psicoterapia corporal?",
    a: "A psicoterapia corporal parte da ideia de que a história de cada pessoa também se inscreve no corpo — na respiração, na postura, nas tensões que se repetem. Na clínica neo-reichiana e na Análise Bioenergética, a fala e o corpo caminham juntos: escutamos o que é dito e também o que é vivido. Ninguém é obrigado a fazer nada que não queira; o ritmo é sempre construído em conjunto.",
  },
  {
    q: "Atende adolescentes?",
    a: "Sim. Atendo adolescentes individualmente e conduzo o Travessias, grupo vivencial para adolescentes de 15 a 18 anos em Franca/SP. Para o grupo, o primeiro passo é uma entrevista inicial individual e gratuita.",
  },
  {
    q: "Como agendar?",
    a: `É só me chamar pelo ${CONTACT_CHANNEL} em qualquer botão “Agendar conversa” deste site. A gente conversa sobre o que te trouxe até aqui, tira dúvidas sobre formato e valores e combina um primeiro horário.`,
  },
];

export function Faq() {
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <section id="duvidas" aria-labelledby="faq-titulo" className="bg-superficie py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3 text-terracota">
              <span className="h-px w-8 bg-terracota" aria-hidden="true" />
              Dúvidas frequentes
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="faq-titulo" className="font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-medium leading-[1] text-cafe">
              Antes da <em className="italic text-terracota">primeira conversa.</em>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="border-t border-cafe/15">
            {PERGUNTAS.map((p, i) => {
              const open = aberta === i;
              return (
                <li key={p.q} className="border-b border-cafe/15">
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={open}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setAberta(open ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-[1.45rem] leading-snug text-cafe transition-colors hover:text-terracota md:text-[1.7rem]"
                    >
                      {p.q}
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cafe/20"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-a-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 leading-relaxed text-cafe/75">{p.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
