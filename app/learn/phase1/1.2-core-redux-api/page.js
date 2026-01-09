import LessonLayout from '../../../components/LessonLayout';
import CreateStoreSection from './CreateStoreSection';
import ActionsSection from './ActionsSection';
import ReducersSection from './ReducersSection';
import DispatchSubscribeSection from './DispatchSubscribeSection';

export default function CoreReduxAPIPage() {
  return (
    <LessonLayout
      title="1.2 Core Redux API"
      description="Master the fundamental Redux APIs: createStore, Actions, Reducers, Dispatch, and Subscribe"
    >
      <div className="space-y-8">
        <CreateStoreSection />
        <ActionsSection />
        <ReducersSection />
        <DispatchSubscribeSection />
      </div>
    </LessonLayout>
  );
}
