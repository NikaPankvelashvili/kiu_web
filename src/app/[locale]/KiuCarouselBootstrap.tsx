"use client";

import React from 'react';
import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';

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
    <div style={{ width: '100%', height: '400px', marginTop:'50px', marginBottom:'50px' , overflow: 'hidden', position: 'relative'}}>
         <Carousel interval={3000} controls={true} indicators={true}>
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
        <div key={slide.id} style={{ position: 'relative', width: '400px', height: '100%' }}>
          <Image src={slide.imageSrc} alt={slide.title} layout="fill" objectFit="cover" />
        </div>
         <Carousel.Caption
         style={{
              position: 'absolute',
              top: '50%',
              bottom: 'auto',
              left: '5%',
              right: 'auto',
              transform: 'translateY(-50%)',
              textAlign: 'center',
              maxWidth: '500px',
              padding: '20px',
              color: 'white'
            }}>
          <h3 style={{position: 'absolute', bottom: 20, left: 20, color: 'white',padding: '10px'}}>{slide.title}</h3>
          <p>{slide.description}</p>
         </Carousel.Caption>
        </Carousel.Item>
      ))}
      </Carousel>
    </div>
  );
}