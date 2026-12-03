"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { MESSAGES, contactLink } from "@/config/site";
import { Reveal } from "./Reveal";

type Palavra = "Cansaço" | "Pressa" | "Pertencimento" | "Silêncio" | "Dúvida";

const REFLEXOES: Record<Palavra, { texto: string; fonte: string }> = {
  Cansaço: {
    texto:
      "Nem todo cansaço se resolve com descanso. Às vezes é o corpo sustentando, há tempo demais, uma prontidão que ninguém pediu em voz alta — ombros que não descem, uma respiração que não chega ao fim. Reich chamou de couraça essa memória muscular daquilo que precisou ser contido. Antes de exigir mais força de si, talvez valha perguntar: o que, em você, está há tanto tempo de pé?",
    fonte: "Inspirado em Wilhelm Reich · a couraça muscular",
  },
  Pressa: {
    texto:
      "A pressa raramente é só nossa. Ela nasce de formas de vida que medem valor pelo que se produz e transformam pausa em culpa. Desacelerar, na clínica, não é desistir de nada: é recuperar o tempo de sentir o que acontece enquanto acontece — e perceber a quem, afinal, essa urgência serve.",
    fonte: "Do pensamento crítico de Drielle",
  },
  Pertencimento: {
    texto:
      "Muito do que chamamos de defeito foi, um dia, o jeito mais inteligente que encontramos de continuar pertencendo. Não se trata de arrancar essas formas à força, mas de reconhecê-las com cuidado — e descobrir se ainda precisamos delas para sermos amados.",
    fonte: "Da escuta clínica de Drielle",
  },
  Silêncio: {
    texto:
      "Lowen falava em grounding — enraizamento: sentir os pés, o chão, o peso do próprio corpo sendo sustentado. Silêncio, aqui, não é ausência. É o espaço onde a respiração volta a ter lugar e algo que ainda não tinha palavras começa, enfim, a ser escutado.",
    fonte: "Inspirado em Alexander Lowen · enraizamento",
  },
  Dúvida: {
    texto:
      "A dúvida costuma chegar como um problema a ser resolvido rápido. Mas ela também é sinal de movimento: uma certeza antiga afrouxando, um jeito de existir pedindo revisão. Não é preciso ter a resposta para começar — e ninguém precisa atravessar isso sozinho.",
    fonte: "Do pensamento crítico de Drielle",
  },
};

const PALAVRAS = Object.keys(REFLEXOES) as Palavra[];

export function Oraculo() {
  const [atual, setAtual] = useState<Palavra | null>(null);
  const [virado, setVirado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const escolher = (p: Palavra) => {
    if (timer.current) clearTimeout(timer.current);
    if (p === atual && virado) return;
    if (virado) {
      setVirado(false);
      timer.current = setTimeout(() => {
        setAtual(p);
        setVirado(true);
      }, 520);
    } else {
      setAtual(p);
      setVirado(true);
    }
  };

  const recomecar = () => {
    setVirado(false);
    timer.current = setTimeout(() => setAtual(null), 520);
  };

  const reflexao = atual ? REFLEXOES[atual] : null;

  return (
    <section id="reflexoes" className="relative overflow-hidden bg-superficie py-24 md:py-36" aria-labelledby="oraculo-titulo">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3 text-terracota">
              <span className="h-px w-8 bg-terracota" aria-hidden="true" />
              Oráculo do corpo e do vínculo
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="oraculo-titulo" className="font-serif text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1] text-cafe">
              Que palavra mora no seu <em className="italic text-terracota">corpo</em> hoje?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md leading-relaxed text-cafe/75">
              Escolha uma. Não existe resposta certa — só um convite para escutar o que já está aí.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div role="group" aria-label="Escolha uma palavra" className="mt-10 flex flex-wrap gap-3">
              {PALAVRAS.map((p) => {
                const ativo = p === atual;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => escolher(p)}
                    aria-pressed={ativo}
                    aria-controls="oraculo-carta"
                    className={`rounded-full border px-5 py-2.5 font-serif text-xl transition-all duration-300 md:px-6 md:py-3 md:text-2xl ${
                      ativo
                        ? "border-terracota bg-terracota text-areia shadow-[0_12px_30px_-14px_rgba(166,94,62,0.9)]"
                        : "border-cafe/20 text-cafe hover:-translate-y-0.5 hover:border-terracota hover:text-terracota"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Carta com flip 3D */}
        <Reveal delay={0.1} className="[perspective:1800px]">
          <motion.div
            id="oraculo-carta"
            initial={false}
            animate={{ rotateY: virado ? 180 : 0 }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="stack relative mx-auto w-full max-w-[34rem]"
          >
            {/* Frente */}
            <div
              className="backface-hidden relative flex min-h-[30rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-cafe/10 bg-areia p-8 shadow-[0_40px_90px_-50px_rgba(58,46,40,0.6)] md:min-h-[34rem] md:p-12"
              aria-hidden={virado}
            >
              <div className="flex items-center justify-between text-cafe/50">
                <span className="eyebrow">Carta</span>
                <span className="font-serif text-lg italic">nº {atual ? PALAVRAS.indexOf(atual) + 1 : "—"}</span>
              </div>
              <svg viewBox="0 0 200 200" className="mx-auto w-44 text-terracota md:w-52" aria-hidden="true">
                <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeOpacity=".3" />
                <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeOpacity=".5" strokeDasharray="2 6" />
                <path
                  d="M100 30 C 128 62, 128 138, 100 170 C 72 138, 72 62, 100 30 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path d="M100 52 L100 150" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="4" fill="currentColor" />
              </svg>
              <p className="text-center font-serif text-2xl italic leading-snug text-cafe/80 md:text-3xl">
                o que o corpo diz quando a gente para para escutar?
              </p>
            </div>

            {/* Verso */}
            <div
              className="backface-hidden relative flex min-h-[30rem] flex-col overflow-hidden rounded-[2rem] bg-cafe p-8 text-areia shadow-[0_40px_90px_-40px_rgba(58,46,40,0.8)] [transform:rotateY(180deg)] md:min-h-[34rem] md:p-12"
              aria-hidden={!virado}
              aria-live="polite"
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracota/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between">
                <span className="eyebrow text-areia/50">Reflexão</span>
                <button
                  type="button"
                  onClick={recomecar}
                  tabIndex={virado ? 0 : -1}
                  className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-areia/50 transition hover:text-areia"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} /> virar
                </button>
              </div>
              <h3 className="relative mt-6 font-serif text-5xl italic text-[#E8B49A] md:text-6xl">{atual}</h3>
              <p className="relative mt-6 flex-1 font-serif text-[1.22rem] leading-[1.5] text-areia/90 md:text-[1.35rem]">
                {reflexao?.texto}
              </p>
              <div className="relative mt-8 flex flex-col gap-5 border-t border-areia/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-areia/50">{reflexao?.fonte}</p>
                {atual && (
                  <a
                    href={contactLink(MESSAGES.oraculo(atual))}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={virado ? 0 : -1}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-areia px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cafe transition hover:bg-[#E8B49A]"
                  >
                    Conversar sobre isso <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
