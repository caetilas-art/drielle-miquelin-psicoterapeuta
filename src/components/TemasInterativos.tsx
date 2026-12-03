"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const TEMAS = [
  {
    nome: "Clínica Neo-Reichiana",
    texto:
      "Uma clínica que nasce do trabalho de Wilhelm Reich e de quem continuou a sua pesquisa. Parte da ideia de que a nossa história também se organiza no corpo — em tensões, defesas e modos de respirar — e que cuidar de si inclui escutar essa dimensão, junto com a fala.",
    pratica: "Na sessão: conversa e percepção corporal caminham juntas.",
  },
  {
    nome: "Análise Bioenergética",
    texto:
      "Abordagem desenvolvida por Alexander Lowen a partir de Reich. Na prática, pode envolver atenção à respiração, ao enraizamento — a relação com o chão e com o próprio peso — e a posturas e movimentos simples. Sempre como convite, nunca como obrigação, e no ritmo de cada pessoa.",
    pratica: "Na sessão: o corpo entra quando faz sentido, sem roteiro fixo.",
  },
  {
    nome: "Corpo",
    texto:
      "O corpo não é só o lugar onde os sintomas aparecem: é onde a vida é sentida. Perceber o que acontece no corpo enquanto se fala — um aperto, um cansaço, um alívio — ajuda a acessar aquilo que ainda não encontrou palavras.",
    pratica: "Na sessão: notar o que muda no corpo é também uma forma de escuta.",
  },
  {
    nome: "Vínculo",
    texto:
      "Ninguém se torna quem é sozinho. A relação terapêutica é parte do cuidado: um espaço confiável onde é possível experimentar outros jeitos de estar com alguém — e, aos poucos, consigo.",
    pratica: "Na sessão: a confiança é construída com tempo, presença e honestidade.",
  },
  {
    nome: "Cultura",
    texto:
      "O sofrimento não acontece no vácuo. Os lugares de onde viemos, as histórias que herdamos, o trabalho, as relações e as expectativas sociais atravessam o corpo — e entram na escuta clínica.",
    pratica: "Na sessão: o que é seu é escutado junto com o mundo em que você vive.",
  },
  {
    nome: "Pensamento Crítico",
    texto:
      "Desconfiar das explicações que colocam toda a responsabilidade no indivíduo. Olhar também para as formas de vida que aceleram o tempo, individualizam a dor e transformam descanso em privilégio.",
    pratica: "Na sessão: entender o contexto alivia culpas que nunca foram só suas.",
  },
];

export function TemasInterativos() {
  const [aberto, setAberto] = useState<number | null>(null);

  return (
    <div>
      <div role="group" aria-label="Conceitos da clínica" className="flex flex-wrap gap-2">
        {TEMAS.map((t, i) => {
          const on = aberto === i;
          return (
            <motion.button
              key={t.nome}
              type="button"
              onClick={() => setAberto(on ? null : i)}
              aria-expanded={on}
              aria-controls="tema-card"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className={`rounded-full border px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                on
                  ? "border-terracota bg-terracota text-areia shadow-[0_10px_24px_-12px_rgba(166,94,62,0.9)]"
                  : "border-cafe/15 text-cafe/70 hover:border-terracota hover:text-terracota"
              }`}
            >
              {t.nome}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {aberto !== null && (
          <motion.article
            key={aberto}
            id="tema-card"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="relative mt-5 rounded-[1.5rem] border border-cafe/10 bg-superficie p-6 md:p-8">
              <button
                type="button"
                onClick={() => setAberto(null)}
                aria-label="Fechar explicação"
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-cafe/50 transition hover:bg-cafe/5 hover:text-cafe"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <p className="eyebrow text-terracota">o que isso quer dizer</p>
              <h3 className="mt-3 pr-8 font-serif text-3xl italic text-cafe">{TEMAS[aberto].nome}</h3>
              <p className="mt-4 leading-relaxed text-cafe/80">{TEMAS[aberto].texto}</p>
              <p className="mt-5 border-t border-cafe/10 pt-4 text-sm text-cafe/60">{TEMAS[aberto].pratica}</p>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
