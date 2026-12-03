"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Paperclip } from "lucide-react";

type Recorte = {
  texto: React.ReactNode;
  nota: string;
  papel: string;
  borda: "torn-a" | "torn-b" | "torn-c";
  rot: number;
  enfeite: "fita" | "fita-preta" | "clipe";
};

const Sub = ({ children }: { children: React.ReactNode }) => (
  <span className="underline decoration-cafe/70 decoration-[1.5px] underline-offset-4">{children}</span>
);

const RECORTES: Recorte[] = [
  {
    texto: (
      <>
        passar seis horas com alguém e chegar em casa para <Sub>continuar conversando</Sub> com essa pessoa;
      </>
    ),
    nota: "Vontade de continuar perto é vínculo se formando. Isso importa.",
    papel: "paper-lined",
    borda: "torn-a",
    rot: -3,
    enfeite: "fita",
  },
  {
    texto: (
      <>
        mudar completamente de ideia sobre alguma coisa que, há duas semanas, era uma convicção <Sub>inabalável</Sub>;
      </>
    ),
    nota: "Mudar de ideia não é incoerência. É sinal de que você está vivo — e pensando.",
    papel: "bg-[#cfcdc2]",
    borda: "torn-b",
    rot: 2.5,
    enfeite: "fita-preta",
  },
  {
    texto: (
      <>
        conhecer alguém há três semanas e ter certeza de que aquela pessoa te entende como <Sub>ninguém jamais entendeu</Sub>;
      </>
    ),
    nota: "Ser entendido é uma das experiências mais fortes que existem. Faz sentido que pareça urgente.",
    papel: "bg-[#e6d9c5]",
    borda: "torn-c",
    rot: -1.5,
    enfeite: "fita-preta",
  },
  {
    texto: (
      <>
        descobrir uma música e precisar que absolutamente todo mundo entenda que{" "}
        <span className="rounded-[50%] border-[1.5px] border-cafe/70 px-1.5">essa música é você</span>;
      </>
    ),
    nota: "Querer ser reconhecido naquilo que te atravessa é legítimo. Aqui, a gente escuta a música inteira.",
    papel: "bg-[#e7cdc4]",
    borda: "torn-b",
    rot: 2,
    enfeite: "fita",
  },
  {
    texto: (
      <>
        não estar com tanta vontade de ir, mas achar insuportável a possibilidade de todo mundo ir <Sub>sem você</Sub>;
      </>
    ),
    nota: "Pertencer também pesa. E dá para falar sobre isso sem vergonha.",
    papel: "paper-grid",
    borda: "torn-a",
    rot: -2.5,
    enfeite: "clipe",
  },
  {
    texto: (
      <>
        experimentar um jeito novo de se vestir e sentir que alguma coisa muito importante acabou de acontecer.
      </>
    ),
    nota: "Experimentar formas de aparecer no mundo é também experimentar formas de ser.",
    papel: "bg-[#efdcd5]",
    borda: "torn-c",
    rot: 1.5,
    enfeite: "fita",
  },
];

function Enfeite({ tipo }: { tipo: Recorte["enfeite"] }) {
  if (tipo === "clipe")
    return (
      <Paperclip
        className="absolute -top-4 right-6 z-10 h-10 w-10 rotate-[20deg] text-[#4a4a4a]"
        strokeWidth={1.3}
        aria-hidden="true"
      />
    );
  return (
    <span
      aria-hidden="true"
      className={`absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-2 ${
        tipo === "fita-preta" ? "bg-[#2b2826]/90" : "bg-[#d8ccb0]/80 backdrop-blur-[1px]"
      }`}
    />
  );
}

function CartaoRecorte({ r, i }: { r: Recorte; i: number }) {
  const [aberto, setAberto] = useState(false);

  return (
    <motion.li
      initial={{ opacity: 0, y: 30, rotate: r.rot * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: r.rot }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
      whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
      onHoverStart={() => setAberto(true)}
      onHoverEnd={() => setAberto(false)}
      className="relative list-none"
    >
      <button
        type="button"
        onClick={() => setAberto((a) => !a)}
        onFocus={() => setAberto(true)}
        onBlur={() => setAberto(false)}
        aria-expanded={aberto}
        className="relative block w-full text-left"
      >
        <Enfeite tipo={r.enfeite} />
        <div
          className={`${r.borda} ${r.papel} relative px-7 pb-9 pt-9 shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)] ${
            r.papel === "paper-lined" ? "pl-11" : ""
          }`}
        >
          <p className="font-mono text-[0.95rem] leading-[1.75] text-[#2a2623]">{r.texto}</p>
        </div>
        <span className="sr-only">Toque para ler uma nota da Drielle.</span>
      </button>

      <AnimatePresence>
        {aberto && (
          <motion.div
            initial={{ opacity: 0, y: -8, rotate: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
            exit={{ opacity: 0, y: -8, rotate: -4, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="note"
            className="absolute -bottom-6 right-2 z-20 w-[78%] rounded-sm bg-linho px-5 py-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] md:-right-4"
          >
            <Heart className="absolute -right-2 -top-3 h-6 w-6 fill-brasa text-brasa" strokeWidth={1} aria-hidden="true" />
            <p className="font-serif text-lg italic leading-snug text-noite">{r.nota}</p>
            <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-brasa">— nota da Dri</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function MuralRecortes() {
  return (
    <div className="relative">
      <div className="grid items-center gap-x-10 gap-y-14 lg:grid-cols-[1fr_1.05fr_1fr]">
        {/* Centro: título em oval */}
        <div className="relative mx-auto max-w-sm py-10 text-center lg:order-2">
          <svg
            viewBox="0 0 400 300"
            className="pointer-events-none absolute inset-0 h-full w-full text-linho/30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <ellipse cx="200" cy="150" rx="192" ry="140" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <ellipse cx="203" cy="147" rx="186" ry="136" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </svg>
          <h3 className="relative font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] text-linho">
            Coisas que fazem um sentido absurdo quando se é adolescente:
          </h3>
          <p className="relative mt-3 font-serif text-lg italic text-linho/60">(não importa a geração)</p>
          <p className="relative mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-brasa">
            passe o mouse ou toque nos recortes
          </p>
        </div>

        <ul className="grid gap-14 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
          {RECORTES.slice(0, 3).map((r, i) => (
            <CartaoRecorte key={i} r={r} i={i} />
          ))}
        </ul>
        <ul className="grid gap-14 sm:grid-cols-2 lg:order-3 lg:grid-cols-1">
          {RECORTES.slice(3).map((r, i) => (
            <CartaoRecorte key={i} r={r} i={i + 3} />
          ))}
        </ul>
      </div>
    </div>
  );
}
