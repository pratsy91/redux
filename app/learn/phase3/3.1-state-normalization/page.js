import LessonLayout from '../../../components/LessonLayout';
import NormalizedStateSection from './NormalizedStateSection';
import NormalizrSection from './NormalizrSection';
import CustomNormalizationSection from './CustomNormalizationSection';

export default function StateNormalizationPage() {
  return (
    <LessonLayout
      title="3.1 State Normalization"
      description="Learn how to normalize state for efficient data management"
    >
      <div className="space-y-8">
        <NormalizedStateSection />
        <NormalizrSection />
        <CustomNormalizationSection />
      </div>
    </LessonLayout>
  );
}

