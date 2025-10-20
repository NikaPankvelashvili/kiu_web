"use client";

import { useState } from "react";
import ProjectCard from "@/components/cards/ProjectCard";
import Banner from "@/components/shared/Banner";

// Mock data for projects
const projectsData = [
  {
    id: "1",
    title: "AI-Powered Student Analytics Platform",
    description: "An intelligent system that analyzes student performance patterns and provides personalized learning recommendations using machine learning algorithms.",
    image: "/assets/1.jpg",
    category: "AI/ML",
    status: "ongoing" as const,
    technologies: ["Python", "TensorFlow", "React", "Node.js", "MongoDB"],
    teamSize: 8,
    duration: "6 months"
  },
  {
    id: "2", 
    title: "Students' Smart Campus Mobile App",
    description: "A comprehensive mobile application for students to access campus services, track academic progress, and connect with peers.",
    image: "/assets/2.jpg",
    category: "Mobile",
    status: "completed" as const,
    technologies: ["React Native", "Firebase", "TypeScript", "Redux"],
    teamSize: 5,
    duration: "4 months"
  },
  {
    id: "3",
    title: "Blockchain-Based Certificate Verification",
    description: "A decentralized system for secure and tamper-proof verification of academic certificates using blockchain technology.",
    image: "/assets/3.jpg",
    category: "Research",
    status: "ongoing" as const,
    technologies: ["Solidity", "Ethereum", "Web3.js", "React"],
    teamSize: 6,
    duration: "8 months"
  },
  {
    id: "4",
    title: "Virtual Reality Learning Environment",
    description: "An immersive VR platform for interactive learning experiences in various academic subjects with 3D simulations.",
    image: "/assets/4.jpg",
    category: "Development",
    status: "upcoming" as const,
    technologies: ["Unity", "C#", "Oculus SDK", "Blender"],
    teamSize: 7,
    duration: "12 months"
  },
  {
    id: "5",
    title: "Internet of Things Campus Monitoring System",
    description: "A network of sensors and devices to monitor campus infrastructure, energy usage, and environmental conditions in real-time.",
    image: "/assets/5.jpg",
    category: "Research",
    status: "completed" as const,
    technologies: ["Arduino", "Raspberry Pi", "Python", "MQTT", "Grafana"],
    teamSize: 4,
    duration: "5 months"
  },
  {
    id: "6",
    title: "E-Learning Platform with Live Streaming",
    description: "A modern web platform that enables live streaming of lectures, interactive quizzes, and collaborative learning features.",
    image: "/assets/6.jpg",
    category: "Web",
    status: "ongoing" as const,
    technologies: ["Next.js", "WebRTC", "Socket.io", "PostgreSQL", "AWS"],
    teamSize: 10,
    duration: "9 months"
  },
  {
    id: "7",
    title: "Automated Code Review Assistant",
    description: "An AI-powered tool that analyzes code quality, suggests improvements, and provides automated feedback for programming assignments.",
    image: "/assets/7.jpg",
    category: "AI/ML",
    status: "completed" as const,
    technologies: ["Python", "OpenAI GPT", "GitHub API", "FastAPI"],
    teamSize: 3,
    duration: "3 months"
  },
  {
    id: "8",
    title: "Smart Parking Management System",
    description: "A computer vision-based system that monitors parking spaces and guides drivers to available spots using mobile app integration.",
    image: "/assets/8.jpg",
    category: "Development",
    status: "ongoing" as const,
    technologies: ["OpenCV", "React Native", "Node.js", "TensorFlow"],
    teamSize: 6,
    duration: "7 months"
  }
];

const categories = ["All", "AI/ML", "Mobile", "Research", "Development", "Web"];
const statuses = ["All", "Completed", "Ongoing", "Upcoming"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredProjects = projectsData.filter(project => {
    const categoryMatch = selectedCategory === "All" || project.category === selectedCategory;
    const statusMatch = selectedStatus === "All" || 
      project.status === selectedStatus.toLowerCase();
    return categoryMatch && statusMatch;
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <Banner 
        imageSrc="/banner.png" 
        title="PROJECTS" 
        subtitle="explore innovative projects developed by our talented students and faculty"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", current: true }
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
                      ? "bg-kiuMainDark text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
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
                      ? "bg-kiuMainDark text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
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
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Projects Found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more projects.</p>
          </div>
        )}
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-kiuMainDark to-kiuMainLight py-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Have a Project Idea?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join our community of innovators and bring your ideas to life with KIU's resources and mentorship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-kiuMainDark px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
              Submit Project Proposal
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-kiuMainDark transition-colors duration-300">
              Join Existing Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}