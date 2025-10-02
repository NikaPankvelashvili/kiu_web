"use client";

import { createContext, useContext, ReactNode } from "react";

export interface NewsItem {
  id: string;
  title: string;
  img: string;
  excerpt: string;
}

const newsData: NewsItem[] = [
  {
    id: "1",
    title: "On the road to cleaner, greener, and faster driving",
    img: "/assets/9.jpg",
    excerpt: "Researchers use artificial intelligence to help autonomous vehicles avoid idling at red lights.",
  },
  {
    id: "2",
    title: "MIT Sloan students learn about civil rights history with a tour of the Deep South",
    img: "/assets/10.jpg",
    excerpt: "Independent study provides an opportunity to enhance understanding, share learnings with the MIT community.",
  },
  {
    id: "3",
    title: "Energy storage important to creating affordable, reliable, deeply decarbonized electricity systems",
    img: "/assets/9.jpg",
    excerpt: "MIT Energy Initiative report supports energy storage paired with renewable energy to achieve clean energy grids.",
  },
  {
    id: "4",
    title: "Energy storage important to creating affordable, reliable, deeply decarbonized electricity systems",
    img: "/assets/10.jpg",
    excerpt: "MIT Energy Initiative report supports energy storage paired with renewable energy to achieve clean energy grids.",
  },
  {
    id: "5",
    title: "Solar-powered desalination device wins MIT $100K competition",
    img: "/assets/9.jpg",
    excerpt: "Nona Desalination is developing a compact water-desalination device that requires less electricity than a cell phone charger.",
  },
  {
    id: "6",
    title: "Energy initiative report explores storage pairing with renewables",
    img: "/assets/10.jpg",
    excerpt: "New study outlines how storage can accelerate transition to clean energy across grids.",
  },
];

const NewsContext = createContext<NewsItem[]>([]);

export function NewsProvider({ children }: { children: ReactNode }) {
  return (
    <NewsContext.Provider value={newsData}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  return useContext(NewsContext);
}
