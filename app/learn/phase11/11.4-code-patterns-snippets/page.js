import LessonLayout from '../../../components/LessonLayout';
import CommonPatternsSection from './CommonPatternsSection';
import ReadyToUseSnippetsSection from './ReadyToUseSnippetsSection';

export default function CodePatternsSnippetsPage() {
  return (
    <LessonLayout
      title="11.4 Code Patterns & Snippets"
      description="Common code patterns and ready-to-use snippets for Redux"
    >
      <div className="space-y-8">
        <CommonPatternsSection />
        <ReadyToUseSnippetsSection />
      </div>
    </LessonLayout>
  );
}

