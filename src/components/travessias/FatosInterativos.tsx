"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { PRATICO } from "@/config/site";

const FATOS = [
  {
    icone: MapPin,
    rotulo: PRATICO.travessias.formato,
    titulo: "Presença, no mesmo espaço",
    texto:
      "Os encontros acontecem presencialmente em Franca/SP, num ambiente preparado para que o grupo possa se mover, conversar e ficar à vontade. Os detalhes do local são combinados na entrevista inicial.",
  },
  {
    icone: CalendarDays,
    rotulo: PRATICO.travessias.frequencia,
    titulo: "Um ritmo que se repete",
    texto:
      "Um encontro semanal, sempre no dia e horário fixos da turma. A regularidade ajuda a construir confiança — no grupo e em si — e dá tempo para que o que foi vivido continue reverberando ao longo da semana.",
  },
  {
    icone: Clock3,
    rotulo: PRATICO.travessias.duracao,
    titulo: "Tempo para chegar e para sair",
    texto:
      "1h50 permite chegar de verdade, viver a proposta do dia e fazer um fechamento sem pressa. Ninguém precisa sair no meio de algo importante.",
  },
  {
    icone: Users,
    rotulo: PRATICO.travessias.grupo,
    titulo: "Espaço para cada um",
    texto:
      "Turmas reduzidas, para que cada adolescente seja visto e escutado — e para que o vínculo entre o grupo tenha espaço para acontecer.",
  },
];

export function FatosInterativos() {
  const [ativo, setAtivo] = useState<number | null>(null);
  const [fixo, setFixo] = useState<number | null>(null);
  const mostrado = ativo ?? fixo;

  return (
    <div onMouseLeave={() => setAtivo(null)}>
      <div
        role="tablist"
        aria-label="Como funciona o Travessias"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-linho/10 bg-linho/10 md:grid-cols-4"
      >
        {FATOS.map(({ icone: Icone, rotulo }, i) => {
          const on = mostrado === i;
          return (
            <button
              key={rotulo}
              type="button"
              role="tab"
              id={`fato-${i}`}
              aria-selected={on}
              aria-controls="fato-painel"
              onMouseEnter={() => setAtivo(i)}
              onFocus={() => setAtivo(i)}
              onBlur={() => setAtivo(null)}
              onClick={() => setFixo((f) => (f === i ? null : i))}
              className={`group relative flex items-center gap-3 px-5 py-5 text-left transition-colors duration-200 ${
                on ? "bg-noite-2" : "bg-noite hover:bg-noite-2"
              }`}
            >
              <motion.span
                animate={{ scale: on ? 1.12 : 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
                  on ? "bg-brasa text-linho" : "bg-linho/5 text-brasa"
                }`}
              >
                <Icone className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </motion.span>
              <span className={`text-sm transition-colors ${on ? "text-linho" : "text-linho/80"}`}>{rotulo}</span>
              {on && (
                <motion.span
                  layoutId="fato-indicador"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-brasa"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mostrado !== null && (
          <motion.div
            key={mostrado}
            id="fato-painel"
            role="tabpanel"
            aria-labelledby={`fato-${mostrado}`}
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 grid gap-2 rounded-2xl border border-brasa/30 bg-noite-2/70 p-6 md:grid-cols-[14rem_1fr] md:gap-8">
              <p className="font-serif text-2xl italic text-linho">{FATOS[mostrado].titulo}</p>
              <p className="text-[0.95rem] leading-relaxed text-linho/75">{FATOS[mostrado].texto}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {mostrado === null && (
        <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-linho/40">
          passe o mouse ou toque em cada item para saber mais
        </p>
      )}
    </div>
  );
}
