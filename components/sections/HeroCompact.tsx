"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import type { ReactNode } from "react";
import { hero, heroCompact, links } from "@/content/landing";

export function HeroCompact({ switcher }: { switcher?: ReactNode }) {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Introduction"
      className="relative isolate flex h-[56svh] min-h-[460px] flex-col overflow-hidden rounded-b-[40px] bg-ink text-white sm:rounded-b-[56px] lg:rounded-b-[72px]"
    >
      <Image
        src={heroCompact.image}
        alt={heroCompact.alt}
        fill
        priority
        sizes="100vw"
        quality={85}
        className="-z-20 object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/50 to-transparent" />

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 items-end gap-10 px-6 pb-5 pt-[92px] lg:grid-cols-[minmax(0,1fr)_auto] lg:px-12">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white/75">
            <span aria-hidden className="size-2 rounded-[2px] bg-iq" />
            {heroCompact.eyebrow}
          </motion.p>

          <motion.h1
            {...fade(0.06)}
            className="mt-4 text-[clamp(2.5rem,1rem+4.2vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em] [font-stretch:118%] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]"
          >
            <span className="block">
              {heroCompact.lead}
              <span className="ml-4 hidden items-center gap-1.5 sm:inline-flex rounded-full bg-down/20 px-3 py-1.5 align-middle text-[13px] font-bold tracking-normal text-down ring-1 ring-down/40 [font-stretch:100%]">
                <span className="size-1.5 rounded-full bg-down animate-pulse-dot" aria-hidden />
                Live
              </span>
            </span>
            <span className="block text-iq">{heroCompact.accent}</span>
          </motion.h1>

          <motion.p {...fade(0.12)} className="mt-4 text-[16px] text-white/85 sm:text-[18px]">
            {heroCompact.sub}
          </motion.p>

          <motion.form
            {...fade(0.18)}
            action={links.login}
            method="get"
            role="search"
            className="mt-6 flex h-14 w-full max-w-[560px] items-center rounded-full bg-white p-1.5 pl-5 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
          >
            <Search className="size-5 shrink-0 text-muted" aria-hidden />
            <label htmlFor="hero-compact-search" className="sr-only">
              Search events
            </label>
            <input
              id="hero-compact-search"
              name="q"
              type="search"
              placeholder={hero.searchPlaceholder}
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-[16px] font-medium placeholder:font-normal placeholder:text-muted focus:outline-none"
            />
            <button
              type="submit"
              className="group inline-flex h-full shrink-0 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-bold text-white transition-colors hover:bg-ink-3"
            >
              <span className="hidden sm:inline">Search</span>
              <span className="sr-only sm:hidden">Search</span>
              <ArrowRight className="size-4 text-iq transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          </motion.form>
        </div>

        <motion.dl
          {...fade(0.24)}
          className="hidden w-[260px] divide-y divide-white/15 rounded-[22px] border border-white/20 bg-black/30 px-6 py-2 backdrop-blur-md lg:block"
        >
          {hero.stats.slice(0, 3).map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-[13px] font-medium text-white/70">{s.label}</dt>
              <dd className="text-[22px] font-bold tracking-[-0.03em] tabular [font-stretch:112%]">
                {s.value.toLocaleString("en-GB")}
                {s.suffix}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {switcher ? <div className="mx-auto w-full max-w-[1400px] px-6 pb-4 lg:px-12">{switcher}</div> : null}
    </section>
  );
}
