import CodeBlock from '../../../components/CodeBlock';

export default function MigratingFromOldReduxSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Migrating from Old Redux to RTK
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Migrate from traditional Redux to Redux Toolkit.
      </p>
      <CodeBlock
        code={`// Before: Traditional Redux
const ADD_TODO = 'ADD_TODO';
const TOGGLE_TODO = 'TOGGLE_TODO';

function addTodo(text) {
  return {
    type: ADD_TODO,
    payload: { id: Date.now(), text, completed: false }
  };
}

function todosReducer(state = [], action) {
  switch (action.type) {
    case ADD_TODO:
      return [...state, action.payload];
    case TOGGLE_TODO:
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
}

// After: Redux Toolkit
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }
  }
});

// Before: combineReducers
import { combineReducers } from 'redux';

const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer
});

// After: configureStore
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer
  }
});

// Before: applyMiddleware
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

// After: configureStore (middleware included)
const store = configureStore({
  reducer: rootReducer
  // thunk middleware is included by default
});

// Before: Manual async actions
function fetchTodos() {
  return (dispatch) => {
    dispatch({ type: 'FETCH_TODOS_START' });
    fetch('/api/todos')
      .then(r => r.json())
      .then(data => dispatch({ type: 'FETCH_TODOS_SUCCESS', payload: data }))
      .catch(error => dispatch({ type: 'FETCH_TODOS_ERROR', payload: error }));
  };
}

// After: createAsyncThunk
export const fetchTodos = createAsyncThunk(
  'todos/fetch',
  async () => {
    const response = await fetch('/api/todos');
    return await response.json();
  }
);

// Migration checklist:
// 1. Replace createStore with configureStore
// 2. Convert action creators and reducers to createSlice
// 3. Replace manual async actions with createAsyncThunk
// 4. Update imports to use @reduxjs/toolkit
// 5. Remove redux-thunk (included in RTK)
// 6. Update DevTools setup (automatic in RTK)`}
        title="Migrating from Old Redux to RTK"
      />
    </section>
  );
}

