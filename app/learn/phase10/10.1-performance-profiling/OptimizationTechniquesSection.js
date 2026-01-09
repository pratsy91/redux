import CodeBlock from '../../../components/CodeBlock';

export default function OptimizationTechniquesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Optimization Techniques
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Apply optimization techniques to improve Redux performance.
      </p>
      <CodeBlock
        code={`// 1. Memoize selectors
import { createSelector } from '@reduxjs/toolkit';

// Before
const selectTodos = (state) => state.todos.filter(t => t.completed);

// After
const selectCompletedTodos = createSelector(
  [(state) => state.todos],
  (todos) => todos.filter(t => t.completed)
);

// 2. Use React.memo
const TodoItem = React.memo(function TodoItem({ todo, onToggle }) {
  return <div>{/* ... */}</div>;
}, (prevProps, nextProps) => {
  return prevProps.todo.id === nextProps.todo.id &&
         prevProps.todo.completed === nextProps.todo.completed;
});

// 3. Normalize state
// Before
const state = {
  todos: [
    { id: 1, user: { id: 1, name: 'John' } }
  ]
};

// After
const state = {
  todos: {
    byId: { 1: { id: 1, userId: 1 } },
    allIds: [1]
  },
  users: {
    byId: { 1: { id: 1, name: 'John' } },
    allIds: [1]
  }
};

// 4. Batch updates
import { batch } from 'react-redux';

batch(() => {
  dispatch(action1());
  dispatch(action2());
  dispatch(action3());
});

// 5. Lazy load reducers
const store = configureStore({
  reducer: {
    // Core reducers
    auth: authReducer
  }
});

// Inject reducer dynamically
function injectReducer(name, reducer) {
  store.replaceReducer(
    combineReducers({
      ...store.getState(),
      [name]: reducer
    })
  );
}

// 6. Use Immer efficiently
// RTK uses Immer automatically
// Avoid manual spreading when not needed
const slice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    // Immer handles immutability
    addTodo: (state, action) => {
      state.push(action.payload); // Direct mutation (Immer handles it)
    }
  }
});

// 7. Optimize action creators
// Before: Creates new function every render
function Component() {
  const handleClick = () => {
    dispatch({ type: 'ACTION', payload: data });
  };
}

// After: Memoize callback
function Component() {
  const handleClick = useCallback(() => {
    dispatch({ type: 'ACTION', payload: data });
  }, [data]);
}

// 8. Virtual scrolling for large lists
import { FixedSizeList } from 'react-window';

function TodoList({ todos }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={todos.length}
      itemSize={50}
    >
      {({ index, style }) => (
        <div style={style}>
          <TodoItem todo={todos[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}

// 9. Debounce frequent actions
import { debounce } from 'lodash';

const debouncedDispatch = debounce((action) => {
  dispatch(action);
}, 300);

// 10. Use RTK Query for data fetching
// Automatic caching and deduplication
const { data } = api.useGetUsersQuery();`}
        title="Optimization Techniques"
      />
    </section>
  );
}

