import { Discovery } from "@/components/explore/Discovery";
type Props = {
  params: Promise<{ kind: string }>;
};
export async function generateMetadata({ params }: Props) {
  const { kind } = await params;
  return { title: kind.charAt(0).toUpperCase() + kind.slice(1) + " | SeatsIQ" };
}
export default async function Page({ params }: Props) {
  return <Discovery path={"/" + (await params).kind} />;
}
