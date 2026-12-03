"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, MessagesSquare, NotebookPen, Users } from "lucide-react";
import { MESSAGES, contactLink } from "@/config/site";

type Lado = "teen" | "pais";

const PILARES = [
  {
    icone: MessageCircle,
    nome: "Diálogos",
    teen: "Conversas de verdade, sem roteiro pronto, sobre o que está sendo vivido agora.",
    pais: "Espaço de fala e escuta, mediado com cuidado, sobre temas que atravessam a adolescência.",
  },
  {
    icone: Users,
    nome: "Dinâmicas",
    teen: "Experiências com o corpo, o movimento e a criatividade — nem tudo cabe em palavras.",
    pais: "Propostas corporais e criativas que ajudam a perceber e elaborar o que é difícil de dizer.",
  },
  {
    icone: MessagesSquare,
    nome: "Trocas em grupo",
    teen: "Descobrir que outras pessoas também estão atravessando perguntas parecidas.",
    pais: "Convivência entre pares em que pertencer não exige deixar partes de si do lado de fora.",
  },
  {
    icone: NotebookPen,
    nome: "Diário de bordo",
    teen: "Um registro só seu do caminho — para voltar, reler e perceber o quanto mudou.",
    pais: "Um instrumento de elaboração pessoal que acompanha o adolescente entre os encontros.",
  },
];

const CONTEUDO: Record<Lado, { titulo: React.ReactNode; textos: React.ReactNode[]; cta: string; msg: string }> = {
  teen: {
    titulo: (
      <>
        Você não precisa já saber <em className="italic text-brasa">quem é</em> para chegar.
      </>
    ),
    textos: [
      "O Travessias é um grupo para atravessar as perguntas, mudanças e descobertas desse momento da vida — em companhia.",
      "Um espaço para se conhecer melhor, experimentar novas formas de se expressar e, no encontro com outras pessoas, construir os seus próprios caminhos.",
    ],
    cta: "Quero minha entrevista",
    msg: MESSAGES.travessiasTeen,
  },
  pais: {
    titulo: (
      <>
        “Com quem ele está andando?” — e <em className="italic text-brasa">quem ele consegue ser</em> ali?
      </>
    ),
    textos: [
      "É um ponto de atenção, claro. Mas tão importante quanto saber quem são essas companhias é estar atento a quem o adolescente consegue ser quando está com essas pessoas.",
      "Acompanhar sem decidir previamente qual deve ser a resposta talvez seja uma das partes mais difíceis — e mais importantes — dessa caminhada. O Travessias nasce da ideia de oferecer um encontro entre adolescentes em que seja possível experimentar, nas relações, outras formas de ser no mundo.",
    ],
    cta: "Agendar entrevista gratuita",
    msg: MESSAGES.travessiasParent,
  },
};

const PASSOS = [
  { n: "01", titulo: "Entrevista inicial", texto: "Individual e gratuita. O primeiro passo, sem compromisso." },
  {
    n: "02",
    titulo: "Um encontro para conhecer",
    texto: "Conhecer o adolescente, apresentar a proposta, tirar dúvidas e conversar sobre este momento.",
  },
  { n: "03", titulo: "Juntos, avaliamos", texto: "Se o grupo faz sentido para ele ou ela agora." },
];

export function Perspectivas() {
  const [lado, setLado] = useState<Lado>("teen");
  const c = CONTEUDO[lado];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Escolha sua perspectiva"
        className="relative inline-flex rounded-full border border-linho/15 bg-noite-2/60 p-1.5"
      >
        {(
          [
            ["teen", "Sou adolescente"],
            ["pais", "Acompanho um adolescente"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={lado === id}
            aria-controls="painel-perspectiva"
            onClick={() => setLado(id)}
            className={`relative z-10 rounded-full px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:px-6 sm:text-[0.75rem] ${
              lado === id ? "text-noite" : "text-linho/70 hover:text-linho"
            }`}
          >
            {lado === id && (
              <motion.span
                layoutId="pilula-perspectiva"
                className="absolute inset-0 -z-10 rounded-full bg-linho"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            {label}
          </button>
        ))}
      </div>

      <div id="painel-perspectiva" role="tabpanel" aria-labelledby={`tab-${lado}`} className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={lado}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-serif text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.1] text-linho">{c.titulo}</h3>
            <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-linho/75">
              {c.textos.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>

            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {PILARES.map(({ icone: Icone, nome, ...txt }) => (
                <li key={nome} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-linho text-noite">
                    <Icone className="h-5 w-5" strokeWidth={1.4} />
                  </span>
                  <div>
                    <p className="font-serif text-2xl text-linho">
                      {nome}
                      <span className="text-brasa">.</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-linho/60">{txt[lado]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        {/* Funil sem atrito */}
        <div className="mt-12 rounded-[1.75rem] border border-linho/10 bg-linho/[0.04] p-6 md:p-8">
          <p className="eyebrow text-brasa">Como participar</p>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {PASSOS.map((p) => (
              <li key={p.n}>
                <span className="font-serif text-3xl italic text-linho/40">{p.n}</span>
                <p className="mt-1 font-medium text-linho">{p.titulo}</p>
                <p className="mt-1 text-sm leading-relaxed text-linho/60">{p.texto}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-4 border-t border-linho/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-linho/70">
              <strong className="font-semibold text-linho">Entrevistas iniciais abertas.</strong> Individual e gratuita.
            </p>
            <a
              href={contactLink(c.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brasa px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-linho transition hover:bg-[#d65a3f]"
            >
              {c.cta} <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
