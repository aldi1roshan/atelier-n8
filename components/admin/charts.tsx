"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { compactIDR, shortDate, type DayPoint } from "@/lib/admin/data";
import { cn, formatIDR, pluralize } from "@/lib/utils";

const HEIGHT = 264;
const PAD = { top: 14, right: 10, bottom: 30, left: 64 };

/** Rounds up to a tidy axis maximum that splits into four. */
function niceMax(value: number) {
  if (value <= 0) return 4_000_000;
  const step = value / 4;
  const power = Math.pow(10, Math.floor(Math.log10(step)));
  const nice = [1, 2, 2.5, 5, 10].find((n) => n * power >= step) ?? 10;
  return nice * power * 4;
}

/** Daily revenue as a line, over the period before it. */
export function RevenueChart({ points }: { points: DayPoint[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [table, setTable] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const max = niceMax(Math.max(...points.flatMap((p) => [p.revenue, p.previous])));
  const innerWidth = Math.max(0, width - PAD.left - PAD.right);
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (points.length - 1)) * innerWidth;
  const y = (v: number) => PAD.top + innerHeight * (1 - v / max);
  const path = (pick: (p: DayPoint) => number) =>
    points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(pick(p)).toFixed(1)}`).join("");

  const every = Math.ceil(points.length / Math.max(2, Math.min(7, Math.floor(innerWidth / 84))));
  const point = active === null ? null : points[active];

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const left = e.currentTarget.getBoundingClientRect().left;
    const ratio = (e.clientX - left - PAD.left) / innerWidth;
    setActive(Math.max(0, Math.min(points.length - 1, Math.round(ratio * (points.length - 1)))));
  };
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActive((i) => Math.max(0, Math.min(points.length - 1, (i ?? points.length - 1) + step)));
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-umber">
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-0.5 w-5 bg-ink" /> This period
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-0.5 w-5 bg-[#b39d86]" /> Period before
        </span>
        <button
          type="button"
          aria-pressed={table}
          onClick={() => setTable(!table)}
          className="link-hover ml-auto py-1"
        >
          {table ? "Show chart" : "Show table"}
        </button>
      </div>

      <div ref={frame} className="relative" style={{ minHeight: HEIGHT }}>
        {table ? (
          <div className="overflow-y-auto" style={{ height: HEIGHT }}>
            <table className="w-full text-sm tabular-nums">
              <thead className="sticky top-0 bg-paper text-umber">
                <tr>
                  {["Day", "Orders", "Revenue", "Period before"].map((h, i) => (
                    <th key={h} scope="col" className={cn("py-2 font-normal", i ? "text-right" : "text-left")}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {points.toReversed().map((p) => (
                  <tr key={p.date.toISOString()} className="border-t">
                    <td className="py-2">{shortDate(p.date)}</td>
                    <td className="py-2 text-right">{p.orders}</td>
                    <td className="py-2 text-right">{formatIDR(p.revenue)}</td>
                    <td className="py-2 text-right text-umber">{formatIDR(p.previous)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          width > 0 && (
            <>
              <svg
                width={width}
                height={HEIGHT}
                role="img"
                tabIndex={0}
                aria-label={`Daily revenue over ${points.length} days. Use the left and right arrow keys to read each day.`}
                onPointerMove={onMove}
                onPointerLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
                onKeyDown={onKey}
                className="block touch-pan-y"
              >
                {[0, 1, 2, 3, 4].map((i) => {
                  const value = (max / 4) * i;
                  return (
                    <g key={i}>
                      <line
                        x1={PAD.left}
                        x2={width - PAD.right}
                        y1={y(value)}
                        y2={y(value)}
                        className={i === 0 ? "stroke-taupe/60" : "stroke-line/70"}
                      />
                      <text x={PAD.left - 12} y={y(value) + 4} textAnchor="end" className="fill-umber text-[11px] tabular-nums">
                        {i === 0 ? "0" : compactIDR(value)}
                      </text>
                    </g>
                  );
                })}
                {points.map(
                  (p, i) =>
                    (points.length - 1 - i) % every === 0 && (
                      <text
                        key={i}
                        x={x(i)}
                        y={HEIGHT - 8}
                        textAnchor={i === points.length - 1 ? "end" : "middle"}
                        className="fill-umber text-[11px]"
                      >
                        {shortDate(p.date)}
                      </text>
                    ),
                )}
                <path d={path((p) => p.previous)} fill="none" stroke="#b39d86" strokeWidth="1.5" strokeLinejoin="round" />
                <path
                  d={`${path((p) => p.revenue)}L${x(points.length - 1)},${y(0)}L${x(0)},${y(0)}Z`}
                  className="fill-ink/[0.06]"
                />
                <path d={path((p) => p.revenue)} fill="none" className="stroke-ink" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                {point && active !== null && (
                  <g>
                    <line x1={x(active)} x2={x(active)} y1={PAD.top} y2={y(0)} className="stroke-ink/40" />
                    <circle cx={x(active)} cy={y(point.previous)} r="4.5" fill="#b39d86" stroke="white" strokeWidth="2" />
                    <circle cx={x(active)} cy={y(point.revenue)} r="5" className="fill-ink" stroke="white" strokeWidth="2" />
                  </g>
                )}
              </svg>
              {point && active !== null && (
                <div
                  role="status"
                  className="pointer-events-none absolute top-0 z-10 w-52 bg-ink px-4 py-3 text-sm text-ivory"
                  style={{ left: Math.max(0, Math.min(width - 208, x(active) + (x(active) > width / 2 ? -222 : 14))) }}
                >
                  <p className="text-beige">{shortDate(point.date)}</p>
                  <p className="mt-1 font-medium tabular-nums">{formatIDR(point.revenue)}</p>
                  <p className="text-beige">{pluralize(point.orders, "order")}</p>
                  <p className="mt-1.5 tabular-nums text-beige">{formatIDR(point.previous)} before</p>
                </div>
              )}
            </>
          )
        )}
      </div>
    </div>
  );
}

/** Horizontal bars for comparing a handful of named amounts. */
export function BarList({
  rows,
  format,
}: {
  rows: { label: string; amount: number; lead?: ReactNode; note?: string }[];
  format: (amount: number) => string;
}) {
  const max = Math.max(1, ...rows.map((r) => r.amount));
  const total = rows.reduce((sum, r) => sum + r.amount, 0) || 1;
  if (rows.length === 0) return <p className="text-umber">Nothing in this period yet.</p>;
  return (
    <ul className="space-y-4">
      {rows.map((row) => (
        <li key={row.label} className="group flex items-center gap-4">
          {row.lead}
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <span className="truncate">{row.label}</span>
              <span className="shrink-0 text-sm tabular-nums">{format(row.amount)}</span>
            </div>
            <div className="mt-1.5 h-1.5">
              <div
                className="h-full min-w-0.5 rounded-r-[3px] bg-ink transition-[width,background-color] duration-700 ease-atelier group-hover:bg-umber"
                style={{ width: `${(row.amount / max) * 100}%` }}
              />
            </div>
            <p className="mt-1 text-sm text-umber">
              {row.note ?? `${Math.round((row.amount / total) * 100)}%`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
