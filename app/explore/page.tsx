import { Discovery } from "@/components/explore/Discovery";
export const metadata = { title: "All events | SeatsIQ" };
export default function Page() {
  return <Discovery path="/explore" />;
}
export const revalidate = 3600;
