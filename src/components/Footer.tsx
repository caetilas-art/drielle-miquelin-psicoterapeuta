import { INSTAGRAM_HANDLE, INSTAGRAM_URL, MESSAGES, contactLink, CONTACT_CHANNEL } from "@/config/site";
import { LogoDrielle } from "./LogoDrielle";
import { InstagramIcon } from "./InstagramIcon";

export function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer data-nav="dark" className="bg-cafe text-areia">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 md:px-12">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <LogoDrielle tone="noite" animate={false} className="h-14 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-areia/60">
              Psicoterapia corporal, clínica neo-reichiana e Análise Bioenergética para adultos e adolescentes. Online e
              presencial em Franca/SP.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <p className="eyebrow text-areia/40">Navegar</p>
            <ul className="mt-5 space-y-3 text-sm text-areia/80">
              <li><a className="hover:text-areia" href="#clinica">A Clínica</a></li>
              <li><a className="hover:text-areia" href="#reflexoes">Reflexões</a></li>
              <li><a className="hover:text-areia" href="#travessias">Travessias</a></li>
              <li><a className="hover:text-areia" href="#sobre">Sobre</a></li>
              <li><a className="hover:text-areia" href="#duvidas">Dúvidas</a></li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-areia/40">Contato</p>
            <ul className="mt-5 space-y-3 text-sm text-areia/80">
              <li>
                <a
                  href={contactLink(MESSAGES.default)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-areia"
                >
                  Agendar pelo {CONTACT_CHANNEL}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-areia"
                >
                  <InstagramIcon /> @{INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="text-areia/60">Franca/SP · Atendimento online</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-areia/10 pt-6 text-xs text-areia/40 md:flex-row md:justify-between">
          <p>© {ano} Drielle Miquelin · Psicoterapeuta Corporal</p>
          <p>Este site não substitui atendimento de urgência. Em crise, ligue 188 (CVV) ou 192 (SAMU).</p>
        </div>
      </div>
    </footer>
  );
}
