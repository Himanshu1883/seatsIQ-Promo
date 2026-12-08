"use client";
import { useState, useRef, type PointerEvent } from "react";
import { Minus, Plus, RotateCcw, Maximize2, Minimize2 } from "lucide-react";
import { palette, type Block } from "@/content/blocks";
import type { Show } from "@/content/discovery";

function point(step: number, level: number) {
  const angle = (step * Math.PI) / 12 - Math.PI / 2;
  const x = Math.cos(angle),
    y = Math.sin(angle);
  const r = Math.pow(x ** 4 + y ** 4, -0.25);
  return [
    +(350 + x * r * (151 + level * 82)).toFixed(2),
    +(240 + y * r * (101 + level * 58)).toFixed(2),
  ];
}
const geometry = Array.from({ length: 48 }, (_, i) => {
  const l = i < 24 ? 0 : 1.04;
  const curve = Array.from({ length: 9 }, (_, j) => i + j / 8);
  return {
    points: [
      ...curve.map((n) => point(n, l + 0.96)),
      ...curve.reverse().map((n) => point(n, l)),
    ].join(" "),
    center: point(i + 0.5, l + 0.48),
  };
});
function Field({ event }: { event: Show }) {
  if (event.artist)
    return (
      <g>
        <rect x="232" y="166" width="236" height="148" rx="18" fill="#e8edf1" />
        <path d="M242 181H300V225H355V255H300V299H242Z" fill="#153646" />
        <text x="275" y="240" transform="rotate(-90 275 240)" fill="white">
          STAGE
        </text>
        <text x="407" y="240">
          FLOOR
        </text>
      </g>
    );
  if (event.competition === "formula-1")
    return (
      <g>
        <path
          d="M257 304Q206 302 260 245L326 177Q346 155 360 188L377 224Q382 239 400 224L440 190Q496 161 470 221L435 287Q430 304 402 304Z"
          fill="none"
          stroke="#365566"
          strokeWidth="14"
          strokeLinejoin="round"
        />
        <text x="349" y="272">
          CIRCUIT
        </text>
      </g>
    );
  const tennis = event.competition === "wimbledon",
    rugby = event.competition === "six-nations";
  return (
    <g>
      <rect x="226" y="166" width="248" height="148" rx="5" fill="#398e62" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect
          key={i}
          x={232 + i * 40}
          y="170"
          width="20"
          height="140"
          fill="#ffffff0d"
        />
      ))}
      <g fill="none" stroke="white" strokeWidth="1.7">
        <rect x="234" y="174" width="232" height="132" />
        <path d="M350 174V306" />
        {tennis ? (
          <path d="M234 188H466M234 292H466M286 188V292M414 188V292M286 240H414" />
        ) : rugby ? (
          <path d="M250 174V306M450 174V306M293 174V306M407 174V306M235 230H250M235 250H250M450 230H465M450 250H465" />
        ) : (
          <>
            <circle cx="350" cy="240" r="20" />
            <circle cx="350" cy="240" r="2" fill="white" />
            <path d="M234 200H272V280H234M466 200H428V280H466M234 223H247V257H234M466 223H453V257H466M272 226Q286 240 272 254M428 226Q414 240 428 254" />
          </>
        )}
      </g>
    </g>
  );
}
type Props = {
  event: Show;
  blocks: Block[];
  prices: Map<number, string>;
  selected: number;
  hover: number;
  highlight: (id: number) => void;
  select: (id: number) => void;
};
export function VenuePlan({
  event,
  blocks,
  prices,
  selected,
  hover,
  highlight,
  select,
}: Props) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState([0, 0]);
  const [wide, expand] = useState(false);
  const drag = useRef<number[] | null>(null);
  const moved = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = blocks.find((b) => b.id === (hover || selected));
  const limit = (v: number, max: number) => Math.max(-max, Math.min(max, v));
  function scale(n: number) {
    setZoom(Math.min(3, Math.max(1, n)));
    if (n <= 1) setPan([0, 0]);
  }
  function move(e: PointerEvent<SVGSVGElement>) {
    if (!drag.current || zoom === 1) return;
    const [x, y, px, py] = drag.current;
    const dx = e.clientX - x,
      dy = e.clientY - y;
    if (Math.hypot(dx, dy) < 4) return;
    moved.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const factor = 1 / (e.currentTarget.getScreenCTM()?.a || 1);
    setPan([
      limit(px + dx * factor, 350 * (zoom - 1)),
      limit(py + dy * factor, 240 * (zoom - 1)),
    ]);
  }
  const plan = (
    <div className="planInner">
      <div className="planTools">
        <strong>{current ? "Block " + current.id : "Select a block"}</strong>
        <button
          aria-label="Zoom out"
          disabled={zoom === 1}
          onClick={() => scale(zoom - 0.5)}
        >
          <Minus />
        </button>
        <button
          aria-label="Zoom in"
          disabled={zoom === 3}
          onClick={() => scale(zoom + 0.5)}
        >
          <Plus />
        </button>
        <button aria-label="Reset view" onClick={() => scale(1)}>
          <RotateCcw />
        </button>
        <button
          aria-label={wide ? "Close expanded map" : "Expand map"}
          onClick={() => {
            if (wide) dialog.current?.close();
            else {
              expand(true);
              dialog.current?.showModal();
            }
          }}
        >
          {wide ? <Minimize2 /> : <Maximize2 />}
        </button>
      </div>
      <div className="planHint">
        {current
          ? current.section +
            " · " +
            (prices.has(current.id)
              ? "From " + prices.get(current.id) + " each"
              : "No matching offers")
          : zoom > 1
            ? "Drag to move · Select a numbered block"
            : "Choose a numbered block to compare its offers"}
      </div>
      <svg
        viewBox="0 0 700 480"
        className="venueDrawing"
        aria-label="Illustrative interactive seating plan"
        style={{
          touchAction: zoom > 1 ? "none" : "pan-y",
          cursor: zoom > 1 ? "grab" : "default",
        }}
        onPointerDown={(e) => {
          moved.current = false;
          drag.current = [e.clientX, e.clientY, ...pan];
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        onPointerMove={move}
        onPointerLeave={() => {
          highlight(0);
          drag.current = null;
        }}
      >
        <g
          transform={`translate(${350 + limit(pan[0], 350 * (zoom - 1))} ${240 + limit(pan[1], 240 * (zoom - 1))}) scale(${zoom}) translate(-350 -240)`}
        >
          <Field event={event} />
          {blocks.map((b, i) => {
            const { points, center } = geometry[i],
              enabled = prices.has(b.id),
              active = b.id === selected;
            function pick() {
              if (enabled) {
                select(active ? 0 : b.id);
                highlight(0);
                if (wide) dialog.current?.close();
              }
            }
            return (
              <g
                key={b.id}
                role="button"
                tabIndex={enabled ? 0 : -1}
                aria-pressed={active}
                aria-disabled={!enabled}
                aria-label={
                  "Block " +
                  b.id +
                  ", " +
                  b.section +
                  ", " +
                  (prices.get(b.id) ?? "unavailable")
                }
                onFocus={() => highlight(b.id)}
                onBlur={() => highlight(0)}
                onPointerEnter={() => highlight(b.id)}
                onPointerLeave={() => highlight(0)}
                onClick={() => {
                  if (!moved.current) pick();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pick();
                  }
                }}
              >
                <polygon
                  points={points}
                  fill={
                    active ? "#f5b700" : !enabled ? "#e5eaec" : palette[b.area]
                  }
                  stroke={active || hover === b.id ? "#102f3f" : "white"}
                  strokeWidth={active || hover === b.id ? 3 : 2}
                />
                <text
                  x={center[0]}
                  y={center[1]}
                  fill={enabled ? "#132f3b" : "#84929b"}
                >
                  {b.id}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <small>Illustrative layout · {zoom.toFixed(1)}× zoom</small>
    </div>
  );
  return (
    <div className="plan">
      {plan}
      <dialog
        aria-label="Expanded seating plan"
        ref={dialog}
        onClose={() => {
          expand(false);
          highlight(0);
        }}
      >
        {wide && plan}
      </dialog>
    </div>
  );
}
