"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [1, 2, 3, 4, 5, 8, 10, 11];
const control = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/50 bg-black/40 text-white transition-colors hover:bg-white hover:text-stone-950 focus-visible:outline-white";

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) {
        setCurrent(index => (index + 1) % slides.length);
      }
    }, 6500);
    return () => window.clearInterval(timer);
  }, [playing]);

  function step(direction: number) {
    setPlaying(false);
    setCurrent(index => (index + slides.length + direction) % slides.length);
  }

  return (
    <section aria-label="Premier Furniture showrooms" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-stone-950 text-white">
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {slides.map((slide, index) => (
          <Image key={slide} src={`/images/store${slide}.webp`} alt="" fill
            preload={index === 0} sizes="100vw"
            className={`object-cover object-[62%_62%] transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${index === current ? "opacity-100" : "opacity-0"}`}
            style={{ display: [current, (current + 1) % slides.length, (current + slides.length - 1) % slides.length].includes(index) ? undefined : "none" }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(18,14,11,.96)_0%,rgba(18,14,11,.77)_43%,rgba(18,14,11,.1)_91%)] md:bg-[linear-gradient(90deg,rgba(18,14,11,.9)_0%,rgba(18,14,11,.72)_32%,rgba(18,14,11,.08)_82%),linear-gradient(0deg,rgba(18,14,11,.48),transparent_35%)]" />
      <div className="mx-auto flex min-h-[clamp(32rem,76svh,40rem)] max-w-6xl flex-col justify-end px-5 pb-6 pt-32 sm:px-6 md:min-h-[clamp(31rem,65svh,43rem)] md:justify-center md:py-24">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.19em]">
          <span className="h-0.5 w-10 bg-red-500" />West Tennessee
        </p>
        <h1 className="mt-5 font-serif text-[clamp(2.8rem,13vw,4.75rem)] leading-[0.97] tracking-[-0.045em] md:text-[clamp(4.4rem,7vw,6.6rem)]">
          Furniture <span className="italic text-amber-100">&amp;</span><br />Mattresses
        </h1>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-stone-100 sm:text-lg">
          Come see us in McKenzie or Union City.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#categories" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-red-700 px-4 text-sm font-semibold hover:bg-red-800 focus-visible:outline-white sm:px-6 sm:text-base">
            Shop by room <ArrowRight aria-hidden="true" size={17} />
          </a>
          <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/75 bg-black/25 px-4 text-sm font-semibold hover:bg-white hover:text-black focus-visible:outline-white sm:px-6 sm:text-base">
            <MapPin aria-hidden="true" size={17} />Showrooms
          </a>
        </div>
        <div className="mt-8 flex items-center gap-2 md:absolute md:right-[max(1.5rem,calc((100vw-69rem)/2))] md:bottom-8 md:mt-0">
          <span className="mr-2 text-sm font-semibold tabular-nums drop-shadow-md" aria-live={playing ? "off" : "polite"}>
            <span className="sr-only">Showroom photo </span>0{current + 1} / 0{slides.length}
          </span>
          <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous showroom photo"><ChevronLeft size={20} /></button>
          <button type="button" className={control + " motion-reduce:hidden"} onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>
          <button type="button" className={control} onClick={() => step(1)} aria-label="Next showroom photo"><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
