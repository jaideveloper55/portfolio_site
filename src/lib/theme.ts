"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const KEY = "jg-theme";

function read(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

/** The theme currently on <html data-theme>. Works inside the three.js canvas too. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "light");
}

export function storedTheme(): Theme | null {
  try {
    const t = window.localStorage.getItem(KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

/**
 * Switch theme. With motion allowed and View Transitions supported, the new theme
 * grows as a circle out of the point the reader clicked.
 */
export function setTheme(next: Theme, origin?: { x: number; y: number }, persist = true) {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = next;
  };
  if (persist) {
    try {
      window.localStorage.setItem(KEY, next);
    } catch {}
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (!doc.startViewTransition || reduced || !origin) return apply();

  const { x, y } = origin;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = doc.startViewTransition(apply);
  vt.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}
