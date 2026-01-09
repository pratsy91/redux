import CodeBlock from '../../../components/CodeBlock';

export default function TypeScriptSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        TypeScript Integration
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Typed Hooks
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use typed hooks for type-safe Redux interactions.
      </p>
      <CodeBlock
        code={`import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Usage in components
function TodoList() {
  const dispatch = useAppDispatch();
  const todos = useAppSelector(state => state.todos.items);
  
  // TypeScript knows the types
  const handleAdd = () => {
    dispatch(addTodo({ id: 1, text: 'New todo' })); // Type-safe
  };
  
  return <div>{/* ... */}</div>;
}

// Typed hooks with RTK Query
import { useGetTodosQuery } from './apiSlice';

function TodoList() {
  // useGetTodosQuery is automatically typed
  const { data, isLoading, error } = useGetTodosQuery();
  
  // TypeScript knows data is Todo[] | undefined
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;
  
  return (
    <ul>
      {data?.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}`}
        title="Typed Hooks"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Typed Selectors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create type-safe selectors with TypeScript.
      </p>
      <CodeBlock
        code={`import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

// Typed selector
const selectTodos = (state: RootState) => state.todos.items;

// Typed memoized selector
const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(todo => todo.completed)
);

// Typed parameterized selector
const selectTodoById = createSelector(
  [selectTodos, (state: RootState, id: number) => id],
  (todos, id) => todos.find(todo => todo.id === id)
);

// Usage
function TodoItem({ id }: { id: number }) {
  const todo = useAppSelector(state => selectTodoById(state, id));
  // TypeScript knows todo is Todo | undefined
  
  if (!todo) return null;
  
  return <div>{todo.text}</div>;
}

// Typed cross-slice selector
const selectTodosWithUsers = createSelector(
  [
    (state: RootState) => state.todos.items,
    (state: RootState) => state.users.byId
  ],
  (todos, users) => todos.map(todo => ({
    ...todo,
    user: users[todo.userId]
  }))
);`}
        title="Typed Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Typed Actions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Type actions and action creators for type safety.
      </p>
      <CodeBlock
        code={`import { createAction, createSlice, PayloadAction } from '@reduxjs/toolkit';

// Typed action creator
interface AddTodoPayload {
  id: number;
  text: string;
  completed: boolean;
}

const addTodo = createAction<AddTodoPayload>('todos/add');

// Usage
dispatch(addTodo({ id: 1, text: 'Learn Redux', completed: false }));

// Typed slice actions
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const todosSlice = createSlice({
  name: 'todos',
  initialState: [] as Todo[],
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }
  }
});

// Export typed actions
export const { addTodo, toggleTodo } = todosSlice.actions;

// Typed async thunk
import { createAsyncThunk } from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
}

export const fetchUser = createAsyncThunk<User, number>(
  'user/fetch',
  async (userId: number) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    return await response.json();
  }
);

// Usage
dispatch(fetchUser(123)); // TypeScript ensures userId is number`}
        title="Typed Actions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Typed Slices
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create fully typed slices with TypeScript.
      </p>
      <CodeBlock
        code={`import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define types
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodosState {
  items: Todo[];
  filter: 'all' | 'active' | 'completed';
  loading: boolean;
  error: string | null;
}

// Typed slice
const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all',
    loading: false,
    error: null
  } as TodosState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.items.push(action.payload);
    },
    setFilter: (state, action: PayloadAction<'all' | 'active' | 'completed'>) => {
      state.filter = action.payload;
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch todos';
      });
  }
});

// Typed store
import { configureStore } from '@reduxjs/toolkit';
import type { TypedUseSelectorHook } from 'react-redux';

export const store = configureStore({
  reducer: {
    todos: todosSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;`}
        title="Typed Slices"
      />
    </section>
  );
}

