"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "@/config/site";

const CARDS = [
  { src: "/images/card-travessias-1.jpg", alt: "O que é o Travessias? Um espaço para entrar em contato com quem você já é, enquanto descobre quem quer ser." },
  { src: "/images/card-travessias-2.jpg", alt: "O que acontece nos encontros: diálogos, dinâmicas, trocas em grupo e diário de bordo." },
  { src: "/images/card-travessias-3.jpg", alt: "Como participar: o primeiro passo é uma entrevista individual e gratuita." },
  { src: "/images/card-travessias-4.jpg", alt: "Como funciona: encontros presenciais, uma vez por semana, 1h50 de duração, grupo pequeno, em Franca/SP." },
  { src: "/images/card-travessias-5.jpg", alt: "Para quem é: adolescentes de 15 a 18 anos que estão atravessando as perguntas, mudanças e descobertas desse momento da vida." },
  { src: "/images/card-travessias-6.jpg", alt: "Entrevistas iniciais abertas. A entrevista é individual e gratuita." },
];

export function GaleriaCards() {
  const trilho = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  const [arrastando, setArrastando] = useState(false);
  const arraste = useRef({ ativo: false, x: 0, scroll: 0, moveu: false });

  const passo = () => {
    const el = trilho.current;
    const card = el?.querySelector("li");
    if (!el || !card) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0");
    return card.getBoundingClientRect().width + gap;
  };

  const irPara = useCallback((i: number) => {
    const el = trilho.current;
    if (!el) return;
    const alvo = Math.max(0, Math.min(CARDS.length - 1, i));
    el.scrollTo({ left: alvo * passo(), behavior: "smooth" });
  }, []);

  // Atualiza o índice conforme o trilho rola (setas, dedo, mouse ou teclado)
  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const p = passo();
        if (!p) return;
        const fim = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
        setAtual(fim ? CARDS.length - 1 : Math.round(el.scrollLeft / p));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Arrastar com o mouse (no toque, a rolagem nativa já resolve)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !trilho.current) return;
    arraste.current = { ativo: true, x: e.clientX, scroll: trilho.current.scrollLeft, moveu: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const a = arraste.current;
    const el = trilho.current;
    if (!a.ativo || !el) return;
    const dx = e.clientX - a.x;
    if (!a.moveu && Math.abs(dx) > 4) {
      a.moveu = true;
      setArrastando(true);
      el.setPointerCapture(e.pointerId);
    }
    if (a.moveu) el.scrollLeft = a.scroll - dx;
  };
  const soltar = (e: React.PointerEvent) => {
    const a = arraste.current;
    const el = trilho.current;
    if (!a.ativo || !el) return;
    a.ativo = false;
    if (a.moveu) {
      el.releasePointerCapture?.(e.pointerId);
      setArrastando(false);
      const p = passo();
      if (p) irPara(Math.round(el.scrollLeft / p));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      irPara(atual + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      irPara(atual - 1);
    }
  };

  const seta =
    "grid h-12 w-12 place-items-center rounded-full border border-linho/25 text-linho transition-all duration-300 hover:border-brasa hover:bg-brasa disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-brasa">Para guardar e compartilhar</p>
          <h3 className="mt-3 font-serif text-3xl md:text-4xl">O Travessias, card por card.</h3>
        </div>
        <div className="flex items-center gap-5">
          <p className="font-serif text-xl tabular-nums text-linho/60" aria-live="polite">
            <span className="text-linho">{String(atual + 1).padStart(2, "0")}</span> / {String(CARDS.length).padStart(2, "0")}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => irPara(atual - 1)} disabled={atual === 0} aria-label="Card anterior" className={seta}>
              <ArrowLeft className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={() => irPara(atual + 1)}
              disabled={atual === CARDS.length - 1}
              aria-label="Próximo card"
              className={seta}
            >
              <ArrowRight className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={trilho}
        tabIndex={0}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Cards do Travessias — use as setas do teclado para navegar"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onDragStart={(e) => e.preventDefault()}
        className={`no-scrollbar -mx-6 mt-8 flex gap-4 overflow-x-auto px-6 pb-4 scroll-px-6 md:-mx-12 md:scroll-px-12 md:px-12 ${
          arrastando ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
      >
        {CARDS.map((c, i) => (
          <motion.li
            key={c.src}
            animate={{ opacity: i === atual ? 1 : 0.55, scale: i === atual ? 1 : 0.97 }}
            transition={{ duration: 0.4 }}
            aria-label={`Card ${i + 1} de ${CARDS.length}`}
            className="relative aspect-square w-[78vw] max-w-[24rem] shrink-0 snap-start overflow-hidden rounded-2xl ring-1 ring-linho/10 sm:w-[44vw] lg:w-[26vw]"
          >
            <Image
              src={c.src}
              alt={c.alt}
              fill
              quality={95}
              draggable={false}
              sizes="(min-width: 1024px) 26vw, (min-width: 640px) 44vw, 78vw"
              className="pointer-events-none object-cover"
            />
          </motion.li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1" role="group" aria-label="Escolher card">
          {CARDS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => irPara(i)}
              aria-label={`Ir para o card ${i + 1}`}
              aria-current={i === atual ? "true" : undefined}
              className="group grid h-8 place-items-center px-1"
            >
              <span
                className={`block h-[6px] rounded-full transition-all duration-300 ${
                  i === atual ? "w-8 bg-brasa" : "w-[6px] bg-linho/30 group-hover:bg-linho/60"
                }`}
              />
            </button>
          ))}
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-linho/60 underline decoration-brasa/60 underline-offset-[6px] hover:text-linho"
        >
          ver também no Instagram
        </a>
      </div>
    </div>
  );
}
