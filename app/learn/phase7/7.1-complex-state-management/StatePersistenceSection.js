import CodeBlock from '../../../components/CodeBlock';

export default function StatePersistenceSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        State Persistence
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        localStorage Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Persist state to localStorage for persistence across sessions.
      </p>
      <CodeBlock
        code={`// localStorage persistence middleware
const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Save to localStorage
  const state = store.getState();
  localStorage.setItem('reduxState', JSON.stringify(state));
  
  return result;
};

// Rehydrate from localStorage
const rehydrateState = () => {
  try {
    const serializedState = localStorage.getItem('reduxState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

// Configure store with persisted state
const store = configureStore({
  reducer: rootReducer,
  preloadedState: rehydrateState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware)
});

// Selective persistence
const persistToLocalStorage = (store) => (next) => (action) => {
  const result = next(action);
  
  const state = store.getState();
  const stateToPersist = {
    auth: state.auth,
    user: state.user,
    // Only persist specific slices
  };
  
  localStorage.setItem('reduxState', JSON.stringify(stateToPersist));
  
  return result;
};

// Using redux-persist
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user'] // Only persist these slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer
});

const persistor = persistStore(store);

// Usage in app
import { PersistGate } from 'redux-persist/integration/react';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}`}
        title="localStorage Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Session Storage
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use sessionStorage for temporary state persistence.
      </p>
      <CodeBlock
        code={`// Session storage persistence
import sessionStorage from 'redux-persist/lib/storage/session';

const sessionPersistConfig = {
  key: 'root',
  storage: sessionStorage,
  whitelist: ['session']
};

const sessionPersistedReducer = persistReducer(sessionPersistConfig, rootReducer);

// Custom session storage middleware
const sessionStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  const state = store.getState();
  sessionStorage.setItem('sessionState', JSON.stringify(state.session));
  
  return result;
};

// Rehydrate from sessionStorage
const rehydrateSession = () => {
  try {
    const serialized = sessionStorage.getItem('sessionState');
    return serialized ? JSON.parse(serialized) : undefined;
  } catch {
    return undefined;
  }
};`}
        title="Session Storage"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        State Rehydration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Rehydrate state on app initialization.
      </p>
      <CodeBlock
        code={`// Rehydration slice
const rehydrationSlice = createSlice({
  name: 'rehydration',
  initialState: {
    isRehydrated: false
  },
  reducers: {
    setRehydrated: (state) => {
      state.isRehydrated = true;
    }
  }
});

// Rehydration action
export const rehydrateState = createAction('REHYDRATE_STATE');

// Rehydration middleware
const rehydrationMiddleware = (store) => (next) => (action) => {
  if (action.type === 'REHYDRATE_STATE') {
    const persistedState = localStorage.getItem('reduxState');
    if (persistedState) {
      const state = JSON.parse(persistedState);
      // Merge with current state
      Object.keys(state).forEach(key => {
        store.dispatch({
          type: \`\${key}/REHYDRATE\`,
          payload: state[key]
        });
      });
    }
    store.dispatch({ type: 'rehydration/setRehydrated' });
    return;
  }
  return next(action);
};

// Rehydrate on app start
function App() {
  const dispatch = useDispatch();
  const isRehydrated = useSelector(state => state.rehydration.isRehydrated);
  
  useEffect(() => {
    dispatch(rehydrateState());
  }, [dispatch]);
  
  if (!isRehydrated) {
    return <div>Loading...</div>;
  }
  
  return <AppContent />;
}

// With redux-persist
import { PersistGate } from 'redux-persist/integration/react';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}`}
        title="State Rehydration"
      />
    </section>
  );
}

