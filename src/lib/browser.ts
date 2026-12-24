import { useSyncExternalStore } from "react";

const never = () => () => {};
const QUERY = "(prefers-reduced-motion: reduce)";

const watch = (tell: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", tell);
  return () => query.removeEventListener("change", tell);
};

/** False on the server and in the first paint, so both draw the same page. */
export const useMounted = () => useSyncExternalStore(never, () => true, () => false);

/** Whether the visitor asked for less motion, known only after the first paint. */
export const useStill = () =>
  useSyncExternalStore(watch, () => window.matchMedia(QUERY).matches, () => false);
