// Serve English bookmarks directly without a redirect back to the root.
export { default } from "../page";
export const revalidate = 3600;
export const metadata = { alternates: { canonical: "/" } };
