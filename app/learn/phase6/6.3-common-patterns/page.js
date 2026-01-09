import LessonLayout from '../../../components/LessonLayout';
import DataFetchingPatternsSection from './DataFetchingPatternsSection';
import FormHandlingSection from './FormHandlingSection';
import AuthenticationPatternsSection from './AuthenticationPatternsSection';
import PaginationPatternsSection from './PaginationPatternsSection';

export default function CommonPatternsPage() {
  return (
    <LessonLayout
      title="6.3 Common Patterns"
      description="Learn common patterns for data fetching, forms, authentication, and pagination"
    >
      <div className="space-y-8">
        <DataFetchingPatternsSection />
        <FormHandlingSection />
        <AuthenticationPatternsSection />
        <PaginationPatternsSection />
      </div>
    </LessonLayout>
  );
}

