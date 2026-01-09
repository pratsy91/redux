import LessonLayout from '../../../components/LessonLayout';
import RTKQueryCodeGenerationSection from './RTKQueryCodeGenerationSection';
import TypeScriptToolingSection from './TypeScriptToolingSection';
import BabelPluginsSection from './BabelPluginsSection';

export default function BuildToolsPage() {
  return (
    <LessonLayout
      title="9.3 Build Tools"
      description="Learn build tools and code generation for Redux development"
    >
      <div className="space-y-8">
        <RTKQueryCodeGenerationSection />
        <TypeScriptToolingSection />
        <BabelPluginsSection />
      </div>
    </LessonLayout>
  );
}

