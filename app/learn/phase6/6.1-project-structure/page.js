import LessonLayout from '../../../components/LessonLayout';
import FeatureBasedOrganizationSection from './FeatureBasedOrganizationSection';
import NamingConventionsSection from './NamingConventionsSection';
import CodeOrganizationSection from './CodeOrganizationSection';

export default function ProjectStructurePage() {
  return (
    <LessonLayout
      title="6.1 Project Structure"
      description="Learn best practices for organizing Redux projects"
    >
      <div className="space-y-8">
        <FeatureBasedOrganizationSection />
        <NamingConventionsSection />
        <CodeOrganizationSection />
      </div>
    </LessonLayout>
  );
}

