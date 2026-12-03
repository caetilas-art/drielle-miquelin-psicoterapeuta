"use client";

import { motion } from "framer-motion";

type Props = {
  className?: string;
  /** "claro" para fundo bege, "noite" para fundo azul/escuro */
  tone?: "claro" | "noite";
  animate?: boolean;
};

/**
 * Logotipo tipográfico: nome em serifada, traço orgânico contínuo em
 * terracota e subtítulo "psicoterapia corporal".
 */
export function LogoDrielle({ className = "", tone = "claro", animate = true }: Props) {
  const ink = tone === "claro" ? "#3A2E28" : "#F3E9DF";
  const stroke = tone === "claro" ? "#A65E3E" : "#C84B31";

  return (
    <svg
      viewBox="0 0 214 56"
      className={className}
      role="img"
      aria-label="Drielle Miquelin — psicoterapia corporal"
    >
      <text
        x="2"
        y="25"
        fill={ink}
        style={{ fontFamily: "var(--font-serif)", fontSize: 27, fontWeight: 500, letterSpacing: "0.01em" }}
      >
        Drielle Miquelin
      </text>
      <motion.path
        d="M3 35.5c22-3.2 44 2.6 68-.6 21-2.8 41-5.4 64-1.2 18 3.3 34 2.1 47-2.6 7-2.5 13-6.2 17-10.6 2-2.2.8-4.6-1.7-3.4-3.4 1.6-2.7 6.6 1.6 8.4 4.4 1.9 9.3.3 13.2-2.3"
        fill="none"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
      />
      <text
        x="2.5"
        y="51"
        fill={ink}
        fillOpacity="0.72"
        style={{ fontFamily: "var(--font-sans)", fontSize: 7, fontWeight: 500, letterSpacing: "0.34em" }}
      >
        PSICOTERAPIA CORPORAL
      </text>
    </svg>
  );
}
