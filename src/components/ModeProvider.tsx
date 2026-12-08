"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Mode } from "@/lib/content";

type Ctx = { mode: Mode; setMode: (m: Mode) => void };
const ModeContext = createContext<Ctx>({ mode: "hire", setMode: () => {} });

/**
 * Who is reading: a recruiter ("hire") or a client ("project").
 * Share  ?for=hire  or  ?for=project  links to open the page in the right mode.
 */
export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>("hire");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("for");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("jg-mode");
    } catch {}
    const initial = q === "project" || q === "hire" ? q : stored === "project" || stored === "hire" ? stored : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from URL/storage after hydration
    if (initial) setModeState(initial);
  }, []);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    try {
      window.localStorage.setItem("jg-mode", m);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set("for", m);
    window.history.replaceState(null, "", url);
  }, []);

  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}

export const useMode = () => useContext(ModeContext);
