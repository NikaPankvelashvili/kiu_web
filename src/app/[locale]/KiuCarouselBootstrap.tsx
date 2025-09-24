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
    title: 'პირვერკურსელთა რეგისტრაცია დაიწყო',
    description: 'სარეგისტრაციო ანკეტის შევსება შესაძლებელი იქნება 19 სექტემბრის ჩათვლით',
  },
  {
    id: 2,
    imageSrc: '/city.jpg',
    title: 'ჩვენ გთავაზობთ საუკეთესო პირობებს ჩვენს უნივერსიტეტში',
    description: 'მოგეცემათ ულევი შესაძლებლობები რათა აიხდინოთ ყველა თქვენი ოცნებები.',
  },
  {
    id: 3,
    imageSrc: '/city.jpg',
    title: 'აირჩიე 197',
    description: 'მადლობა ყურადღებისთვის',
  },
];

export function KiuCarouselBootstrap() {

}