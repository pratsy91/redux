import LessonLayout from '../../../components/LessonLayout';
import ReactRouterIntegrationSection from './ReactRouterIntegrationSection';
import FormLibrariesIntegrationSection from './FormLibrariesIntegrationSection';
import UILibraryIntegrationSection from './UILibraryIntegrationSection';
import ThirdPartyAPIIntegrationSection from './ThirdPartyAPIIntegrationSection';
import WebSocketIntegrationSection from './WebSocketIntegrationSection';

export default function IntegrationPatternsPage() {
  return (
    <LessonLayout
      title="7.2 Integration Patterns"
      description="Learn to integrate Redux with React Router, form libraries, UI libraries, and third-party services"
    >
      <div className="space-y-8">
        <ReactRouterIntegrationSection />
        <FormLibrariesIntegrationSection />
        <UILibraryIntegrationSection />
        <ThirdPartyAPIIntegrationSection />
        <WebSocketIntegrationSection />
      </div>
    </LessonLayout>
  );
}

