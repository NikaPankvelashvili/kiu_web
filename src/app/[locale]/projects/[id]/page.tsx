'use client';

import { useParams } from 'next/navigation';
import { useProjects } from '../../context/ProjectsContext';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { projectsData } = useProjects();
  const project = projectsData.find((p) => p.id === id);

  return (
    <div className="bg-white min-h-screen">
      {project ? (
        <div className="container mx-auto px-4 py-8 max-w-4xl text-gray-800 leading-relaxed font-sans">
          <h2 className="text-3xl font-bold text-kiuMainDark mb-6">{project.title}</h2>
          <img
            src={project.image}
            alt={project.title}
            className="float-left mr-6 mb-4 w-full md:w-96 h-auto object-cover rounded-lg shadow-md"
          />

          <p className="text-lg text-gray-700 mb-4">
            Discover the groundbreaking project &quot;{project.title}&quot;, an innovative
            initiative in the <span className="font-semibold">{project.category}</span> domain at
            Kutaisi International University. This project is currently{' '}
            <span className="font-semibold">{project.status}</span>, reflecting the cutting-edge
            research and development efforts within our institution.
          </p>

          <div className="mb-6 text-gray-700">
            <h3 className="text-xl font-semibold text-kiuMainDark mt-6 mb-3">
              Key Project Information:
            </h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>
                <strong className="font-medium">Category:</strong> {project.category}
              </li>
              <li>
                <strong className="font-medium">Status:</strong>{' '}
                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
              </li>
              <li>
                <strong className="font-medium">Technologies Used:</strong>{' '}
                {project.technologies.join(', ')}
              </li>
              <li>
                <strong className="font-medium">Team Size:</strong> {project.teamSize} members
              </li>
              <li>
                <strong className="font-medium">Expected Duration:</strong> {project.duration}
              </li>
            </ul>
          </div>
          <p className="text-lg text-gray-700 mb-4">{project.description}</p>
          <p className="text-lg text-gray-700 mb-4">
            Further insights into this project highlight its potential impact and future
            developments within its field. The team is dedicated to pushing the boundaries of
            innovation and contributing significantly to both academic knowledge and practical
            applications. This commitment is central to KIU&apos;s mission of fostering
            groundbreaking research and applied solutions.
          </p>

          <div className="clear-both"></div>
        </div>
      ) : (
        <p className="text-center text-gray-600 text-lg py-10">Project not found</p>
      )}
    </div>
  );
}
