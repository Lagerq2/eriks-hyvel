import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/foton/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);
export function photo(name: string, alt: string) {
  const match = Object.entries(files).find(
    ([path]) => path.split("/").pop()?.split(".")[0] === name,
  );
  return { name, alt, src: match?.[1].default };
}
export type Photo = ReturnType<typeof photo>;
