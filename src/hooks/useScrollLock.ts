"use client";

import { useEffect } from "react";

let lockCount = 0;
let previous: { overflow: string; paddingRight: string } | null = null;

/** Lock page scrolling while `active`. Nested locks (drawer → modal) are reference-counted. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const { body, documentElement } = document;
    if (lockCount === 0) {
      const scrollbar = window.innerWidth - documentElement.clientWidth;
      previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
      body.style.overflow = "hidden";
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
      documentElement.style.setProperty("--scrollbar-gap", `${Math.max(scrollbar, 0)}px`);
    }
    lockCount += 1;
    return () => {
      lockCount -= 1;
      if (lockCount === 0 && previous) {
        body.style.overflow = previous.overflow;
        body.style.paddingRight = previous.paddingRight;
        documentElement.style.removeProperty("--scrollbar-gap");
        previous = null;
      }
    };
  }, [active]);
}
