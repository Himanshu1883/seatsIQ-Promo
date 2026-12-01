import { SeatMap } from "./SeatMap";
import type { PlatformKey } from "@/content/landing";

function CompareMock() {
  const bars = [
    { label: "A", lo: 20, hi: 62 },
    { label: "B", lo: 28, hi: 70 },
    { label: "C", lo: 34, hi: 82 },
    { label: "D", lo: 40, hi: 76 },
    { label: "E", lo: 46, hi: 92 },
  ];
  return (
    <div className="flex h-full flex-col justify-end gap-3 px-6 pb-6 pt-8">
      {bars.map((b) => (
        <div key={b.label} className="flex items-center gap-3">
          <span className="w-4 text-[11px] font-bold text-white/50">{b.label}</span>
          <div className="relative h-3 flex-1 rounded-full bg-white/8">
            <div
              className="absolute inset-y-0 rounded-full bg-gradient-to-r from-down via-iq to-up"
              style={{ left: `${b.lo}%`, width: `${b.hi - b.lo}%` }}
            />
            <div className="absolute -top-1 h-5 w-0.5 rounded bg-white" style={{ left: `${(b.lo + b.hi) / 2}%` }} />
          </div>
        </div>
      ))}
      <p className="text-[11px] text-white/45">Lowest → highest by marketplace · median marked</p>
    </div>
  );
}

function MapsMock() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <SeatMap className="h-full max-h-[210px] w-auto" highlight={false} />
    </div>
  );
}

function EventsMock() {
  const sources = ["Marketplace A", "Marketplace B", "Marketplace C", "Marketplace D"];
  return (
    <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center gap-3 p-6">
      <div className="flex flex-col gap-2">
        {sources.map((s) => (
          <span key={s} className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/75">
            {s}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 40 120" className="h-28 w-10" aria-hidden>
        {[15, 45, 75, 105].map((y) => (
          <path key={y} d={`M0 ${y} C 24 ${y}, 16 60, 40 60`} fill="none" stroke="#f5b700" strokeOpacity="0.6" strokeWidth="1.5" />
        ))}
      </svg>
      <div className="rounded-2xl border border-iq/40 bg-iq/10 p-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-iq">Canonical event</p>
        <p className="mt-1 text-[13px] font-bold text-white">Arsenal vs Chelsea</p>
        <p className="tabular text-[11px] text-white/55">evt_epl_ars_che</p>
        <p className="mt-2 text-[11px] text-white/70">4 sources joined</p>
      </div>
    </div>
  );
}

function SignalsMock() {
  const pts = [62, 58, 60, 52, 54, 46, 48, 40, 36, 38, 30, 26];
  const d = pts.map((y, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * 280},${y}`).join(" ");
  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div className="grid grid-cols-3 gap-3">
        {[
          { k: "Listings", v: "1,284", d: "+8.6%" },
          { k: "Median", v: "£224", d: "+4.1%" },
          { k: "Sources", v: "9", d: "live" },
        ].map((s) => (
          <div key={s.k} className="rounded-xl bg-white/5 p-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">{s.k}</p>
            <p className="tabular mt-1 text-[16px] font-bold text-white">{s.v}</p>
            <p className="text-[10px] font-semibold text-down">{s.d}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 280 70" className="mt-3 h-16 w-full" aria-hidden>
        <path d={`${d} L280,70 L0,70 Z`} fill="url(#sig)" />
        <path d={d} fill="none" stroke="#f5b700" strokeWidth="2" />
        <defs>
          <linearGradient id="sig" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f5b700" stopOpacity="0.35" />
            <stop offset="1" stopColor="#f5b700" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function FeatureMock({ kind }: { kind: PlatformKey }) {
  switch (kind) {
    case "compare":
      return <CompareMock />;
    case "maps":
      return <MapsMock />;
    case "events":
      return <EventsMock />;
    case "signals":
      return <SignalsMock />;
  }
}
