export interface Vacancy {
  id: string;
  slug: string; // Used for the URL path
  title: string;
  shortDescription: string;
  fullDescription: string;
  date: string; // Publication date
  bannerImageUrl: string; // Image for the detail page banner
  detailImageUrl: string;
  linkHref?: string;
}

export const allVacancies: Vacancy[] = [
  {
    id: "vacancy1",
    slug: "long-term-lecturer-computer-science",
    title: "KIU Invites Applications for Long-Term Lecturer in Computer Science",
    shortDescription: "Seeking a long-term lecturer for the Bachelor of Science program in Computer Science.",
    fullDescription: `Kutaisi International University (KIU) is seeking a long-term lecturer for its Bachelor of Science program in Computer Science, in particular but not exclusively in distributed systems or artificial intelligence. The position requires a PhD in Computer Science or a closely related field, a strong record of teaching and research, and a commitment to interdisciplinary collaboration. Responsibilities include teaching undergraduate courses, developing curriculum, conducting research, and participating in university service. We offer a competitive salary and benefits package in a dynamic and growing academic environment.`,
    date: "11/09/2024",
    bannerImageUrl: "/public/city.jpg",
    detailImageUrl: "/public/city.jpg",
  },
  {
    id: "vacancy2",
    slug: "academic-support-management-bachelor",
    title: "A Competition for the Academic Support Personnel of the Management Bachelor Program",
    shortDescription: "Competition for academic support in the Management Bachelor Program.",
    fullDescription: `Kutaisi International University announces a competition for academic support personnel for the Management Bachelor Program. The successful candidate will provide administrative and organizational support to faculty and students, assist with course materials, and help coordinate program activities. Requirements include a Bachelor’s degree in a relevant field, excellent communication skills, and experience in an academic setting.`,
    date: "10/25/2024",
    bannerImageUrl:  "/public/city.jpg",
    detailImageUrl: "/public/city.jpg",
  },
  {
    id: "vacancy3",
    slug: "associate-professor-undergraduate-mathematics",
    title: "KIU Invites Applications for the Position of Associate Professor in the Undergraduate Mathematics Educational Program",
    shortDescription: "Applications for Associate Professor in Undergraduate Mathematics.",
    fullDescription: `Kutaisi International University is seeking an Associate Professor for its Undergraduate Mathematics Educational Program. Candidates should hold a PhD in Mathematics or a related discipline, demonstrate a strong publication record, and have proven excellence in teaching at the university level. Responsibilities include teaching core and advanced mathematics courses, mentoring students, and contributing to the department's research profile.`,
    date: "10/10/2024",
    bannerImageUrl: "/public/city.jpg",
    detailImageUrl: "/public/city.jpg",
  },
  {
    id: "vacancy4",
    slug: "postdoctoral-researcher-biomedical-imaging-lab",
    title: "Postdoctoral Researcher - Head of Biomedical Imaging Laboratory (SMARTlab Biomedical Imaging)",
    shortDescription: "Lead the SMARTlab Biomedical Imaging Laboratory as a Postdoctoral Researcher.",
    fullDescription: `An exciting opportunity for a Postdoctoral Researcher to head the Biomedical Imaging Laboratory within SMARTlab at Kutaisi International University. The role involves overseeing advanced imaging projects, supervising junior researchers, and securing external funding. Applicants must possess a PhD in Biomedical Engineering, Biophysics, or a related field, along with significant experience in biomedical imaging techniques and data analysis.`,
    date: "09/28/2024",
    bannerImageUrl:  "/public/city.jpg",
    detailImageUrl: "/public/city.jpg",
  },
  {
    id: "vacancy5",
    slug: "academic-support-math-computer-science",
    title: "A Competition for the Academic Support Personnel of the Mathematics and Computer Science Bachelor Programs",
    shortDescription: "Academic support competition for Math and CS Bachelor Programs.",
    fullDescription: `Kutaisi International University is holding a competition for academic support personnel to assist both the Mathematics and Computer Science Bachelor Programs. This role is crucial for ensuring the smooth operation of academic activities, including managing student inquiries, organizing events, and assisting faculty with various tasks. A relevant Bachelor’s degree and prior experience in an educational setting are preferred.`,
    date: "09/15/2024",
    bannerImageUrl: "/public/city.jpg",
    detailImageUrl: "/public/city.jpg",
  },
];