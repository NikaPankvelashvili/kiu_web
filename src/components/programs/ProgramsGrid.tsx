import ProgramCard from '@/components/cards/ProgramCard';
import { Program } from '@/data/programs';

interface ProgramsGridProps {
  programs: Program[];
}

export default function ProgramsGrid({ programs }: ProgramsGridProps) {
  if (programs.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-gray-500">
          No programs available in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
      {programs.map((program) => (
        <div key={program.id} className="w-full max-w-[260px]">
          <ProgramCard
            titleKey={program.titleKey}
            programType={program.programType}
            slug={program.slug}
            imagePath={program.imagePath}
            colorClass={program.colorClass}
          />
        </div>
      ))}
    </div>
  );
}