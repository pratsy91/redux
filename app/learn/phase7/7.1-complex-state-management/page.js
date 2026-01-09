import LessonLayout from '../../../components/LessonLayout';
import MultiStepFormsSection from './MultiStepFormsSection';
import WizardFlowsSection from './WizardFlowsSection';
import ShoppingCartSection from './ShoppingCartSection';
import RealTimeCollaborationSection from './RealTimeCollaborationSection';
import OfflineFirstAppsSection from './OfflineFirstAppsSection';
import StatePersistenceSection from './StatePersistenceSection';

export default function ComplexStateManagementPage() {
  return (
    <LessonLayout
      title="7.1 Complex State Management"
      description="Learn to handle complex state management scenarios with Redux"
    >
      <div className="space-y-8">
        <MultiStepFormsSection />
        <WizardFlowsSection />
        <ShoppingCartSection />
        <RealTimeCollaborationSection />
        <OfflineFirstAppsSection />
        <StatePersistenceSection />
      </div>
    </LessonLayout>
  );
}

