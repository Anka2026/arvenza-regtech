"use client";

import { useEffect, useState } from "react";
import { utcDayStart } from "@/lib/regulatory-radar";

/** Calendar "today" for the radar — updates with the visitor's current day (and at midnight). */
export function useRadarToday(): number {
  const [today, setToday] = useState(() => utcDayStart(new Date()));

  useEffect(() => {
    const sync = () => setToday(utcDayStart(new Date()));
    sync();
    const id = window.setInterval(sync, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return today;
}
