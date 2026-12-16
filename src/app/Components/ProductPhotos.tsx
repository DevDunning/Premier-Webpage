"use client";

import ImagesComingSoon from "@/app/Components/ImagesComingSoon";
import Image from "next/image";
import { useRef, useState } from "react";

export default function ProductPhotos({ images: original, name, labels, sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" }: { images: string[]; labels?: string[]; name: string; sizes?: string }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const images = original.filter(src => !failed.includes(src));
  if (!images.length) return <div className="p-5"><ImagesComingSoon /></div>;
  const photo = images[selected] ?? images[0];
  function unavailable(src: string) {
    setFailed(current => current.includes(src) ? current : [...current, src]);
    setSelected(0);
  }
  const alt = labels?.[original.indexOf(photo)] ?? `${name}, view ${selected + 1} of ${images.length}`;
  const thumbnails = images.length > 1 && (
        <div role="group" aria-label={`Photo choices for ${name}`} className="flex gap-2 overflow-x-auto px-4 pt-3">
          {images.map((src, index) => (
            <button type="button" key={src} onClick={() => setSelected(index)} aria-label={`Show photo ${index + 1} of ${name}`} aria-pressed={index === selected} className={`relative h-11 w-14 shrink-0 overflow-hidden rounded-md border-2 bg-gray-50 focus-visible:outline-red-600 ${index === selected ? "border-gray-900" : "border-gray-200 hover:border-gray-500"}`}>
              <Image onError={() => unavailable(src)} src={src} alt="" fill sizes="56px" className="object-contain" />
            </button>
          ))}
        </div>
      );
  return (
    <div>
      <button type="button" aria-haspopup="dialog" onClick={() => { setExpanded(true); dialog.current?.showModal(); }} aria-label={`Enlarge ${name}, photo ${selected + 1}`} className="relative block w-full cursor-zoom-in aspect-[4/3] bg-gray-50 focus-visible:outline-red-600">
        <Image onError={() => unavailable(photo)} src={photo} alt={alt} fill sizes={sizes} className="object-contain" />
      </button>
      <dialog ref={dialog} aria-label={name + " photo gallery"} onClose={() => setExpanded(false)} onKeyDown={(event) => {
        if (images.length < 2) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          const step = event.key === "ArrowLeft" ? -1 : 1;
          setSelected(index => (index + step + images.length) % images.length);
        }
      }} className="fixed inset-0 m-auto w-[min(92vw,64rem)] max-h-[92dvh] max-w-none overflow-y-auto rounded-xl bg-white p-4 text-gray-950 shadow-xl backdrop:bg-black/75">
        {expanded && <>
          <div className="flex items-center justify-between gap-4">
            <p className="font-semibold">{name}</p>
            <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 rounded-lg border px-4 font-semibold">Close</button>
          </div>
          <div className="relative my-2 h-[45dvh] sm:h-[54dvh]">
            <Image onError={() => unavailable(photo)} src={photo} alt={alt} fill sizes="(max-width: 1100px) 92vw, 1024px" className="object-contain" />
          </div>
          {images.length > 1 && <div className="flex items-center justify-between gap-2">
            <button type="button" onClick={() => setSelected(i => (i + images.length - 1) % images.length)} className="min-h-11 rounded-lg border px-3 font-semibold">Previous</button>
            <span aria-live="polite" className="text-sm">{selected + 1} of {images.length}</span>
            <button type="button" onClick={() => setSelected(i => (i + 1) % images.length)} className="min-h-11 rounded-lg border px-3 font-semibold">Next</button>
          </div>}
          {thumbnails}
        </>}
      </dialog>

      {thumbnails}
    </div>
  );
}
