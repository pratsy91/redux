import LessonLayout from '../../../components/LessonLayout';
import DebuggingStrategiesSection from './DebuggingStrategiesSection';
import ErrorTrackingSection from './ErrorTrackingSection';
import StateInspectionSection from './StateInspectionSection';
import PerformanceMonitoringSection from './PerformanceMonitoringSection';

export default function AdvancedDebuggingPage() {
  return (
    <LessonLayout
      title="10.3 Advanced Debugging"
      description="Master advanced debugging techniques for Redux applications"
    >
      <div className="space-y-8">
        <DebuggingStrategiesSection />
        <ErrorTrackingSection />
        <StateInspectionSection />
        <PerformanceMonitoringSection />
      </div>
    </LessonLayout>
  );
}

