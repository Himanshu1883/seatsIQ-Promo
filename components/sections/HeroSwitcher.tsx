"use client";

import { useEffect, useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { HeroCompact } from "@/components/sections/HeroCompact";
import { HeroToggle, type HeroVariant } from "@/components/sections/HeroToggle";

const STORAGE_KEY = "seatsiq-hero-variant";

export function HeroSwitcher() {
  const [variant, setVariant] = useState<HeroVariant>("full");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "full" || saved === "compact") setVariant(saved);
  }, []);

  const change = (v: HeroVariant) => {
    setVariant(v);
    localStorage.setItem(STORAGE_KEY, v);
  };

  const switcher = <HeroToggle value={variant} onChange={change} />;
  return (
    <div className="bg-cream">
      {variant === "compact" ? <HeroCompact switcher={switcher} /> : <Hero switcher={switcher} />}
    </div>
  );
}
