import CodeBlock from '../../../components/CodeBlock';

export default function TypeScriptToolingSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        TypeScript Tooling
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use TypeScript with Redux for type safety and better developer experience.
      </p>
      <CodeBlock
        code={`// Typed hooks
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Typed store
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed slice
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodosState {
  items: Todo[];
  loading: boolean;
}

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false } as TodosState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.items.push(action.payload);
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }
  }
});

// Typed async thunk
import { createAsyncThunk } from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
}

export const fetchUser = createAsyncThunk<User, number>(
  'user/fetch',
  async (userId) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    return await response.json();
  }
);

// Typed selectors
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

const selectTodos = (state: RootState) => state.todos.items;

export const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(t => t.completed)
);

// Typed RTK Query
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface User {
  id: number;
  name: string;
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => '/users'
    }),
    getUser: builder.query<User, number>({
      query: (id) => \`/users/\${id}\`
    })
  })
});

// Type-safe hooks
const { data, isLoading } = api.useGetUsersQuery();
// data is typed as User[] | undefined`}
        title="TypeScript Tooling"
      />
    </section>
  );
}

