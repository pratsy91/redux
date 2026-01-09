import CodeBlock from '../../../components/CodeBlock';

export default function CommonPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Common Code Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Complete Redux Setup
      </h3>
      <CodeBlock
        code={`// store.js
import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './features/todos/todosSlice';
import usersReducer from './features/users/usersSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// App.js
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}`}
        title="Complete Setup"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Slice with Async Thunk
      </h3>
      <CodeBlock
        code={`import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk(
  'todos/fetch',
  async () => {
    const response = await fetch('/api/todos');
    return await response.json();
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { addTodo } = todosSlice.actions;
export default todosSlice.reducer;`}
        title="Slice with Async"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Component with Redux
      </h3>
      <CodeBlock
        code={`import { useAppSelector, useAppDispatch } from './hooks';
import { fetchTodos, addTodo } from './features/todos/todosSlice';

function TodoList() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.todos);
  
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);
  
  const handleAdd = () => {
    dispatch(addTodo({ id: Date.now(), text: 'New Todo' }));
  };
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <button onClick={handleAdd}>Add Todo</button>
      {items.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
}`}
        title="Component Usage"
      />
    </section>
  );
}

