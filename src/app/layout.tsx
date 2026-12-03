import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { INSTAGRAM_URL, SITE, SITE_URL } from "@/config/site";
import { Providers } from "@/components/Providers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const TITLE = "Drielle Miquelin — Psicoterapeuta Corporal em Franca/SP";
const DESCRIPTION =
  "Psicoterapia corporal, clínica neo-reichiana e Análise Bioenergética online e presencial em Franca/SP. Grupo vivencial Travessias para adolescentes de 15 a 18 anos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Drielle Miquelin",
  },
  description: DESCRIPTION,
  applicationName: "Drielle Miquelin",
  authors: [{ name: "Drielle Miquelin", url: INSTAGRAM_URL }],
  creator: "Drielle Miquelin",
  keywords: [
    "psicoterapeuta corporal em Franca SP",
    "psicoterapia corporal Franca",
    "análise bioenergética online",
    "análise bioenergética Franca SP",
    "clínica neo-reichiana",
    "terapia neo-reichiana online",
    "grupo vivencial para adolescentes Franca",
    "grupo para adolescentes Franca SP",
    "Travessias grupo vivencial",
    "Drielle Miquelin",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Drielle Miquelin · Psicoterapia Corporal",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/card-1.jpg",
        width: 1179,
        height: 1455,
        alt: "Drielle Miquelin, psicoterapeuta corporal, sentada em seu consultório",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/card-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "health",
};

export const viewport: Viewport = {
  themeColor: "#F4ECE4",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#clinica`,
  name: "Drielle Miquelin — Psicoterapeuta Corporal",
  description: SITE.description,
  url: SITE_URL,
  image: `${SITE_URL}/images/card-1.jpg`,
  logo: `${SITE_URL}/icon.svg`,
  sameAs: [INSTAGRAM_URL],
  founder: {
    "@type": "Person",
    name: "Drielle Miquelin",
    jobTitle: "Psicoterapeuta Corporal",
    knowsAbout: [
      "Psicoterapia corporal",
      "Clínica neo-reichiana",
      "Análise Bioenergética",
      "Wilhelm Reich",
      "Alexander Lowen",
      "Adolescência",
    ],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Franca",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Franca" },
    { "@type": "Country", name: "Brasil" },
  ],
  availableLanguage: "pt-BR",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Atendimentos",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Psicoterapia corporal individual — presencial em Franca/SP",
          serviceType: "Psicoterapia corporal neo-reichiana",
          areaServed: { "@type": "City", name: "Franca" },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Psicoterapia corporal e Análise Bioenergética online",
          serviceType: "Atendimento online",
          areaServed: { "@type": "Country", name: "Brasil" },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Travessias — Grupo vivencial para adolescentes de 15 a 18 anos",
          serviceType: "Grupo vivencial presencial",
          areaServed: { "@type": "City", name: "Franca" },
          audience: {
            "@type": "PeopleAudience",
            suggestedMinAge: 15,
            suggestedMaxAge: 18,
          },
        },
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
