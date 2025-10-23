"use client";

import { useNews } from "@/app/[locale]/context/NewsContext";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FeaturedNewsCard from "../cards/FeaturedNewsCard";

export default function Pagination() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { newsData } = useNews();
  const itemsPerPage = 6;
  
  // Initialize page from URL or default to 1
  const pageParam = searchParams.get("page");
  const initialPage = pageParam ? parseInt(pageParam, 10) : 1;
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [urlInitialized, setUrlInitialized] = useState(!!pageParam);

  // Set initial URL on mount if not present
  useEffect(() => {
    if (!urlInitialized) {
      router.replace(`?page=1`, { scroll: false });
      setUrlInitialized(true);
    }
  }, [urlInitialized, router]);

  // Repeat cards to create 4 pages (24 items total)
  const repeatedNewsData = 
    newsData.length < 24
      ? Array(24).fill(null).map((_, i) => newsData[i % newsData.length])
      : newsData;

  const totalPages = Math.ceil(repeatedNewsData.length / itemsPerPage);

  // Sync URL with current page
  useEffect(() => {
    const pageParam = searchParams.get("page");
    const urlPage = pageParam ? parseInt(pageParam, 10) : 1;
    
    if (urlPage !== currentPage && urlPage >= 1 && urlPage <= totalPages) {
      setCurrentPage(urlPage);
    }
  }, [searchParams, totalPages]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      router.push(`?page=${page}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentNews = repeatedNewsData.slice(startIdx, startIdx + itemsPerPage);

  const mid = Math.ceil(currentNews.length / 2);
  const leftColumn = currentNews.slice(0, mid);
  const rightColumn = currentNews.slice(mid);

  return (
    <div className="flex flex-col items-center space-y-6 w-full">
      {/* --- Grid Layout --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 px-4 md:px-6 py-8 w-full">
        <div className="md:col-span-5 flex flex-col gap-4">
          {leftColumn.map((news) => (
            <FeaturedNewsCard
              key={news.id}
              id={news.id}
              title={news.title}
              img={news.img}
              excerpt={news.excerpt}
            />
          ))}
        </div>

        <div className="md:col-span-6 flex flex-col gap-4">
          {rightColumn.map((news) => (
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

      {/* --- Pagination Controls --- */}
      <nav className="flex items-center justify-center gap-3 pb-8 w-full">
        {/* Prev */}
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 text-sm font-medium text-kiuMainDark disabled:opacity-40 disabled:cursor-not-allowed hover:text-kiuMainDark/70 transition-colors"
        >
          Prev
        </button>

        {/* Page Numbers */}
        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-8 h-8 flex items-center justify-center text-sm font-medium border transition-all ${
                page === currentPage
                  ? "bg-kiuMainDark text-white border-kiuMainDark"
                  : "bg-white text-kiuMainDark border-gray-300 hover:border-kiuMainDark hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 text-sm font-medium text-kiuMainDark disabled:opacity-40 disabled:cursor-not-allowed hover:text-kiuMainDark/70 transition-colors"
        >
          Next
        </button>
      </nav>
    </div>
  );
}