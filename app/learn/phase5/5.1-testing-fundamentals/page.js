import LessonLayout from '../../../components/LessonLayout';
import TestingActionsSection from './TestingActionsSection';
import TestingReducersSection from './TestingReducersSection';
import TestingSelectorsSection from './TestingSelectorsSection';
import TestingMiddlewareSection from './TestingMiddlewareSection';

export default function TestingFundamentalsPage() {
  return (
    <LessonLayout
      title="5.1 Testing Fundamentals"
      description="Learn to test Redux actions, reducers, selectors, and middleware"
    >
      <div className="space-y-8">
        <TestingActionsSection />
        <TestingReducersSection />
        <TestingSelectorsSection />
        <TestingMiddlewareSection />
      </div>
    </LessonLayout>
  );
}

