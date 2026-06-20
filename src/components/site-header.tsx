import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageToggle, useLang } from "@/lib/language";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = {
  en: { features: "Features", contact: "Contact us", menu: "Menu" },
  am: { features: "ባህሪያት", contact: "አግኙን", menu: "ዝርዝር" },
} as const;

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-3 no-underline">
      <img
        src="/logo192.png"
        alt="Mekuannent logo"
        className="h-10 w-10 object-contain"
      />
      <span className="font-display text-xl font-semibold text-foreground">
        Mekuannent
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const { lang } = useLang();
  const c = nav[lang];
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Brand />

        <div className="flex items-center gap-3 md:gap-6">
          <nav className="hidden items-center gap-10 text-sm font-medium text-muted-foreground md:flex">
            <Link
              to="/features"
              className="no-underline transition hover:text-foreground"
              activeProps={{ className: "font-semibold text-primary" }}
            >
              {c.features}
            </Link>
            <Link
              to="/contact"
              className="no-underline transition hover:text-foreground"
              activeProps={{ className: "font-semibold text-primary" }}
            >
              {c.contact}
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageToggle />
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-border bg-secondary/60"
                  aria-label={c.menu}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    <Brand onClick={() => setOpen(false)} />
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-2 flex flex-col gap-1 px-4">
                  <Link
                    to="/features"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground no-underline transition hover:bg-secondary"
                    activeProps={{
                      className: "bg-secondary font-semibold text-primary",
                    }}
                  >
                    {c.features}
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground no-underline transition hover:bg-secondary"
                    activeProps={{
                      className: "bg-secondary font-semibold text-primary",
                    }}
                  >
                    {c.contact}
                  </Link>
                </nav>
                <div className="mt-6 flex items-center gap-3 px-7">
                  <LanguageToggle />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
