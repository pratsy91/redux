import LessonLayout from '../../../components/LessonLayout';
import ReduxFundamentalsCheatsheet from './ReduxFundamentalsCheatsheet';
import ThreePrinciplesSection from './ThreePrinciplesSection';
import KeyTerminologySection from './KeyTerminologySection';

export default function CoreConceptsPrinciplesPage() {
  return (
    <LessonLayout
      title="11.1 Core Concepts & Principles"
      description="Quick reference for Redux fundamentals and core principles"
    >
      <div className="space-y-8">
        <ReduxFundamentalsCheatsheet />
        <ThreePrinciplesSection />
        <KeyTerminologySection />
      </div>
    </LessonLayout>
  );
}

