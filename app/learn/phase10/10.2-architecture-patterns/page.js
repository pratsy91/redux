import LessonLayout from '../../../components/LessonLayout';
import DomainDrivenDesignSection from './DomainDrivenDesignSection';
import CQRSPatternsSection from './CQRSPatternsSection';
import EventSourcingSection from './EventSourcingSection';
import StateMachineIntegrationSection from './StateMachineIntegrationSection';

export default function ArchitecturePatternsPage() {
  return (
    <LessonLayout
      title="10.2 Architecture Patterns"
      description="Learn advanced architecture patterns for Redux applications"
    >
      <div className="space-y-8">
        <DomainDrivenDesignSection />
        <CQRSPatternsSection />
        <EventSourcingSection />
        <StateMachineIntegrationSection />
      </div>
    </LessonLayout>
  );
}

