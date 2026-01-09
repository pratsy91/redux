import LessonLayout from '../../../components/LessonLayout';
import ExtraReducersSection from './ExtraReducersSection';
import TypeScriptSection from './TypeScriptSection';
import CodeSplittingSection from './CodeSplittingSection';

export default function RTKAdvancedPatternsPage() {
  return (
    <LessonLayout
      title="4.1 RTK Advanced Patterns"
      description="Master extra reducers, TypeScript integration, and code splitting with Redux Toolkit"
    >
      <div className="space-y-8">
        <ExtraReducersSection />
        <TypeScriptSection />
        <CodeSplittingSection />
      </div>
    </LessonLayout>
  );
}

