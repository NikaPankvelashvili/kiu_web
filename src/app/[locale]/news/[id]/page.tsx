"use client";

import { useParams } from "next/navigation";
import { useNews } from "../../context/NewsContext";

export default function NewsDetail() {
  const { newsData } = useNews();
  const { id } = useParams();
  const newsItem = newsData.find((item) => item.id === id);

  return (
    <div className="bg-white min-h-screen">
      {newsItem ? (
        <div className="container mx-auto px-4 py-8 max-w-4xl text-gray-800 leading-relaxed font-sans">
          <h2 className="text-3xl font-bold text-kiuMainDark mb-6">
            {newsItem.title}
          </h2>

          <img
            src={newsItem.img}
            alt={newsItem.title}
            className="float-left mr-6 mb-4 w-full md:w-96 h-auto object-cover rounded-lg shadow-md"
          />

          <p className="text-lg text-gray-700 mb-4">
            Read the full story about "{newsItem.title}", an important event recently highlighted by Kutaisi International University.
          </p>

          <p className="text-lg text-gray-700 mb-4">
            {newsItem.excerpt}
          </p>

          <p className="text-lg text-gray-700 mb-4">
            Further details indicate the significant impact of this news. {newsItem.excerpt}
          </p>

          <div className="clear-both"></div>
        </div>
      ) : (
        <p className="text-center text-gray-600 text-lg py-10">News item not found</p>
      )}
    </div>
  );
}