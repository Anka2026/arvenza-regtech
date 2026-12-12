"use client";

import { useEffect, useState } from "react";
import { RADAR_VERIFIED_ON, isoToUtc, utcDayStart } from "@/lib/regulatory-radar";

/**
 * Server HTML renders against the verification date; after mount the visitor's
 * current day takes over so past/upcoming states stay correct over time.
 */
export function useRadarToday(): number {
  const [today, setToday] = useState(() => isoToUtc(RADAR_VERIFIED_ON));

  useEffect(() => {
    setToday(utcDayStart(new Date()));
  }, []);

  return today;
}
