"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Heart, Paperclip, RotateCcw } from "lucide-react";

type Recorte = {
  texto: React.ReactNode;
  reflexao: string;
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
    reflexao:
      "Vontade de continuar perto é vínculo se formando. Na adolescência, as amizades viram um laboratório de quem a gente pode ser fora de casa — e isso importa.",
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
    reflexao:
      "Mudar de ideia não é incoerência. É o pensamento se movendo junto com um corpo que cresce — sinal de que você está vivo e experimentando.",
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
    reflexao:
      "Ser entendido é uma das experiências mais fortes que existem. Faz sentido que pareça urgente: é ali que a gente descobre que pode ser visto inteiro.",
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
    reflexao:
      "Querer ser reconhecido naquilo que te atravessa é legítimo. Às vezes uma música diz o que o corpo ainda não sabe dizer — aqui, a gente escuta a música inteira.",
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
    reflexao:
      "Pertencer também pesa. O medo de ficar de fora fala do quanto o grupo importa — e dá para conversar sobre isso sem vergonha.",
    papel: "paper-grid",
    borda: "torn-a",
    rot: -2.5,
    enfeite: "clipe",
  },
  {
    texto: <>experimentar um jeito novo de se vestir e sentir que alguma coisa muito importante acabou de acontecer.</>,
    reflexao:
      "Experimentar formas de aparecer no mundo é também experimentar formas de ser. A roupa nova é um ensaio de identidade — e merece ser levada a sério.",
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
        tipo === "fita-preta" ? "bg-[#2b2826]/90" : "bg-[#d8ccb0]/80"
      }`}
    />
  );
}

function CartaoRecorte({ r, i, verso }: { r: Recorte; i: number; verso: boolean }) {
  const [virado, setVirado] = useState(false);
  const lado = i % 2 === 0 ? -1 : 1;

  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
      className="relative list-none [perspective:1200px]"
    >
      {/* Reage à virada da moeda central */}
      <motion.div
        animate={{
          rotate: verso ? 0 : r.rot,
          rotateY: verso ? lado * 7 : 0,
          y: verso ? -6 : 0,
        }}
        whileHover={{ rotate: 0, y: -10, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <button
          type="button"
          onClick={() => setVirado((v) => !v)}
          aria-pressed={virado}
          aria-label={virado ? "Voltar para a frase" : "Virar o recorte e ler a reflexão por trás"}
          className="relative block w-full text-left"
        >
          <motion.div
            animate={{ rotateY: virado ? 180 : 0 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="stack"
          >
            {/* Frente: a cena */}
            <div className="backface-hidden relative" aria-hidden={virado}>
              <Enfeite tipo={r.enfeite} />
              <div
                className={`${r.borda} ${r.papel} relative h-full px-7 pb-9 pt-9 transition-shadow duration-500 ${
                  r.papel === "paper-lined" ? "pl-11" : ""
                } ${
                  verso
                    ? "shadow-[0_24px_40px_-16px_rgba(200,75,49,0.55)]"
                    : "shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)]"
                }`}
              >
                <p className="font-mono text-[0.95rem] leading-[1.75] text-[#2a2623]">{r.texto}</p>
              </div>
            </div>

            {/* Verso: a reflexão clínica */}
            <div className="backface-hidden relative [transform:rotateY(180deg)]" aria-hidden={!virado}>
              <div
                className={`${r.borda} relative flex h-full flex-col justify-center bg-linho px-7 pb-9 pt-8 shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)]`}
              >
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-brasa">por trás da cena</p>
                <p className="mt-3 font-serif text-[1.15rem] italic leading-snug text-noite">{r.reflexao}</p>
                <Heart className="mt-4 h-4 w-4 fill-brasa text-brasa" strokeWidth={1} aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </button>
      </motion.div>
    </motion.li>
  );
}

function Moeda({ onVerso }: { onVerso: (v: boolean) => void }) {
  const alvo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start end", "end start"] });
  // Vira enquanto a moeda atravessa o centro da tela
  const giroScroll = useTransform(scrollYProgress, [0.32, 0.62], [0, 180], { clamp: true });
  const giroManual = useMotionValue(0);
  const total = useTransform([giroScroll, giroManual], ([a, b]: number[]) => a + b);
  const rotateY = useSpring(total, { stiffness: 120, damping: 22, mass: 0.6 });
  const [verso, setVerso] = useState(false);

  useMotionValueEvent(rotateY, "change", (v) => {
    const a = ((v % 360) + 360) % 360;
    const agora = a > 90 && a < 270;
    if (agora !== verso) {
      setVerso(agora);
      onVerso(agora);
    }
  });

  const virar = () => giroManual.set(giroManual.get() + 180);

  const face =
    "backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-full px-10 text-center md:px-12";

  return (
    <div ref={alvo} className="relative mx-auto w-full max-w-[22rem] [perspective:1400px] lg:max-w-[24rem]">
      <motion.button
        type="button"
        onClick={virar}
        aria-label={verso ? "Virar a moeda para a frente" : "Virar a moeda e ver o outro lado"}
        aria-pressed={verso}
        style={{ rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02 }}
        className="relative block aspect-square w-full cursor-pointer rounded-full will-change-transform"
      >
        {/* Frente */}
        <span className={`${face} border border-linho/30 bg-noite-2 shadow-[inset_0_0_0_10px_rgba(14,34,56,1),inset_0_0_0_11px_rgba(243,233,223,0.18)]`} aria-hidden={verso}>
          <span className="block font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.08] text-linho">
            Coisas que fazem um sentido absurdo quando se é adolescente:
          </span>
          <span className="mt-3 block font-serif text-lg italic text-linho/60">(não importa a geração)</span>
        </span>

        {/* Verso */}
        <span
          className={`${face} bg-linho shadow-[inset_0_0_0_10px_#F3E9DF,inset_0_0_0_11px_rgba(200,75,49,0.45)] [transform:rotateY(180deg)]`}
          aria-hidden={!verso}
        >
          <span className="eyebrow block text-brasa">O outro lado da moeda</span>
          <span className="mt-4 block font-serif text-[clamp(1.3rem,2vw,1.7rem)] italic leading-[1.2] text-noite">
            por trás de cada cena, existe um corpo aprendendo a pertencer e a descobrir quem é.
          </span>
        </span>
      </motion.button>
      <p className="mt-6 flex items-center justify-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-brasa">
        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        toque na moeda ou nos recortes para virar
      </p>
    </div>
  );
}

export function MuralRecortes() {
  const [verso, setVerso] = useState(false);

  return (
    <div className="relative">
      <div className="grid items-center gap-x-10 gap-y-14 lg:grid-cols-[1fr_1.05fr_1fr]">
        <div className="lg:order-2">
          <h3 className="sr-only">Coisas que fazem um sentido absurdo quando se é adolescente</h3>
          <Moeda onVerso={setVerso} />
        </div>

        <ul className="grid gap-14 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
          {RECORTES.slice(0, 3).map((r, i) => (
            <CartaoRecorte key={i} r={r} i={i} verso={verso} />
          ))}
        </ul>
        <ul className="grid gap-14 sm:grid-cols-2 lg:order-3 lg:grid-cols-1">
          {RECORTES.slice(3).map((r, i) => (
            <CartaoRecorte key={i} r={r} i={i + 3} verso={verso} />
          ))}
        </ul>
      </div>
    </div>
  );
}
