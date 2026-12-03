"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contactLink } from "@/config/site";
import { IlustracaoConversa } from "./IlustracaoConversa";
import { MENSAGEM_POR_LADO, type Lado } from "./Perspectivas";

const PASSOS = [
  { n: "01", titulo: "Entrevista inicial", texto: "Individual e gratuita. O primeiro passo, sem compromisso." },
  {
    n: "02",
    titulo: "Um encontro para conhecer",
    texto: "Conhecer o adolescente, apresentar a proposta, tirar dúvidas e conversar sobre este momento.",
  },
  { n: "03", titulo: "Juntos, avaliamos", texto: "Se o grupo faz sentido para ele ou ela agora." },
];

export function ComoParticipar({ lado }: { lado: Lado }) {
  const { cta, msg } = MENSAGEM_POR_LADO[lado];

  return (
    <div className="w-full overflow-hidden rounded-[2rem] border border-linho/10 bg-linho/[0.035]">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
        {/* Coluna esquerda: ilustração + frase */}
        <div className="relative flex flex-col justify-between gap-8 border-b border-linho/10 p-8 md:p-12 lg:border-b-0 lg:border-r">
          <p className="eyebrow text-brasa">Como participar</p>
          <IlustracaoConversa className="mx-auto w-full max-w-md" />
          <p className="font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] italic leading-[1.15] text-linho">
            Antes de entrar no grupo, existe um encontro só nosso —{" "}
            <span className="text-[#E9A089]">sem pressa e sem compromisso.</span>
          </p>
        </div>

        {/* Coluna direita: passos + CTA */}
        <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
          <ol className="space-y-2">
            {PASSOS.map((p, i) => (
              <motion.li
                key={p.n}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                className="group grid grid-cols-[3.5rem_1fr] gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-linho/[0.05]"
              >
                <span className="font-serif text-4xl italic leading-none text-linho/35 transition-colors duration-300 group-hover:text-brasa">
                  {p.n}
                </span>
                <span>
                  <span className="block text-[1.02rem] font-medium text-linho">{p.titulo}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-linho/60">{p.texto}</span>
                </span>
              </motion.li>
            ))}
          </ol>

          <div className="flex flex-col gap-4 border-t border-linho/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-linho/70">
              <strong className="font-semibold text-linho">Entrevistas iniciais abertas.</strong>
              <br className="hidden sm:block" /> Individual e gratuita.
            </p>
            <a
              href={contactLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brasa px-6 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-linho transition hover:-translate-y-0.5 hover:bg-[#d65a3f] hover:shadow-[0_16px_30px_-14px_rgba(200,75,49,0.9)]"
            >
              {cta} <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
