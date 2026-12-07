import { categories } from "@/content/discovery";
import { Discovery } from "@/components/explore/Discovery";
type Props = {
  params: Promise<{ kind: string }>;
  searchParams: Promise<{ q?: string | string[]; category?: string }>;
};
export async function generateMetadata({ params }: Props) {
  const { kind } = await params;
  return { title: kind.charAt(0).toUpperCase() + kind.slice(1) + " | SeatsIQ" };
}
export default async function Page({ params, searchParams }: Props) {
  const { kind } = await params;
  const { q, category } = await searchParams;
  return (
    <Discovery
      path={"/" + kind}
      filter={
        kind === "search"
          ? categories.find((c) => c.slug === category)?.slug
          : undefined
      }
      query={typeof q === "string" ? q.trim().slice(0, 100) : ""}
    />
  );
}
