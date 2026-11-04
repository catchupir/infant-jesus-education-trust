import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/language";

export function MobileDonateBar() {
  const { t } = useLanguage();
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
      <Link to="/donate" className="btn btn-donate w-full">
        {t("cta.donateNow")}
      </Link>
    </div>
  );
}
