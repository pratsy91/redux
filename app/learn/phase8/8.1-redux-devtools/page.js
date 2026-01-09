import LessonLayout from '../../../components/LessonLayout';
import DevToolsExtensionSection from './DevToolsExtensionSection';
import CustomDevToolsSection from './CustomDevToolsSection';

export default function ReduxDevToolsPage() {
  return (
    <LessonLayout
      title="8.1 Redux DevTools"
      description="Master Redux DevTools for debugging and development"
    >
      <div className="space-y-8">
        <DevToolsExtensionSection />
        <CustomDevToolsSection />
      </div>
    </LessonLayout>
  );
}

