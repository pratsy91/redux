import CodeBlock from '../../../components/CodeBlock';

export default function NamingConventionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Naming Conventions
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Types
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use consistent naming conventions for action types.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Feature/action format
'todos/add'
'todos/toggle'
'todos/delete'
'user/login'
'user/logout'
'auth/setToken'

// ✅ GOOD: With domain prefix
'app/todos/add'
'app/user/update'
'app/auth/login'

// ❌ BAD: Inconsistent
'ADD_TODO'
'toggleTodo'
'delete-todo'
'USER_LOGIN'

// Action type constants
// features/todos/actionTypes.js
export const ActionTypes = {
  ADD: 'todos/add',
  TOGGLE: 'todos/toggle',
  DELETE: 'todos/delete',
  FETCH_START: 'todos/fetch/start',
  FETCH_SUCCESS: 'todos/fetch/success',
  FETCH_FAILURE: 'todos/fetch/failure'
};

// With createAction
import { createAction } from '@reduxjs/toolkit';

export const addTodo = createAction('todos/add');
export const toggleTodo = createAction('todos/toggle');

// Action type follows pattern: feature/action
console.log(addTodo.type); // 'todos/add'

// Async thunk action types
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk('todos/fetch', async () => {
  // ...
});

// Generates:
// - todos/fetch/pending
// - todos/fetch/fulfilled
// - todos/fetch/rejected`}
        title="Action Types"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Selectors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use consistent naming for selectors.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: select prefix
selectTodos
selectUser
selectCompletedTodos
selectUserById
selectTodosByUser

// ✅ GOOD: get prefix (alternative)
getTodos
getUser
getCompletedTodos

// ❌ BAD: Inconsistent
todos
getTodos
selectTodos
todosSelector

// Selector naming patterns
// features/todos/todosSelectors.js
import { createSelector } from '@reduxjs/toolkit';

// Base selectors
const selectTodosState = (state) => state.todos;

// Simple selectors
export const selectTodos = (state) => state.todos.items;
export const selectTodosLoading = (state) => state.todos.loading;
export const selectTodosError = (state) => state.todos.error;

// Memoized selectors
export const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(todo => todo.completed)
);

export const selectActiveTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(todo => !todo.completed)
);

// Parameterized selectors
export const selectTodoById = createSelector(
  [selectTodos, (state, id) => id],
  (todos, id) => todos.find(todo => todo.id === id)
);

// Composed selectors
export const selectTodosCount = createSelector(
  [selectTodos],
  (todos) => todos.length
);

export const selectCompletedTodosCount = createSelector(
  [selectCompletedTodos],
  (completedTodos) => completedTodos.length
);

// Usage
const todos = useSelector(selectTodos);
const completedCount = useSelector(selectCompletedTodosCount);
const todo = useSelector(state => selectTodoById(state, 123));`}
        title="Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Slices
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use consistent naming for slices and their exports.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Feature name + Slice suffix
todosSlice
usersSlice
authSlice

// ✅ GOOD: Feature name + Reducer suffix (for reducer export)
todosReducer
usersReducer
authReducer

// ❌ BAD: Inconsistent
todos
todosReducer
todosSlice
todoSlice

// Slice naming pattern
// features/todos/todosSlice.js
import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos', // Should match feature name
  initialState: [],
  reducers: {
    // Reducer names should be verbs
    addTodo: (state, action) => { /* ... */ },
    toggleTodo: (state, action) => { /* ... */ },
    deleteTodo: (state, action) => { /* ... */ },
    updateTodo: (state, action) => { /* ... */ },
    clearTodos: (state) => { /* ... */ }
  }
});

// Export pattern
export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
  clearTodos
} = todosSlice.actions;

export default todosSlice.reducer;

// Import pattern
import todosReducer, {
  addTodo,
  toggleTodo
} from './features/todos/todosSlice';

// Or using barrel exports
import { todosReducer, addTodo, toggleTodo } from './features/todos';

// File naming
// ✅ GOOD
todosSlice.js
usersSlice.js
authSlice.js

// ❌ BAD
todoSlice.js
userSlice.js
auth.js
slice.js`}
        title="Slices"
      />
    </section>
  );
}

