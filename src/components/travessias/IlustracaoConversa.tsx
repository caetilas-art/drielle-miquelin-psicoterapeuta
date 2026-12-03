"use client";

import { motion } from "framer-motion";

/**
 * Ilustração autoral em linha contínua: duas pessoas sentadas, frente a frente,
 * conversando. Cada figura é desenhada da borda para o centro e as duas linhas
 * se encontram no chão, entre elas.
 */
const FIGURA =
  "M14 214 H 70 C 84 214, 96 212, 104 206 C 92 204, 74 200, 70 192 C 66 182, 84 176, 104 178 C 124 180, 146 186, 160 196 C 168 202, 164 210, 152 212 C 138 214, 120 212, 110 206 C 100 198, 96 186, 96 170 C 96 146, 98 124, 104 108 C 108 98, 114 92, 122 90 C 116 86, 110 78, 110 68 C 110 52, 122 42, 136 42 C 150 42, 160 54, 158 68 C 156 80, 146 88, 134 90 C 140 94, 146 102, 150 112 C 156 128, 162 146, 160 162 C 158 172, 150 178, 140 180 C 150 176, 160 178, 166 186 C 172 196, 176 214, 192 214 H 210";

const desenho = {
  oculto: { pathLength: 0, opacity: 0 },
  visivel: (d: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 2.6, ease: [0.65, 0, 0.35, 1] as const, delay: d }, opacity: { duration: 0.2, delay: d } },
  }),
};

export function IlustracaoConversa({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 420 240"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, margin: "-15%" }}
      role="img"
      aria-label="Ilustração em linha contínua: duas pessoas sentadas no chão, frente a frente, conversando"
    >
      <motion.path d={FIGURA} stroke="#F3E9DF" strokeWidth="1.6" variants={desenho} custom={0} />
      <g transform="translate(420 0) scale(-1 1)">
        <motion.path d={FIGURA} stroke="#F3E9DF" strokeWidth="1.6" variants={desenho} custom={0} />
      </g>
      <motion.path
        d="M170 70 C 190 52, 230 52, 250 70"
        stroke="#C84B31"
        strokeWidth="1.6"
        strokeDasharray="3 6"
        variants={desenho}
        custom={2.2}
      />
      <motion.path
        d="M210 40 c -4 -6 -12 -4 -10 3 c 2 5 10 9 10 9 c 0 0 8 -4 10 -9 c 2 -7 -6 -9 -10 -3z"
        stroke="#C84B31"
        strokeWidth="1.6"
        variants={desenho}
        custom={2.8}
      />
    </motion.svg>
  );
}
