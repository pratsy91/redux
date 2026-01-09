import LessonLayout from '../../../components/LessonLayout';
import ComponentIntegrationSection from './ComponentIntegrationSection';
import E2ETestingSection from './E2ETestingSection';

export default function IntegrationTestingPage() {
  return (
    <LessonLayout
      title="5.3 Integration Testing"
      description="Learn component integration testing and E2E testing with Redux"
    >
      <div className="space-y-8">
        <ComponentIntegrationSection />
        <E2ETestingSection />
      </div>
    </LessonLayout>
  );
}

