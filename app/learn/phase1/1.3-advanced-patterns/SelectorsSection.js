import CodeBlock from '../../../components/CodeBlock';

export default function SelectorsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Selector Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        What Selectors Are
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Selectors are functions that extract specific pieces of state. They encapsulate state shape knowledge.
      </p>
      <CodeBlock
        code={`// Basic selectors
const getTodos = (state) => state.todos;
const getUser = (state) => state.user;
const getVisibilityFilter = (state) => state.visibilityFilter;

// Computed selectors
const getVisibleTodos = (state) => {
  const todos = getTodos(state);
  const filter = getVisibilityFilter(state);
  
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
};

const getCompletedTodosCount = (state) => {
  const todos = getTodos(state);
  return todos.filter(todo => todo.completed).length;
};

// Usage in components
function TodoList() {
  const todos = useSelector(getVisibleTodos);
  const count = useSelector(getCompletedTodosCount);
  // ...
}

// Benefits:
// - Encapsulate state shape
// - Reusable across components
// - Easy to test
// - Can be memoized for performance`}
        title="Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Memoized Selectors (reselect basics)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Memoized selectors prevent unnecessary recalculations when state hasn't changed.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Input selectors (simple, not memoized)
const getTodos = (state) => state.todos;
const getVisibilityFilter = (state) => state.visibilityFilter;

// Memoized selector
// Only recalculates if getTodos or getVisibilityFilter return different values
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

// Composing selectors
const getCompletedTodos = createSelector(
  [getTodos],
  (todos) => todos.filter(todo => todo.completed)
);

const getCompletedTodosCount = createSelector(
  [getCompletedTodos],
  (completedTodos) => completedTodos.length
);

// Parameterized selectors
const getTodoById = createSelector(
  [getTodos, (state, todoId) => todoId],
  (todos, todoId) => todos.find(todo => todo.id === todoId)
);

// Usage
const visibleTodos = getVisibleTodos(state);
const todo = getTodoById(state, 123);

// Benefits:
// - Only recalculates when inputs change
// - Prevents unnecessary re-renders
// - Improves performance
// - Easy to compose`}
        title="Memoized Selectors"
      />
    </section>
  );
}

