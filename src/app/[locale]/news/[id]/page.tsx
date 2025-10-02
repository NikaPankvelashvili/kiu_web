"use client";

import { useParams } from "next/navigation";
import { useNews } from "../../context/NewsContext";

interface NewsDetailProps {
  params: { id: string };
}

export default function NewsDetail({ params }: NewsDetailProps) {

  const newsData = useNews();

  const { id } = useParams();

  const newsItem = newsData.find((item) => item.id === id);

  return (
    <div className="bg-white min-h-screen">
      {newsItem ? (
        <div className="p-8 mb-10">
          <h2 className="text-2xl font-bold">{newsItem.title}</h2>
          <p className="mt-4 mb-8">{newsItem.excerpt}</p>
          <img src={newsItem.img} alt={newsItem.title} className="h-150 w-auto" />
          <p className="mt-4 mb-8">{newsItem.excerpt}</p>
        </div>
      ) : (
        <p>News item not found</p>
      )}
    </div>
  );
}