/**
 * Configuração central do site.
 * Atualize os contatos aqui depois da reunião com a cliente — todos os
 * botões do site leem deste arquivo.
 */

/**
 * Número do WhatsApp no formato internacional, só dígitos.
 * Ex.: "5516999999999" (55 = Brasil, 16 = DDD de Franca/SP).
 *
 * TODO: preencher com o número oficial. Enquanto estiver vazio,
 * todos os botões de contato abrem o Direct do Instagram.
 */
export const WHATSAPP_NUMBER = "";

export const INSTAGRAM_HANDLE = "drielle.miquelin";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

/** Link principal de contato (WhatsApp, com fallback para o Direct). */
export const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : INSTAGRAM_DM_URL;

export const CONTACT_CHANNEL = WHATSAPP_NUMBER ? "WhatsApp" : "Instagram";

/** Gera o link de contato com mensagem pré-preenchida (quando WhatsApp). */
export function contactLink(message?: string) {
  if (!WHATSAPP_NUMBER || !message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export const MESSAGES = {
  default: "Oi, Drielle! Vim pelo seu site e gostaria de agendar uma conversa.",
  travessiasTeen:
    "Oi, Drielle! Sou adolescente e quero saber mais sobre o Travessias e a entrevista inicial.",
  travessiasParent:
    "Oi, Drielle! Acompanho um adolescente e gostaria de saber mais sobre o Travessias e a entrevista inicial.",
  oraculo: (palavra: string) =>
    `Oi, Drielle! Escolhi a palavra "${palavra}" no seu site e senti vontade de conversar sobre isso.`,
};

/**
 * URL pública do site (usada em SEO, Open Graph e sitemap).
 * Defina NEXT_PUBLIC_SITE_URL na Vercel quando o domínio estiver pronto.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE = {
  name: "Drielle Miquelin",
  role: "Psicoterapeuta Corporal",
  city: "Franca",
  region: "SP",
  description:
    "Psicoterapia corporal e clínica neo-reichiana para adultos e adolescentes, com Análise Bioenergética. Atendimentos online e presenciais em Franca/SP. Grupo vivencial Travessias para adolescentes de 15 a 18 anos.",
};

/**
 * Informações práticas exibidas no FAQ.
 * TODO: confirmar com a Drielle a duração e a frequência das sessões individuais.
 */
export const PRATICO = {
  sessaoIndividual: "cerca de 50 minutos",
  frequencia: "normalmente semanal — combinada junto, no início do processo",
  travessias: {
    formato: "Encontros presenciais",
    frequencia: "1 vez por semana",
    duracao: "1h50 de duração",
    grupo: "Grupo pequeno",
    idade: "15 a 18 anos",
  },
};
