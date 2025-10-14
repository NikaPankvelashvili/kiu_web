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

export const allVacancies: Vacancy[] = [];