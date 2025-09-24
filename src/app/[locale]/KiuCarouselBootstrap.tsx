"use client";

import React from 'react';


interface SlideContent {
  id: number;
  imageSrc: string;
  title: string;
  description: string;
}

const slides: SlideContent[] = [
  {
    id: 1,
    imageSrc: '/city.jpg', // put the image in public.
    title: 'Welcome to Kiu Web',
    description: 'Discover amazing features and services.',
  },
  {
    id: 2,
    imageSrc: '/city.jpg',
    title: 'Our Solutions',
    description: 'Tailored to meet your needs.',
  },
  {
    id: 3,
    imageSrc: '/city.jpg',
    title: 'Connect with Us',
    description: 'Be part of something great.',
  },
];

export function KiuCarouselBootstrap() {

}