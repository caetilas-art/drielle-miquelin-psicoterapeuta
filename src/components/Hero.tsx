"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CardPhoto } from "./CardPhoto";
import { MESSAGES, contactLink } from "@/config/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-areia" aria-labelledby="hero-titulo">
      {/* Foto com parallax: no mobile ocupa o topo; no desktop, a metade direita.
          A máscara fica num invólucro fixo (não no elemento que se move), assim as
          bordas superior, inferior e esquerda sempre se dissolvem no bege. */}
      <div className="fade-hero absolute inset-x-0 top-0 -z-10 h-[60svh] md:inset-y-0 md:left-auto md:h-full md:w-[56vw]">
        <motion.div
          style={{ y: photoY, scale: photoScale }}
          className="absolute inset-0 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease }}
            className="absolute inset-0"
          >
            <CardPhoto
              src="/images/card-1.jpg"
              alt="Drielle Miquelin sentada em uma poltrona do consultório, com as mãos entrelaçadas, olhando para o lado"
              crop={0.56}
              focusY={16}
              preload
              sizes="(min-width: 768px) 128vw, 230vw"
            />
          </motion.div>
        </motion.div>
        {/* Véus na cor exata do fundo (#F4ECE4) reforçando a fusão */}
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-areia to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-areia to-transparent" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-areia via-areia/40 via-25% to-transparent to-55% md:block" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-14 pt-[52svh] md:justify-center md:px-12 md:pb-24 md:pt-32">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="max-w-xl md:max-w-[44vw] lg:max-w-[40rem]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="eyebrow mb-6 flex items-center gap-3 text-terracota"
          >
            <span className="h-px w-8 bg-terracota" aria-hidden="true" />
            Clínica Neo-Reichiana · Análise Bioenergética
          </motion.p>

          <h1
            id="hero-titulo"
            className="font-serif text-[clamp(3rem,7.2vw,6.75rem)] font-medium leading-[0.92] tracking-[-0.02em] text-cafe"
          >
            {["A", "vida", "precisa"].map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: "0.4em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.55 + i * 0.09 }}
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
            <br className="hidden sm:block" />
            <motion.em
              initial={{ opacity: 0, y: "0.4em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease, delay: 0.85 }}
              className="inline-block font-normal italic text-terracota"
            >
              passar pelo corpo.
            </motion.em>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            className="mt-8 max-w-md text-[0.98rem] leading-relaxed text-cafe/80 md:text-[1.05rem]"
          >
            Psicoterapia corporal e clínica neo-reichiana para adultos e adolescentes. Atendimentos online e
            presenciais em Franca/SP.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href={contactLink(MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-cafe px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-areia transition-colors duration-300 hover:bg-terracota"
            >
              Agendar conversa
              <span className="h-px w-5 bg-areia/60 transition-all duration-300 group-hover:w-8" aria-hidden="true" />
            </a>
            <a
              href="#travessias"
              className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-cafe/70 underline decoration-terracota/50 underline-offset-[6px] transition-colors hover:text-terracota"
            >
              Conhecer o Travessias
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#clinica"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 right-6 hidden items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-cafe/60 md:flex"
        aria-label="Rolar para A Clínica"
      >
        role devagar
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4" strokeWidth={1.4} />
        </motion.span>
      </motion.a>
    </section>
  );
}
