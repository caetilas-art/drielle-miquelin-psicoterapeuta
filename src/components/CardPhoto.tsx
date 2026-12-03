import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /**
   * Fração da largura da imagem (0–1) a esconder à esquerda.
   * Os cards têm texto aplicado na metade esquerda; o recorte mostra
   * apenas a parte fotográfica e o texto é reescrito em HTML real.
   */
  crop?: number;
  /** Ponto de foco vertical (0–100). */
  focusY?: number;
  sizes?: string;
  preload?: boolean;
  quality?: number;
  className?: string;
};

export function CardPhoto({
  src,
  alt,
  crop = 0.5,
  focusY = 30,
  sizes = "100vw",
  preload = false,
  quality = 95,
  className = "",
}: Props) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-y-0 right-0" style={{ width: `${100 / (1 - crop)}%` }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={quality}
          className="object-cover"
          style={{ objectPosition: `100% ${focusY}%` }}
        />
      </div>
    </div>
  );
}
