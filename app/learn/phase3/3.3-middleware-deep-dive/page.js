import LessonLayout from '../../../components/LessonLayout';
import ReduxThunkSection from './ReduxThunkSection';
import ReduxSagaSection from './ReduxSagaSection';
import ReduxObservableSection from './ReduxObservableSection';
import CustomMiddlewareSection from './CustomMiddlewareSection';

export default function MiddlewareDeepDivePage() {
  return (
    <LessonLayout
      title="3.3 Middleware Deep Dive"
      description="Master redux-thunk, redux-saga, redux-observable, and custom middleware"
    >
      <div className="space-y-8">
        <ReduxThunkSection />
        <ReduxSagaSection />
        <ReduxObservableSection />
        <CustomMiddlewareSection />
      </div>
    </LessonLayout>
  );
}

