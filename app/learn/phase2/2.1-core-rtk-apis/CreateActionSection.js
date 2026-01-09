import CodeBlock from '../../../components/CodeBlock';

export default function CreateActionSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        createAction()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Creator Factories
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">createAction()</code> creates action creators with consistent structure.
      </p>
      <CodeBlock
        code={`import { createAction } from '@reduxjs/toolkit';

// Simple action creator
const increment = createAction('counter/increment');

// Usage
const action = increment();
// Returns: { type: 'counter/increment' }

store.dispatch(increment());

// Action creator with payload
const addTodo = createAction('todos/add');

const action = addTodo({ id: 1, text: 'Learn Redux' });
// Returns: { type: 'todos/add', payload: { id: 1, text: 'Learn Redux' } }

// Action creator with prepare callback
const addTodoWithMeta = createAction('todos/add', (text) => {
  return {
    payload: {
      id: Date.now(),
      text,
      completed: false
    },
    meta: {
      timestamp: new Date().toISOString()
    }
  };
});

const action = addTodoWithMeta('Learn Redux');
// Returns: {
//   type: 'todos/add',
//   payload: { id: 123, text: 'Learn Redux', completed: false },
//   meta: { timestamp: '2024-01-01T00:00:00.000Z' }
// }`}
        title="Action Creator Factories"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Type Helpers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Access action types and create type guards.
      </p>
      <CodeBlock
        code={`import { createAction } from '@reduxjs/toolkit';

const increment = createAction('counter/increment');
const addTodo = createAction('todos/add');

// Get action type string
console.log(increment.type); // 'counter/increment'
console.log(addTodo.type); // 'todos/add'

// Type guard function
const isIncrementAction = increment.match;

// Usage
const action = { type: 'counter/increment' };
if (isIncrementAction(action)) {
  console.log('This is an increment action');
}

// In reducer
const counterReducer = createReducer(0, (builder) => {
  builder
    .addCase(increment, (state) => state + 1)
    .addCase(addTodo, (state) => state) // Type-safe!
});

// Match function for type checking
function handleAction(action) {
  if (increment.match(action)) {
    // TypeScript knows action is increment action
    console.log('Increment action');
  } else if (addTodo.match(action)) {
    // TypeScript knows action is addTodo action
    console.log('Add todo action:', action.payload);
  }
}`}
        title="Action Type Helpers"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Creator Utilities
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Additional utilities for working with action creators.
      </p>
      <CodeBlock
        code={`import { createAction } from '@reduxjs/toolkit';

// Action creator with default payload
const setUser = createAction('user/set', (user = null) => ({
  payload: user
}));

setUser(); // { type: 'user/set', payload: null }
setUser({ id: 1, name: 'John' }); // { type: 'user/set', payload: { id: 1, name: 'John' } }

// Action creator with validation
const updateTodo = createAction('todos/update', (id, updates) => {
  if (!id) {
    throw new Error('Todo ID is required');
  }
  return {
    payload: { id, ...updates }
  };
});

// Action creator with error handling
const fetchUser = createAction('user/fetch', (userId) => {
  return {
    payload: { userId },
    meta: { timestamp: Date.now() }
  };
});

// Using in async thunk
const fetchUserAsync = createAsyncThunk(
  'user/fetchAsync',
  async (userId, { dispatch }) => {
    dispatch(fetchUser(userId)); // Dispatch sync action
    const user = await api.getUser(userId);
    return user;
  }
);

// Action creator composition
const actions = {
  increment: createAction('counter/increment'),
  decrement: createAction('counter/decrement'),
  reset: createAction('counter/reset')
};

// Batch actions
const batchActions = [
  actions.increment(),
  actions.increment(),
  actions.decrement()
];

batchActions.forEach(action => store.dispatch(action));`}
        title="Action Creator Utilities"
      />
    </section>
  );
}

