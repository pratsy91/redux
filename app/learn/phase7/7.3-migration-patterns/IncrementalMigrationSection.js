import CodeBlock from '../../../components/CodeBlock';

export default function IncrementalMigrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Incremental Migration Strategies
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Migrate incrementally without breaking existing functionality.
      </p>
      <CodeBlock
        code={`// Strategy 1: Feature-by-feature migration
// Keep old and new stores running in parallel
const oldStore = createStore(oldReducer);
const newStore = configureStore({
  reducer: {
    newFeature: newFeatureReducer
  }
});

// Bridge middleware to sync state
const bridgeMiddleware = (store) => (next) => (action) => {
  // Forward actions to both stores
  oldStore.dispatch(action);
  return next(action);
};

// Strategy 2: Slice-by-slice migration
// Start with one slice, keep others in old store
const store = configureStore({
  reducer: {
    // New RTK slices
    todos: todosSlice.reducer,
    users: usersSlice.reducer,
    // Old reducers (will migrate later)
    oldFeature: oldFeatureReducer
  }
});

// Strategy 3: Adapter pattern
// Create adapters for old code to work with new store
function createOldReduxAdapter(newStore) {
  return {
    dispatch: (action) => {
      // Convert old action format to new
      if (typeof action === 'function') {
        // Handle thunks
        return action(newStore.dispatch, newStore.getState);
      }
      return newStore.dispatch(action);
    },
    getState: () => newStore.getState(),
    subscribe: (listener) => {
      return newStore.subscribe(listener);
    }
  };
}

// Use adapter for old code
const oldStoreAdapter = createOldReduxAdapter(store);
oldComponent.connect(oldStoreAdapter);

// Strategy 4: Gradual reducer replacement
// Replace reducers one at a time
const store = configureStore({
  reducer: {
    // Migrated slices
    todos: todosSlice.reducer,
    // Old reducers
    oldTodos: oldTodosReducer
  }
});

// Update components gradually
// Old component
function OldTodoList() {
  const todos = useSelector(state => state.oldTodos);
  // ...
}

// New component
function NewTodoList() {
  const todos = useSelector(state => state.todos);
  // ...
}

// Strategy 5: Action bridge
// Bridge old actions to new actions
const actionBridge = (store) => (next) => (action) => {
  // Convert old action types to new
  if (action.type === 'OLD_ADD_TODO') {
    return next({
      type: 'todos/addTodo',
      payload: action.payload
    });
  }
  return next(action);
};

// Strategy 6: Dual write pattern
// Write to both old and new stores during migration
const dualWriteMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Also write to old store
  if (oldStore) {
    oldStore.dispatch(action);
  }
  
  return result;
};

// Migration timeline example:
// Week 1: Set up new Redux store alongside old one
// Week 2: Migrate one feature (e.g., todos)
// Week 3: Migrate another feature (e.g., users)
// Week 4: Remove old store, complete migration

// Testing during migration
// Test both old and new implementations
describe('Migration tests', () => {
  it('new implementation matches old behavior', () => {
    const oldResult = oldReducer(initialState, oldAction);
    const newResult = newReducer(initialState, newAction);
    expect(newResult).toEqual(oldResult);
  });
});`}
        title="Incremental Migration Strategies"
      />
    </section>
  );
}

