import LessonLayout from '../../../components/LessonLayout';
import TestingSlicesSection from './TestingSlicesSection';
import TestingAsyncThunkSection from './TestingAsyncThunkSection';
import MockAPIResponsesSection from './MockAPIResponsesSection';
import QueryHookTestsSection from './QueryHookTestsSection';
import MutationTestsSection from './MutationTestsSection';
import CacheBehaviorTestsSection from './CacheBehaviorTestsSection';

export default function TestingReduxToolkitPage() {
  return (
    <LessonLayout
      title="5.2 Testing Redux Toolkit"
      description="Learn to test Redux Toolkit slices, async thunks, and RTK Query"
    >
      <div className="space-y-8">
        <TestingSlicesSection />
        <TestingAsyncThunkSection />
        <MockAPIResponsesSection />
        <QueryHookTestsSection />
        <MutationTestsSection />
        <CacheBehaviorTestsSection />
      </div>
    </LessonLayout>
  );
}

