import CodeBlock from '../../../components/CodeBlock';

export default function ReduxDevToolsPerformanceSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Redux DevTools Performance
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use Redux DevTools to monitor and analyze Redux performance.
      </p>
      <CodeBlock
        code={`// Performance monitoring in DevTools
// 1. Open Redux DevTools
// 2. Look at action timeline
// 3. Check action execution time
// 4. Monitor state size

// Action performance
// DevTools shows:
// - Action dispatch time
// - State update time
// - Total time per action

// State size monitoring
// Check state size in DevTools:
// - Large state objects
// - Deeply nested state
// - Unnecessary data in state

// Performance middleware
const performanceMiddleware = (store) => (next) => (action) => {
  const startTime = performance.now();
  const result = next(action);
  const endTime = performance.now();
  
  if (endTime - startTime > 10) { // Log slow actions
    console.warn(\`Slow action: \${action.type} took \${endTime - startTime}ms\`);
  }
  
  return result;
};

// Action frequency monitoring
const actionFrequencyMiddleware = (store) => (next) => (action) => {
  const actionCount = store.getState()._performance?.actionCount || 0;
  
  store.dispatch({
    type: '_PERFORMANCE/ACTION_COUNT',
    payload: actionCount + 1
  });
  
  return next(action);
};

// State diff performance
// DevTools shows state diffs
// Large diffs indicate:
// - Inefficient state updates
// - Unnecessary state changes
// - Deep cloning issues

// Optimize state updates
// Before: Creates new object every time
const reducer = (state, action) => {
  return {
    ...state,
    todos: state.todos.map(todo => ({ ...todo }))
  };
};

// After: Only update when needed
const reducer = (state, action) => {
  if (action.type === 'TOGGLE_TODO') {
    return {
      ...state,
      todos: state.todos.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    };
  }
  return state;
};`}
        title="Redux DevTools Performance"
      />
    </section>
  );
}

