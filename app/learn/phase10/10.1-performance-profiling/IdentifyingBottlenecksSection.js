import CodeBlock from '../../../components/CodeBlock';

export default function IdentifyingBottlenecksSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Identifying Bottlenecks
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Identify performance bottlenecks in Redux applications.
      </p>
      <CodeBlock
        code={`// Common bottlenecks:

// 1. Unnecessary re-renders
// Problem: Component re-renders on every state change
function Component() {
  const state = useSelector(state => state); // Re-renders on any change
  return <div>{/* ... */}</div>;
}

// Solution: Select only needed state
function Component() {
  const todos = useSelector(state => state.todos); // Only re-renders when todos change
  return <div>{/* ... */}</div>;
}

// 2. Expensive selectors
// Problem: Selector runs expensive computation every time
const selectExpensive = (state) => {
  return state.data.map(/* expensive operation */);
};

// Solution: Memoize selector
const selectExpensive = createSelector(
  [(state) => state.data],
  (data) => data.map(/* expensive operation */)
);

// 3. Large state objects
// Problem: Large state causes slow updates
const state = {
  items: Array(10000).fill(/* ... */)
};

// Solution: Normalize state
const state = {
  items: {
    byId: { /* ... */ },
    allIds: [/* ... */]
  }
};

// 4. Deep nesting
// Problem: Deeply nested state is slow to update
const state = {
  a: { b: { c: { d: { value: 1 } } } }
};

// Solution: Flatten state structure
const state = {
  a_b_c_d_value: 1
};

// 5. Frequent dispatches
// Problem: Too many actions dispatched
for (let i = 0; i < 1000; i++) {
  dispatch({ type: 'UPDATE', payload: i });
}

// Solution: Batch updates
dispatch({
  type: 'BATCH_UPDATE',
  payload: Array.from({ length: 1000 }, (_, i) => i)
});

// Performance measurement
function measurePerformance(fn) {
  const start = performance.now();
  fn();
  const end = performance.now();
  console.log(\`Execution time: \${end - start}ms\`);
}

// Measure selector performance
measurePerformance(() => {
  const result = selectExpensive(store.getState());
});

// Measure reducer performance
measurePerformance(() => {
  store.dispatch({ type: 'ACTION' });
});`}
        title="Identifying Bottlenecks"
      />
    </section>
  );
}

