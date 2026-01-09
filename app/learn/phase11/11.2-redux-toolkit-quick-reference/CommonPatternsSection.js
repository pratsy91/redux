import CodeBlock from '../../../components/CodeBlock';

export default function CommonPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Common Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Normalized State
      </h3>
      <CodeBlock
        code={`// ✅ Normalized (flat)
{
  todos: {
    byId: {
      '1': { id: '1', text: 'Todo 1' },
      '2': { id: '2', text: 'Todo 2' }
    },
    allIds: ['1', '2']
  }
}

// ❌ Denormalized (nested)
{
  todos: [
    { id: '1', text: 'Todo 1', user: { id: 1, name: 'John' } }
  ]
}`}
        title="Normalized State"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Memoized Selectors
      </h3>
      <CodeBlock
        code={`import { createSelector } from '@reduxjs/toolkit';

const selectTodos = (state) => state.todos;
const selectFilter = (state) => state.filter;

const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => {
    switch (filter) {
      case 'SHOW_COMPLETED':
        return todos.filter(t => t.completed);
      case 'SHOW_ACTIVE':
        return todos.filter(t => !t.completed);
      default:
        return todos;
    }
  }
);`}
        title="Memoized Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Typed Hooks (TypeScript)
      </h3>
      <CodeBlock
        code={`import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Usage
const todos = useAppSelector(state => state.todos);
const dispatch = useAppDispatch();`}
        title="Typed Hooks"
      />
    </section>
  );
}

