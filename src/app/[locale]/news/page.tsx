"use client";

import FeaturedNewsCard from "@/components/cards/FeaturedNewsCard"
import { useNews } from "../context/NewsContext";

export default function NewsPage() {

  const { newsData } = useNews();

  return (
    <div className="bg-white">
      {/* Hero Row */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6">
          <img src="/assets/2.jpg" alt="hero" className="w-full h-[320px] object-cover" />
        </div>
        <div className="md:col-span-6 bg-kiuMainDark text-white p-8 md:p-16 flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-extrabold leading-snug">Living better with algorithms</h1>
          <p className="mt-3 text-sm md:text-[15px] max-w-[520px]">
            Graduate student Sarah Cen explores the interplay between humans and artificial
            intelligence systems, to help build accountability and trust.
          </p>
        </div>
      </div>

      {/* Content Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 px-4 md:px-6 py-8">
        {/* Left Column */}
        <div className="md:col-span-5">
          {newsData.slice(0, 3).map((news) => (
            <FeaturedNewsCard
              key={news.id}
              id={news.id}
              title={news.title}
              img={news.img}
              excerpt={news.excerpt}
            />
          ))}
        </div>

        {/* Right Column */}
        <div className="md:col-span-6">
          {newsData.slice(3).map((news) => (
            <FeaturedNewsCard
              key={news.id}
              id={news.id}
              title={news.title}
              img={news.img}
              excerpt={news.excerpt}
            />
          ))}
        </div>
      </div>

      {/* NEWS AND RESEARCH Section */}
      <div className="py-12 px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
          <h1 className="text-xl md:text-2xl font-bold text-kiuMainDark text-center md:text-left">
            VIEW RECENT VIDEOS
          </h1>
          <a
            href="https://www.youtube.com/@KutaisiInternationalUniversity"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className="
                bg-kiuMainDark
                text-white 
                font-semibold 
                px-6 py-2 md:px-10 md:py-3 
                text-sm md:text-base
                shadow-lg shadow-blue-700/50 
                hover:shadow-xl hover:shadow-kiuMainDark/70 
                transition 
                duration-300 
                cursor-pointer
                w-full md:w-auto
              "
            >
              View all Videos
            </button>
          </a>
        </div>


        {/* News Cards Carousel */}
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          {/* Card 1 */}
          <a
            href="https://www.youtube.com/watch?v=SpxqJrrw7uo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 group"
          >
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="/assets/1.jpg"
                alt="Child development study"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-medium text-gray-900 group-hover:underline transition duration-300">
                  Universities launch first new UK-wide study of child development in a generation
                </h3>
              </div>
            </div>
          </a>

          {/* Card 2 */}
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 group"
          >
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="/assets/2.jpg"
                alt="Science festival"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-medium text-gray-900 group-hover:underline transition duration-300">
                  Back with a bang: Swansea Science Festival returns this October half-term
                </h3>
              </div>
            </div>
          </a>

          {/* Card 3 */}
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 group"
          >
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="/assets/3.jpg"
                alt="Menopause support research"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-medium text-gray-900 group-hover:underline transition duration-300">
                  New review highlights need for menopause support for autistic people
                </h3>
              </div>
            </div>
          </a>
        </div>


        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-4">
          {/* Left Arrow */}
          <button className=" rounded-md p-2 hover:bg-gray-300 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Pagination Dots */}
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-kiuMainDark rounded-full"></div>
            <div className="w-2 h-2 border border-kiuMainDark rounded-full"></div>
          </div>

          {/* Right Arrow */}
          <button className="rounded-md p-2 hover:bg-gray-300 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}