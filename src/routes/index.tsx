import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import heroImage from "@/assets/app-screenshot-transparent.png";
import { useLang } from "@/lib/language";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useRealtimeBirr } from "@/lib/use-realtime-birr";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mekuannent — Ethiopian Orthodox Church App" },
      {
        name: "description",
        content:
          "Mekuannent is the Ethiopian Orthodox Church app for teachings, community, giving, and the Holy Bible. Download on the App Store and Google Play.",
      },
      {
        property: "og:title",
        content: "Mekuannent — Ethiopian Orthodox Church App",
      },
      {
        property: "og:description",
        content:
          "Teachings, community, giving, and the Holy Bible — all in one place.",
      },
    ],
  }),
  component: Index,
});

const t = {
  en: {
    heroTitle: "A home for faith, community & giving",
    heroSub:
      "Mekuannent brings the Ethiopian Orthodox Church into your pocket — daily teachings, the Holy Bible, church events, and meaningful ways to give back to your community.",
    appStoreTop: "Download on the",
    appStore: "App Store",
    playTop: "Get it on",
    play: "Google Play",
    comingSoon: "Coming soon — the app launches shortly!",
    impactKicker: "Live impact",
    impactTitle: "Growing in faith, together",
    statBirr: "Birr donated",
    statUsers: "Faithful users",
    statTeachings: "Teachings shared",
  },
  am: {
    heroTitle: "የእምነት፣ የማህበር እና የምጽዋት ቤት",
    heroSub:
      "መኩንንት የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያንን ወደ ኪስዎ ያመጣል — ዕለታዊ ትምህርቶች፣ መጽሐፍ ቅዱስ፣ የቤተ ክርስቲያን ዝግጅቶች እና ለማህበረሰብዎ የሚሰጡ ትርጉም ያላቸው መንገዶች።",
    appStoreTop: "አውርድ ከ",
    appStore: "አፕ ስቶር",
    playTop: "አግኝ በ",
    play: "ጉግል ፕሌይ",
    comingSoon: "በቅርቡ ይመጣል — መተግበሪያው በቅርቡ ይጀመራል!",
    impactKicker: "ቀጥታ ተጽዕኖ",
    impactTitle: "በእምነት አብረን እያደግን",
    statBirr: "የተለገሰ ብር",
    statUsers: "ምእመናን ተጠቃሚዎች",
    statTeachings: "የተጋሩ ትምህርቶች",
  },
} as const;

function Stat({
  value,
  label,
  prefix,
}: {
  value: number;
  label: string;
  prefix?: string;
}) {
  return (
    <div className="text-center">
      <div className="font-display text-5xl font-bold tracking-tight text-primary tabular-nums md:text-6xl">
        {prefix}
        {Math.floor(value).toLocaleString("en-US")}
      </div>
      <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground md:text-sm">
        {label}
      </div>
    </div>
  );
}

function HeroImage() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute inset-0 -z-10 rounded-full bg-primary/10 blur-3xl" />
      <img
        src={heroImage}
        alt="Mekuannent app screenshots showing teachings, home, and giving screens"
        className="relative z-10 block w-full object-contain drop-shadow-2xl"
      />
    </div>
  );
}

function StoreButtons() {
  const { lang } = useLang();
  const c = t[lang];

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    toast(c.comingSoon);
  };

  return (
    <div id="download" className="mt-10 flex flex-wrap items-center gap-4">
      <a
        href="#"
        onClick={handleComingSoon}
        className="flex items-center gap-3 rounded-2xl bg-foreground px-5 py-3 text-background no-underline transition hover:opacity-90"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <path d="M16.365 1.43c0 1.14-.42 2.22-1.18 3.04-.81.88-2.13 1.56-3.22 1.47-.13-1.11.43-2.27 1.18-3.06.81-.85 2.21-1.5 3.22-1.45zM20.5 17.27c-.55 1.27-.81 1.83-1.52 2.95-.99 1.55-2.39 3.48-4.12 3.5-1.54.01-1.94-.99-4.03-.98-2.09.01-2.53.99-4.07.98-1.73-.02-3.05-1.77-4.04-3.32-2.78-4.35-3.07-9.45-1.36-12.16C2.59 6.34 4.62 5.27 6.52 5.27c1.95 0 3.17 1.05 4.78 1.05 1.56 0 2.51-1.05 4.77-1.05 1.69 0 3.48.91 4.75 2.48-4.17 2.27-3.5 8.21.68 9.52z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wider opacity-80">
            {c.appStoreTop}
          </span>
          <span className="block text-lg font-semibold">{c.appStore}</span>
        </span>
      </a>
      <a
        href="#"
        onClick={handleComingSoon}
        className="flex items-center gap-3 rounded-2xl bg-foreground px-5 py-3 text-background no-underline transition hover:opacity-90"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <path d="M3.6 1.6c-.4.4-.6.9-.6 1.6v17.6c0 .7.2 1.2.6 1.6l9.7-10.4L3.6 1.6zm11.1 11l2.7 2.9-12 6.8c-.3.2-.6.2-.9.1l10.2-9.8zm0-2.2L4.5 1.6c.3-.1.6-.1.9.1l12 6.8-2.7 2.9zm5.3 1.1c.7.4 1 .9 1 1.5s-.3 1.1-1 1.5l-2.6 1.5-3-3.2 3-3.2 2.6 1.9z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wider opacity-80">
            {c.playTop}
          </span>
          <span className="block text-lg font-semibold">{c.play}</span>
        </span>
      </a>
    </div>
  );
}

function Index() {
  const { lang } = useLang();
  const c = t[lang];
  const { siteData } = Route.useRouteContext();
  const totalBirr = useRealtimeBirr(siteData.totalBirrDonated);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 md:grid-cols-2 md:pb-24 md:pt-16">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl md:text-7xl">
              {c.heroTitle}
            </h1>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground">
              {c.heroSub}
            </p>
            <StoreButtons />
          </div>

          <HeroImage />
        </section>

        {/* Live impact */}
        <section
          id="impact"
          className="border-t border-border/60 bg-secondary/40"
        >
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {c.impactKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-primary md:text-5xl">
                {c.impactTitle}
              </h2>
            </div>
            <div className="mt-12 grid gap-12 md:mt-14 md:grid-cols-3">
              <Stat
                value={totalBirr}
                label={c.statBirr}
                prefix={lang === "am" ? "ብር " : "ETB "}
              />
              <Stat value={14820} label={c.statUsers} />
              <Stat value={386} label={c.statTeachings} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
