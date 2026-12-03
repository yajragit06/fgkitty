"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** false during SSR + first client render, true after hydration. Avoids mismatches with localStorage state. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
