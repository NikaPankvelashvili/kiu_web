'use client';

import { useState } from 'react';
import ProjectCard from '@/components/cards/ProjectCard';
import Banner from '@/components/shared/Banner';
import { useProjects } from '../context/ProjectsContext';
import { IoSearchSharp } from 'react-icons/io5';

const categories = ['All', 'AI/ML', 'Mobile', 'Research', 'Development', 'Web'];
const statuses = ['All', 'Completed', 'Ongoing', 'Upcoming'];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const { projectsData } = useProjects();

  const filteredProjects = projectsData.filter((project) => {
    const categoryMatch = selectedCategory === 'All' || project.category === selectedCategory;
    const statusMatch = selectedStatus === 'All' || project.status === selectedStatus.toLowerCase();
    return categoryMatch && statusMatch;
  });

  return (
    <div className="bg-white min-h-screen">
      <Banner
        imageSrc="/banner.png"
        title="PROJECTS"
        subtitle="explore innovative projects developed by our talented students and faculty"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Projects', current: true },
        ]}
        locale="en"
      />

      {/* Filter Section */}
      <div className="bg-gray-50 py-8 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex flex-wrap gap-4">
              <span className="text-gray-700 font-medium mt-1">Filter by Category:</span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    selectedCategory === category
                      ? 'bg-kiuMainDark text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <span className="text-gray-700 font-medium mt-1">Status:</span>
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    selectedStatus === status
                      ? 'bg-kiuMainDark text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              category={project.category}
              status={project.status}
              technologies={project.technologies}
              teamSize={project.teamSize}
              duration={project.duration}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <IoSearchSharp className="text-6xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Projects Found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more projects.</p>
          </div>
        )}
      </div>
    </div>
  );
}
