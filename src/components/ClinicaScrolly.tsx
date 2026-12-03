"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { CardPhoto } from "./CardPhoto";

type Ato = {
  img: string;
  alt: string;
  crop: number;
  focusY: number;
  kicker: string;
  texto: React.ReactNode;
  long?: boolean;
};

const ATOS: Ato[] = [
  {
    img: "/images/card-2.jpg",
    alt: "Drielle arrumando a almofada de uma poltrona bege no consultório, descalça, com um rolo de madeira no chão",
    crop: 0.5,
    focusY: 48,
    kicker: "o lugar",
    texto: (
      <>
        Penso a clínica como um lugar onde <em className="italic text-terracota">o corpo para de se preparar tanto.</em>
      </>
    ),
  },
  {
    img: "/images/card-3.jpg",
    alt: "Livros de Wilhelm Reich, entre eles Análise do Caráter, empilhados no parapeito de uma janela com plantas",
    crop: 0.44,
    focusY: 50,
    kicker: "as linguagens",
    texto: (
      <>
        Reich. Lowen. Poesia. Música. Interpretação.{" "}
        <em className="italic text-terracota">Diferentes linguagens para escutar a experiência humana.</em>
      </>
    ),
  },
  {
    img: "/images/card-4.jpg",
    alt: "Banco de bioenergética em madeira e couro marrom no canto do consultório",
    crop: 0.52,
    focusY: 50,
    kicker: "a escuta",
    long: true,
    texto: (
      <>
        Na clínica, aprendi a desconfiar da ideia de autossabotagem. Em muitos momentos, estamos apenas repetindo{" "}
        <em className="italic text-terracota">
          o melhor jeito que encontramos de amar, ser amados e continuar pertencendo.
        </em>
      </>
    ),
  },
  {
    img: "/images/card-5.jpg",
    alt: "Mesa de mármore com xícaras de café floridas, taça de vidro e janela aberta para o jardim",
    crop: 0.44,
    focusY: 55,
    kicker: "o tempo",
    long: true,
    texto: (
      <>
        Me interessa compreender — e resistir, através do pensamento crítico — às formas de vida que{" "}
        <em className="italic text-terracota">
          aceleram o tempo, individualizam a dor e transformam descanso em privilégio.
        </em>
      </>
    ),
  },
];

const ROMANOS = ["I", "II", "III", "IV"];

export function ClinicaScrolly() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const linha = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const deriva = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(ATOS.length - 1, Math.max(0, Math.floor(v * ATOS.length * 0.999)));
    setAtivo((prev) => (prev === i ? prev : i));
  });

  const irPara = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const percurso = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + percurso * ((i + 0.5) / ATOS.length), behavior: "smooth" });
  };

  return (
    <section id="clinica" ref={ref} className="relative h-[320vh] bg-areia" aria-labelledby="clinica-titulo">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Palco de imagens */}
        <div className="absolute inset-x-0 top-0 h-[56svh] overflow-hidden md:inset-y-0 md:left-auto md:h-full md:w-[54vw]">
          <motion.div style={{ scale: zoom, x: deriva }} className="absolute inset-0">
            {ATOS.map((a, i) => (
              <motion.div
                key={a.img}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: i === ativo ? 1 : 0, scale: i === ativo ? 1 : 1.04 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden={i !== ativo}
              >
                <CardPhoto
                  src={a.img}
                  alt={a.alt}
                  crop={a.crop}
                  focusY={a.focusY}
                  sizes="(min-width: 768px) 110vw, 200vw"
                />
              </motion.div>
            ))}
          </motion.div>
          <div className="absolute inset-0 bg-linear-to-t from-areia via-areia/10 via-40% to-transparent md:hidden" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-areia via-areia/50 via-20% to-transparent to-50% md:block" />
        </div>

        {/* Camada editorial */}
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-6 md:justify-center md:px-12 md:pb-0">
          <div className="rounded-[1.75rem] border border-cafe/5 bg-areia/80 p-6 shadow-[0_30px_80px_-50px_rgba(58,46,40,0.5)] backdrop-blur-md md:max-w-[46vw] md:border-0 md:bg-areia/55 md:p-10 md:shadow-none lg:max-w-[38rem] lg:p-12">
            <div className="flex items-center justify-between gap-6">
              <h2 id="clinica-titulo" className="eyebrow text-terracota">
                A Clínica
              </h2>
              <p className="font-serif text-lg tabular-nums text-cafe/60" aria-live="polite">
                <span className="text-cafe">{String(ativo + 1).padStart(2, "0")}</span> / 04
              </p>
            </div>

            {/* Linha terracota que cresce com o progresso */}
            <div className="relative mt-5 h-px w-full bg-cafe/15" aria-hidden="true">
              <motion.div style={{ scaleX: linha }} className="absolute inset-0 origin-left bg-terracota" />
            </div>

            <div className="stack mt-8 md:mt-12">
              {ATOS.map((a, i) => (
                <motion.blockquote
                  key={a.kicker}
                  initial={false}
                  animate={{
                    opacity: i === ativo ? 1 : 0,
                    y: i === ativo ? 0 : i < ativo ? -24 : 24,
                    filter: i === ativo ? "blur(0px)" : "blur(6px)",
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={i !== ativo}
                  className={i === ativo ? "" : "pointer-events-none"}
                >
                  <p className="eyebrow mb-5 text-cafe/50">
                    Ato {ROMANOS[i]} — {a.kicker}
                  </p>
                  <p
                    className={`font-serif font-medium leading-[1.12] text-cafe ${
                      a.long
                        ? "text-[clamp(1.45rem,2.7vw,2.4rem)]"
                        : "text-[clamp(1.8rem,3.6vw,3.25rem)]"
                    }`}
                  >
                    {a.texto}
                  </p>
                </motion.blockquote>
              ))}
            </div>

            <nav aria-label="Atos da clínica" className="mt-8 flex gap-2 md:mt-12">
              {ATOS.map((a, i) => (
                <button
                  key={a.kicker}
                  type="button"
                  onClick={() => irPara(i)}
                  aria-label={`Ir para o ato ${i + 1}: ${a.kicker}`}
                  aria-current={i === ativo ? "step" : undefined}
                  className="group py-2"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-all duration-500 ${
                      i === ativo ? "w-10 bg-terracota" : "w-4 bg-cafe/20 group-hover:bg-cafe/40"
                    }`}
                  />
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
