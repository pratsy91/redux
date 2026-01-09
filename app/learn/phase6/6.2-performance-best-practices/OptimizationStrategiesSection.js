import CodeBlock from '../../../components/CodeBlock';

export default function OptimizationStrategiesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Optimization Strategies
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Minimizing Re-renders
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Prevent unnecessary component re-renders with proper selectors and memoization.
      </p>
      <CodeBlock
        code={`import { useSelector, shallowEqual } from 'react-redux';
import { memo } from 'react';
import { createSelector } from '@reduxjs/toolkit';

// ❌ BAD: Causes re-render on any state change
function TodoList() {
  const state = useSelector(state => state);
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Only re-renders when todos change
function TodoList() {
  const todos = useSelector(state => state.todos);
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Memoized selector
const selectTodos = createSelector(
  [(state) => state.todos],
  (todos) => todos
);

function TodoList() {
  const todos = useSelector(selectTodos);
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Component memoization
const TodoItem = memo(function TodoItem({ todo, onToggle }) {
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
    </div>
  );
});

// ✅ GOOD: Memoized callbacks
function TodoList() {
  const todos = useSelector(selectTodos);
  const dispatch = useDispatch();
  
  const handleToggle = useCallback((id) => {
    dispatch(toggleTodo(id));
  }, [dispatch]);
  
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={handleToggle}
        />
      ))}
    </ul>
  );
}

// ✅ GOOD: Shallow equality check
function TodoList() {
  const todos = useSelector(
    state => state.todos,
    shallowEqual // Only re-render if array reference changes
  );
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Multiple selectors
function TodoStats() {
  const todos = useSelector(state => state.todos);
  const filter = useSelector(state => state.filter);
  // Only re-renders if todos OR filter change
  return <div>{/* ... */}</div>;
}`}
        title="Minimizing Re-renders"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Selector Optimization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Optimize selectors for better performance.
      </p>
      <CodeBlock
        code={`import { createSelector } from '@reduxjs/toolkit';

// ✅ GOOD: Granular selectors
const getTodos = (state) => state.todos;
const getFilter = (state) => state.filter;

// Instead of one large selector, break into smaller ones
const getCompletedTodos = createSelector(
  [getTodos],
  (todos) => todos.filter(t => t.completed)
);

const getActiveTodos = createSelector(
  [getTodos],
  (todos) => todos.filter(t => !t.completed)
);

// ✅ GOOD: Early returns
const getExpensiveComputation = createSelector(
  [getTodos],
  (todos) => {
    if (todos.length === 0) return []; // Early return
    
    // Expensive computation only if needed
    return todos.map(/* expensive operation */);
  }
);

// ✅ GOOD: Avoid creating new objects unnecessarily
const getTodosStats = createSelector(
  [getTodos],
  (todos) => {
    // Reuse object structure
    const stats = {
      total: todos.length,
      completed: 0,
      active: 0
    };
    
    todos.forEach(todo => {
      if (todo.completed) stats.completed++;
      else stats.active++;
    });
    
    return stats;
  }
);

// ❌ BAD: Creating new arrays/objects every time
const getTodosStats = createSelector(
  [getTodos],
  (todos) => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length, // New array
    active: todos.filter(t => !t.completed).length    // New array
  })
);

// ✅ GOOD: Use reselect's resultFunc caching
const getSortedTodos = createSelector(
  [getTodos],
  (todos) => {
    // Only sorts if todos array reference changed
    return [...todos].sort((a, b) => a.createdAt - b.createdAt);
  }
);

// ✅ GOOD: Composed selectors
const getCompletedTodos = createSelector(
  [getTodos],
  (todos) => todos.filter(t => t.completed)
);

const getCompletedTodosCount = createSelector(
  [getCompletedTodos],
  (completedTodos) => completedTodos.length
);`}
        title="Selector Optimization"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        State Shape Optimization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Optimize state shape for better performance.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Normalized, flat state
const state = {
  todos: {
    byId: {
      '1': { id: '1', text: 'Todo 1', completed: false },
      '2': { id: '2', text: 'Todo 2', completed: true }
    },
    allIds: ['1', '2']
  }
};

// Benefits:
// - O(1) lookups by ID
// - Easy to update single items
// - No deep nesting
// - Better for selectors

// ❌ BAD: Nested, denormalized state
const badState = {
  todos: [
    {
      id: 1,
      text: 'Todo 1',
      user: {
        id: 1,
        name: 'John',
        posts: [
          { id: 1, title: 'Post 1' }
        ]
      }
    }
  ]
};

// ✅ GOOD: Keep state shallow
const state = {
  todos: {
    byId: { /* ... */ },
    allIds: [/* ... */]
  },
  users: {
    byId: { /* ... */ },
    allIds: [/* ... */]
  }
};

// ✅ GOOD: Use IDs for relationships
const state = {
  todos: {
    byId: {
      '1': { id: '1', text: 'Todo 1', userId: '1' }
    },
    allIds: ['1']
  },
  users: {
    byId: {
      '1': { id: '1', name: 'John' }
    },
    allIds: ['1']
  }
};

// Selector to join data
const selectTodosWithUsers = createSelector(
  [
    (state) => state.todos.byId,
    (state) => state.users.byId
  ],
  (todosById, usersById) => {
    return Object.values(todosById).map(todo => ({
      ...todo,
      user: usersById[todo.userId]
    }));
  }
);`}
        title="State Shape Optimization"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Bundle Size Optimization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Reduce bundle size for better performance.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Code splitting
// Lazy load features
const TodosFeature = lazy(() => import('./features/todos'));
const UsersFeature = lazy(() => import('./features/users'));

// ✅ GOOD: Tree shaking
// Use named exports
export { addTodo, toggleTodo } from './todosSlice';

// Instead of default export with everything
export default { addTodo, toggleTodo, deleteTodo, /* ... */ };

// ✅ GOOD: Dynamic imports
async function loadFeature() {
  const { featureReducer } = await import('./features/featureSlice');
  store.injectReducer('feature', featureReducer);
}

// ✅ GOOD: Remove unused code
// Use tools like webpack-bundle-analyzer to find unused code

// ✅ GOOD: Minimize dependencies
// Only import what you need
import { createSlice } from '@reduxjs/toolkit';
// Instead of
import * as RTK from '@reduxjs/toolkit';

// ✅ GOOD: Use production builds
// Redux Toolkit automatically removes dev code in production
const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

// ✅ GOOD: Split vendor bundles
// webpack.config.js
module.exports = {
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all'
        }
      }
    }
  }
};`}
        title="Bundle Size Optimization"
      />
    </section>
  );
}

