import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useLanguage } from "@/lib/language";
import { IMAGES, SITE } from "@/lib/content";

const NAV: { key: string; to: string }[] = [
  { key: "nav.home", to: "/" },
  { key: "nav.about", to: "/about" },
  { key: "nav.impact", to: "/impact" },
  { key: "nav.projects", to: "/projects" },
  { key: "nav.transparency", to: "/transparency" },
  { key: "nav.gallery", to: "/gallery" },
  { key: "nav.contact", to: "/contact" },
];

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 bg-header text-header-foreground shadow-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={IMAGES.logoMark} alt="" width={40} height={40} className="shrink-0 rounded-full bg-card p-0.5" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold leading-tight sm:text-base">
              {lang === "ta" ? SITE.nameTa : SITE.name}
            </span>
            <span className="hidden text-[11px] font-medium text-header-muted sm:block">{SITE.school} · Trichy</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.to)
                  ? "bg-header-foreground/15 text-header-foreground"
                  : "text-header-muted hover:bg-header-foreground/10 hover:text-header-foreground"
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="hidden items-center rounded-lg border border-header-foreground/25 p-0.5 text-xs font-semibold sm:flex"
            role="group"
            aria-label={t("lang.label")}
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-md px-2 py-1 ${lang === "en" ? "bg-header-foreground text-primary" : "text-header-muted"}`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("ta")}
              aria-pressed={lang === "ta"}
              className={`rounded-md px-2 py-1 ${lang === "ta" ? "bg-header-foreground text-primary" : "text-header-muted"}`}
            >
              தமிழ்
            </button>
          </div>

          <Link to="/donate" className="btn btn-donate !min-h-0 !px-4 !py-2 !text-sm">
            {t("nav.donate")}
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
            aria-expanded={open}
            aria-label={t("nav.menu")}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-header-foreground/15 bg-header lg:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col py-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium ${
                  isActive(item.to) ? "bg-header-foreground/15 text-header-foreground" : "text-header-muted"
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-header-foreground/15 pt-3 pb-2">
              <span className="text-xs text-header-muted">{t("lang.label")}:</span>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-md border border-header-foreground/25 px-3 py-1.5 text-sm font-semibold ${lang === "en" ? "bg-header-foreground text-primary" : "text-header-foreground"}`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("ta")}
                className={`rounded-md border border-header-foreground/25 px-3 py-1.5 text-sm font-semibold ${lang === "ta" ? "bg-header-foreground text-primary" : "text-header-foreground"}`}
              >
                தமிழ்
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
