"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Pause, Play, Search } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { hero, heroSlides, links } from "@/content/landing";
import { cn } from "@/components/ui/primitives";
const INTERVAL = 7000;

export function Hero({ switcher }: { switcher?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = heroSlides.length;

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [paused, reduce, count]);

  const slide = heroSlides[index];
  const searchUrl = (q: string) => `${links.login}?q=${encodeURIComponent(q)}`;

  return (
    <section
      aria-label="Introduction"
      className="relative isolate flex h-[min(92svh,920px)] min-h-[640px] flex-col overflow-hidden rounded-b-[40px] bg-ink text-white sm:rounded-b-[56px] lg:rounded-b-[72px]"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: INTERVAL / 1000 + 1.2, ease: "linear" } }}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            quality={85}
            className="object-cover object-[center_28%]"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e3040]/70 via-black/15 to-black/72" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_48%,rgba(0,0,0,0.38),transparent_70%)]" />

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-6 pb-3 pt-[92px] text-center lg:px-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/25 py-1.5 pl-1.5 pr-4 text-[12.5px] font-semibold backdrop-blur-md"
        >
          <span className="whitespace-nowrap rounded-full bg-iq px-2.5 py-1 text-[11px] font-bold text-ink">{hero.badge}</span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap text-white/90">
            <span className="size-1.5 rounded-full bg-down animate-pulse-dot" aria-hidden />
            <span className="hidden sm:inline">{hero.live}</span>
            <span className="sm:hidden">Live · 13 markets</span>
          </span>
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="h-display mt-[min(1.75rem,3svh)] max-w-[15ch] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)] sm:max-w-none"
        >
          <span className="block">{hero.lead}</span>
          <span className="block text-iq">{hero.accent}</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="mt-[min(1.5rem,2.6svh)] max-w-[640px] text-balance text-[16px] leading-relaxed text-white/90 [text-shadow:0_1px_16px_rgba(0,0,0,0.5)] sm:text-[18px]"
        >
          {hero.sub}
        </motion.p>

        <motion.form
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24 }}
          action={links.login}
          method="get"
          role="search"
          className="mt-[min(2.25rem,4svh)] flex h-[64px] w-full max-w-[760px] items-center rounded-full bg-white p-1.5 pl-6 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/40 sm:h-[72px]"
        >
          <Search className="size-5 shrink-0 text-muted" aria-hidden />
          <label htmlFor="hero-search" className="sr-only">
            Search events
          </label>
          <input
            id="hero-search"
            name="q"
            type="search"
            placeholder={hero.searchPlaceholder}
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-[16px] font-medium placeholder:font-normal placeholder:text-muted focus:outline-none sm:text-[17px]"
          />
          <div className="relative hidden h-10 items-center border-l border-line md:flex">
            <label htmlFor="hero-category" className="sr-only">
              Category
            </label>
            <select
              id="hero-category"
              name="category"
              className="h-full appearance-none bg-transparent pl-5 pr-9 text-[14px] font-semibold text-ink focus:outline-none"
            >
              {hero.categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 size-4 text-muted" aria-hidden />
          </div>
          <button
            type="submit"
            className="group ml-1.5 inline-flex h-full shrink-0 items-center gap-2 rounded-full bg-iq px-5 text-[15px] font-bold text-ink transition-colors hover:bg-[#ffc81f] sm:px-7"
          >
            <span className="hidden sm:inline">Search</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            <span className="sr-only sm:hidden">Search</span>
          </button>
        </motion.form>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.36 }}
          className="mt-4 hidden flex-wrap items-center justify-center gap-2 sm:flex"
        >
          <span className="mr-1 text-[13px] font-semibold text-white/70">{hero.popularLabel}</span>
          {hero.popular.map((p) => (
            <a
              key={p}
              href={searchUrl(p)}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-white/20"
            >
              {p}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-6 pb-7 lg:px-12 lg:pb-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-white/15 pt-5">
          {switcher ? <div className="order-last shrink-0 pb-1 sm:order-first">{switcher}</div> : null}
          <ul className="grid min-w-[280px] flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:max-w-[820px]">
            {hero.stats.map((s) => (
              <li key={s.label} className="text-left">
                <span className="block text-[22px] font-bold leading-none tracking-[-0.03em] [font-stretch:112%] sm:text-[28px]">
                  <span className="tabular">
                    {s.value.toLocaleString("en-GB")}
                    {s.suffix}
                  </span>
                </span>
                <span className="mt-1.5 block whitespace-nowrap text-[12px] font-medium text-white/70 sm:text-[13px]">{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <div className="flex gap-1.5">
              {heroSlides.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show background ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className="relative h-1 w-8 overflow-hidden rounded-full bg-white/30"
                >
                  {i === index ? (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-y-0 left-0 bg-white"
                      initial={{ width: paused || reduce ? "100%" : "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: paused || reduce ? 0 : INTERVAL / 1000, ease: "linear" }}
                    />
                  ) : null}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-full border border-white/25 text-white/80 hover:text-white",
              )}
              aria-label={paused ? "Play background slideshow" : "Pause background slideshow"}
            >
              {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
