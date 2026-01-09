import LessonLayout from '../../../components/LessonLayout';
import SharedStateSection from './SharedStateSection';
import ModuleFederationSection from './ModuleFederationSection';
import CrossAppCommunicationSection from './CrossAppCommunicationSection';

export default function MicroFrontendsPage() {
  return (
    <LessonLayout
      title="8.4 Micro-frontends"
      description="Learn to use Redux in micro-frontend architectures"
    >
      <div className="space-y-8">
        <SharedStateSection />
        <ModuleFederationSection />
        <CrossAppCommunicationSection />
      </div>
    </LessonLayout>
  );
}

