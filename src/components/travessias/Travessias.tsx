import Image from "next/image";
import { CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { INSTAGRAM_URL, PRATICO } from "@/config/site";
import { SeloTravessias } from "../SeloTravessias";
import { Ramo } from "../Ramo";
import { Reveal } from "../Reveal";
import { PlayerVertical } from "./PlayerVertical";
import { Perspectivas } from "./Perspectivas";
import { MuralRecortes } from "./MuralRecortes";

const FATOS = [
  { icone: MapPin, texto: PRATICO.travessias.formato },
  { icone: CalendarDays, texto: PRATICO.travessias.frequencia },
  { icone: Clock3, texto: PRATICO.travessias.duracao },
  { icone: Users, texto: PRATICO.travessias.grupo },
];

const CARDS = [
  { src: "/images/card-travessias-1.jpg", alt: "O que é o Travessias? Um espaço para entrar em contato com quem você já é, enquanto descobre quem quer ser." },
  { src: "/images/card-travessias-2.jpg", alt: "O que acontece nos encontros: diálogos, dinâmicas, trocas em grupo e diário de bordo." },
  { src: "/images/card-travessias-3.jpg", alt: "Como participar: o primeiro passo é uma entrevista individual e gratuita." },
  { src: "/images/card-travessias-4.jpg", alt: "Como funciona: encontros presenciais, uma vez por semana, 1h50 de duração, grupo pequeno, em Franca/SP." },
  { src: "/images/card-travessias-5.jpg", alt: "Para quem é: adolescentes de 15 a 18 anos que estão atravessando as perguntas, mudanças e descobertas desse momento da vida." },
  { src: "/images/card-travessias-6.jpg", alt: "Entrevistas iniciais abertas. A entrevista é individual e gratuita." },
];

export function Travessias() {
  return (
    <section id="travessias" aria-labelledby="travessias-titulo" className="relative bg-areia">
      {/* Linha orgânica que "desce" para a seção, como no material do grupo */}
      <svg
        viewBox="0 0 400 300"
        className="pointer-events-none absolute -top-24 right-0 z-10 h-72 w-60 text-brasa md:h-96 md:w-80"
        aria-hidden="true"
      >
        <path
          d="M40 0 C 140 40, 260 70, 300 150 S 330 260, 400 300"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      <div
        data-nav="dark"
        data-theme="noite"
        className="relative overflow-hidden rounded-tr-[5rem] bg-noite text-linho md:rounded-tr-[14rem]"
      >
        <Ramo className="pointer-events-none absolute -right-6 top-24 h-[28rem] w-auto opacity-60 md:right-10 md:h-[36rem]" />
        <Ramo className="pointer-events-none absolute -left-16 bottom-[30%] hidden h-[30rem] w-auto -scale-x-100 opacity-35 lg:block" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-12 md:pb-36 md:pt-32">
          {/* Cabeçalho */}
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-start md:gap-14">
            <Reveal>
              <SeloTravessias className="h-32 w-32 md:h-44 md:w-44" color="#C84B31" fill="#F3E9DF" />
            </Reveal>
            <div>
              <Reveal>
                <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-brasa">
                  <span>Grupo vivencial</span>
                  <span className="h-1 w-1 rounded-full bg-brasa/70" aria-hidden="true" />
                  <span>{PRATICO.travessias.idade}</span>
                  <span className="h-1 w-1 rounded-full bg-brasa/70" aria-hidden="true" />
                  <span>Franca/SP</span>
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2
                  id="travessias-titulo"
                  className="mt-6 font-serif text-[clamp(2.4rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.01em]"
                >
                  <span className="mb-3 block text-[0.5em] font-normal uppercase tracking-[0.18em] text-linho/90">
                    Travessias
                  </span>
                  um espaço para entrar em contato com{" "}
                  <em className="italic underline decoration-brasa decoration-1 underline-offset-[0.18em]">
                    quem você já é
                  </em>
                  , enquanto descobre{" "}
                  <em className="italic underline decoration-brasa decoration-1 underline-offset-[0.18em]">
                    quem quer ser.
                  </em>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-8 max-w-2xl text-[1.02rem] leading-relaxed text-linho/70">
                  Para adolescentes de 15 a 18 anos que estão atravessando as perguntas, mudanças e descobertas próprias
                  desse momento da vida — e para quem deseja se conhecer melhor, experimentar novas formas de se
                  expressar e construir seus próprios caminhos no encontro com outros.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-linho/10 bg-linho/10 md:grid-cols-4">
              {FATOS.map(({ icone: Icone, texto }) => (
                <li key={texto} className="flex items-center gap-3 bg-noite px-5 py-5">
                  <Icone className="h-5 w-5 shrink-0 text-brasa" strokeWidth={1.4} />
                  <span className="text-sm text-linho/85">{texto}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Bloco principal: vídeo + perspectivas */}
          <div className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <PlayerVertical />
            </Reveal>
            <Reveal delay={0.1}>
              <Perspectivas />
            </Reveal>
          </div>

          {/* Mural */}
          <div className="mt-28 md:mt-40">
            <MuralRecortes />
          </div>

          {/* Galeria dos cards do Instagram */}
          <div className="mt-28 md:mt-36">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Reveal>
                <p className="eyebrow text-brasa">Para guardar e compartilhar</p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">O Travessias, card por card.</h3>
              </Reveal>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-linho/70 underline decoration-brasa/60 underline-offset-[6px] hover:text-linho"
              >
                ver no Instagram
              </a>
            </div>
            <ul className="no-scrollbar -mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:-mx-12 md:px-12">
              {CARDS.map((c) => (
                <li
                  key={c.src}
                  className="relative aspect-square w-[78vw] max-w-[22rem] shrink-0 snap-start overflow-hidden rounded-2xl ring-1 ring-linho/10 sm:w-[44vw] lg:w-[24vw]"
                >
                  <Image
                    src={c.src}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 44vw, 78vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
