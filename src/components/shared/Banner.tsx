"use client";
import React from "react";
import Image from "next/image";

interface BannerProps {
  imageSrc: string;
  title?: string;
  subtitle?: string;
}

const Banner: React.FC<BannerProps> = ({ imageSrc, title, subtitle }) => {
  return (
    <div className="relative w-full h-[300px] md:h-[300px] lg:h-[350px] overflow-hidden shadow-lg">
      <Image
        src={imageSrc}
        alt={title || "Banner Image"}
        fill
        className="object-cover brightness-75 blur-[1px] shadow-2xl"
        priority
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 flex items-center sm:justify-start sm:ml-30 justify-center">
        <div className="text-center sm:text-left">
          <h1 className="text-white text-4xl font-bold drop-shadow-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white text-xl mt-2 drop-shadow-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Banner;