"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Search } from "lucide-react";
import { categories, type Show } from "@/content/discovery";
import { suggest } from "@/content/search";

const choices = [{ slug: "", name: "All events" }, ...categories];
export function Finder({
  query = "",
  filter = "",
  compact = false,
  shows,
}: {
  query?: string;
  filter?: string;
  compact?: boolean;
  shows: Show[];
}) {
  const [text, setText] = useState(query),
    [term, settle] = useState(""),
    [type, choose] = useState(filter);
  const [panel, open] = useState<"types" | "results" | null>(null);
  const [index, highlight] = useState(-1);
  const id = useId(),
    router = useRouter();
  const form = useRef<HTMLFormElement>(null),
    input = useRef<HTMLInputElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const value = text.trim();
  const selected = choices.find((c) => c.slug === type) ?? choices[0];
  const ready = panel === "results" && value.length >= 2 && value === term;
  const hits = useMemo(
    () => (ready ? suggest(shows, term, type) : []),
    [shows, term, type, ready],
  );
  useEffect(() => {
    if (value.length < 2) {
      settle("");
      return;
    }
    const timer = setTimeout(() => settle(value), 220);
    return () => clearTimeout(timer);
  }, [value]);
  useEffect(() => {
    if (!panel) return;
    function dismiss(e: PointerEvent) {
      if (!form.current?.contains(e.target as Node)) open(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [panel]);
  function showResults() {
    highlight(-1);
    open("results");
  }
  function navigate(href: string) {
    open(null);
    router.push(href);
  }
  function showTypes() {
    open("types");
    highlight(choices.indexOf(selected));
  }
  function selectType(i: number) {
    choose(choices[i].slug);
    input.current?.focus();
    showResults();
  }
  function move(i: number) {
    highlight(i);
    document.getElementById(id + "-" + i)?.scrollIntoView({ block: "nearest" });
  }
  return (
    <form
      ref={form}
      className={"catalogSearch " + (compact ? "marketSearch" : "finder")}
      action="/explore"
      role="search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) open(null);
      }}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === "Enter" && e.target === input.current) {
          e.preventDefault();
          form.current?.requestSubmit();
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          open(null);
          highlight(-1);
          return;
        }
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        if (e.target === trigger.current && panel !== "types") {
          e.preventDefault();
          showTypes();
          return;
        }
        const n = panel === "types" ? choices.length : hits.length;
        if (!n) {
          if (e.target === input.current) showResults();
          return;
        }
        e.preventDefault();
        move(
          e.key === "ArrowDown"
            ? (index + 1) % n
            : index <= 0
              ? n - 1
              : index - 1,
        );
      }}
      onSubmit={(e) => {
        e.preventDefault();
        if (ready && hits[index]) return navigate(hits[index].href);
        const params = new URLSearchParams();
        if (value) params.set("q", value);
        if (type) params.set("category", type);
        navigate("/explore" + (params.size ? "?" + params : ""));
      }}
    >
      <Search size={compact ? 18 : 22} aria-hidden />
      <input
        ref={input}
        type="search"
        autoComplete="off"
        name="q"
        role="combobox"
        aria-label="Search events"
        aria-autocomplete="list"
        aria-expanded={ready}
        aria-controls={ready ? id : undefined}
        aria-activedescendant={
          ready && hits[index] ? id + "-" + index : undefined
        }
        placeholder={
          compact
            ? "Team, artist or event"
            : "Artist, team, event, city or venue"
        }
        maxLength={100}
        value={text}
        onFocus={showResults}
        onClick={showResults}
        onChange={(e) => {
          setText(e.target.value);
          showResults();
        }}
      />
      {compact && (
        <button
          type="button"
          className="typeToggle"
          ref={trigger}
          aria-label={"Event category, " + selected.name}
          aria-haspopup="listbox"
          aria-activedescendant={
            panel === "types" ? id + "-" + index : undefined
          }
          aria-expanded={panel === "types"}
          aria-controls={panel === "types" ? id : undefined}
          onClick={() => (panel === "types" ? open(null) : showTypes())}
          onKeyDown={(e) => {
            if (panel === "types" && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              selectType(index);
            }
          }}
        >
          {selected.name}
          <ChevronDown size={14} />
        </button>
      )}
      <button type="submit" className="gold submitSearch" aria-label="Search">
        {compact && <span>Search</span>}
        <ArrowRight size={compact ? 17 : 24} />
      </button>
      {(panel === "types" || ready) && (
        <div
          id={id}
          className={
            "findPopup " + (panel === "types" ? "typeList" : "suggestions")
          }
          role="listbox"
          aria-label={panel === "types" ? "Categories" : "Suggestions"}
          onMouseDown={(e) => e.preventDefault()}
        >
          {panel === "types" ? (
            choices.map((c, i) => (
              <div
                role="option"
                key={c.slug}
                id={id + "-" + i}
                aria-selected={type === c.slug}
                className={index === i ? "pointed" : ""}
                onClick={() => selectType(i)}
              >
                {c.name}
                {type === c.slug && <Check size={15} />}
              </div>
            ))
          ) : hits.length ? (
            hits.map((r, i) => (
              <div
                role="option"
                id={id + "-" + i}
                key={r.href}
                aria-selected={index === i}
                className={index === i ? "pointed" : ""}
                onClick={() => navigate(r.href)}
              >
                <span>{r.name}</span>
                <small>{r.detail}</small>
              </div>
            ))
          ) : (
            <div role="status">No matches. Try another name or category.</div>
          )}
        </div>
      )}
    </form>
  );
}
