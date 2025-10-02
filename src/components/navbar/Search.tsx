"use client";

import { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";

export default function Search() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div className="hidden md:flex justify-between w-55 bg-gray-100 px-3 py-2 rounded">
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none text-sm text-gray-600 w-full"
        />
        <IoSearchSharp size={24}/>
      </div>

      <div className="md:hidden flex items-center">
        <button
          className="rounded"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <IoSearchSharp size={24}/>
        </button>

        <div
          className={`overflow-hidden transition-[max-width] duration-300 ease-in-out ml-2 ${
            isOpen ? "max-w-[200px]" : "max-w-0"
          }`}
        >
          <input
            type="text"
            placeholder="Search..."
            className="bg-gray-100 outline-none text-sm text-gray-600 px-1 py-1 rounded w-full"
          />
        </div>
      </div>
    </div>
  );
}
