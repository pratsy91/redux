import CodeBlock from '../../../components/CodeBlock';

export default function SelectivePersistenceSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Selective Persistence
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Persist only specific parts of state for better performance.
      </p>
      <CodeBlock
        code={`// Whitelist - only persist these slices
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user', 'preferences']
  // Only these slices will be persisted
};

// Blacklist - persist everything except these
const persistConfig = {
  key: 'root',
  storage,
  blacklist: ['ui', 'temporary', 'cache']
  // Everything except these will be persisted
};

// Nested selective persistence
const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user']
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['token', 'user'] // Only persist token and user in auth
};

const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['preferences', 'settings'] // Only persist preferences and settings
};

const persistedReducer = persistReducer(
  rootPersistConfig,
  combineReducers({
    auth: persistReducer(authPersistConfig, authReducer),
    user: persistReducer(userPersistConfig, userReducer),
    ui: uiReducer // Not persisted
  })
);

// Transform-based selection
import createFilter from 'redux-persist-transform-filter';

// Only persist specific fields
const saveAuthSubset = createFilter(
  'auth',
  ['token', 'user'], // Only these fields
  ['token', 'user']
);

const persistConfig = {
  key: 'root',
  storage,
  transforms: [saveAuthSubset]
};

// Conditional persistence
const persistConfig = {
  key: 'root',
  storage,
  whitelist: (state) => {
    // Only persist if user is logged in
    if (state.auth.isAuthenticated) {
      return ['auth', 'user'];
    }
    return [];
  }
};

// Dynamic whitelist
const getPersistConfig = (isAuthenticated) => ({
  key: 'root',
  storage,
  whitelist: isAuthenticated 
    ? ['auth', 'user', 'preferences']
    : ['preferences']
});

// Per-slice transforms
const authTransform = createFilter(
  'auth',
  ['token'], // Only persist token
  ['token']
);

const userTransform = createFilter(
  'user',
  ['preferences'], // Only persist preferences
  ['preferences']
);

const persistConfig = {
  key: 'root',
  storage,
  transforms: [authTransform, userTransform]
};`}
        title="Selective Persistence"
      />
    </section>
  );
}

