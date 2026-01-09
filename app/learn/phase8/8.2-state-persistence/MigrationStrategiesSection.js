import CodeBlock from '../../../components/CodeBlock';

export default function MigrationStrategiesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Migration Strategies
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle state migrations when the state structure changes.
      </p>
      <CodeBlock
        code={`// Version-based migration
const persistConfig = {
  key: 'root',
  storage,
  version: 2,
  migrate: (state) => {
    if (!state) {
      return undefined;
    }
    
    // Check version
    if (state._persist.version !== 2) {
      // Migrate from version 1 to 2
      return migrateV1ToV2(state);
    }
    
    return state;
  }
};

// Migration function
function migrateV1ToV2(state) {
  return {
    ...state,
    // Transform old state to new format
    todos: state.todos.map(todo => ({
      ...todo,
      // Add new field with default
      priority: todo.priority || 'normal'
    })),
    _persist: {
      ...state._persist,
      version: 2
    }
  }
}

// Multi-version migration
const migrations = {
  0: (state) => {
    // Migrate from version 0 to 1
    return {
      ...state,
      version: 1
    };
  },
  1: (state) => {
    // Migrate from version 1 to 2
    return {
      ...state,
      version: 2
    };
  },
  2: (state) => {
    // Migrate from version 2 to 3
    return {
      ...state,
      version: 3
    };
  }
};

const migrate = (state) => {
  if (!state || !state._persist) {
    return undefined;
  }
  
  const currentVersion = state._persist.version || 0;
  const targetVersion = 3;
  
  let migratedState = state;
  
  for (let version = currentVersion; version < targetVersion; version++) {
    if (migrations[version]) {
      migratedState = migrations[version](migratedState);
    }
  }
  
  return migratedState;
};

const persistConfig = {
  key: 'root',
  storage,
  version: 3,
  migrate
};

// Handle migration errors
const migrate = (state) => {
  try {
    if (!state) {
      return undefined;
    }
    
    // Perform migration
    return migrateState(state);
  } catch (error) {
    console.error('Migration error:', error);
    // Return undefined to use initial state
    return undefined;
  }
};

// Selective migration
const migrate = (state) => {
  if (!state) {
    return undefined;
  }
  
  // Only migrate specific slices
  return {
    ...state,
    todos: migrateTodos(state.todos),
    users: migrateUsers(state.users),
    // Keep other slices as-is
    ui: state.ui
  };
};`}
        title="Migration Strategies"
      />
    </section>
  );
}

