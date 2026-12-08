import { categories } from "@/content/discovery";
import { Discovery } from "@/components/explore/Discovery";
export const metadata = { title: "All events | SeatsIQ" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string }>;
}) {
  const { q, category } = await searchParams;
  return (
    <Discovery
      path="/explore"
      filter={categories.find((c) => c.slug === category)?.slug}
      query={typeof q === "string" ? q.trim().slice(0, 100) : ""}
    />
  );
}
