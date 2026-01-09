import CodeBlock from '../../../components/CodeBlock';

export default function ReselectSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        reselect
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create memoized selectors for efficient state access.
      </p>
      <CodeBlock
        code={`// Installation
// npm install reselect

// Basic selector
import { createSelector } from 'reselect';

const selectTodos = (state) => state.todos;

const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(todo => todo.completed)
);

// Multiple input selectors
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
);

// Parameterized selectors
const selectTodoById = createSelector(
  [selectTodos, (state, id) => id],
  (todos, id) => todos.find(todo => todo.id === id)
);

// Usage
const todo = useSelector(state => selectTodoById(state, 123));

// Composed selectors
const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(t => t.completed)
);

const selectCompletedTodosCount = createSelector(
  [selectCompletedTodos],
  (completedTodos) => completedTodos.length
);

// Custom equality check
import { createSelectorCreator, defaultMemoize } from 'reselect';
import { isEqual } from 'lodash';

const createDeepEqualSelector = createSelectorCreator(
  defaultMemoize,
  isEqual
);

const selectTodos = createDeepEqualSelector(
  [(state) => state.todos],
  (todos) => todos
);`}
        title="reselect"
      />
    </section>
  );
}

