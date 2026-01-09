import CodeBlock from '../../../components/CodeBlock';

export default function APIRefrenceSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Redux Toolkit API Reference
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        configureStore()
      </h3>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(customMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
  preloadedState: { todos: [] }
});`}
        title="configureStore"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        createSlice()
      </h3>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
      return action.payload;
    });
  }
});

export const { addTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;`}
        title="createSlice"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        createAsyncThunk()
      </h3>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      if (!response.ok) {
        return rejectWithValue('Failed to fetch');
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Usage in reducer
extraReducers: (builder) => {
  builder
    .addCase(fetchUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    })
    .addCase(fetchUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
}`}
        title="createAsyncThunk"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        createAction()
      </h3>
      <CodeBlock
        code={`import { createAction } from '@reduxjs/toolkit';

const increment = createAction('INCREMENT');
const addTodo = createAction('ADD_TODO', (text) => ({
  payload: { id: Date.now(), text, completed: false }
}));

// Usage
dispatch(increment());
dispatch(addTodo('Learn Redux'));`}
        title="createAction"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        createReducer()
      </h3>
      <CodeBlock
        code={`import { createReducer } from '@reduxjs/toolkit';

const counterReducer = createReducer(0, (builder) => {
  builder
    .addCase('INCREMENT', (state) => state + 1)
    .addCase('DECREMENT', (state) => state - 1);
});

// Or with map object
const counterReducer = createReducer(0, {
  INCREMENT: (state) => state + 1,
  DECREMENT: (state) => state - 1
});`}
        title="createReducer"
      />
    </section>
  );
}

