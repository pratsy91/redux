import CodeBlock from '../../../components/CodeBlock';

export default function ClientSideRehydrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Client-side Rehydration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Rehydrate state on the client after SSR.
      </p>
      <CodeBlock
        code={`// Client-side rehydration
import { hydrateRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

// Get preloaded state from server
const preloadedState = window.__PRELOADED_STATE__ || {};

// Create store with preloaded state
const store = configureStore({
  reducer: rootReducer,
  preloadedState
});

// Hydrate app
hydrateRoot(
  document.getElementById('root'),
  <Provider store={store}>
    <App />
  </Provider>
);

// Clean up
delete window.__PRELOADED_STATE__;

// Safe rehydration
function createStore() {
  let preloadedState = {};
  
  try {
    if (window.__PRELOADED_STATE__) {
      preloadedState = JSON.parse(
        JSON.stringify(window.__PRELOADED_STATE__)
      );
    }
  } catch (error) {
    console.error('Failed to parse preloaded state:', error);
  }
  
  return configureStore({
    reducer: rootReducer,
    preloadedState
  });
}

// Partial rehydration
function createStore() {
  const preloadedState = window.__PRELOADED_STATE__ || {};
  
  return configureStore({
    reducer: rootReducer,
    preloadedState: {
      // Only rehydrate specific slices
      auth: preloadedState.auth,
      user: preloadedState.user
      // Other slices start with initial state
    }
  });
}

// Rehydration with validation
function validateState(state) {
  // Validate state structure
  if (!state || typeof state !== 'object') {
    return false;
  }
  
  // Validate required slices
  if (!state.auth || !state.user) {
    return false;
  }
  
  return true;
}

function createStore() {
  const preloadedState = window.__PRELOADED_STATE__;
  
  if (validateState(preloadedState)) {
    return configureStore({
      reducer: rootReducer,
      preloadedState
    });
  }
  
  // Fallback to initial state
  return configureStore({
    reducer: rootReducer
  });
}

// Rehydration with migration
function createStore() {
  const preloadedState = window.__PRELOADED_STATE__;
  
  // Migrate state if needed
  const migratedState = migrateState(preloadedState);
  
  return configureStore({
    reducer: rootReducer,
    preloadedState: migratedState
  });
}

// Client-side data fetching after rehydration
function App() {
  const dispatch = useDispatch();
  const isRehydrated = useSelector(state => state._persist?.rehydrated);
  
  useEffect(() => {
    if (isRehydrated) {
      // Fetch fresh data after rehydration
      dispatch(fetchLatestData());
    }
  }, [isRehydrated, dispatch]);
  
  return <AppContent />;
}`}
        title="Client-side Rehydration"
      />
    </section>
  );
}

