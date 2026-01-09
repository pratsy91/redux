import LessonLayout from '../../../components/LessonLayout';
import ReduxLoggerSection from './ReduxLoggerSection';
import ReduxDevtoolsExtensionSection from './ReduxDevtoolsExtensionSection';
import ReduxPersistEcosystemSection from './ReduxPersistEcosystemSection';
import ReduxFormSection from './ReduxFormSection';
import ConnectedReactRouterSection from './ConnectedReactRouterSection';

export default function ReduxEcosystemPage() {
  return (
    <LessonLayout
      title="9.1 Redux Ecosystem"
      description="Explore essential Redux ecosystem libraries"
    >
      <div className="space-y-8">
        <ReduxLoggerSection />
        <ReduxDevtoolsExtensionSection />
        <ReduxPersistEcosystemSection />
        <ReduxFormSection />
        <ConnectedReactRouterSection />
      </div>
    </LessonLayout>
  );
}

