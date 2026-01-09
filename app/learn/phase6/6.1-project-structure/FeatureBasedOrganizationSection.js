import CodeBlock from '../../../components/CodeBlock';

export default function FeatureBasedOrganizationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Feature-based Organization
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Slice Organization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Organize slices by feature for better maintainability and scalability.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Feature-based organization
src/
  features/
    todos/
      todosSlice.js
      todosSelectors.js
      TodoList.js
      TodoItem.js
      index.js
    users/
      usersSlice.js
      usersSelectors.js
      UserProfile.js
      index.js
    auth/
      authSlice.js
      authSelectors.js
      LoginForm.js
      index.js
  store/
    store.js
    rootReducer.js
  shared/
    components/
    utils/

// ❌ BAD: Type-based organization
src/
  slices/
    todosSlice.js
    usersSlice.js
    authSlice.js
  components/
    TodoList.js
    UserProfile.js
    LoginForm.js

// Feature slice structure
// features/todos/todosSlice.js
import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    }
  }
});

export const { addTodo } = todosSlice.actions;
export default todosSlice.reducer;

// features/todos/todosSelectors.js
import { createSelector } from '@reduxjs/toolkit';

const selectTodos = (state) => state.todos;

export const selectAllTodos = createSelector(
  [selectTodos],
  (todos) => todos
);

export const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(todo => todo.completed)
);

// features/todos/index.js (barrel export)
export { default as todosReducer } from './todosSlice';
export * from './todosSlice';
export * from './todosSelectors';
export { default as TodoList } from './TodoList';
export { default as TodoItem } from './TodoItem';`}
        title="Slice Organization"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Feature Modules
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create self-contained feature modules with all related code.
      </p>
      <CodeBlock
        code={`// Feature module structure
features/
  todos/
    // Redux logic
    todosSlice.js
    todosSelectors.js
    todosThunks.js
    
    // Components
    TodoList.js
    TodoItem.js
    TodoForm.js
    
    // Types (if using TypeScript)
    types.ts
    
    // Tests
    todosSlice.test.js
    todosSelectors.test.js
    TodoList.test.js
    
    // Index file
    index.js

// Complete feature example
// features/todos/todosSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk(
  'todos/fetch',
  async () => {
    const response = await fetch('/api/todos');
    return await response.json();
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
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
export default todosSlice.reducer;

// features/todos/todosSelectors.js
import { createSelector } from '@reduxjs/toolkit';

const selectTodosState = (state) => state.todos;

export const selectTodos = createSelector(
  [selectTodosState],
  (todos) => todos.items
);

export const selectTodosLoading = createSelector(
  [selectTodosState],
  (todos) => todos.loading
);

// features/todos/index.js
export { default as todosReducer, addTodo, fetchTodos } from './todosSlice';
export * from './todosSelectors';
export { default as TodoList } from './TodoList';
export { default as TodoItem } from './TodoItem';
export { default as TodoForm } from './TodoForm';`}
        title="Feature Modules"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Shared Utilities
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Organize shared utilities and common code.
      </p>
      <CodeBlock
        code={`// Shared utilities structure
src/
  shared/
    utils/
      api.js          // API utilities
      validation.js   // Validation helpers
      formatting.js   // Formatting utilities
    components/
      Button.js
      Input.js
      Modal.js
    hooks/
      useDebounce.js
      useLocalStorage.js
    constants/
      actionTypes.js
      routes.js
    types/
      index.ts        // Shared TypeScript types

// shared/utils/api.js
export const apiClient = {
  get: (url) => fetch(url).then(r => r.json()),
  post: (url, data) => fetch(url, {
    method: 'POST',
    body: JSON.stringify(data)
  }).then(r => r.json())
};

// shared/utils/validation.js
export const validateEmail = (email) => {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

// shared/hooks/useDebounce.js
import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
}

// shared/constants/actionTypes.js
export const ActionTypes = {
  // User actions
  USER_LOGIN: 'user/login',
  USER_LOGOUT: 'user/logout',
  USER_UPDATE: 'user/update',
  
  // Todo actions
  TODO_ADD: 'todo/add',
  TODO_TOGGLE: 'todo/toggle',
  TODO_DELETE: 'todo/delete'
};

// Usage in features
import { validateEmail } from '@/shared/utils/validation';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { ActionTypes } from '@/shared/constants/actionTypes';`}
        title="Shared Utilities"
      />
    </section>
  );
}

