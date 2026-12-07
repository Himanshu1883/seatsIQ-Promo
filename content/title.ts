import { feed } from "./feed";
import { directory } from "./discovery";
export async function detailTitle(kind: string, slug: string) {
  const shows = await feed();
  const name =
    kind === "event"
      ? shows.find((e) => e.slug === slug)?.title
      : Object.values(directory(shows))
          .flat()
          .find((t) => t.href === "/" + kind + "/" + slug)?.name;
  return { title: (name ?? "Events") + " | SeatsIQ" };
}
