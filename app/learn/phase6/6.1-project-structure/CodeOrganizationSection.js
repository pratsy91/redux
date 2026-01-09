import CodeBlock from '../../../components/CodeBlock';

export default function CodeOrganizationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Code Organization
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Barrel Exports
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use barrel exports (index.js files) to simplify imports.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Barrel exports
// features/todos/index.js
export { default as todosReducer } from './todosSlice';
export * from './todosSlice';
export * from './todosSelectors';
export { default as TodoList } from './TodoList';
export { default as TodoItem } from './TodoItem';

// Usage
import { todosReducer, addTodo, selectTodos, TodoList } from './features/todos';

// ❌ BAD: Direct imports
import todosReducer from './features/todos/todosSlice';
import { addTodo } from './features/todos/todosSlice';
import { selectTodos } from './features/todos/todosSelectors';
import TodoList from './features/todos/TodoList';

// Root feature barrel export
// features/index.js
export * from './todos';
export * from './users';
export * from './auth';

// Usage
import { todosReducer, usersReducer, authReducer } from './features';

// Store barrel export
// store/index.js
export { default as store } from './store';
export type { RootState, AppDispatch } from './store';
export { useAppDispatch, useAppSelector } from './hooks';

// Usage
import { store, useAppDispatch, useAppSelector } from './store';

// Shared utilities barrel export
// shared/index.js
export * from './utils';
export * from './components';
export * from './hooks';
export * from './constants';

// Usage
import { validateEmail, Button, useDebounce } from './shared';`}
        title="Barrel Exports"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Index Files
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use index files strategically to organize exports.
      </p>
      <CodeBlock
        code={`// Feature index file
// features/todos/index.js
// Re-export everything from the feature
export { default as todosReducer } from './todosSlice';
export * from './todosSlice';
export * from './todosSelectors';
export * from './todosThunks';
export { default as TodoList } from './TodoList';
export { default as TodoItem } from './TodoItem';
export { default as TodoForm } from './TodoForm';

// Store index file
// store/index.js
export { default as store } from './store';
export { default as rootReducer } from './rootReducer';
export type { RootState, AppDispatch } from './store';
export { useAppDispatch, useAppSelector } from './hooks';

// API index file
// api/index.js
export { apiSlice } from './apiSlice';
export * from './apiSlice';

// Shared index file
// shared/index.js
export * from './components';
export * from './utils';
export * from './hooks';
export * from './constants';

// Components index
// shared/components/index.js
export { default as Button } from './Button';
export { default as Input } from './Input';
export { default as Modal } from './Modal';

// Utils index
// shared/utils/index.js
export * from './api';
export * from './validation';
export * from './formatting';

// Usage with index files
import { todosReducer, addTodo, selectTodos } from './features/todos';
import { store, useAppDispatch } from './store';
import { Button, validateEmail } from './shared';`}
        title="Index Files"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Separation of Concerns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Separate concerns to keep code maintainable and testable.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Separation of concerns
// features/todos/todosSlice.js - Redux logic only
import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: { /* ... */ }
});

// features/todos/todosSelectors.js - Selectors only
import { createSelector } from '@reduxjs/toolkit';

export const selectTodos = (state) => state.todos;

// features/todos/todosThunks.js - Async logic only
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk(/* ... */);

// features/todos/TodoList.js - Component only
import { useSelector } from 'react-redux';
import { selectTodos } from './todosSelectors';

function TodoList() {
  const todos = useSelector(selectTodos);
  return <div>{/* ... */}</div>;
}

// ❌ BAD: Mixed concerns
// features/todos/todos.js
import { createSlice, createSelector, createAsyncThunk } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

// Slice, selectors, thunks, and components all in one file
const todosSlice = createSlice(/* ... */);
const selectTodos = createSelector(/* ... */);
const fetchTodos = createAsyncThunk(/* ... */);
function TodoList() { /* ... */ }

// Separation by layer
src/
  features/
    todos/
      // Data layer
      todosSlice.js
      todosSelectors.js
      todosThunks.js
      
      // Presentation layer
      TodoList.js
      TodoItem.js
      TodoForm.js
      
      // Business logic layer (if needed)
      todosService.js
      
      // Types layer
      types.ts

// Service layer example
// features/todos/todosService.js
export const todosService = {
  async fetchTodos() {
    const response = await fetch('/api/todos');
    return await response.json();
  },
  
  async createTodo(todo) {
    const response = await fetch('/api/todos', {
      method: 'POST',
      body: JSON.stringify(todo)
    });
    return await response.json();
  }
};

// Thunk uses service
import { createAsyncThunk } from '@reduxjs/toolkit';
import { todosService } from './todosService';

export const fetchTodos = createAsyncThunk(
  'todos/fetch',
  async () => {
    return await todosService.fetchTodos();
  }
);`}
        title="Separation of Concerns"
      />
    </section>
  );
}

