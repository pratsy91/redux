import LessonLayout from '../../../components/LessonLayout';
import MiddlewareSection from './MiddlewareSection';
import StoreEnhancersSection from './StoreEnhancersSection';
import DevToolsSection from './DevToolsSection';
import SelectorsSection from './SelectorsSection';

export default function AdvancedPatternsPage() {
  return (
    <LessonLayout
      title="1.3 Advanced Redux Patterns"
      description="Learn middleware, store enhancers, DevTools, and selector patterns"
    >
      <div className="space-y-8">
        <MiddlewareSection />
        <StoreEnhancersSection />
        <DevToolsSection />
        <SelectorsSection />
      </div>
    </LessonLayout>
  );
}
