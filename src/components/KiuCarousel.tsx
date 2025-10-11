"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface SlideContent {
  id: number;
  imageSrc: string;
  title: string;
  description: string;
}

const slides: SlideContent[] = [
  {
    id: 1,
    imageSrc: "/city.jpg",
    title: "KIU",
    description: "ადგილი სადაც ცოდნა ქმნის მომავალს",
  },
  {
    id: 2,
    imageSrc: "/assets/2.jpg",
    title: "KIU",
    description: "ადგილი სადაც ცოდნა ქმნის მომავალს",
  },
  {
    id: 3,
    imageSrc: "/city.jpg",
    title: "KIU",
    description: "ადგილი სადაც ცოდნა ქმნის მომავალს",
  },
];

export default function KiuCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] mt-12 mb-12 overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
        >
          <Image
            src={slide.imageSrc}
            alt={slide.title}
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute top-1/2 left-5 -translate-y-1/2 bg-black/60 text-white p-6 rounded-lg max-w-md">
            <h3 className="text-xl font-bold">{slide.title}</h3>
            <p className="mt-2 text-sm">{slide.description}</p>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-5 right-5 flex gap-2 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full border transition-colors duration-500 ${
              current === idx
                ? "bg-white border-white"
                : "bg-white/50 border-white/70"
            }`}
          />
        ))}
      </div>

      {/* Controls */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
        }
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-30"
      >
        ‹
      </button>
      <button
        onClick={() =>
          setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
        }
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-30"
      >
        ›
      </button>
    </div>
  );
}
