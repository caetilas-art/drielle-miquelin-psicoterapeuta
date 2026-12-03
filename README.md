# Drielle Miquelin — Psicoterapeuta Corporal

Landing page oficial: clínica neo-reichiana, Análise Bioenergética e o grupo vivencial **Travessias**.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · framer-motion · lucide-react

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Antes de publicar

- `src/config/site.ts` → preencha `WHATSAPP_NUMBER` (só dígitos, ex.: `5516999999999`). Enquanto estiver vazio, os botões abrem o Direct do Instagram.
- `src/config/site.ts` → confirme `PRATICO.sessaoIndividual` e `PRATICO.frequencia` (exibidos no FAQ).
- Na Vercel, defina `NEXT_PUBLIC_SITE_URL` com o domínio final (usado no SEO, Open Graph e sitemap).

## Estrutura

- `src/app/layout.tsx` — metadata, fontes e Schema.org (`HealthAndBeautyBusiness`)
- `src/components/` — Hero, scrollytelling "A Clínica", Pausa contemplativa, Oráculo, Sobre, FAQ, Footer
- `src/components/travessias/` — player vertical, toggle de perspectiva, mural de recortes
- `src/components/LogoDrielle.tsx` e `SeloTravessias.tsx` — identidade em SVG

> Posicionamento: usar sempre **Psicoterapeuta Corporal**, **Clínica Neo-Reichiana** e **Análise Bioenergética**.
