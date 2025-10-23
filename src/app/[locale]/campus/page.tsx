'use client';
import React, { useState, useEffect } from 'react';
import CampusCard from "@/components/cards/CampusCard";
import Banner from "@/components/shared/Banner";
import { FaArrowUp } from 'react-icons/fa6';

type NavigationSection = {
  id: string;
  label: string;
};

const navigationSections: NavigationSection[] = [
  { id: 'introduction', label: 'Campus Overview' },
  { id: 'health-wellness', label: 'Health & Wellness' },
  { id: 'sports-athletics', label: 'Sports & Athletics' },
  { id: 'clubs-competitions', label: 'Clubs & Competitions' },
  { id: 'student-life', label: 'Student Life' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'virtual-tour', label: 'Virtual Campus Tour' },
];

export default function CampusPage() {
  const [activeSection, setActiveSection] = useState('introduction');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (let i = navigationSections.length - 1; i >= 0; i--) {
        const section = document.getElementById(navigationSections[i].id);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(navigationSections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="relative bg-white">
      {/* Hero Section */}
      <Banner 
        imageSrc="/assets/3.jpg" 
        title="CAMPUS" 
        subtitle="life at georgia's most innovative university"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus", current: true }
        ]}
        locale="en"
      />
      
      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="font-semibold text-kiuMainDark">
            {navigationSections.find(s => s.id === activeSection)?.label || 'Campus'}
          </span>
          <svg 
            className={`w-5 h-5 transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg">
            <div className="max-h-96 overflow-y-auto">
              {navigationSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-4 py-3 flex items-center space-x-3 transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-50 text-kiuMainDark border-l-4 border-kiuMainDark'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-medium">{section.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Sidebar Navigation - Desktop */}
          <aside className="hidden lg:block lg:col-span-3">
            <nav className="sticky top-24 space-y-1">
              <h3 className="text-lg font-bold text-kiuMainDark mb-4 px-3">
                Quick Navigation
              </h3>
              {navigationSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center space-x-3 transition-all duration-200 ${
                    activeSection === section.id
                      ? 'bg-kiuMainDark text-white shadow-md transform scale-105'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-sm font-medium">{section.label}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-20">
            {/* Enhanced Introduction Section */}
            <section id="introduction" className="scroll-mt-24">
              <div className="bg-gradient-to-b from-blue-50 to-white py-16">
                <div className="max-w-6xl mx-auto px-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                    <div className="lg:col-span-2">
                      <h2 className="text-3xl font-bold text-kiuMainDark mb-6">Welcome to KIU Campus</h2>
                      <p className="text-lg leading-relaxed text-gray-700 mb-6">
                        Kutaisi International University (KIU) currently offers the largest campus (university city within a city) 
                        in the South Caucasus. The KIU campus is located near the center of Kutaisi city. The campus is spread over 
                        160 hectares and is surrounded by a biodiverse area.
                      </p>
                      <p className="text-lg leading-relaxed text-gray-700 mb-6">
                        The campus is conveniently located and easily accessible. It is located 25 kilometers from Kutaisi International 
                        Airport and only three hours from Tbilisi. Kutaisi International Airport receives flights from various central 
                        cities in Europe and the world.
                      </p>
                      <p className="text-lg leading-relaxed text-gray-700">
                        KIU offers a technology-oriented educational ecosystem, comfortable and fully equipped living space. 
                        The university includes modern and state-of-the-art laboratories, cafeterias, libraries, shared workspaces, 
                        and infrastructure that are essential for high-quality teaching and research.
                      </p>
                    </div>
                    <div className="lg:col-span-1">
                      <div className="relative group">
                        <img 
                          src="/assets/stadium.jpg" 
                          alt="KIU Campus Stadium" 
                          className="w-full h-80 object-cover rounded-lg shadow-xl group-hover:shadow-2xl transition-shadow duration-300"
                        />
                        <div className="absolute inset-0 bg-kiuMainDark/20 rounded-lg group-hover:bg-kiuMainDark/10 transition-colors duration-300"></div>
                        <div className="absolute bottom-4 left-4 text-white">
                          <p className="text-sm font-semibold drop-shadow-lg">Modern Sports Facilities</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Enhanced Separator */}
            <div className="relative">
              <div className="border-t border-blue-200 absolute left-0 right-0"></div>
            </div>

            <section id="health-wellness" className="scroll-mt-24">
              <CampusCard
                title="Health & Wellness"
                description1="At KIU, we prioritize the health and well-being of our students.
                Our campus offers various resources, including counseling services, fitness facilities,
                and wellness programs designed to support student success."
                description2="We believe that a healthy mind and body are essential for academic success.
                Our comprehensive wellness approach ensures students thrive both academically and personally."
                list={[
                  "1. Counseling Services",
                  "2. Fitness Facilities",
                  "3. Wellness Programs",
                  "4. Health Education"
                ]}
                imageSrc1="/assets/6.jpg"
                imageDesc1="a. Health and wellness facilities at KIU campus"
                imageSrc2="/assets/3.jpg"
                imageDesc2="b. Campus environment and wellness programs"
              />  
            </section>

            {/* Enhanced Separator */}
            <div className="relative">
              <div className="border-t border-blue-200 absolute left-0 right-0"></div>
            </div>

            <section id="sports-athletics" className="scroll-mt-24">
              <CampusCard
                title="Sports & Athletics"
                description1="At KIU, we prioritize the health and well-being of our students.
                Our campus offers various resources, including counseling services, fitness facilities,
                and wellness programs designed to support student success."
                description2="We believe that a healthy mind and body are essential for academic success.
                Our comprehensive wellness approach ensures students thrive both academically and personally."
                list={[
                  "1. Counseling Services",
                  "2. Fitness Facilities",
                  "3. Wellness Programs",
                  "4. Health Education"
                ]}
                imageSrc1="/assets/4.jpg"
                imageDesc1="a. Health and wellness facilities at KIU campus"
                imageSrc2="/assets/2.jpg"
                imageDesc2="b. Campus environment and wellness programs"
              />  
            </section>

            {/* Enhanced Separator */}
            <div className="relative">
              <div className="border-t border-blue-200 absolute left-0 right-0"></div>
            </div>

            <section id="clubs-competitions" className="scroll-mt-24">
              <CampusCard
                title="Clubs & Competitions"
                description1="At KIU, we prioritize the health and well-being of our students.
                Our campus offers various resources, including counseling services, fitness facilities,
                and wellness programs designed to support student success."
                description2="We believe that a healthy mind and body are essential for academic success.
                Our comprehensive wellness approach ensures students thrive both academically and personally."
                list={[
                  "1. Counseling Services",
                  "2. Fitness Facilities",
                  "3. Wellness Programs",
                  "4. Health Education"
                ]}
                imageSrc1="/assets/2.jpg"
                imageDesc1="a. Health and wellness facilities at KIU campus"
                imageSrc2="/assets/1.jpg"
                imageDesc2="b. Campus environment and wellness programs"
              />  
            </section>

            {/* Enhanced Separator */}
            <div className="relative">
              <div className="border-t border-blue-200 absolute left-0 right-0"></div>
            </div>

            <section id="student-life" className="scroll-mt-24">
              <CampusCard
                title="Health & Wellness"
                description1="At KIU, we prioritize the health and well-being of our students.
                Our campus offers various resources, including counseling services, fitness facilities,
                and wellness programs designed to support student success."
                description2="We believe that a healthy mind and body are essential for academic success.
                Our comprehensive wellness approach ensures students thrive both academically and personally."
                list={[
                  "1. Counseling Services",
                  "2. Fitness Facilities",
                  "3. Wellness Programs",
                  "4. Health Education"
                ]}
                imageSrc1="/assets/6.jpg"
                imageDesc1="a. Health and wellness facilities at KIU campus"
                imageSrc2="/assets/3.jpg"
                imageDesc2="b. Campus environment and wellness programs"
              />  
            </section>

            {/* Enhanced Separator */}
            <div className="relative">
              <div className="border-t border-blue-200 absolute left-0 right-0"></div>
            </div>

            <section id="facilities" className="scroll-mt-24">
              <CampusCard
                title="Health & Wellness"
                description1="At KIU, we prioritize the health and well-being of our students.
                Our campus offers various resources, including counseling services, fitness facilities,
                and wellness programs designed to support student success."
                description2="We believe that a healthy mind and body are essential for academic success.
                Our comprehensive wellness approach ensures students thrive both academically and personally."
                list={[
                  "1. Counseling Services",
                  "2. Fitness Facilities",
                  "3. Wellness Programs",
                  "4. Health Education"
                ]}
                imageSrc1="/assets/6.jpg"
                imageDesc1="a. Health and wellness facilities at KIU campus"
                imageSrc2="/assets/3.jpg"
                imageDesc2="b. Campus environment and wellness programs"
              />  
            </section>

            {/* Enhanced Separator */}
            <div className="relative">
              <div className="border-t border-blue-200 absolute left-0 right-0"></div>
            </div>

            {/* Enhanced Video Tour Section */}
            <section id="virtual-tour" className="scroll-mt-24">
              <div className="bg-gradient-to-b from-blue-50 to-white py-16 relative">
                <div className="max-w-6xl mx-auto px-6">
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center mb-6">
                      <h1 className="text-4xl font-bold text-kiuMainDark">Virtual Campus Tour</h1>
                    </div>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                      Take a virtual journey through our beautiful campus and discover the modern facilities,
                      vibrant community, and exceptional learning environment that makes KIU a world-class university.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mb-16">
                <iframe
                  className="w-full max-w-xs sm:max-w-4xl h-48 md:h-128 rounded-lg shadow-lg"
                  src="https://www.youtube.com/embed/3TSlzCQJPGg"
                  title="KIU Campus Video Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-20 right-5.5 w-12 h-12 bg-kiuMainLight text-white rounded-full shadow-lg hover:bg-kiuMainDark transition-all duration-300 flex items-center justify-center z-50 hover:scale-110"
        aria-label="Scroll to top"
      >
        <FaArrowUp size={24} />
      </button>
    </div>
  );
}