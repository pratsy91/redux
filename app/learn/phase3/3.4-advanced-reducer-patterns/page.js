import LessonLayout from '../../../components/LessonLayout';
import ReducerCompositionSection from './ReducerCompositionSection';
import ReducerUtilitiesSection from './ReducerUtilitiesSection';
import StateShapeDesignSection from './StateShapeDesignSection';

export default function AdvancedReducerPatternsPage() {
  return (
    <LessonLayout
      title="3.4 Advanced Reducer Patterns"
      description="Master reducer composition, utilities, and state shape design"
    >
      <div className="space-y-8">
        <ReducerCompositionSection />
        <ReducerUtilitiesSection />
        <StateShapeDesignSection />
      </div>
    </LessonLayout>
  );
}

