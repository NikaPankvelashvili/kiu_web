import { Metadata } from 'next';
import FAQItem from '@/components/faq/FAQItem';
import { FAQCategoryType } from '@/FAQ_data/faq';

export const metadata: Metadata = {
  title: 'University - Frequently Asked Questions',
  description: 'Find answers to common questions about our university, admissions, academics, and campus life.',
};


const faqCategories: FAQCategoryType[] = [
  {
    id: 'admissions',
    title: 'Admissions & Applications',
    faqs: [
      {
        id: 'adm1',
        question: 'What are the application deadlines for next semester?',
        answer: 'Application deadlines vary by program and semester. Generally, for Fall admissions, the deadline is June 1st, and for Spring admissions, it\'s November 1st. Please check the specific program page for exact dates.'
      },
      {
        id: 'adm2',
        question: 'What documents do I need to submit with my application?',
        answer: 'Typically, you\'ll need to submit your official transcripts, a statement of purpose, letters of recommendation, and standardized test scores (e.g., SAT/ACT for undergraduates, GRE/GMAT for graduates). Requirements may vary by department.'
      },
      {
        id: 'adm3',
        question: 'Is an interview required for admission?',
        answer: 'Interviews are not generally required for most undergraduate programs. However, some graduate programs or specialized fields may require an interview as part of the application process. Check your program\'s specific requirements.'
      },
      {
        id: 'adm4',
        question: 'Do you accept transfer credits from other institutions?',
        answer: 'Yes, we accept transfer credits from accredited institutions. The evaluation of transfer credits is done by the admissions office and the respective academic department upon acceptance. An official transcript is required for evaluation.'
      },
    ],
  },
  {
    id: 'academics',
    title: 'Academics & Programs',
    faqs: [
      {
        id: 'acad1',
        question: 'How do I declare or change my major?',
        answer: 'Students can declare or change their major by consulting with their academic advisor and completing the "Change of Major" form available on the Registrar\'s website. Advisor approval is usually required.'
      },
      {
        id: 'acad2',
        question: 'What is the student-to-faculty ratio?',
        answer: 'Our university boasts a favorable student-to-faculty ratio of 15:1, promoting personalized attention and engagement in the classroom.'
      },
      {
        id: 'acad3',
        question: 'Are there opportunities for undergraduate research?',
        answer: 'Absolutely! Our university strongly encourages undergraduate research. Many departments offer research assistant positions, and there are various grants and programs to support student research projects.'
      },
    ],
  },
  {
    id: 'campuslife',
    title: 'Campus Life & Resources',
    faqs: [
      {
        id: 'camp1',
        question: 'What dining options are available on campus?',
        answer: 'The campus offers a wide array of dining options, including several dining halls, cafes, and snack bars catering to various dietary needs and preferences. Meal plans are available for all students.'
      },
      {
        id: 'camp2',
        question: 'Are there fitness facilities for students?',
        answer: 'Yes, our state-of-the-art recreation center features a gym, swimming pool, indoor track, and various fitness classes, all accessible to students with a valid ID.'
      },
      {
        id: 'camp3',
        question: 'How can I join student clubs and organizations?',
        answer: 'You can explore and join over 200 student clubs and organizations through our annual "Student Involvement Fair" or by visiting the Student Activities Office website for a full directory.'
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="bg-orange-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-8">
          <div className="lg:w-2/3 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              At our <span className="text-green-700 font-semibold">esteemed University</span>, we believe in providing all the information you need to understand the main idea of this university. That's why we've compiled answers to our most common questions regarding{' '}
              <span className="text-green-700 font-semibold">admissions, academics, campus life, and many more</span>. We aim to make your journey with us as smooth and informed as possible.
            </p>
          </div>
        </div>
      </section>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {faqCategories.map((category) => (
          <div key={category.id} className="mb-12">
            <h2 className="text-3xl font-bold text-green-700 text-center mb-8 mt-4">
              {category.title}
            </h2>
            <div className="border-t border-gray-300">
              {category.faqs.map((faq) => (
                <FAQItem key={faq.id} item={faq} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}