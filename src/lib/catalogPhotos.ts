import photos from "@/data/catalogPhotos.json";

const paths: Record<string, string> = photos;
export function catalogPhotos(id: string) {
  return paths[id] ? [paths[id]] : [];
}
