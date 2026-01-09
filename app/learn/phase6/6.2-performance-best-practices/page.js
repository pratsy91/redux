import LessonLayout from '../../../components/LessonLayout';
import OptimizationStrategiesSection from './OptimizationStrategiesSection';
import MemoryManagementSection from './MemoryManagementSection';

export default function PerformanceBestPracticesPage() {
  return (
    <LessonLayout
      title="6.2 Performance Best Practices"
      description="Learn optimization strategies and memory management for Redux applications"
    >
      <div className="space-y-8">
        <OptimizationStrategiesSection />
        <MemoryManagementSection />
      </div>
    </LessonLayout>
  );
}

