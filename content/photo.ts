// The three hero originals are identical to stadium photos 1, 3 and 6.
const heroPhotos: Record<string, string> = {
  "/images/hero/football.jpg": "1",
  "/images/hero/crowd-tiers.jpg": "3",
  "/images/hero/stadium-wide.jpg": "6",
};
export function photo(src: string, width: 640 | 1600 = 640) {
  const id =
    heroPhotos[src] ??
    src.match(/^\/images\/matches\/stadium-([1-6])\.jpg$/)?.[1];
  return id ? "/images/optimized/stadium-" + id + "-" + width + ".webp" : src;
}
