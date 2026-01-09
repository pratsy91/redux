import LessonLayout from '../../../components/LessonLayout';
import DosAndDontsSection from './DosAndDontsSection';
import CommonMistakesSection from './CommonMistakesSection';
import PerformanceTipsSection from './PerformanceTipsSection';
import ArchitectureGuidelinesSection from './ArchitectureGuidelinesSection';

export default function BestPracticesPitfallsPage() {
  return (
    <LessonLayout
      title="11.5 Best Practices & Pitfalls"
      description="Best practices, common mistakes, and architecture guidelines"
    >
      <div className="space-y-8">
        <DosAndDontsSection />
        <CommonMistakesSection />
        <PerformanceTipsSection />
        <ArchitectureGuidelinesSection />
      </div>
    </LessonLayout>
  );
}

