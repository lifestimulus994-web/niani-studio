import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { whatsappLink } from "../lib/contact";

const LINKS = [
  { href: "#catalog", label: "კატალოგი" },
  { href: "#about", label: "ჩვენ შესახებ" },
  { href: "#why", label: "რატომ ჩვენ" },
  { href: "#contact", label: "კონტაქტი" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (y > lastY.current && y > 120) setHidden(true);
        else setHidden(false);
        lastY.current = y;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden && !menuOpen ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 ${
        scrolled ? "bg-bg/85 border-b border-hairline" : "bg-transparent"
      }`}
      style={{ backdropFilter: scrolled ? "none" : undefined }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <img
            src="/assets/logo.png"
            alt="Niani Studio"
            className="h-10 w-auto mix-blend-screen md:h-12"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-medium text-sm text-text-muted transition-colors hover:text-brand"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand cursor-pointer md:inline-block"
        >
          WhatsApp
        </a>

        <button
          type="button"
          aria-label="მენიუ"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden cursor-pointer"
        >
          <span
            className={`h-0.5 w-6 bg-text transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-text transition-opacity ${menuOpen ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`h-0.5 w-6 bg-text transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-hairline bg-bg px-5 pb-6 md:hidden">
          <ul className="flex flex-col gap-4 pt-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-base font-medium text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
