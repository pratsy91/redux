import LessonLayout from '../../../components/LessonLayout';
import StateHydrationSection from './StateHydrationSection';
import ServerSideStateSection from './ServerSideStateSection';
import ClientSideRehydrationSection from './ClientSideRehydrationSection';

export default function ServerSideRenderingPage() {
  return (
    <LessonLayout
      title="8.3 Server-side Rendering"
      description="Learn to implement SSR with Redux state management"
    >
      <div className="space-y-8">
        <StateHydrationSection />
        <ServerSideStateSection />
        <ClientSideRehydrationSection />
      </div>
    </LessonLayout>
  );
}

