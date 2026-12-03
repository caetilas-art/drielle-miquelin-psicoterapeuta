import { PRATICO } from "@/config/site";
import { SeloTravessias } from "../SeloTravessias";
import { Ramo } from "../Ramo";
import { Reveal } from "../Reveal";
import { BlocoPrincipal } from "./BlocoPrincipal";
import { FatosInterativos } from "./FatosInterativos";
import { GaleriaCards } from "./GaleriaCards";
import { MuralRecortes } from "./MuralRecortes";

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

          <Reveal delay={0.1} className="mt-14">
            <FatosInterativos />
          </Reveal>

          {/* Bloco principal: vídeo + perspectivas, e "Como participar" em largura total */}
          <BlocoPrincipal />

          {/* Mural */}
          <div className="mt-28 md:mt-40">
            <MuralRecortes />
          </div>

          {/* Galeria dos cards */}
          <div className="mt-28 md:mt-36">
            <GaleriaCards />
          </div>
        </div>
      </div>
    </section>
  );
}
