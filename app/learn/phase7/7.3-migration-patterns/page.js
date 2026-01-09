import LessonLayout from '../../../components/LessonLayout';
import MigratingFromContextAPISection from './MigratingFromContextAPISection';
import MigratingFromMobXSection from './MigratingFromMobXSection';
import MigratingFromOldReduxSection from './MigratingFromOldReduxSection';
import IncrementalMigrationSection from './IncrementalMigrationSection';

export default function MigrationPatternsPage() {
  return (
    <LessonLayout
      title="7.3 Migration Patterns"
      description="Learn to migrate from Context API, MobX, and old Redux to Redux Toolkit"
    >
      <div className="space-y-8">
        <MigratingFromContextAPISection />
        <MigratingFromMobXSection />
        <MigratingFromOldReduxSection />
        <IncrementalMigrationSection />
      </div>
    </LessonLayout>
  );
}

