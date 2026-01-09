import CodeBlock from '../../../components/CodeBlock';

export default function DevToolsExtensionSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Redux DevTools Extension
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Time-travel Debugging
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use Redux DevTools to travel through state history and debug your application.
      </p>
      <CodeBlock
        code={`// Configure store with DevTools
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: rootReducer,
  // DevTools are enabled by default in development
  devTools: process.env.NODE_ENV !== 'production'
});

// Custom DevTools configuration
const store = configureStore({
  reducer: rootReducer,
  devTools: {
    name: 'My App',
    actionCreators: { addTodo, removeTodo },
    trace: true, // Enable stack traces
    traceLimit: 25
  }
});

// Time-travel debugging workflow:
// 1. Open Redux DevTools in browser
// 2. See all dispatched actions in timeline
// 3. Click on any action to see state at that point
// 4. Use slider to jump to any point in history
// 5. See state diff between actions

// Action monitoring
// All actions are automatically logged:
dispatch(addTodo({ id: 1, text: 'Learn Redux' }));
// Appears in DevTools as: todos/addTodo

// State inspection
// Click on any action to see:
// - Action payload
// - State before action
// - State after action
// - Diff between states

// Jump to action
// Click on any action in timeline to:
// - See state at that exact moment
// - Understand what changed
// - Debug issues

// Skip actions
// Right-click on action to:
// - Skip action (remove from history)
// - Jump to action
// - Export state`}
        title="Time-travel Debugging"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Replay
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Replay actions to reproduce bugs and test state changes.
      </p>
      <CodeBlock
        code={`// Export actions for replay
// In DevTools:
// 1. Select actions you want to replay
// 2. Click "Export" button
// 3. Save actions to file

// Import and replay actions
import { store } from './store';

const actions = [
  { type: 'todos/addTodo', payload: { id: 1, text: 'Todo 1' } },
  { type: 'todos/addTodo', payload: { id: 2, text: 'Todo 2' } },
  { type: 'todos/toggleTodo', payload: 1 }
];

// Replay actions
actions.forEach(action => {
  store.dispatch(action);
});

// Replay with delay
async function replayActions(actions, delay = 100) {
  for (const action of actions) {
    store.dispatch(action);
    await new Promise(resolve => setTimeout(resolve, delay));
  }
}

// Export state snapshot
// In DevTools:
// 1. Navigate to desired state
// 2. Click "Export" button
// 3. Save state JSON

// Import state
const savedState = {
  todos: [{ id: 1, text: 'Todo 1', completed: false }],
  users: { currentUser: { id: 1, name: 'John' } }
};

// Replace entire state
store.dispatch({ type: '@@INIT' });
Object.keys(savedState).forEach(key => {
  store.dispatch({
    type: \`\${key}/REPLACE_STATE\`,
    payload: savedState[key]
  });
});`}
        title="Action Replay"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        State Inspection
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Inspect state at any point in time and understand state structure.
      </p>
      <CodeBlock
        code={`// State inspection features:
// 1. View current state tree
// 2. Search state by key or value
// 3. Filter state by path
// 4. Expand/collapse state tree
// 5. Copy state path or value

// State tree view
// Shows complete state structure:
{
  todos: {
    items: [...],
    loading: false
  },
  users: {
    currentUser: {...},
    list: [...]
  }
}

// Search state
// Use search box to find:
// - Keys: "todos", "user", etc.
// - Values: "John", 123, etc.

// Filter by path
// Filter state by path:
// - "todos.items"
// - "users.currentUser.name"

// Copy state
// Right-click on any value to:
// - Copy value
// - Copy path
// - Copy as JSON

// State diff view
// Compare states between actions:
// - Green: Added
// - Red: Removed
// - Yellow: Modified

// Monitor state changes
// Watch specific state paths:
// - Set up watchers
// - Get notified on changes
// - Debug state updates`}
        title="State Inspection"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Diff View
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        View differences between states to understand what changed.
      </p>
      <CodeBlock
        code={`// Diff view shows:
// - What was added
// - What was removed
// - What was modified

// Example diff:
// Before:
{
  todos: [
    { id: 1, text: 'Todo 1', completed: false }
  ]
}

// After (addTodo action):
{
  todos: [
    { id: 1, text: 'Todo 1', completed: false },
    { id: 2, text: 'Todo 2', completed: false }  // Added
  ]
}

// Diff view shows:
// + todos[1]: { id: 2, text: 'Todo 2', completed: false }

// Compare states
// In DevTools:
// 1. Select two actions
// 2. Click "Diff" button
// 3. See what changed between them

// Deep diff
// Shows nested changes:
{
  user: {
    profile: {
      name: 'John',  // Changed from 'Jane'
      email: 'john@example.com'
    }
  }
}

// Raw diff
// See raw JSON diff:
{
  "user.profile.name": {
    "old": "Jane",
    "new": "John"
  }
}`}
        title="Diff View"
      />
    </section>
  );
}

