export type ProgramType = 'bachelors' | 'masters' | 'doctoral' | 'single-cycle';

export interface Program {
  id: string;
  titleKey: string;
  slug: string;
  imagePath: string;
  colorClass: string;
  programType: ProgramType;
}

export const allPrograms: Program[] = [
  {
    id: '1',
    titleKey: 'program_computer_science',
    slug: 'computer-science',
    imagePath: '/assets/programs/computer-science.png',
    colorClass: 'bg-kiuCS',
    programType: 'bachelors',
  },
  {
    id: '2',
    titleKey: 'program_mathematics',
    slug: 'mathematics',
    imagePath: '/assets/programs/mathematics.png',
    colorClass: 'bg-kiuMATH',
    programType: 'bachelors',
  },
  {
    id: '3',
    titleKey: 'program_management',
    slug: 'management',
    imagePath: '/assets/programs/management.png',
    colorClass: 'bg-kiuMGMT',
    programType: 'bachelors',
  },
  {
    id: '4',
    titleKey: 'program_design',
    slug: 'design',
    imagePath: '/assets/programs/design.png',
    colorClass: 'bg-kiuDESIGN',
    programType: 'bachelors',
  },
  {
    id: '5',
    titleKey: 'program_mathematics_applications',
    slug: 'mathematics-applications',
    imagePath: '/assets/programs/math-applications.png',
    colorClass: 'bg-kiuMATHAPPLICATIONS',
    programType: 'bachelors',
  },
  {
    id: '6',
    titleKey: 'program_law',
    slug: 'law',
    imagePath: '/assets/programs/law.png',
    colorClass: 'bg-kiuLAW',
    programType: 'bachelors',
  },
  {
    id: '7',
    titleKey: 'program_psychology',
    slug: 'psychology',
    imagePath: '/assets/programs/psychology.png',
    colorClass: 'bg-kiuPSY',
    programType: 'bachelors',
  },
  {
    id: '8',
    titleKey: 'program_medicine',
    slug: 'medicine',
    imagePath: '/assets/programs/medicine.png',
    colorClass: 'bg-kiuMATHAPPLICATIONS',
    programType: 'single-cycle',
  },
];

export function getProgramsByType(type: 'bachelors' | 'masters' | 'doctoral' | 'single-cycle') {
  return allPrograms.filter(program => program.programType === type);
}

export function getProgramBySlug(slug: string, type: 'bachelors' | 'masters' | 'doctoral' | 'single-cycle') {
  return allPrograms.find(program => program.slug === slug && program.programType === type);
}