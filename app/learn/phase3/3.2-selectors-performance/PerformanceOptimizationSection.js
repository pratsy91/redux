import CodeBlock from '../../../components/CodeBlock';

export default function PerformanceOptimizationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Performance Optimization
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Preventing Unnecessary Re-renders
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use memoized selectors and React.memo to prevent unnecessary component re-renders.
      </p>
      <CodeBlock
        code={`import { useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { memo } from 'react';

// ❌ BAD: Component re-renders on any state change
function TodoList() {
  const todos = useSelector(state => state.todos);
  const filter = useSelector(state => state.filter);
  
  const visibleTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });
  
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Memoized selector
const getVisibleTodos = createSelector(
  [
    (state) => state.todos,
    (state) => state.filter
  ],
  (todos, filter) => {
    if (filter === 'completed') return todos.filter(t => t.completed);
    if (filter === 'active') return todos.filter(t => !t.completed);
    return todos;
  }
);

function TodoList() {
  const visibleTodos = useSelector(getVisibleTodos);
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Component memoization
const TodoItem = memo(function TodoItem({ todo }) {
  return <div>{todo.text}</div>;
});

// ✅ GOOD: Shallow equality check
const TodoList = memo(function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}, (prevProps, nextProps) => {
  // Custom comparison
  return prevProps.todos.length === nextProps.todos.length &&
         prevProps.todos.every((todo, i) => todo.id === nextProps.todos[i].id);
});

// ✅ GOOD: Multiple selectors
function TodoList() {
  const todos = useSelector(state => state.todos);
  const filter = useSelector(state => state.filter);
  const user = useSelector(state => state.user);
  
  // Only re-renders if todos, filter, or user change
  return <div>{/* ... */}</div>;
}`}
        title="Preventing Unnecessary Re-renders"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Selector Optimization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Optimize selectors for better performance.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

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
);`}
        title="Selector Optimization"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Component Memoization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use React.memo and useMemo to optimize component rendering.
      </p>
      <CodeBlock
        code={`import { memo, useMemo } from 'react';
import { useSelector } from 'react-redux';

// ✅ GOOD: Memoize expensive components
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

// ✅ GOOD: Memoize callbacks
function TodoList() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  
  const handleToggle = useMemo(
    () => (id) => dispatch(toggleTodo(id)),
    [dispatch]
  );
  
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

// ✅ GOOD: Memoize derived data
function TodoStats() {
  const todos = useSelector(state => state.todos);
  
  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  }), [todos]);
  
  return (
    <div>
      <div>Total: {stats.total}</div>
      <div>Completed: {stats.completed}</div>
      <div>Active: {stats.active}</div>
    </div>
  );
}

// ✅ GOOD: Memoize filtered lists
function FilteredTodoList({ filter }) {
  const todos = useSelector(state => state.todos);
  
  const filteredTodos = useMemo(() => {
    if (filter === 'all') return todos;
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos.filter(t => !t.completed);
  }, [todos, filter]);
  
  return (
    <ul>
      {filteredTodos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}`}
        title="Component Memoization"
      />
    </section>
  );
}

