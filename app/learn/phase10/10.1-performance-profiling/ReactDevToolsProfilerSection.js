import CodeBlock from '../../../components/CodeBlock';

export default function ReactDevToolsProfilerSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        React DevTools Profiler
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use React DevTools Profiler to identify performance issues in Redux-connected components.
      </p>
      <CodeBlock
        code={`// Profiling Redux components
// 1. Open React DevTools
// 2. Go to Profiler tab
// 3. Click Record
// 4. Interact with your app
// 5. Stop recording
// 6. Analyze results

// Component profiling
function TodoList() {
  const todos = useSelector(state => state.todos);
  // This component will appear in profiler
  return <div>{/* ... */}</div>;
}

// Identifying re-renders
// In Profiler, look for:
// - Components that render frequently
// - Components with long render times
// - Unnecessary re-renders

// Profiling with useMemo
import { useMemo } from 'react';

function ExpensiveComponent({ todos }) {
  const processedTodos = useMemo(() => {
    // Expensive computation
    return todos.map(/* ... */);
  }, [todos]);
  
  return <div>{/* ... */}</div>;
}

// Profiling with React.memo
const TodoItem = React.memo(function TodoItem({ todo, onToggle }) {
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

// Profiling Redux selectors
// Use Profiler to see selector execution time
const selectExpensiveData = createSelector(
  [(state) => state.data],
  (data) => {
    // This will show up in profiler
    return expensiveComputation(data);
  }
);

// Profiling tips:
// 1. Record multiple interactions
// 2. Look for flame graph patterns
// 3. Check commit times
// 4. Identify render cascades
// 5. Use "Why did this render?" feature`}
        title="React DevTools Profiler"
      />
    </section>
  );
}

