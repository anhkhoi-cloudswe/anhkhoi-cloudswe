"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/data/profile";

const KEY = "lang";
const listeners = new Set<() => void>();
let current: Lang | null = null;

function read(): Lang {
  if (current) return current;
  try {
    current = localStorage.getItem(KEY) === "vi" ? "vi" : "en";
  } catch {
    current = "en";
  }
  return current;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Private mode: the choice simply lasts for this visit.
  }
  listeners.forEach((cb) => cb());
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "en");
}
