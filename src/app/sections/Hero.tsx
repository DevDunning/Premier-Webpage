"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [1, 2, 3, 4, 5, 8, 10, 11];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!motionPreference.matches && !document.hidden) {
        setCurrent((previous) => (previous + 1) % slides.length);
      }
    }, 6000);

    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className="bg-stone-100">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-6 py-9 sm:px-10 sm:py-16 lg:py-24">
          <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-950 sm:text-5xl">
            Furniture &amp; Mattresses in West Tennessee
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-700 sm:text-lg">
            Try a recliner, compare mattresses, or see a dining set in person at
            our McKenzie or Union City showroom.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#categories" className="rounded-lg bg-red-700 px-5 py-3 font-semibold text-white hover:bg-red-800">
              Browse Furniture
            </a>
            <a href="#contact" className="rounded-lg border border-stone-400 px-5 py-3 font-semibold text-gray-950 hover:bg-white">
              Find a Showroom
            </a>
          </div>
        </div>
        <div className="relative aspect-[3/2] lg:aspect-auto">
          {slides.map((slide, index) => (
            <Image
              key={slide}
              src={`/images/store${slide}.webp`}
              alt=""
              fill
              preload={index === 0}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${index === current ? "opacity-100" : "opacity-0"}`}
              style={{ display: index === current || index === (current + 1) % slides.length || index === (current + slides.length - 1) % slides.length ? undefined : "none" }}
            />
          ))}
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="absolute bottom-4 right-4 min-h-11 rounded-lg bg-black/75 px-4 text-sm font-semibold text-white hover:bg-black motion-reduce:hidden"
          >
            {playing ? "Pause slideshow" : "Play slideshow"}
          </button>
        </div>
      </div>
    </section>
  );
}
