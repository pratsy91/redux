import LessonLayout from '../../../components/LessonLayout';
import ConceptualQuestionsSection from './ConceptualQuestionsSection';
import ImplementationQuestionsSection from './ImplementationQuestionsSection';
import ProblemSolvingQuestionsSection from './ProblemSolvingQuestionsSection';

export default function CommonInterviewQuestionsPage() {
  return (
    <LessonLayout
      title="11.3 Common Interview Questions"
      description="Common Redux interview questions with detailed answers"
    >
      <div className="space-y-8">
        <ConceptualQuestionsSection />
        <ImplementationQuestionsSection />
        <ProblemSolvingQuestionsSection />
      </div>
    </LessonLayout>
  );
}

