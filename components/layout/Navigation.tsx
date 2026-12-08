"use client";
import { CurrencyPicker } from "./Currency";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { links } from "@/content/landing";
import type { MenuData } from "./Header";

export function Navigation({ menus }: { menus: MenuData[] }) {
  const router = useRouter();
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(-1);
  const [selected, choose] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  // Update only the fixed bar when its visibility changes. No React render per scroll.
  useEffect(() => {
    const bar = header.current!;
    let pivot = Math.max(0, window.scrollY);
    let hidden = false;
    let tinted = pivot > 24;
    bar.classList.toggle("overContent", tinted);
    const reveal = () => {
      hidden = false;
      bar.classList.remove("navAway");
      pivot = Math.max(0, window.scrollY);
    };
    function scroll() {
      const y = Math.max(0, window.scrollY);
      if (tinted !== y > 24) {
        tinted = y > 24;
        bar.classList.toggle("overContent", tinted);
      }
      if (
        y < 80 ||
        mobile ||
        active !== -1 ||
        bar.querySelector(".currencyList") ||
        (bar.contains(document.activeElement) &&
          document.activeElement?.matches(":focus-visible"))
      ) {
        if (hidden) reveal();
        pivot = y;
        return;
      }
      if (hidden) {
        pivot = Math.max(pivot, y);
        if (pivot - y >= 5) reveal();
      } else {
        pivot = Math.min(pivot, y);
        if (y - pivot >= 18) {
          hidden = true;
          pivot = y;
          bar.classList.add("navAway");
        }
      }
    }
    window.addEventListener("scroll", scroll, { passive: true });
    bar.addEventListener("focusin", reveal);
    return () => {
      window.removeEventListener("scroll", scroll);
      bar.removeEventListener("focusin", reveal);
      bar.classList.remove("navAway");
    };
  }, [mobile, active]);
  const cancel = () => clearTimeout(timer.current);
  function show(i: number) {
    cancel();
    if (i !== active) {
      choose(0);
      setActive(i);
    }
  }
  function close() {
    cancel();
    setMobile(false);
    setActive(-1);
    choose(0);
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    const mq = matchMedia("(min-width:1024px)");
    document.addEventListener("pointerdown", outside);
    mq.addEventListener("change", close);
    return () => {
      cancel();
      document.removeEventListener("pointerdown", outside);
      mq.removeEventListener("change", close);
    };
  }, []);
  useEffect(() => {
    if (active === -1 && !mobile) return;
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      cancel();
      if (active !== -1) {
        triggers.current[active]?.focus();
        setActive(-1);
        choose(0);
      } else {
        close();
        opener.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [active, mobile]);
  return (
    <header
      ref={header}
      className="mast"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
    >
      <div className="wrap flex items-center gap-5">
        <Link href="/" aria-label="SeatsIQ home" onClick={close}>
          <img
            width="139"
            height="32"
            src={"/brand/seatsiq-logo-dark.png"}
            alt="SeatsIQ"
          />
        </Link>
        <nav
          className={"mainNav " + (mobile ? "expanded" : "")}
          id="site-nav"
          aria-label="Main"
          onPointerEnter={cancel}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse" && !mobile) {
              cancel();
              timer.current = setTimeout(() => setActive(-1), 160);
            }
          }}
          onBlur={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
              show(-1);
          }}
        >
          {menus.map((m, i) => {
            const open = active === i;
            const group = m.groups[selected] ?? m.groups[0];
            return (
              <div
                className="navEntry"
                key={m.label}
                onPointerEnter={(e) => {
                  if (
                    e.pointerType === "mouse" &&
                    !mobile &&
                    !header.current?.querySelector(".currencyList")
                  )
                    show(i);
                }}
              >
                <button
                  className="navTrigger"
                  ref={(el) => {
                    triggers.current[i] = el;
                  }}
                  aria-expanded={open}
                  aria-controls={open ? "mega-" + i : undefined}
                  onClick={(e) => {
                    if (
                      open &&
                      !mobile &&
                      e.detail > 0 &&
                      matchMedia("(hover:hover)").matches
                    ) {
                      close();
                      router.push(m.href);
                    } else show(open ? -1 : i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      show(i);
                      requestAnimationFrame(() =>
                        document
                          .querySelector<HTMLElement>(
                            "#mega-" + i + " .groupLink",
                          )
                          ?.focus(),
                      );
                    }
                  }}
                >
                  {m.label}
                  <ChevronDown size={14} />
                </button>
                {open && group && (
                  <div
                    id={"mega-" + i}
                    className={"mega " + (i > 2 ? "alignEnd" : "")}
                  >
                    <div className="megaBody">
                      <div className="megaCol">
                        <h3>{m.caption}</h3>
                        <div className="megaList">
                          {m.groups.map((g, j) => (
                            <div
                              key={g.href}
                              className={
                                "groupRow " + (group === g ? "current" : "")
                              }
                              onPointerEnter={(e) => {
                                if (e.pointerType === "mouse" && !mobile)
                                  choose(j);
                              }}
                            >
                              <Link
                                prefetch={false}
                                className="groupLink"
                                href={g.href}
                                onClick={close}
                                onKeyDown={(e) => {
                                  if (e.key === "ArrowRight") {
                                    e.preventDefault();
                                    document
                                      .querySelector<HTMLElement>(
                                        ".megaCol:last-child .megaList a",
                                      )
                                      ?.focus();
                                  }
                                }}
                                onFocus={() => choose(j)}
                              >
                                {g.image && <img src={g.image} alt="" />}
                                {g.name}
                              </Link>
                              <button
                                aria-label={
                                  "Show " +
                                  g.name +
                                  " " +
                                  g.heading.toLowerCase()
                                }
                                aria-pressed={group === g}
                                onClick={() => choose(j)}
                              >
                                <ChevronRight size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="megaCol">
                        <h3>
                          {group.name} · {group.heading}
                        </h3>
                        <div
                          className="megaList"
                          key={group.href}
                          onKeyDown={(e) => {
                            if (e.key === "ArrowLeft")
                              document
                                .querySelector<HTMLElement>(
                                  ".groupRow.current a",
                                )
                                ?.focus();
                          }}
                        >
                          {group.items.map((t) => (
                            <Link
                              prefetch={false}
                              key={t.href}
                              href={t.href}
                              onClick={close}
                            >
                              {t.image && <img src={t.image} alt="" />}
                              <span>{t.name}</span>
                              {t.note && <small>{t.note}</small>}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Link className="megaAll" href={m.href} onClick={close}>
                      Browse all {m.label.toLowerCase()}{" "}
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <CurrencyPicker onOpen={close} />
        <a className="gold" href={links.login}>
          Sign in
        </a>
        <button
          className="lg:hidden"
          ref={opener}
          aria-expanded={mobile}
          aria-controls="site-nav"
          aria-label="Toggle navigation"
          onClick={() => {
            show(-1);
            setMobile(!mobile);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
