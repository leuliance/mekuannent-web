import { createServerFn } from "@tanstack/react-start";
import { getSupabasePublicClient } from "@/lib/supabase/public";

export type SiteData = {
  totalBirrDonated: number;
  appStoreUrl: string;
  playStoreUrl: string;
  supportEmail: string;
  supportPhone: string;
};

const DEFAULTS: SiteData = {
  totalBirrDonated: 0,
  appStoreUrl: "#",
  playStoreUrl: "#",
  supportEmail: "hello@mekuannent.com",
  supportPhone: "+251 911 000 000",
};

function asString(value: unknown, fallback: string): string {
  if (typeof value === "string" && value.trim()) return value;
  return fallback;
}

/**
 * Aggregates the public marketing numbers and store links shown across the
 * site. Runs on the server so the anon Supabase key never reaches the client.
 */
export const getSiteData = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteData> => {
    const supabase = getSupabasePublicClient();

    const [campaignsRes, settingsRes] = await Promise.all([
      supabase
        .from("donation_campaigns")
        .select("current_amount, currency")
        .eq("currency", "ETB"),
      supabase
        .from("app_settings")
        .select("key, value")
        .in("key", [
          "app_store_url",
          "play_store_url",
          "support_email",
          "support_phone",
        ]),
    ]);

    const totalBirrDonated = (campaignsRes.data ?? []).reduce(
      (sum, row) => sum + (Number(row.current_amount) || 0),
      0,
    );

    const settings = new Map<string, unknown>(
      (settingsRes.data ?? []).map((row) => [row.key, row.value]),
    );

    return {
      totalBirrDonated: totalBirrDonated || DEFAULTS.totalBirrDonated,
      appStoreUrl: asString(settings.get("app_store_url"), DEFAULTS.appStoreUrl),
      playStoreUrl: asString(
        settings.get("play_store_url"),
        DEFAULTS.playStoreUrl,
      ),
      supportEmail: asString(
        settings.get("support_email"),
        DEFAULTS.supportEmail,
      ),
      supportPhone: asString(
        settings.get("support_phone"),
        DEFAULTS.supportPhone,
      ),
    };
  },
);
