"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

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
    title: "პირვერკურსელთა რეგისტრაცია დაიწყო",
    description: "სარეგისტრაციო ანკეტის შევსება შესაძლებელი იქნება 19 სექტემბრის ჩათვლით",
  },
  {
    id: 2,
    imageSrc: "/hero.png",
    title: "ჩვენ გთავაზობთ საუკეთესო პირობებს ჩვენს უნივერსიტეტში",
    description: "მოგეცემათ ულევი შესაძლებლობები რათა აიხდინოთ ყველა თქვენი ოცნებები.",
  },
  {
    id: 3,
    imageSrc: "/city.jpg",
    title: "აირჩიე 197",
    description: "მადლობა ყურადღებისთვის",
  },
];

export function ImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = slides.length;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Function to start/restart the timer
  const resetTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 3000);
  };

  // Initialize auto-slide
  useEffect(() => {
    resetTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [slideCount]);

  const goToSlide = (idx: number) => {
    setActiveIndex(idx);
    resetTimer();
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
    resetTimer();
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
    resetTimer();
  };

  return (
    <div className="relative w-full h-[700px] sm:h-[550px] xs:h-[400px] mb-12 overflow-hidden">
      {/* Slides wrapper */}
      <div
        className="flex transition-transform duration-700 ease-in-out w-full h-full"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="relative w-full h-full flex-shrink-0"
          >
            <Image
              src={slide.imageSrc}
              alt={slide.title}
              fill
              priority
              className="object-cover w-full h-full"
              sizes="100vw"
            />
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 text-left p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <div className="max-w-[800px] mx-auto">
                <h3 className="text-4xl sm:text-3xl xs:text-2xl font-bold mb-2 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  {slide.title}
                </h3>
                <p className="text-xl sm:text-lg xs:text-base text-white/95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  {slide.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Indicators */}
      <div className="absolute bottom-5 right-5 flex items-center space-x-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Go to slide ${idx + 1}`}
            className={`w-3 h-3 rounded-full border border-white transition-colors duration-500 focus:outline-none ${
              activeIndex === idx ? "bg-white" : ""
            }`}
            onClick={() => goToSlide(idx)}
          />
        ))}
      </div>
      {/* Controls */}
      <button
        aria-label="Previous slide"
        className="absolute top-1/2 left-2 -translate-y-1/2 text-white rounded-full w-16 h-16 flex items-center justify-center z-20 hover:bg-black/70 transition"
        onClick={prevSlide}
      >
        <FiChevronLeft size={40} />
      </button>
      <button
        aria-label="Next slide"
        className="absolute top-1/2 right-2 -translate-y-1/2 text-white rounded-full w-16 h-16 flex items-center justify-center z-20 hover:bg-black/70 transition"
        onClick={nextSlide}
      >
        <FiChevronRight size={40} />
      </button>
    </div>
  );
}