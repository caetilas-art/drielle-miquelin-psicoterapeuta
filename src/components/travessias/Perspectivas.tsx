"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, MessagesSquare, NotebookPen, Users } from "lucide-react";
import { MESSAGES } from "@/config/site";

export type Lado = "teen" | "pais";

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

export const MENSAGEM_POR_LADO: Record<Lado, { cta: string; msg: string }> = {
  teen: { cta: CONTEUDO.teen.cta, msg: CONTEUDO.teen.msg },
  pais: { cta: CONTEUDO.pais.cta, msg: CONTEUDO.pais.msg },
};

const lista = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

type Props = { lado: Lado; onChange: (l: Lado) => void };

export function Perspectivas({ lado, onChange: setLado }: Props) {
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
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-serif text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.1] text-linho">{c.titulo}</h3>
            <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-linho/75">
              {c.textos.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>

            <motion.ul variants={lista} initial="hidden" animate="show" className="mt-10 grid gap-4 sm:grid-cols-2">
              {PILARES.map(({ icone: Icone, nome, ...txt }) => (
                <motion.li
                  key={nome}
                  variants={item}
                  whileHover="ativo"
                  whileTap="ativo"
                  whileFocus="ativo"
                  tabIndex={0}
                  className="group relative flex cursor-default gap-4 rounded-2xl border border-linho/10 bg-linho/[0.03] p-4 outline-none transition-colors duration-300 hover:border-brasa/60 hover:bg-linho/[0.06] focus-visible:border-brasa/60 active:border-brasa/60"
                >
                  <motion.div
                    variants={{ hidden: { y: 0 }, show: { y: 0 }, ativo: { y: -4 } }}
                    transition={{ type: "spring", stiffness: 400, damping: 26 }}
                    className="flex gap-4"
                  >
                    <motion.span
                      variants={{ hidden: { scale: 1, rotate: 0 }, show: { scale: 1, rotate: 0 }, ativo: { scale: 1.1, rotate: -4 } }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-linho text-noite shadow-[0_10px_24px_-12px_rgba(200,75,49,0.8)] transition-colors duration-300 group-hover:bg-brasa group-hover:text-linho"
                    >
                      <Icone className="h-5 w-5" strokeWidth={1.4} />
                    </motion.span>
                    <span>
                      <span className="block font-serif text-2xl text-linho">
                        {nome}
                        <span className="text-brasa">.</span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-linho/60 transition-colors group-hover:text-linho/80">
                        {txt[lado]}
                      </span>
                    </span>
                  </motion.div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
