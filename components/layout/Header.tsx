"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { links, mainNav } from "@/content/landing";
import { ButtonLink, cn } from "@/components/ui/primitives";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300",
          solid
            ? "border-b border-line bg-white/90 shadow-[0_12px_40px_-28px_rgba(12,13,16,0.45)] backdrop-blur-xl"
            : "border-b border-white/10 bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-6 lg:px-12">
          <Link href="/" aria-label="SeatsIQ home" className="relative h-8 w-[140px] shrink-0">
            <Image
              src="/brand/seatsiq-logo-dark.png"
              alt="SeatsIQ"
              width={841}
              height={193}
              priority
              className={cn("absolute inset-0 h-8 w-auto transition-opacity duration-300", solid ? "opacity-0" : "opacity-100")}
            />
            <Image
              src="/brand/seatsiq-logo.png"
              alt=""
              aria-hidden
              width={841}
              height={193}
              priority
              className={cn("absolute inset-0 h-8 w-auto transition-opacity duration-300", solid ? "opacity-100" : "opacity-0")}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[14px] font-semibold transition-colors",
                  solid ? "text-ink/80 hover:bg-ink/5 hover:text-ink" : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={links.login}
              className={cn(
                "inline-flex h-11 items-center rounded-full px-5 text-[14px] font-semibold transition-colors",
                solid ? "text-ink hover:bg-ink/5" : "text-white hover:bg-white/10",
              )}
            >
              Log in
            </a>
            <ButtonLink href="#access" size="md">
              Request access
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border lg:hidden",
              solid ? "border-ink/15 text-ink" : "border-white/30 text-white",
            )}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-ink text-white transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
      >
        <div className="flex h-[72px] items-center justify-between px-6">
          <Image src="/brand/seatsiq-logo-dark.png" alt="SeatsIQ" width={841} height={193} className="h-8 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 px-6 pt-6">
          {mainNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 text-[28px] font-bold tracking-tight [font-stretch:112%]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-3 p-6">
          <ButtonLink href="#access" onClick={() => setOpen(false)}>
            Request access
          </ButtonLink>
          <ButtonLink href={links.login} variant="outline-dark">
            Log in
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
