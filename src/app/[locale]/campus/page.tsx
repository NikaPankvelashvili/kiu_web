import CampusCard from "@/components/cards/CampusCard";
import Banner from "@/components/shared/Banner";

export default function CampusPage() {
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
      
      {/* Enhanced Introduction Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Welcome to KIU Campus</h2>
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
                <div className="absolute inset-0 bg-blue-900/20 rounded-lg group-hover:bg-blue-900/10 transition-colors duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold drop-shadow-lg">Modern Sports Facilities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Separator */}
      <div className="relative my-16">
        <div className="border-t border-blue-200 absolute left-0 right-0"></div>
      </div>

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

      {/* Enhanced Separator */}
      <div className="relative my-16">
        <div className="border-t border-blue-200 absolute left-0 right-0"></div>
      </div>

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

      {/* Enhanced Separator */}
      <div className="relative my-16">
        <div className="border-t border-blue-200 absolute left-0 right-0"></div>
      </div>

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

      {/* Enhanced Separator */}
      <div className="relative my-16">
        <div className="border-t border-blue-200 absolute left-0 right-0"></div>
      </div>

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

      {/* Enhanced Separator */}
      <div className="relative my-16">
        <div className="border-t border-blue-200 absolute left-0 right-0"></div>
      </div>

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

      {/* Enhanced Separator */}
      <div className="relative my-16">
        <div className="border-t border-blue-200 absolute left-0 right-0"></div>
      </div>

      {/* Enhanced Video Tour Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-16 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center mb-6">
              <h1 className="text-4xl font-bold text-blue-900">Virtual Campus Tour</h1>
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
    </div>
  );
}
