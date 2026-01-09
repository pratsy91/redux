import CodeBlock from '../../../components/CodeBlock';

export default function ReducersSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Reducers
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Pure Functions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Reducers must be pure functions: same input always produces same output, no side effects.
      </p>
      <CodeBlock
        code={`// ✅ PURE REDUCER
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// ❌ IMPURE - has side effects
function badReducer(state, action) {
  console.log('Changing state'); // Side effect!
  state.count++; // Mutation!
  fetch('/api/update'); // Side effect!
  return state;
}

// Pure function characteristics:
// 1. No mutations
// 2. No side effects (API calls, console.log, etc.)
// 3. Same input = same output
// 4. Doesn't depend on external variables`}
        title="Pure Functions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Immutability Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Always return new objects/arrays instead of mutating existing ones.
      </p>
      <CodeBlock
        code={`// ✅ CORRECT: Creating new objects
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload]; // New array
    
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed } // New object
          : todo
      );
    
    case 'UPDATE_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, ...action.payload.updates } // New object
          : todo
      );
    
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload.id); // New array
    
    default:
      return state;
  }
}

// ✅ CORRECT: Nested object updates
function userReducer(state = {}, action) {
  switch (action.type) {
    case 'UPDATE_PROFILE':
      return {
        ...state,
        profile: {
          ...state.profile,
          ...action.payload
        }
      };
    
    default:
      return state;
  }
}

// ❌ WRONG: Mutations
function badReducer(state, action) {
  state.push(action.payload); // Mutation!
  state[0].completed = true; // Mutation!
  return state;
}`}
        title="Immutability Patterns"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Combining Reducers (combineReducers())
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">combineReducers()</code> to combine multiple reducers into one root reducer.
      </p>
      <CodeBlock
        code={`import { combineReducers } from 'redux';

// Individual reducers
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    default:
      return state;
  }
}

function visibilityFilterReducer(state = 'SHOW_ALL', action) {
  switch (action.type) {
    case 'SET_VISIBILITY_FILTER':
      return action.payload;
    default:
      return state;
  }
}

function userReducer(state = null, action) {
  switch (action.type) {
    case 'SET_USER':
      return action.payload;
    default:
      return state;
  }
}

// Combine into root reducer
const rootReducer = combineReducers({
  todos: todosReducer,
  visibilityFilter: visibilityFilterReducer,
  user: userReducer
});

// Resulting state shape:
// {
//   todos: [],
//   visibilityFilter: 'SHOW_ALL',
//   user: null
// }

const store = createStore(rootReducer);`}
        title="combineReducers()"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Reducer Composition Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Organize reducers by feature and compose them together.
      </p>
      <CodeBlock
        code={`// Feature-based reducer composition
// todos/todosReducer.js
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
}

// todos/visibilityFilterReducer.js
function visibilityFilterReducer(state = 'SHOW_ALL', action) {
  switch (action.type) {
    case 'SET_VISIBILITY_FILTER':
      return action.payload;
    default:
      return state;
  }
}

// todos/index.js - compose todos feature
const todosFeatureReducer = combineReducers({
  items: todosReducer,
  filter: visibilityFilterReducer
});

// Root reducer - compose all features
const rootReducer = combineReducers({
  todos: todosFeatureReducer,
  user: userReducer,
  posts: postsReducer
});

// Final state shape:
// {
//   todos: {
//     items: [],
//     filter: 'SHOW_ALL'
//   },
//   user: null,
//   posts: []
// }`}
        title="Reducer Composition"
      />
    </section>
  );
}

