import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

/**
 * Keeps the total ETB donated in sync with the `donation_campaigns` table via
 * Supabase realtime. Starts from the server-rendered `initial` value so the
 * number is correct on first paint, then live-updates as campaigns change.
 */
export function useRealtimeBirr(initial: number) {
  const [total, setTotal] = useState(initial);

  useEffect(() => {
    setTotal(initial);
  }, [initial]);

  useEffect(() => {
    let active = true;

    const refreshTotal = async () => {
      const { data } = await supabase
        .from("donation_campaigns")
        .select("current_amount")
        .eq("currency", "ETB");
      if (!active || !data) return;
      setTotal(
        data.reduce((sum, row) => sum + (Number(row.current_amount) || 0), 0),
      );
    };

    const channel = supabase
      .channel("donation_campaigns_total")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "donation_campaigns" },
        () => {
          refreshTotal();
        },
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return total;
}
