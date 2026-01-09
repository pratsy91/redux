import LessonLayout from '../../../components/LessonLayout';
import ReduxPersistConfigurationSection from './ReduxPersistConfigurationSection';
import StorageEnginesSection from './StorageEnginesSection';
import MigrationStrategiesSection from './MigrationStrategiesSection';
import SelectivePersistenceSection from './SelectivePersistenceSection';

export default function StatePersistencePage() {
  return (
    <LessonLayout
      title="8.2 State Persistence"
      description="Learn to persist and rehydrate Redux state with redux-persist"
    >
      <div className="space-y-8">
        <ReduxPersistConfigurationSection />
        <StorageEnginesSection />
        <MigrationStrategiesSection />
        <SelectivePersistenceSection />
      </div>
    </LessonLayout>
  );
}

