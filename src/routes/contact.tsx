import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/lib/language";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us — Mekuannent" },
      {
        name: "description",
        content:
          "Get in touch with the Mekuannent team — questions, partnerships, parish onboarding, and support for the Ethiopian Orthodox Church app.",
      },
      { property: "og:title", content: "Contact us — Mekuannent" },
      {
        property: "og:description",
        content:
          "Reach the Mekuannent team for support, partnerships, and parish onboarding.",
      },
    ],
  }),
  component: ContactPage,
});

const copy = {
  en: {
    kicker: "Contact",
    title: "We'd love to hear from you",
    intro:
      "Whether you're a member of the faithful, a parish priest, or a partner organization, our team is here to help. Send us a note and we'll get back to you within two business days.",
    reachKicker: "Reach us directly",
    emailLabel: "Email",
    phoneLabel: "Phone",
    addressLabel: "Address",
    address: "Bole Sub-City, Addis Ababa, Ethiopia",
    hoursLabel: "Hours",
    hours: "Mon – Fri · 9:00 – 18:00 EAT",
    formTitle: "Send us a message",
    name: "Your name",
    email: "Email address",
    subject: "Subject",
    message: "How can we help?",
    send: "Send message",
    sent: "Thank you — your message is on its way.",
    namePh: "Selam Tadesse",
    emailPh: "you@example.com",
    subjectPh: "Parish onboarding",
    messagePh: "Tell us a little about how we can help…",
  },
  am: {
    kicker: "አግኙን",
    title: "ድምፅዎን ለመስማት እንፈልጋለን",
    intro:
      "ምእመን ይሁኑ፣ የቤተ ክርስቲያን አባት ካህን ይሁኑ፣ ወይም አጋር ድርጅት — ቡድናችን ሊረዳዎ ዝግጁ ነው። መልዕክት ይላኩልን፣ በሁለት የስራ ቀናት ውስጥ ምላሽ እንሰጥዎታለን።",
    reachKicker: "በቀጥታ ያግኙን",
    emailLabel: "ኢሜይል",
    phoneLabel: "ስልክ",
    addressLabel: "አድራሻ",
    address: "ቦሌ ክፍለ ከተማ፣ አዲስ አበባ፣ ኢትዮጵያ",
    hoursLabel: "የስራ ሰዓት",
    hours: "ሰኞ – አርብ · 9:00 – 18:00 EAT",
    formTitle: "መልዕክት ይላኩልን",
    name: "ስምዎ",
    email: "የኢሜይል አድራሻ",
    subject: "ርዕስ",
    message: "እንዴት ልንረዳዎት እንችላለን?",
    send: "መልዕክት ላክ",
    sent: "እናመሰግናለን — መልዕክትዎ ተልኳል።",
    namePh: "ሰላም ታደሰ",
    emailPh: "you@example.com",
    subjectPh: "ቤተ ክርስቲያን ማስመዝገብ",
    messagePh: "እንዴት ልንረዳዎ እንደምንችል በአጭሩ ይንገሩን…",
  },
} as const;

function ContactPage() {
  const { lang } = useLang();
  const c = copy[lang];
  const {
    siteData: { supportEmail, supportPhone },
  } = Route.useRouteContext();
  const [sent, setSent] = useState(false);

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
          <div className="grid gap-10 md:grid-cols-5">
            <aside className="md:col-span-2">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {c.reachKicker}
              </p>
              <dl className="mt-8 space-y-8">
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {c.emailLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${supportEmail}`}
                      className="font-display text-xl text-primary no-underline hover:opacity-80"
                    >
                      {supportEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {c.phoneLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${supportPhone.replace(/\s+/g, "")}`}
                      className="font-display text-xl text-primary no-underline hover:opacity-80"
                    >
                      {supportPhone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {c.addressLabel}
                  </dt>
                  <dd className="mt-1 text-base text-foreground">{c.address}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {c.hoursLabel}
                  </dt>
                  <dd className="mt-1 text-base text-foreground">{c.hours}</dd>
                </div>
              </dl>
            </aside>

            <form
              className="rounded-3xl border border-border bg-secondary/30 p-7 md:col-span-3 md:p-10"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <h2 className="font-display text-2xl font-semibold text-primary">
                {c.formTitle}
              </h2>
              <div className="mt-8 grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="name">{c.name}</Label>
                  <Input
                    id="name"
                    required
                    disabled
                    type="text"
                    placeholder={c.namePh}
                    className="bg-background"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">{c.email}</Label>
                  <Input
                    id="email"
                    required
                    disabled
                    type="email"
                    placeholder={c.emailPh}
                    className="bg-background"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">{c.subject}</Label>
                  <Input
                    id="subject"
                    disabled
                    type="text"
                    placeholder={c.subjectPh}
                    className="bg-background"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">{c.message}</Label>
                  <Textarea
                    id="message"
                    required
                    disabled
                    rows={5}
                    placeholder={c.messagePh}
                    className="resize-none bg-background"
                  />
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button type="submit" disabled className="rounded-2xl px-6">
                  {c.send}
                </Button>
                {sent && (
                  <span className="text-sm text-muted-foreground">{c.sent}</span>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
