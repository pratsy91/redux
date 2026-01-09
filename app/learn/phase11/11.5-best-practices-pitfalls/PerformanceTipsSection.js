import CodeBlock from '../../../components/CodeBlock';

export default function PerformanceTipsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Performance Tips
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Optimization Strategies
      </h3>
      <CodeBlock
        code={`// 1. Normalize state for O(1) lookups
{
  todos: {
    byId: { '1': {...}, '2': {...} },
    allIds: ['1', '2']
  }
}

// 2. Use memoized selectors
const selectTodos = createSelector(
  [(state) => state.todos],
  (todos) => todos.filter(t => t.completed)
);

// 3. React.memo for components
const TodoItem = React.memo(({ todo }) => {
  return <div>{todo.text}</div>;
});

// 4. Batch updates
import { batch } from 'react-redux';
batch(() => {
  dispatch(action1());
  dispatch(action2());
});

// 5. Lazy load reducers
const store = configureStore({
  reducer: {
    // Core reducers only
  }
});
// Inject dynamically when needed

// 6. Use RTK Query for data fetching
// Automatic caching and deduplication
const { data } = api.useGetUsersQuery();`}
        title="Performance Tips"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        When to Use Redux
      </h3>
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
        <li>✅ Multiple components need same state</li>
        <li>✅ State needs to be shared across routes</li>
        <li>✅ Complex state logic</li>
        <li>✅ Need time-travel debugging</li>
        <li>✅ State needs persistence</li>
        <li>❌ Simple local component state</li>
        <li>❌ Form state (use local state or form libraries)</li>
        <li>❌ UI-only state (use local state)</li>
      </ul>
    </section>
  );
}

