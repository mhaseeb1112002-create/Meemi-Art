"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * A small list kept in this browser: ticked steps, finished guides.
 *
 * It never leaves the device and is only a convenience, so a browser that
 * blocks storage just forgets it. The server and the first paint always show
 * the empty list, which keeps hydration honest.
 */
const EVENT = "meemi-saved";
const memory = new Map<string, string>();

function read(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? "[]";
  } catch {
    return memory.get(key) ?? "[]";
  }
}

function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function useSaved(key: string) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  const saved = parse(raw);

  const toggle = useCallback(
    (item: string) => {
      const now = parse(read(key));
      const next = JSON.stringify(now.includes(item) ? now.filter((other) => other !== item) : [...now, item]);
      memory.set(key, next);
      try {
        window.localStorage.setItem(key, next);
      } catch {
        // Storage is blocked: the list lasts until the page is closed.
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [key],
  );

  return { saved, toggle };
}

export const FINISHED_KEY = "meemi-guides-finished";
