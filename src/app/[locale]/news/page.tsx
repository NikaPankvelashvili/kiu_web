"use client";

import FeaturedNewsCard from "@/components/cards/FeaturedNewsCard"
import { useNews } from "../context/NewsContext";

export default function NewsPage() {

  const newsData = useNews();

  return (
    <div className="bg-white">
      {/* Hero Row */}
      <div className="grid grid-cols-12">
        <div className="col-span-6">
          <img src="/assets/2.jpg" alt="hero" className="w-full h-[320px] object-cover" />
        </div>
        <div className="col-span-6 bg-gray-800 text-white p-16 flex flex-col justify-center">
          <h1 className="text-3xl font-extrabold leading-snug">Living better with algorithms</h1>
          <p className="mt-3 text-[15px] max-w-[520px]">
            Graduate student Sarah Cen explores the interplay between humans and artificial
            intelligence systems, to help build accountability and trust.
          </p>
        </div>
      </div>

      {/* Content Row */}
      <div className="grid grid-cols-12 gap-16 px-6 py-8">
        {/* Left Column */}
        <div className="col-span-5">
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
        <div className="col-span-6">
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
    </div>
  );
}