"use client";

import { useState } from "react";
import { Reveal } from "../Reveal";
import { PlayerVertical } from "./PlayerVertical";
import { Perspectivas, type Lado } from "./Perspectivas";
import { ComoParticipar } from "./ComoParticipar";

/** Vídeo + perspectivas lado a lado; "Como participar" ocupa a largura toda logo abaixo. */
export function BlocoPrincipal() {
  const [lado, setLado] = useState<Lado>("teen");

  return (
    <>
      <div className="mt-20 grid items-start gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Reveal>
          <PlayerVertical />
        </Reveal>
        <Reveal delay={0.1}>
          <Perspectivas lado={lado} onChange={setLado} />
        </Reveal>
      </div>
      <Reveal className="mt-16 md:mt-20">
        <ComoParticipar lado={lado} />
      </Reveal>
    </>
  );
}
