"use client";
import Image from "next/image";
import Link from "next/link";

export default function StudentSuccessCard({
    id,
    imageSrc,
    name,
    story
}: {
    id: string;
    imageSrc: string;
    name: string;
    story: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 gap-6 hover:shadow-xl transition-shadow duration-300">
      {/* Left: Circular Image */}
      <div className="relative w-40 h-40 flex-shrink-0">
        <div className="absolute inset-0 rounded-full p-[3px]">
          <div className="rounded-full overflow-hidden w-full h-full">
            <Image
              src={imageSrc}
              alt={name}
              width={160}
              height={160}
              className="rounded-full object-cover w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Right: Text Section */}
      <div className="flex flex-col text-center sm:text-left">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          {name}
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
          {story}
        </p>
        <Link href={`/students/${id}`} className="mt-4 self-center sm:self-start">
          <button className="bg-kiuMainDark text-white px-4 py-2 rounded-full hover:bg-kiuMainLight transition-colors duration-300">
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
}
