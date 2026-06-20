import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/language";

const copy = {
  en: {
    tagline: "The Ethiopian Orthodox Church, in your pocket.",
    features: "Features",
    contact: "Contact us",
    rights: "All rights reserved.",
  },
  am: {
    tagline: "የኢትዮጵያ ኦርቶዶክስ ቤተ ክርስቲያን፣ በኪስዎ ውስጥ።",
    features: "ባህሪያት",
    contact: "አግኙን",
    rights: "መብቱ በህግ የተጠበቀ ነው።",
  },
} as const;

export function SiteFooter() {
  const { lang } = useLang();
  const c = copy[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/logo192.png"
            alt="Mekuannent logo"
            className="h-9 w-9 object-contain"
          />
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              Mekuannent
            </p>
            <p className="text-sm text-muted-foreground">{c.tagline}</p>
          </div>
        </div>
        <nav className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link to="/features" className="no-underline hover:text-foreground">
            {c.features}
          </Link>
          <Link to="/contact" className="no-underline hover:text-foreground">
            {c.contact}
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          © {year} Mekuannent · {c.rights}
        </p>
      </div>
    </footer>
  );
}
