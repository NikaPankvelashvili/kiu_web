export type FAQItemType = {
  id: string;
  question: string;
  answer: string;
};

export type FAQCategoryType = {
  id: string;
  title: string;
  faqs: FAQItemType[];
};