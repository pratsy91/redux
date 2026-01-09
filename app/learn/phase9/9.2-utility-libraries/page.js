import LessonLayout from '../../../components/LessonLayout';
import ReselectSection from './ReselectSection';
import NormalizrSection from './NormalizrSection';
import ReduxActionsSection from './ReduxActionsSection';
import ReduxActSection from './ReduxActSection';

export default function UtilityLibrariesPage() {
  return (
    <LessonLayout
      title="9.2 Utility Libraries"
      description="Learn utility libraries that enhance Redux development"
    >
      <div className="space-y-8">
        <ReselectSection />
        <NormalizrSection />
        <ReduxActionsSection />
        <ReduxActSection />
      </div>
    </LessonLayout>
  );
}

