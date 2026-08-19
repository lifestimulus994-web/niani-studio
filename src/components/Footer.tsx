import { PHONE_DISPLAY } from "../lib/contact";

const LINKS = [
  { href: "#catalog", label: "კატალოგი" },
  { href: "#about", label: "ჩვენ შესახებ" },
  { href: "#why", label: "რატომ ჩვენ" },
  { href: "#contact", label: "კონტაქტი" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-bg-2 px-5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <img
          src="/assets/logo.png"
          alt="Niani Studio"
          className="h-9 w-auto mix-blend-screen"
        />

        <ul className="flex flex-wrap items-center justify-center gap-6">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-text-muted transition-colors hover:text-brand"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="text-sm text-text-muted">
          <p className="whitespace-nowrap">{PHONE_DISPLAY}</p>
          <p className="mt-1">© 2026 Niani Studio</p>
        </div>
      </div>
    </footer>
  );
}
