"use client";

import { createContext, useContext, ReactNode } from "react";

export interface NewsItem {
  id: string;
  title: string;
  img: string;
  excerpt: string;
}

export interface Student {
  id: string;
  name: string;
  image: string;
  age: number;
  major: string;
  story: string;
}

interface NewsContextType {
  newsData: NewsItem[];
  studentData: Student[];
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

const studentData: Student[] = [
  {
    id: "1",
    name: "John Doe",
    image: "/assets/students/student1.jpg",
    age: 21,
    major: "Computer Science",
    story: "John's inspiring journey from a struggling high school student to a top computer science graduate showcases his determination and passion for technology."
  },
  {
    id: "2",
    name: "Jane Smith",
    image: "/assets/students/student2.jpg",
    age: 22,
    major: "Mathematics",
    story: "Jane's journey from a small town to excelling in mathematics at university is truly inspiring. She overcame numerous challenges and is now on track to graduate with honors."
  },
  {
    id: "3",
    name: "Alice Johnson",
    image: "/assets/students/student3.jpg",
    age: 23,
    major: "Physics",
    story: "Alice discovered her passion for physics during her first year at university. She has since been involved in groundbreaking research and is a role model for aspiring scientists."
  },
  { id: "4",
    name: "Bob Brown",
    image: "/assets/students/student4.jpg",
    age: 20,
    major: "Chemistry",
    story: "Bob's passion for chemistry was ignited in high school. He is now conducting research on sustainable energy solutions."
  },
];

const NewsContext = createContext<NewsContextType>({
  newsData: [],
  studentData: [],
});

export function NewsProvider({ children }: { children: ReactNode }) {
  return (
    <NewsContext.Provider value={{ newsData, studentData }}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  return useContext(NewsContext);
}
