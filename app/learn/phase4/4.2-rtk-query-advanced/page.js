import LessonLayout from '../../../components/LessonLayout';
import CustomBaseQueriesSection from './CustomBaseQueriesSection';
import TransformPaginationSection from './TransformPaginationSection';
import OptimisticUpdatesSection from './OptimisticUpdatesSection';
import RealTimeUpdatesSection from './RealTimeUpdatesSection';

export default function RTKQueryAdvancedPage() {
  return (
    <LessonLayout
      title="4.2 RTK Query Advanced"
      description="Master custom base queries, pagination, optimistic updates, and real-time features"
    >
      <div className="space-y-8">
        <CustomBaseQueriesSection />
        <TransformPaginationSection />
        <OptimisticUpdatesSection />
        <RealTimeUpdatesSection />
      </div>
    </LessonLayout>
  );
}

