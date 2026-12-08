"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

function top() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export default function PageScroll() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const previous = useRef<string | null>(null);
  const restoring = useRef<string | null>(null);
  useLayoutEffect(() => {
    const url = pathname + "?" + search;
    if (
      previous.current !== null &&
      previous.current !== url &&
      !location.hash &&
      restoring.current !== location.href
    )
      top();
    previous.current = url;
    restoring.current = null;
  }, [pathname, search]);
  useLayoutEffect(() => {
    function remember() {
      restoring.current = location.href;
    }
    function repeat(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.target ||
        link.hasAttribute("download") ||
        link.hash
      )
        return;
      if (
        link.origin === location.origin &&
        link.pathname === location.pathname &&
        link.search === location.search
      )
        top();
    }
    window.addEventListener("popstate", remember, true);
    document.addEventListener("click", repeat, true);
    return () => {
      window.removeEventListener("popstate", remember, true);
      document.removeEventListener("click", repeat, true);
    };
  }, []);
  return null;
}
