"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

function formatar(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function PlayerVertical() {
  const video = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [mudo, setMudo] = useState(false);
  const [tempo, setTempo] = useState(0);
  const [duracao, setDuracao] = useState(0);

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const buscar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = Number(e.target.value);
    setTempo(v.currentTime);
  };

  const progresso = duracao ? (tempo / duracao) * 100 : 0;

  return (
    <figure className="relative mx-auto w-full max-w-[24rem]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-noite-2 shadow-[0_60px_120px_-50px_rgba(0,0,0,0.9)] ring-1 ring-linho/10">
        <video
          ref={video}
          className="h-full w-full cursor-pointer object-cover"
          src="/video-travessias.mp4"
          poster="/images/poster-travessias.jpg"
          playsInline
          preload="metadata"
          muted={mudo}
          onClick={alternar}
          onPlay={() => setTocando(true)}
          onPause={() => setTocando(false)}
          onEnded={() => setTocando(false)}
          onTimeUpdate={(e) => setTempo(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuracao(e.currentTarget.duration)}
          aria-label="Vídeo: Drielle apresenta o Travessias, grupo vivencial para adolescentes"
        />

        <AnimatePresence>
          {!tocando && (
            <motion.button
              type="button"
              onClick={alternar}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 grid place-items-center bg-linear-to-t from-noite/70 via-noite/10 to-transparent"
              aria-label="Reproduzir vídeo de apresentação do Travessias"
            >
              <span className="relative grid h-20 w-20 place-items-center rounded-full bg-linho/95 text-noite shadow-xl">
                <span className="absolute inset-0 animate-ping rounded-full bg-linho/30 motion-reduce:animate-none" />
                <Play className="relative ml-1 h-7 w-7" strokeWidth={1.5} fill="currentColor" />
              </span>
              <span className="absolute bottom-8 left-0 right-0 text-center text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-linho/80">
                assistir · {formatar(duracao || 85)}
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Controles limpos */}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-black/60 to-transparent px-4 pb-4 pt-10 transition-opacity duration-300 ${
            tocando ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={alternar}
            aria-label={tocando ? "Pausar" : "Reproduzir"}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-linho/15 text-linho backdrop-blur-md"
          >
            {tocando ? <Pause className="h-4 w-4" strokeWidth={1.6} /> : <Play className="h-4 w-4" strokeWidth={1.6} />}
          </button>
          <label className="relative flex h-9 flex-1 items-center">
            <span className="sr-only">Posição do vídeo</span>
            <span className="absolute inset-x-0 h-[3px] rounded-full bg-linho/25" />
            <span className="absolute left-0 h-[3px] rounded-full bg-brasa" style={{ width: `${progresso}%` }} />
            <input
              type="range"
              min={0}
              max={duracao || 0}
              step={0.1}
              value={tempo}
              onChange={buscar}
              className="absolute inset-0 w-full cursor-pointer opacity-0"
            />
          </label>
          <span className="w-10 text-right text-[0.7rem] tabular-nums text-linho/80">{formatar(tempo)}</span>
          <button
            type="button"
            onClick={() => setMudo((m) => !m)}
            aria-label={mudo ? "Ativar som" : "Silenciar"}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-linho/15 text-linho backdrop-blur-md"
          >
            {mudo ? <VolumeX className="h-4 w-4" strokeWidth={1.6} /> : <Volume2 className="h-4 w-4" strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-linho/50">
        “e se existisse um espaço pra você se perceber?” — Drielle apresenta o Travessias
      </figcaption>
    </figure>
  );
}
