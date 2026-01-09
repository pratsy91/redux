import LessonLayout from '../../../components/LessonLayout';
import ConfigureStoreSection from './ConfigureStoreSection';
import CreateSliceSection from './CreateSliceSection';
import CreateReducerSection from './CreateReducerSection';
import CreateActionSection from './CreateActionSection';
import CreateAsyncThunkSection from './CreateAsyncThunkSection';

export default function CoreRTKAPIsPage() {
  return (
    <LessonLayout
      title="2.1 Core RTK APIs"
      description="Master the fundamental Redux Toolkit APIs: configureStore, createSlice, createReducer, createAction, and createAsyncThunk"
    >
      <div className="space-y-8">
        <ConfigureStoreSection />
        <CreateSliceSection />
        <CreateReducerSection />
        <CreateActionSection />
        <CreateAsyncThunkSection />
      </div>
    </LessonLayout>
  );
}

