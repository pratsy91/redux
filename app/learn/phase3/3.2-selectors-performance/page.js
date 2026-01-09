import LessonLayout from '../../../components/LessonLayout';
import ReselectSection from './ReselectSection';
import AdvancedSelectorPatternsSection from './AdvancedSelectorPatternsSection';
import PerformanceOptimizationSection from './PerformanceOptimizationSection';

export default function SelectorsPerformancePage() {
  return (
    <LessonLayout
      title="3.2 Selectors and Performance"
      description="Master selectors and performance optimization techniques"
    >
      <div className="space-y-8">
        <ReselectSection />
        <AdvancedSelectorPatternsSection />
        <PerformanceOptimizationSection />
      </div>
    </LessonLayout>
  );
}

