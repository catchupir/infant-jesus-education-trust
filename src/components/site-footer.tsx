import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/language";
import { IMAGES, SITE } from "@/lib/content";

export function SiteFooter() {
  const { lang, t } = useLanguage();
  return (
    <footer className="bg-header text-header-foreground">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4 sm:py-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logoMark} alt="" width={44} height={44} className="rounded-full bg-card p-0.5" />
            <div>
              <div className="font-bold">{lang === "ta" ? SITE.nameTa : SITE.name}</div>
              <div className="text-xs text-header-muted">{SITE.school} · Nagamangalam, Trichy</div>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-header-muted">
            A Tamil-medium, self-financed, non-profit school serving Dalit, orphan, semi-orphan
            and low-income children in the villages around Trichy — run by the Trust with no
            government aid.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-header-foreground">{t("nav.projects")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-header-muted">
            <li><Link className="hover:text-header-foreground" to="/projects/$slug" params={{ slug: "higher-secondary-block" }}>Higher Secondary Block</Link></li>
            <li><Link className="hover:text-header-foreground" to="/projects/$slug" params={{ slug: "science-computer-labs" }}>Science &amp; Computer Labs</Link></li>
            <li><Link className="hover:text-header-foreground" to="/projects/$slug" params={{ slug: "safe-restrooms" }}>Safe Restrooms</Link></li>
            <li><Link className="hover:text-header-foreground" to="/projects/$slug" params={{ slug: "library" }}>Library</Link></li>
            <li><Link className="hover:text-header-foreground" to="/projects/$slug" params={{ slug: "sponsor-a-child" }}>Sponsor a Child</Link></li>
            <li><Link className="hover:text-header-foreground" to="/transparency">{t("nav.transparency")}</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-header-foreground">{t("nav.contact")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-header-muted">
            <li>{SITE.address}</li>
            <li>{SITE.contactPerson}</li>
            <li>Phone: {SITE.phone} <span className="text-header-muted/70">(to be confirmed)</span></li>
          </ul>
          <div className="mt-4 space-y-1.5 text-xs leading-relaxed text-header-muted/80">
            <div>Trust registration no.: to be confirmed</div>
            <div>12A/12AB &amp; 80G: to be confirmed</div>
            <div>FCRA: held by Infant Jesus Charitable Trust (1998)</div>
          </div>
        </div>
      </div>

      <div className="border-t border-header-foreground/15">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-header-muted sm:flex-row">
          <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
          <div className="flex gap-5">
            <Link className="hover:text-header-foreground" to="/privacy">Privacy policy</Link>
            <Link className="hover:text-header-foreground" to="/terms">Terms</Link>
            <Link className="hover:text-header-foreground" to="/refund">Refund policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
