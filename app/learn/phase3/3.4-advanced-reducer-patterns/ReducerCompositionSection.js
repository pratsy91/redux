import CodeBlock from '../../../components/CodeBlock';

export default function ReducerCompositionSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Reducer Composition
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Feature-based Reducers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Organize reducers by feature for better maintainability.
      </p>
      <CodeBlock
        code={`// Feature-based organization
// features/todos/todosReducer.js
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
}

// features/users/usersReducer.js
function usersReducer(state = {}, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, current: action.payload };
    default:
      return state;
  }
}

// Root reducer
import { combineReducers } from 'redux';
import todosReducer from './features/todos/todosReducer';
import usersReducer from './features/users/usersReducer';

const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer
});

// Resulting state shape:
// {
//   todos: [],
//   users: {}
// }`}
        title="Feature-based Reducers"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Shared Reducer Logic
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Reuse reducer logic across different features.
      </p>
        <CodeBlock
          code={`// Shared reducer logic
function createEntityReducer(entityType) {
  return function(state = { byId: {}, allIds: [] }, action) {
    switch (action.type) {
      case \`\${entityType}/ADD\`:
        return {
          byId: {
            ...state.byId,
            [action.payload.id]: action.payload
          },
          allIds: state.allIds.includes(action.payload.id)
            ? state.allIds
            : [...state.allIds, action.payload.id]
        };
      case \`\${entityType}/UPDATE\`:
        return {
          ...state,
          byId: {
            ...state.byId,
            [action.payload.id]: {
              ...state.byId[action.payload.id],
              ...action.payload.updates
            }
          }
        };
      case \`\${entityType}/DELETE\`:
        const { [action.payload]: deleted, ...byId } = state.byId;
        return {
          byId,
          allIds: state.allIds.filter(id => id !== action.payload)
        };
      default:
        return state;
    }
  };
}

// Usage
const usersReducer = createEntityReducer('USER');
const postsReducer = createEntityReducer('POST');

// Shared async reducer pattern
function createAsyncReducer(actionTypes) {
  return function(state = { data: null, loading: false, error: null }, action) {
    switch (action.type) {
      case actionTypes.REQUEST:
        return { ...state, loading: true, error: null };
      case actionTypes.SUCCESS:
        return { ...state, loading: false, data: action.payload };
      case actionTypes.FAILURE:
        return { ...state, loading: false, error: action.payload };
      default:
        return state;
    }
  };
}

// Usage
const userReducer = createAsyncReducer({
  REQUEST: 'FETCH_USER_REQUEST',
  SUCCESS: 'FETCH_USER_SUCCESS',
  FAILURE: 'FETCH_USER_FAILURE'
});`}
          title="Shared Reducer Logic"
        />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Higher-order Reducers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create reducers that return reducers for advanced composition.
      </p>
      <CodeBlock
        code={`// Higher-order reducer
function withUndoRedo(reducer) {
  const initialState = {
    past: [],
    present: reducer(undefined, {}),
    future: []
  };
  
  return function(state = initialState, action) {
    const { past, present, future } = state;
    
    switch (action.type) {
      case 'UNDO':
        if (past.length === 0) return state;
        return {
          past: past.slice(0, past.length - 1),
          present: past[past.length - 1],
          future: [present, ...future]
        };
      case 'REDO':
        if (future.length === 0) return state;
        return {
          past: [...past, present],
          present: future[0],
          future: future.slice(1)
        };
      default:
        const newPresent = reducer(present, action);
        if (present === newPresent) return state;
        return {
          past: [...past, present],
          present: newPresent,
          future: []
        };
    }
  };
}

// Usage
const todosReducer = (state = [], action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    default:
      return state;
  }
};

const todosWithUndoRedo = withUndoRedo(todosReducer);

// Higher-order reducer for logging
function withLogging(reducer, name) {
  return function(state, action) {
    console.log(\`[\${name}] Action:\`, action);
    console.log(\`[\${name}] Previous state:\`, state);
    const nextState = reducer(state, action);
    console.log(\`[\${name}] Next state:\`, nextState);
    return nextState;
  };
}

// Higher-order reducer for validation
function withValidation(reducer, validator) {
  return function(state, action) {
    if (validator(action)) {
      return reducer(state, action);
    }
    console.warn('Invalid action:', action);
    return state;
  };
}

// Compose higher-order reducers
const todosReducer = compose(
  withLogging,
  withValidation(validator),
  withUndoRedo
)(baseTodosReducer);`}
        title="Higher-order Reducers"
      />
    </section>
  );
}

