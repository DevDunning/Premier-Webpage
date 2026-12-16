import photos from "@/data/catalogPhotos.json";
import sources from "@/data/photoSources.json";

const paths: Record<string, string> = photos;
const reviewOnly = new Set(sources.filter(source => source.review).map(source => source.id));

export function catalogPhotos(id: string) {
  return paths[id] && !reviewOnly.has(id) ? [paths[id]] : [];
}
