import LessonLayout from '../../../components/LessonLayout';
import ReactDevToolsProfilerSection from './ReactDevToolsProfilerSection';
import ReduxDevToolsPerformanceSection from './ReduxDevToolsPerformanceSection';
import IdentifyingBottlenecksSection from './IdentifyingBottlenecksSection';
import OptimizationTechniquesSection from './OptimizationTechniquesSection';

export default function PerformanceProfilingPage() {
  return (
    <LessonLayout
      title="10.1 Performance Profiling"
      description="Learn to profile and optimize Redux application performance"
    >
      <div className="space-y-8">
        <ReactDevToolsProfilerSection />
        <ReduxDevToolsPerformanceSection />
        <IdentifyingBottlenecksSection />
        <OptimizationTechniquesSection />
      </div>
    </LessonLayout>
  );
}

