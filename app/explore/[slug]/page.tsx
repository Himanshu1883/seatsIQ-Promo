import { Discovery } from "@/components/explore/Discovery";
import { detailTitle } from "@/content/title";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const p = await params;
  return detailTitle("explore", p.slug);
}
export default async function Page({ params }: Props) {
  const p = await params;
  return <Discovery path={"/" + "explore" + "/" + p.slug} />;
}
