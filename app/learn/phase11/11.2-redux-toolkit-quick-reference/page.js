import LessonLayout from '../../../components/LessonLayout';
import APIRefrenceSection from './APIRefrenceSection';
import RTKQueryQuickReferenceSection from './RTKQueryQuickReferenceSection';
import CommonPatternsSection from './CommonPatternsSection';

export default function ReduxToolkitQuickReferencePage() {
  return (
    <LessonLayout
      title="11.2 Redux Toolkit Quick Reference"
      description="Quick reference for Redux Toolkit APIs and common patterns"
    >
      <div className="space-y-8">
        <APIRefrenceSection />
        <RTKQueryQuickReferenceSection />
        <CommonPatternsSection />
      </div>
    </LessonLayout>
  );
}

