"use client";

import Link from 'next/link';
import { useParams } from 'next/navigation';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  technologies: string[];
  teamSize: number;
  duration: string;
}

export default function ProjectCard({
  id,
  title,
  description,
  image,
  category,
  status,
  technologies,
  teamSize,
  duration
}: ProjectCardProps) {

  const params = useParams();
  const locale = params.locale;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-kiuGreenLight text-white';
      case 'ongoing':
        return 'bg-kiuMainLight text-white';
      case 'upcoming':
        return 'bg-yellow-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'research':
        return 'border-l-4 border-kiuMainDark';
      case 'development':
        return 'border-l-4 border-kiuGreenLight';
      case 'ai/ml':
        return 'border-l-4 border-purple-500';
      case 'mobile':
        return 'border-l-4 border-blue-500';
      case 'web':
        return 'border-l-4 border-orange-500';
      default:
        return 'border-l-4 border-gray-400';
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(status)}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
            {category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 3 && (
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium">
              +{technologies.length - 3}
            </span>
          )}
        </div>

        {/* Project Info */}
        <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
            {teamSize} members
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {duration}
          </span>
        </div>

         {/* View Details Button */}
        <Link href={`/${locale}/projects/${id}`} passHref>
          <button className="w-full bg-kiuMainDark text-white py-2 px-4 rounded-lg hover:bg-kiuMainLight transition-colors duration-300 font-medium">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}