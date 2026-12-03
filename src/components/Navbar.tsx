"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LogoDrielle } from "./LogoDrielle";
import { MESSAGES, contactLink } from "@/config/site";

const LINKS = [
  { href: "#clinica", label: "A Clínica" },
  { href: "#reflexoes", label: "Reflexões" },
  { href: "#travessias", label: "Travessias" },
  { href: "#sobre", label: "Sobre" },
];

export function Navbar() {
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Detecta seções escuras (data-nav="dark") que estão sob a navbar
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav="dark"]'));
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setDark(visible.size > 0);
      },
      { rootMargin: "-36px 0px -92% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const surface = dark
    ? "bg-noite/70 text-linho border-linho/10"
    : "bg-areia/70 text-cafe border-cafe/10";

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-6 md:pt-5"
      >
        <nav
          aria-label="Navegação principal"
          className={`flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2 backdrop-blur-xl transition-[background-color,color,border-color,box-shadow] duration-500 md:px-6 ${surface} ${
            scrolled ? "shadow-[0_10px_40px_-20px_rgba(58,46,40,0.35)]" : "shadow-none"
          }`}
        >
          <a href="#" aria-label="Início" className="shrink-0">
            <LogoDrielle tone={dark ? "noite" : "claro"} className="h-10 w-auto md:h-11" />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative text-[0.8125rem] font-medium tracking-wide opacity-80 transition-opacity hover:opacity-100"
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                      dark ? "bg-brasa" : "bg-terracota"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={contactLink(MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden rounded-full border px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 sm:inline-flex ${
                dark
                  ? "border-brasa/60 text-linho hover:bg-brasa hover:text-linho"
                  : "border-terracota/50 text-terracota hover:bg-terracota hover:text-areia"
              }`}
            >
              Agendar conversa
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="grid h-10 w-10 place-items-center rounded-full lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col bg-areia px-6 pb-10 pt-6 text-cafe"
          >
            <div className="flex items-center justify-between">
              <LogoDrielle className="h-11 w-auto" animate={false} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-cafe/15"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <ul className="mt-16 flex flex-1 flex-col gap-6">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 font-serif text-5xl"
                  >
                    <span className="eyebrow text-terracota">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={contactLink(MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-terracota px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-areia"
            >
              Agendar conversa
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
