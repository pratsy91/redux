import LessonLayout from '../../../components/LessonLayout';
import CoreConceptsSection from './CoreConceptsSection';
import CreateApiSection from './CreateApiSection';
import FetchBaseQuerySection from './FetchBaseQuerySection';
import QueryEndpointsSection from './QueryEndpointsSection';
import MutationEndpointsSection from './MutationEndpointsSection';
import HooksSection from './HooksSection';
import CacheManagementSection from './CacheManagementSection';
import AdvancedSection from './AdvancedSection';

export default function RTKQueryPage() {
  return (
    <LessonLayout
      title="2.2 RTK Query"
      description="Master RTK Query for data fetching, caching, and synchronization"
    >
      <div className="space-y-8">
        <CoreConceptsSection />
        <CreateApiSection />
        <FetchBaseQuerySection />
        <QueryEndpointsSection />
        <MutationEndpointsSection />
        <HooksSection />
        <CacheManagementSection />
        <AdvancedSection />
      </div>
    </LessonLayout>
  );
}

