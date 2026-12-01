"use client";

import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "seatsiq-cookie-consent";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const choose = (value: "all" | "essential") => {
    localStorage.setItem(KEY, value);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-[70] max-w-[420px] rounded-[24px] border border-white/10 bg-ink p-6 text-white shadow-[var(--shadow-float)] sm:left-6 sm:right-auto sm:bottom-6"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/10">
          <Cookie className="size-5" aria-hidden />
        </span>
        <p className="text-[17px] font-bold">We value your privacy</p>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed text-white/70">
        We use essential cookies to run this site. With your permission we’d also use optional cookies to understand how
        it’s used and improve it.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => choose("all")} className="h-11 rounded-full bg-white px-5 text-[14px] font-bold text-ink">
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          className="h-11 rounded-full border border-white/25 px-5 text-[14px] font-bold text-white hover:border-white/60"
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
