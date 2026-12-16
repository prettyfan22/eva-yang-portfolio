"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  Project intros scroll in from the top of their section, then pin in the middle of the screen.
  CSS sticky can't centre on an element's own height, so we hand it the height as --st-h.
*/
export function StoryCenter() {
  const path = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".story-text:has(> .story-title)")];
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).style.setProperty("--st-h", `${(e.target as HTMLElement).offsetHeight}px`);
    });
    els.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [path]);
  return null;
}
