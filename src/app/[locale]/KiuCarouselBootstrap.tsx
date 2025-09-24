"use client";

import React from 'react';
import Image from 'next/image';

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
 return (
    <div style={{ width: '800px', height: '400px', border: '1px dashed grey', margin: 'auto' }}>
      {slides.map((slide) => (
        <div key={slide.id} style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Image src={slide.imageSrc} alt={slide.title} layout="fill" objectFit="cover" />
          <h3 style={{position: 'absolute', bottom: 20, left: 20, color: 'white',padding: '10px'}}>{slide.title}</h3>
        </div>
      ))}
    </div>
  );
}