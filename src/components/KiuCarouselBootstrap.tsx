"use client";

import React from 'react';
import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';
import styles from './KiuCarouselBootstrap.module.css';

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
    <div className={styles.carouselWrapper}>
         <Carousel interval={3000} controls={true} indicators={true}>
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
        <div style={{ position: 'relative', width: '100%',  height: '400px !important' }}>
          <Image src={slide.imageSrc} alt={slide.title} fill={true} style={{ objectFit: 'cover' }} priority={true}/>
        </div>
         <Carousel.Caption className={styles.carouselCaption}>
          <h3>{slide.title}</h3>
          <p>{slide.description}</p>
         </Carousel.Caption>
        </Carousel.Item>
      ))}
      </Carousel>
    </div>
  );
}