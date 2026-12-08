import type { Show } from "./discovery";
import { areas, multipliers } from "./profiles";

export const palette = ["#a2d5ee", "#8be0cc", "#f7cd88", "#c8b5ec"];
export const sources = [
  "Marketplace A",
  "Marketplace B",
  "Marketplace C",
  "Marketplace D",
];
export function blocksFor(event: Show) {
  const names = areas(event.competition, event.artist);
  const seed = [...event.slug].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const counts = [0, 0, 0, 0];
  return Array.from({ length: 48 }, (_, i) => {
    const outer = i >= 24,
      pos = i % 24;
    const corner = [3, 4, 7, 8, 15, 16, 19, 20].includes(pos);
    const end = pos % 12 >= 4 && pos % 12 <= 7;
    const area = event.artist
      ? outer
        ? 0
        : end
          ? 1
          : corner
            ? 2
            : 3
      : event.competition === "formula-1"
        ? outer
          ? 0
          : corner
            ? 1
            : end
              ? 2
              : 3
        : event.competition === "wimbledon"
          ? outer
            ? end
              ? 0
              : 1
            : end
              ? 2
              : 3
          : outer
            ? corner || end
              ? 0
              : 1
            : end || corner
              ? 2
              : 3;
    const index = counts[area]++;
    const id = (outer ? 201 : 101) + pos;
    const unit = Math.round((event.price ?? 0) * multipliers[area]) + index * 2;
    const offers = sources.map((name, s) => {
      const rank = (s + seed + area + index) % 4;
      return {
        name,
        source: s,
        id,
        area,
        section: names[area],
        price: Math.round(unit * [1, 1.14, 1.06, 1.21][rank]),
        row: 1 + ((seed + i * 3 + s) % 23),
        capacity: index === 0 ? 6 : 2 + ((i + s) % 5),
        together: index === 0 || (s + i) % 4 !== 0,
        delivery: (s + i) % 3 === 0 ? "Mobile transfer" : "E-ticket",
      };
    });
    return { id, area, section: names[area], offers };
  });
}
export type Block = ReturnType<typeof blocksFor>[number];
