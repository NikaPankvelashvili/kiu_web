"use client";

import { createContext, useContext, ReactNode } from "react";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  status: 'ongoing' | 'completed' | 'upcoming';
  technologies: string[];
  teamSize: number;
  duration: string;
}
interface ProjectsContextType {
  projectsData: Project[];
}

const projectsData: Project[] = [
  {
    id: "1",
    title: "AI-Powered Student Analytics Platform",
    description: "This intelligent system analyzes student performance patterns and provides personalized learning recommendations using machine learning algorithms. It's designed to enhance academic performance by identifying areas where students might need additional support or advanced challenges. The platform leverages sophisticated machine learning models trained on historical student data to predict future academic trends and suggest interventions proactively. It includes a user-friendly dashboard for both students and educators, offering insights into progress, engagement, and learning styles. Integration with existing learning management systems ensures seamless data flow and a comprehensive view of student activity. The ultimate goal is to foster a more personalized and effective educational experience for every student at KIU, adapting to individual learning needs and paces. This project has shown promising results in initial pilot tests, demonstrating a significant improvement in student retention and academic success rates.",
    image: "/assets/1.jpg",
    category: "AI/ML",
    status: "ongoing",
    technologies: ["Python", "TensorFlow", "React", "Node.js", "MongoDB"],
    teamSize: 8,
    duration: "6 months"
  },
  {
    id: "2",
    title: "Students' Smart Campus Mobile App",
    description: "A comprehensive mobile application designed to empower students with access to campus services, track academic progress, and connect with peers seamlessly. This app aims to centralize all essential campus functionalities, from checking class schedules and grades to navigating campus maps and booking facilities like study rooms or sports courts. It also features robust social networking capabilities, allowing students to form study groups, join clubs, and stay updated on campus events and announcements. Push notifications ensure students never miss important deadlines or critical university communications. The development emphasizes a superior user experience, with a clean interface and intuitive navigation, making daily campus life at KIU more efficient and connected. The app has received excellent feedback from beta users, praising its intuitive design and comprehensive features.",
    image: "/assets/2.jpg",
    category: "Mobile",
    status: "completed",
    technologies: ["React Native", "Firebase", "TypeScript", "Redux"],
    teamSize: 5,
    duration: "4 months"
  },
  {
    id: "3",
    title: "Blockchain-Based Certificate Verification",
    description: "This project introduces a decentralized system for secure and tamper-proof verification of academic certificates using cutting-edge blockchain technology. Addressing the critical need for verifiable academic credentials in a digital age, this innovation ensures that each certificate issued by KIU is immutable and verifiable globally. By recording certificate metadata on a public or private blockchain, accessible via a unique cryptographic hash, the system enhances transparency and builds trust, effectively preventing fraud. This not only boosts the credibility of KIU's graduates but also provides them with a secure, digital asset that can be instantly authenticated by employers and other educational institutions worldwide. The project also explores the implementation of smart contracts for automated issuance and transfer processes, further streamlining administrative tasks.",
    image: "/assets/3.jpg",
    category: "Research",
    status: "ongoing",
    technologies: ["Solidity", "Ethereum", "Web3.js", "React"],
    teamSize: 6,
    duration: "8 months"
  },
  {
    id: "4",
    title: "Virtual Reality Learning Environment",
    description: "An immersive Virtual Reality (VR) platform designed to offer interactive learning experiences across various academic subjects through advanced 3D simulations. This project seeks to revolutionize traditional education by creating engaging and hands-on virtual environments where students can explore complex concepts in a dynamic way. Imagine conducting virtual lab experiments, dissecting anatomical models without the need for physical specimens, or journeying through historical landmarks from the comfort of a classroom. The platform supports a wide range of subjects, from biology and chemistry to engineering and arts, and facilitates collaborative learning in shared virtual spaces. It aims to significantly improve comprehension, retention, and overall engagement, especially for abstract or difficult-to-visualize topics, making learning at KIU more dynamic and memorable. Initial prototypes have been met with enthusiasm from students.",
    image: "/assets/4.jpg",
    category: "Development",
    status: "upcoming",
    technologies: ["Unity", "C#", "Oculus SDK", "Blender"],
    teamSize: 7,
    duration: "12 months"
  },
  {
    id: "5",
    title: "Internet of Things Campus Monitoring System",
    description: "A sophisticated network of interconnected sensors and devices engineered to monitor campus infrastructure, energy usage, and environmental conditions in real-time. This ambitious IoT project is designed to transform KIU into a truly 'smart campus', optimizing resource management and significantly enhancing student comfort and safety across the university grounds. Strategically placed sensors continuously collect vital data on temperature, humidity, air quality, lighting levels, and occupancy in various buildings and areas. This real-time data is then meticulously analyzed to automatically adjust building systems, proactively identify maintenance needs, and provide granular insights into energy consumption patterns. The system makes a substantial contribution to KIU's sustainability efforts and ensures a safer, more efficient, and more comfortable living and learning environment for the entire university community. Data from the first phase of deployment indicates significant energy savings.",
    image: "/assets/5.jpg",
    category: "Research",
    status: "completed",
    technologies: ["Arduino", "Raspberry Pi", "Python", "MQTT", "Grafana"],
    teamSize: 4,
    duration: "5 months"
  },
  {
    id: "6",
    title: "E-Learning Platform with Live Streaming",
    description: "A cutting-edge web platform specifically developed to enable seamless live streaming of lectures, facilitate interactive quizzes, and support robust collaborative learning features. This comprehensive e-learning solution aims to significantly extend KIU's educational reach, providing flexible and accessible learning opportunities for all students, regardless of their location. It integrates high-definition live video conferencing for lectures, real-time chat functionalities for instant student-teacher interaction, and interactive polling for immediate feedback and engagement. Students can effortlessly access recorded sessions, participate in dynamic online discussions, and collaborate on group projects through integrated tools. The platform is engineered to be highly scalable and robust, capable of supporting a large number of concurrent users while ensuring a consistently high-quality online learning experience. This project is paramount for supporting modern hybrid learning models and robust remote education initiatives at KIU. It has already hosted several successful virtual conferences.",
    image: "/assets/6.jpg",
    category: "Web",
    status: "ongoing",
    technologies: ["Next.js", "WebRTC", "Socket.io", "PostgreSQL", "AWS"],
    teamSize: 10,
    duration: "9 months"
  },
  {
    id: "7",
    title: "Automated Code Review Assistant",
    description: "An advanced AI-powered tool specifically designed to analyze code quality, suggest intelligent improvements, and provide automated, constructive feedback for programming assignments. This assistant is developed to significantly help computer science students at KIU enhance their coding skills by offering instant and actionable insights on their submissions. It meticulously identifies common programming errors, ensures strict adherence to established coding standards, flags potential bugs, and pinpoints areas for code optimization, effectively mimicking a human code reviewer. This not only dramatically speeds up the grading process for instructors but also provides students with continuous learning opportunities, empowering them to iterate and refine their code more effectively. The tool's primary goal is to foster superior programming practices and cultivate a deeper understanding of fundamental software engineering principles among KIU's student body. Early trials show a marked improvement in student code quality.",
    image: "/assets/7.jpg",
    category: "AI/ML",
    status: "completed",
    technologies: ["Python", "OpenAI GPT", "GitHub API", "FastAPI"],
    teamSize: 3,
    duration: "3 months"
  },
  {
    id: "8",
    title: "Smart Parking Management System",
    description: "This project introduces an innovative computer vision-based system that intelligently monitors parking spaces and efficiently guides drivers to available spots using seamless mobile app integration. This solution directly addresses pervasive parking challenges on campus, aiming to significantly reduce congestion and save valuable time for both students and staff. Cameras equipped with sophisticated computer vision algorithms accurately detect vacant parking spots in real-time. This critical information is then instantly relayed to a user-friendly mobile application, enabling users to view available parking options and navigate directly to them. The system can also incorporate advanced features such as reservation booking and analytical tools to optimize parking usage patterns and improve campus infrastructure. It stands as a prime example of applying cutting-edge technology to solve practical, everyday problems at KIU, enhancing convenience and efficiency. The mobile app has been lauded for its accuracy and user-friendliness.",
    image: "/assets/8.jpg",
    category: "Development",
    status: "ongoing",
    technologies: ["OpenCV", "React Native", "Node.js", "TensorFlow"],
    teamSize: 6,
    duration: "7 months"
  }
];

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  return (
    <ProjectsContext.Provider value={{ projectsData }}>
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectsProvider');
  }
  return context;
}