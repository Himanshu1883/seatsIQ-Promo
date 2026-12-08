"use client";
import { useState, useMemo } from "react";
import { Check, ChevronDown, Users, RotateCcw } from "lucide-react";
import { useCurrency } from "@/components/layout/Currency";
import { blocksFor, palette, sources } from "@/content/blocks";
import type { Show } from "@/content/discovery";
import { areas } from "@/content/profiles";
import { VenuePlan } from "./VenuePlan";

function Filter({
  label,
  options,
  value,
  change,
}: {
  label: string;
  options: string[];
  value: number;
  change: (n: number) => void;
}) {
  return (
    <label className="offerFilter">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => change(+e.target.value)}
      >
        {options.map((v, i) => (
          <option value={i} key={i}>
            {v}
          </option>
        ))}
      </select>
      <ChevronDown size={15} />
    </label>
  );
}
export function EventMarket({ event }: { event: Show }) {
  const { convert, format: money } = useCurrency();
  const [qty, setQuantity] = useState(2),
    [area, setArea] = useState(0),
    [source, setSource] = useState(0),
    [cap, setCap] = useState(0),
    [sort, setSort] = useState(0),
    [selected, select] = useState(0),
    [hover, highlight] = useState(0),
    [together, setTogether] = useState(true);
  const blocks = useMemo(() => blocksFor(event), [event]);
  const names = areas(event.competition, event.artist);
  const all = useMemo(
    () =>
      blocks
        .flatMap((b) =>
          b.offers.map((o) => ({
            ...o,
            unit: convert(o.price, event.currency),
          })),
        )
        .sort((a, b) => a.unit - b.unit),
    [blocks, convert, event.currency],
  );
  const limits = [
    Infinity,
    ...[0.15, 0.35, 0.55, 0.75].map(
      (p) => all[Math.floor(p * all.length)].unit,
    ),
  ];
  const prices = new Map<number, string>();
  const matched = all.filter(
    (o) =>
      o.capacity >= qty &&
      (!together || qty === 1 || o.together) &&
      (!area || o.area === area - 1) &&
      (!source || o.source === source - 1) &&
      o.unit <= limits[cap],
  );
  for (const o of matched)
    if (!prices.has(o.id)) prices.set(o.id, money(o.unit));
  const rows = matched.filter((o) => !selected || selected === o.id);
  const best = rows[0];
  if (sort === 1) rows.reverse();
  if (sort === 2) rows.sort((a, b) => a.id - b.id);
  function reset() {
    setQuantity(2);
    setArea(0);
    setSource(0);
    setCap(0);
    setSort(0);
    select(0);
    setTogether(true);
    highlight(0);
  }
  function zone(n: number) {
    setArea(n);
    select(0);
    highlight(0);
  }
  const key = [qty, area, source, cap, sort, selected, together].join("-");
  return (
    <section className="marketView" aria-label="Compare ticket listings">
      <div className="marketBar">
        <Filter
          label="Ticket quantity"
          options={Array.from({ length: 6 }, (_, i) =>
            i ? i + 1 + " tickets" : "1 ticket",
          )}
          value={qty - 1}
          change={(n) => setQuantity(n + 1)}
        />
        <button
          disabled={qty === 1}
          aria-pressed={together && qty > 1}
          onClick={() => setTogether(!together)}
        >
          <Users size={16} />
          Seats together{together && qty > 1 && <Check size={14} />}
        </button>
        <Filter
          label="Seating area"
          options={["All areas", ...names]}
          value={area}
          change={zone}
        />
        <Filter
          label="Maximum price per ticket"
          options={limits.map((n, i) =>
            i ? "Up to " + money(n) : "Any price",
          )}
          value={cap}
          change={setCap}
        />
        <Filter
          label="Marketplace"
          options={["All marketplaces", ...sources]}
          value={source}
          change={setSource}
        />
        <button onClick={reset}>
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
      <div className="marketGrid">
        <div className="offerSide">
          <div className="offerTop">
            <strong aria-live="polite">{rows.length} listings</strong>
            {selected > 0 && (
              <button onClick={() => select(0)}>Block {selected} ×</button>
            )}
            <Filter
              label="Sort listings"
              options={["Lowest price", "Highest price", "Block number"]}
              value={sort}
              change={setSort}
            />
          </div>
          {best && (
            <button
              className="winner"
              onClick={() => select(selected ? 0 : best.id)}
            >
              <span>
                Lowest price · {best.name}
                <small>
                  Block {best.id} · Row {best.row} ·{" "}
                  {selected ? "All blocks" : "Compare block"} →
                </small>
              </span>
              <b>
                {money(best.unit * qty)}
                <small>
                  for {qty} {qty === 1 ? "ticket" : "tickets"}
                </small>
              </b>
            </button>
          )}
          <div className="offerScroll" key={key}>
            {!best && (
              <div className="noOffers">
                No listings match these filters.
                <button onClick={reset}>Show all blocks</button>
              </div>
            )}
            {rows.map((o) => (
              <details
                key={o.id + "-" + o.source}
                className={hover === o.id ? "linked" : ""}
                onMouseEnter={() => highlight(o.id)}
                onMouseLeave={() => highlight(0)}
                onFocus={() => highlight(o.id)}
                onBlur={() => highlight(0)}
              >
                <summary>
                  <i style={{ background: palette[o.area] }}>{o.id}</i>
                  <span>
                    {o.section} · Row {o.row}
                    <small>
                      {o.name} · Up to {o.capacity} seats
                    </small>
                  </span>
                  <b>
                    {money(o.unit)}
                    <small>each</small>
                  </b>
                  <ChevronDown size={16} />
                </summary>
                <div className="offerExtra">
                  {o.delivery} ·{" "}
                  {o.together ? "Seats together" : "Seats may be split"}
                  <br />
                  {qty} × {money(o.unit)} ={" "}
                  <strong>{money(o.unit * qty)} before fees</strong>
                  <button
                    onClick={() => {
                      select(selected ? 0 : o.id);
                      highlight(0);
                    }}
                  >
                    {selected ? "Show all blocks" : "Compare block " + o.id} →
                  </button>
                </div>
              </details>
            ))}
          </div>
        </div>
        <div className="venueSide">
          <VenuePlan
            event={event}
            blocks={blocks}
            prices={prices}
            selected={selected}
            hover={hover}
            highlight={highlight}
            select={select}
          />
          <div className="zoneKey">
            {names.map((n, i) => (
              <button
                key={n}
                aria-pressed={area === i + 1}
                onClick={() => zone(area === i + 1 ? 0 : i + 1)}
              >
                <i style={{ background: palette[i] }} />
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
