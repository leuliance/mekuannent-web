import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/lib/language";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — Mekuannent Ethiopian Orthodox Church App" },
      {
        name: "description",
        content:
          "Explore Mekuannent's features: daily teachings, the Holy Bible, community, events, and secure donations to your Ethiopian Orthodox Church.",
      },
      { property: "og:title", content: "Features — Mekuannent" },
      {
        property: "og:description",
        content:
          "Daily teachings, the Holy Bible, community, and secure giving — all in one app.",
      },
    ],
  }),
  component: FeaturesPage,
});

type Feature = {
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  icon: React.ReactNode;
};

const icons = {
  teachings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7">
      <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-4 2V5z" />
    </svg>
  ),
  bible: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7">
      <path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z" />
      <path d="M4 17a3 3 0 0 1 3-3h11" />
      <path d="M11 4v10" />
    </svg>
  ),
  giving: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7">
      <path d="M12 21s-7-4.5-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-7 10-7 10z" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7">
      <circle cx="9" cy="8" r="3.2" />
      <circle cx="17" cy="10" r="2.6" />
      <path d="M3 20c.7-3.3 3.3-5 6-5s5.3 1.7 6 5" />
      <path d="M14.5 20c.4-2.2 2-3.5 4-3.5s3.6 1.3 4 3.5" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17" />
      <path d="M8 3v4M16 3v4" />
    </svg>
  ),
  prayer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7">
      <path d="M12 3v18" />
      <path d="M6 9h12" />
    </svg>
  ),
};

const featuresEn: Feature[] = [
  {
    title: "Teachings",
    subtitle: "ትምህርት",
    description:
      "A growing library of sermons, ስብከት, and spiritual lessons from priests and scholars of the Ethiopian Orthodox Tewahedo Church — available anywhere, anytime.",
    points: [
      "Daily and weekly teachings in Amharic and English",
      "Audio and video sermons you can save for offline listening",
      "Organized by feast day, scripture, and spiritual topic",
      "New teachings added every week",
    ],
    icon: icons.teachings,
  },
  {
    title: "Holy Bible",
    subtitle: "መጽሐፍ ቅዱስ",
    description:
      "The complete Ethiopian Orthodox canon — including the Deuterocanonical books — with intuitive navigation, bookmarks, and daily readings to walk with you through every season of the Church year.",
    points: [
      "Full 81 books of the Ethiopian Orthodox Bible",
      "Side-by-side Amharic and Ge'ez where available",
      "Highlights, bookmarks, and personal notes",
      "Daily reading plans aligned with the liturgical calendar",
    ],
    icon: icons.bible,
  },
  {
    title: "Giving & Donations",
    subtitle: "ምጽዋት",
    description:
      "Support your church and those in need with secure giving in Ethiopian Birr. Every contribution — tithes, building funds, or mahebers — goes directly to the cause you choose.",
    points: [
      "Donate in ETB with secure local payment methods",
      "Pick a cause: parish, mahber, charity, or building fund",
      "One-time or recurring monthly giving",
      "Receipts and a full history of your contributions",
    ],
    icon: icons.giving,
  },
  {
    title: "Community",
    subtitle: "ማህበር",
    description:
      "Stay connected to your parish and the wider Ethiopian Orthodox family. Join mahebers, message fellow members, and grow together in faith — wherever you are in the world.",
    points: [
      "Find and join your local parish or maheber",
      "Group discussions and direct messaging",
      "Prayer requests shared with people who care",
      "Connect with the global Ethiopian Orthodox diaspora",
    ],
    icon: icons.community,
  },
  {
    title: "Calendar & Fasts",
    subtitle: "በዓል እና ጾም",
    description:
      "Never miss a fast or feast. The Ethiopian Orthodox liturgical calendar is built in — from Tsome Nebiyat to Fasika — with reminders tuned to your local time zone.",
    points: [
      "All major feasts and fasting periods",
      "Daily saint of the day and readings",
      "Reminders for fasts, holy days, and church services",
      "Ge'ez calendar alongside the Gregorian calendar",
    ],
    icon: icons.calendar,
  },
  {
    title: "Prayers & Liturgy",
    subtitle: "ጸሎት",
    description:
      "Pray with the Church wherever you are. The Wudase Maryam, daily prayers, and core liturgical texts — all in one place and easy to follow.",
    points: [
      "Wudase Maryam for each day of the week",
      "Morning and evening prayer guides",
      "Key liturgical texts in Ge'ez and Amharic",
      "Audio recitations to pray along with",
    ],
    icon: icons.prayer,
  },
];

const featuresAm: Feature[] = [
  {
    title: "ትምህርት",
    subtitle: "Teachings",
    description:
      "ከኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ካህናትና ሊቃውንት የተሰጡ ስብከቶችና መንፈሳዊ ትምህርቶች በማንኛውም ቦታ፣ በማንኛውም ጊዜ።",
    points: [
      "በአማርኛና በእንግሊዝኛ የሚቀርቡ ዕለታዊና ሳምንታዊ ትምህርቶች",
      "ኦፍላይን ለማዳመጥ የሚቀመጡ የድምፅና የቪዲዮ ስብከቶች",
      "በበዓል፣ በቅዱስ ጽሑፍና በመንፈሳዊ ርዕስ የተደራጁ",
      "በየሳምንቱ የሚታከሉ አዳዲስ ትምህርቶች",
    ],
    icon: icons.teachings,
  },
  {
    title: "መጽሐፍ ቅዱስ",
    subtitle: "Holy Bible",
    description:
      "ሙሉ የኢትዮጵያ ኦርቶዶክስ መጻሕፍት ቅዱሳት — የዲውቴሮካኖናዊ መጻሕፍትን ጨምሮ — በቀላል አጠቃቀም፣ በምልክቶችና በዕለታዊ ንባብ ለመላው የቤተ ክርስቲያን ዓመት ከእርስዎ ጋር ይጓዛል።",
    points: [
      "ሙሉ 81 መጻሕፍት የኢትዮጵያ ኦርቶዶክስ መጽሐፍ ቅዱስ",
      "በተገኘ ቦታ በአማርኛና በግዕዝ ጎን ለጎን",
      "ማስታወሻዎች፣ ምልክቶችና የግል ማስታወሻ",
      "ከቅዱስ ቀን አቆጣጠር ጋር የተጣጣሙ የዕለት ንባብ ዕቅዶች",
    ],
    icon: icons.bible,
  },
  {
    title: "ምጽዋት",
    subtitle: "Giving & Donations",
    description:
      "ቤተ ክርስቲያንዎንና ችግረኞችን በኢትዮጵያ ብር ደህንነቱ በተጠበቀ መንገድ ይደግፉ። እያንዳንዱ መዋጮ — አሥራት፣ የግንባታ ድጋፍ፣ ወይም ማህበር — ቀጥታ ወደ ምርጫዎ ይደርሳል።",
    points: [
      "በብር ደህንነቱ በተጠበቀ የአካባቢ ክፍያ ስልት ይለግሱ",
      "ምክንያት ይምረጡ፦ ቤተ ክርስቲያን፣ ማህበር፣ በጎ አድራጎት ወይም ግንባታ",
      "አንድ ጊዜ ወይም ወርሃዊ ተደጋጋሚ ስጦታ",
      "የክፍያ ደረሰኝና የመዋጮ ሙሉ ታሪክ",
    ],
    icon: icons.giving,
  },
  {
    title: "ማህበር",
    subtitle: "Community",
    description:
      "ከቤተ ክርስቲያንዎና ከሰፊው የኢትዮጵያ ኦርቶዶክስ ቤተሰብ ጋር ይገናኙ። ማህበሮችን ይቀላቀሉ፣ ለአባላት መልዕክት ይላኩ፣ በዓለም በማንኛውም ቦታ ሆነው አብረው በእምነት ያደጉ።",
    points: [
      "የአካባቢዎን ቤተ ክርስቲያን ወይም ማህበር ያግኙና ይቀላቀሉ",
      "የቡድን ውይይትና ቀጥታ መልዕክት መላክ",
      "ግድ ለሚሰጡ ሰዎች የሚጋሩ የጸሎት ጥያቄዎች",
      "ከዓለም አቀፉ የኢትዮጵያ ኦርቶዶክስ ስደተኞች ጋር ይገናኙ",
    ],
    icon: icons.community,
  },
  {
    title: "በዓል እና ጾም",
    subtitle: "Calendar & Fasts",
    description:
      "የትኛውንም ጾም ወይም በዓል እንዳይዘሉ። የኢትዮጵያ ኦርቶዶክስ ቅዱስ የቀን አቆጣጠር — ከጾመ ነቢያት እስከ ፋሲካ — ከአካባቢዎ ሰዓት ጋር በተስተካከለ ማስታወሻ ተካቷል።",
    points: [
      "ሁሉም ዋና ዋና በዓላትና የጾም ወቅቶች",
      "የቀኑ ቅዱስና የዕለት ንባብ",
      "ለጾም፣ ለቅዱሳት ቀናትና ለቤተ ክርስቲያን አገልግሎት ማስታወሻ",
      "የግዕዝና የግሪጎሪያን ቀን አቆጣጠር ጎን ለጎን",
    ],
    icon: icons.calendar,
  },
  {
    title: "ጸሎት",
    subtitle: "Prayers & Liturgy",
    description:
      "በማንኛውም ቦታ ከቤተ ክርስቲያን ጋር ይጸልዩ። ውዳሴ ማርያም፣ ዕለታዊ ጸሎቶችና ዋና ዋና ቅዳሴያት — ሁሉም በአንድ ቦታ በቀላሉ ለመከተል።",
    points: [
      "ለሳምንቱ ለእያንዳንዱ ቀን ውዳሴ ማርያም",
      "የጥዋትና የማታ የጸሎት መመሪያዎች",
      "ዋና ዋና ቅዳሴያት በግዕዝና በአማርኛ",
      "አብረው ለመጸለይ የድምፅ ንባቦች",
    ],
    icon: icons.prayer,
  },
];

const copy = {
  en: {
    kicker: "Features",
    title: "Everything you need to live your faith",
    intro:
      "Mekuannent brings together teachings, scripture, prayer, community, and giving — built with care for the Ethiopian Orthodox Tewahedo Church and its faithful around the world.",
    ctaTitle: "Ready to begin?",
    ctaSub:
      "Download Mekuannent and carry your church, your community, and the Holy Scriptures with you wherever you go.",
    ctaBtn: "Get the app",
    features: featuresEn,
  },
  am: {
    kicker: "ባህሪያት",
    title: "እምነትዎን ለመኖር የሚያስፈልጉ ሁሉም ነገሮች",
    intro:
      "መኩንንት ትምህርቶችን፣ ቅዱስ ጽሑፍን፣ ጸሎትን፣ ማህበርንና ምጽዋትን በአንድ ላይ ያመጣል — ለኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያንና በዓለም ላሉ ምእመኖቿ በጥንቃቄ የተገነባ።",
    ctaTitle: "ለመጀመር ዝግጁ ኖት?",
    ctaSub:
      "መኩንንትን ያውርዱና ቤተ ክርስቲያንዎን፣ ማህበርዎንና ቅዱሳት መጻሕፍትን በሄዱበት ሁሉ ይዘው ይሂዱ።",
    ctaBtn: "አፕሊኬሽኑን ያግኙ",
    features: featuresAm,
  },
} as const;

function FeaturesPage() {
  const { lang } = useLang();
  const c = copy[lang];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-6 pb-12 pt-12 md:pb-16 md:pt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {c.kicker}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl md:text-6xl">
            {c.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            {c.intro}
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 md:pb-32">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {c.features.map((f) => (
              <article
                key={f.title}
                className="rounded-3xl border border-border bg-secondary/30 p-7 transition hover:bg-secondary/50 md:p-10"
              >
                <div className="flex items-center gap-4 text-primary">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary/10">
                    {f.icon}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-primary">
                      {f.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">{f.subtitle}</p>
                  </div>
                </div>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  {f.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-foreground">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-20 rounded-3xl border border-border bg-primary px-8 py-14 text-center text-primary-foreground md:mt-32 md:px-16 md:py-20">
            <h3 className="font-display text-3xl font-semibold md:text-4xl">
              {c.ctaTitle}
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-base opacity-90">
              {c.ctaSub}
            </p>
            <div className="mt-8">
              <Link
                to="/"
                hash="download"
                className="inline-flex items-center justify-center rounded-2xl bg-background px-6 py-3 text-sm font-semibold text-primary no-underline transition hover:opacity-90"
              >
                {c.ctaBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
