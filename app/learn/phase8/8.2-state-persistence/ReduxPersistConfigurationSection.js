import CodeBlock from '../../../components/CodeBlock';

export default function ReduxPersistConfigurationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        redux-persist Configuration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Configure redux-persist to persist and rehydrate Redux state.
      </p>
      <CodeBlock
        code={`// Basic configuration
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user'], // Only persist these slices
  blacklist: ['ui'] // Don't persist these slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer
});

const persistor = persistStore(store);

// Advanced configuration
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user'],
  blacklist: ['ui', 'temporary'],
  
  // Transform state before persisting
  transforms: [
    // Encrypt sensitive data
    encryptTransform({
      secretKey: 'my-secret-key',
      onError: (error) => {
        console.error('Encryption error:', error);
      }
    })
  ],
  
  // Migration function
  migrate: (state) => {
    // Migrate old state format to new
    if (state && state._persist) {
      return {
        ...state,
        version: 2
      };
    }
    return state;
  },
  
  version: 2,
  
  // State reconciler
  stateReconciler: hardSet // or autoMergeLevel1, autoMergeLevel2
};

// Per-slice configuration
const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['token', 'user']
};

const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['preferences']
};

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user']
};

// Nested persist
const persistedReducer = persistReducer(
  rootPersistConfig,
  combineReducers({
    auth: persistReducer(authPersistConfig, authReducer),
    user: persistReducer(userPersistConfig, userReducer),
    ui: uiReducer // Not persisted
  })
);`}
        title="redux-persist Configuration"
      />
    </section>
  );
}

