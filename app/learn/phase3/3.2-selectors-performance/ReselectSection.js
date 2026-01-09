import CodeBlock from '../../../components/CodeBlock';

export default function ReselectSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Reselect Library
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        createSelector()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create memoized selectors that only recalculate when inputs change.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Input selectors (simple, not memoized)
const getTodos = (state) => state.todos;
const getVisibilityFilter = (state) => state.visibilityFilter;

// Memoized selector
const getVisibleTodos = createSelector(
  [getTodos, getVisibilityFilter],
  (todos, filter) => {
    switch (filter) {
      case 'SHOW_ALL':
        return todos;
      case 'SHOW_COMPLETED':
        return todos.filter(todo => todo.completed);
      case 'SHOW_ACTIVE':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  }
);

// Usage
const visibleTodos = getVisibleTodos(state);

// Only recalculates if getTodos or getVisibilityFilter return different values`}
        title="createSelector()"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Memoization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Memoization prevents unnecessary recalculations and improves performance.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Memoization works by:
// 1. Storing previous input values
// 2. Comparing new inputs with previous inputs (shallow equality)
// 3. Only recalculating if inputs changed
// 4. Returning cached result if inputs unchanged

const getTodos = (state) => state.todos;
const getFilter = (state) => state.filter;

const getFilteredTodos = createSelector(
  [getTodos, getFilter],
  (todos, filter) => {
    console.log('Recalculating...'); // Only logs when inputs change
    return todos.filter(todo => {
      if (filter === 'completed') return todo.completed;
      if (filter === 'active') return !todo.completed;
      return true;
    });
  }
);

// First call - calculates
const result1 = getFilteredTodos(state); // Logs: "Recalculating..."

// Second call with same state - uses cache
const result2 = getFilteredTodos(state); // No log, returns cached result

// Call with different filter - recalculates
const newState = { ...state, filter: 'active' };
const result3 = getFilteredTodos(newState); // Logs: "Recalculating..."

// Custom equality check
const getFilteredTodos = createSelector(
  [getTodos, getFilter],
  (todos, filter) => todos.filter(/* ... */),
  {
    memoizeOptions: {
      equalityCheck: (a, b) => a === b, // Custom equality
      maxSize: 1 // Cache size
    }
  }
);`}
        title="Memoization"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Selector Composition
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Compose selectors to build complex data transformations.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Base selectors
const getTodos = (state) => state.todos;
const getUsers = (state) => state.users;

// Composed selectors
const getCompletedTodos = createSelector(
  [getTodos],
  (todos) => todos.filter(todo => todo.completed)
);

const getActiveTodos = createSelector(
  [getTodos],
  (todos) => todos.filter(todo => !todo.completed)
);

const getCompletedTodosCount = createSelector(
  [getCompletedTodos],
  (completedTodos) => completedTodos.length
);

// Using other selectors as input
const getTodosWithUsers = createSelector(
  [getTodos, getUsers],
  (todos, users) => todos.map(todo => ({
    ...todo,
    user: users[todo.userId]
  }))
);

// Complex composition
const getCompletedTodosWithUsers = createSelector(
  [getCompletedTodos, getUsers],
  (completedTodos, users) => completedTodos.map(todo => ({
    ...todo,
    user: users[todo.userId]
  }))
);

// Usage
const completedCount = getCompletedTodosCount(state);
const todosWithUsers = getTodosWithUsers(state);`}
        title="Selector Composition"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Input Selectors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Input selectors extract data from state and are used as inputs to memoized selectors.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Input selectors are simple functions
const getTodos = (state) => state.todos;
const getVisibilityFilter = (state) => state.visibilityFilter;
const getUser = (state) => state.user;

// Can be used directly
const todos = getTodos(state);

// Or as inputs to memoized selectors
const getVisibleTodos = createSelector(
  [getTodos, getVisibilityFilter],
  (todos, filter) => {
    // todos and filter are results of input selectors
    return todos.filter(/* ... */);
  }
);

// Multiple input selectors
const getTodosByUser = createSelector(
  [getTodos, getUser],
  (todos, user) => {
    return todos.filter(todo => todo.userId === user.id);
  }
);

// Input selectors can be inline
const getVisibleTodos = createSelector(
  [
    (state) => state.todos,
    (state) => state.visibilityFilter
  ],
  (todos, filter) => {
    return todos.filter(/* ... */);
  }
);`}
        title="Input Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Output Selectors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Output selectors are the result functions that transform input selector results.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Output selector is the last function
const getVisibleTodos = createSelector(
  [getTodos, getVisibilityFilter], // Input selectors
  (todos, filter) => { // Output selector
    // This function receives results from input selectors
    // and returns the final computed value
    switch (filter) {
      case 'SHOW_ALL':
        return todos;
      case 'SHOW_COMPLETED':
        return todos.filter(todo => todo.completed);
      case 'SHOW_ACTIVE':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  }
);

// Output selector can return any value
const getTodosStats = createSelector(
  [getTodos],
  (todos) => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
    completionRate: todos.length > 0
      ? todos.filter(t => t.completed).length / todos.length
      : 0
  })
);

// Output selector with multiple inputs
const getTodosByUserAndStatus = createSelector(
  [getTodos, getUser, getVisibilityFilter],
  (todos, user, filter) => {
    let filtered = todos.filter(todo => todo.userId === user.id);
    
    if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    } else if (filter === 'active') {
      filtered = filtered.filter(todo => !todo.completed);
    }
    
    return filtered;
  }
);`}
        title="Output Selectors"
      />
    </section>
  );
}

