import { ImageIcon } from "lucide-react";

export default function ImagesComingSoon() {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-1.5 text-xs font-medium text-stone-700">
      <ImageIcon aria-hidden="true" size={15} />
      Images coming soon
    </span>
  );
}
