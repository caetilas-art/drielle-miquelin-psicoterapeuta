"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

/**
 * O vídeo já traz a frase "e se a vida virar cinco minutos depois da nossa
 * vontade de desistir". A tipografia ao lado complementa — não repete —
 * acompanhando o tempo do pôr do sol.
 */
const SUSSURROS = [
  { t: 0, texto: "respira." },
  { t: 2.1, texto: "olha o horizonte." },
  { t: 4.4, texto: "fica mais cinco minutos." },
];

export function PausaContemplativa() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(true);
  const [linha, setLinha] = useState(0);

  // Toca só quando está na tela
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const onTime = () => {
    const t = videoRef.current?.currentTime ?? 0;
    let idx = 0;
    SUSSURROS.forEach((s, i) => {
      if (t >= s.t) idx = i;
    });
    setLinha((prev) => (prev === idx ? prev : idx));
  };

  // O estado do botão espelha o estado real do <video> (inclui mudanças feitas pelo navegador)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const sync = () => setMudo(v.muted || v.volume === 0);
    v.addEventListener("volumechange", sync);
    return () => v.removeEventListener("volumechange", sync);
  }, []);

  const alternarSom = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !mudo;
    v.volume = 1;
    setMudo(v.muted);
    // Um clique do usuário libera o áudio: garante que o vídeo esteja tocando
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  return (
    <section
      ref={sectionRef}
      data-nav="dark"
      aria-label="Pausa contemplativa"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-crepusculo py-24 text-linho"
    >
      {/* Fundo: o próprio pôr do sol, desfocado */}
      <Image
        src="/images/poster-gancho.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 scale-125 object-cover opacity-45 blur-3xl"
      />
      <div className="absolute inset-0 -z-10 bg-radial from-transparent to-crepusculo/90" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 md:grid-cols-[1fr_auto_1fr] md:gap-12 md:px-12">
        <div className="order-2 text-center md:order-1 md:text-right">
          <p className="eyebrow mb-6 text-linho/50">Pausa</p>
          <div className="stack min-h-[5.5rem] md:min-h-[8rem]" aria-live="polite">
            <AnimatePresence mode="popLayout">
              <motion.p
                key={linha}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(2rem,4vw,3.5rem)] italic leading-[1.05] text-linho"
              >
                {SUSSURROS[linha].texto}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto aspect-[9/16] h-[min(76svh,46rem)] max-w-[86vw] overflow-hidden rounded-[2rem] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.8)] ring-1 ring-linho/10 md:order-2"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/video-gancho.mp4"
            poster="/images/poster-gancho.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onTimeUpdate={onTime}
            aria-label="Pôr do sol visto rente à grama, com a frase: e se a vida virar cinco minutos depois da nossa vontade de desistir"
          />
          <button
            type="button"
            onClick={alternarSom}
            aria-pressed={!mudo}
            aria-label={mudo ? "Ativar áudio do vídeo" : "Desativar áudio do vídeo"}
            className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-black/30 text-linho backdrop-blur-md transition hover:bg-black/50"
          >
            {mudo ? <VolumeX className="h-4 w-4" strokeWidth={1.5} /> : <Volume2 className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </motion.div>

        <div className="order-3 hidden md:block">
          <p className="max-w-[16rem] text-sm leading-relaxed text-linho/60">
            Às vezes, o que muda tudo não é uma decisão grande. É conseguir ficar — um pouco mais — com aquilo que
            está acontecendo.
          </p>
          <button
            type="button"
            onClick={alternarSom}
            className="mt-6 inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-linho/60 transition hover:text-linho"
          >
            {mudo ? <VolumeX className="h-4 w-4" strokeWidth={1.5} /> : <Volume2 className="h-4 w-4" strokeWidth={1.5} />}
            {mudo ? "ouvir com som" : "silenciar"}
          </button>
        </div>
      </div>
    </section>
  );
}
