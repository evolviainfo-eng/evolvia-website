"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Text with a {year} slot. The exported HTML carries 2027 as the fallback;
 *  once the page loads, the browser puts in the current year. */
export function YearText({ text }: { text: string }) {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2027,
  );
  return text.replace("{year}", String(year));
}
