import { CardPhoto } from "./CardPhoto";
import { Reveal } from "./Reveal";

const TEMAS = ["Clínica Neo-Reichiana", "Análise Bioenergética", "Corpo", "Vínculo", "Cultura", "Pensamento crítico"];

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden bg-areia py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-20 md:px-12">
        <Reveal className="relative">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-t-[12rem] rounded-b-[1.5rem] bg-superficie">
            <CardPhoto
              src="/images/card-6.jpg"
              alt="Drielle Miquelin sorrindo, sentada em uma poltrona do consultório"
              crop={0.48}
              focusY={30}
              sizes="(min-width: 768px) 70vw, 180vw"
            />
            <div className="absolute inset-y-0 left-0 w-1/5 bg-linear-to-r from-areia/90 to-transparent" />
          </div>
          <p className="mt-5 text-center font-serif text-lg italic text-cafe/60">Drielle Miquelin · Franca/SP</p>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3 text-terracota">
              <span className="h-px w-8 bg-terracota" aria-hidden="true" />
              Sobre Drielle Miquelin
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="sobre-titulo" className="font-serif text-[clamp(2.6rem,5.6vw,5rem)] font-medium leading-[0.98] text-cafe">
              Ninguém se torna quem é <em className="italic text-terracota">sozinho.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 max-w-xl space-y-5 text-[1.02rem] leading-relaxed text-cafe/80">
              <p>
                Sou psicoterapeuta corporal. Trabalho investigando corpo, vínculo, cultura e as formas como nos tornamos
                quem somos.
              </p>
              <p className="border-l-2 border-terracota/60 pl-5 font-serif text-[1.45rem] italic leading-snug text-cafe">
                Meu trabalho é acompanhar pessoas enquanto elas descobrem quem são e investigam se existem
                possibilidades ou necessidades de existir de outros jeitos.
              </p>
              <p>
                Esse processo pede escuta, presença, estudo e vínculo. Minha clínica se apoia na tradição neo-reichiana
                e na Análise Bioenergética — e também na poesia, na música e na interpretação, como outras linguagens
                para escutar a experiência humana.
              </p>
              <p>
                Atendo adultos e adolescentes, online e presencialmente em Franca/SP, e conduzo o Travessias, grupo
                vivencial para adolescentes.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <ul className="mt-10 flex flex-wrap gap-2">
              {TEMAS.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-cafe/15 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-cafe/70"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
