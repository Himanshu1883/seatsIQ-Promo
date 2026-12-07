import { teams } from "@/content/catalog";
const logos = new Map(teams.map((t) => [t.slug, t.logo]));
// Rugby artwork from the official Six Nations fixture list, served locally.
const nations = new Set([
  "England",
  "France",
  "Ireland",
  "Italy",
  "Scotland",
  "Wales",
]);
function rugbyLogo(name: string) {
  return nations.has(name)
    ? "/images/teams/rugby-" + name.toLowerCase() + ".svg"
    : undefined;
}
type Match = {
  home?: string;
  away?: string;
  competition?: string;
  title?: string;
};
export function MatchBadges({ event }: { event: Match }) {
  const rugby = event.competition === "six-nations";
  const sides = rugby ? event.title?.split(" vs ") : undefined;
  const home = sides ? rugbyLogo(sides[0]) : logos.get(event.home ?? "");
  const away = sides ? rugbyLogo(sides[1]) : logos.get(event.away ?? "");
  if (!home || !away) return null;
  return (
    <span className="matchBadges" aria-hidden="true">
      <img src={home} alt="" width="42" height="42" />
      <b>vs</b>
      <img src={away} alt="" width="42" height="42" />
    </span>
  );
}
