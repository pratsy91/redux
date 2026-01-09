import CodeBlock from '../../../components/CodeBlock';

export default function ReducerUtilitiesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Reducer Utilities
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        combineReducers() Advanced Usage
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Advanced patterns for using combineReducers.
      </p>
      <CodeBlock
        code={`import { combineReducers } from 'redux';

// Basic usage
const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer
});

// Nested combineReducers
const todosReducer = combineReducers({
  items: todosItemsReducer,
  filter: todosFilterReducer
});

const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer
});

// Resulting state:
// {
//   todos: {
//     items: [],
//     filter: 'all'
//   },
//   users: {}
// }

// Dynamic reducer injection
function createReducer(asyncReducers = {}) {
  return combineReducers({
    todos: todosReducer,
    users: usersReducer,
    ...asyncReducers
  });
}

// Inject reducer at runtime
let store = createStore(createReducer());

function injectReducer(key, reducer) {
  store.replaceReducer(createReducer({
    [key]: reducer
  }));
}

// Usage
injectReducer('posts', postsReducer);

// Conditional reducer inclusion
const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer,
  ...(process.env.NODE_ENV === 'development' && {
    devTools: devToolsReducer
  })
});

// Reducer with initial state
function createReducer(initialState, handlers) {
  return function(state = initialState, action) {
    const handler = handlers[action.type];
    return handler ? handler(state, action) : state;
  };
}

// Usage
const todosReducer = createReducer([], {
  ADD_TODO: (state, action) => [...state, action.payload],
  TOGGLE_TODO: (state, action) => state.map(/* ... */)
});`}
        title="combineReducers() Advanced Usage"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Custom Combine Utilities
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom utilities for combining reducers with special behavior.
      </p>
      <CodeBlock
        code={`// Custom combineReducers with cross-slice communication
function combineReducersWithCrossSlice(reducers) {
  return function(state = {}, action) {
    const nextState = {};
    let hasChanged = false;
    
    Object.keys(reducers).forEach(key => {
      const reducer = reducers[key];
      const previousStateForKey = state[key];
      const nextStateForKey = reducer(previousStateForKey, action, state);
      
      nextState[key] = nextStateForKey;
      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
    });
    
    return hasChanged ? nextState : state;
  };
}

// Usage - reducers can access full state
const todosReducer = (state = [], action, fullState) => {
  switch (action.type) {
    case 'ADD_TODO':
      // Can access fullState.users, etc.
      return [...state, action.payload];
    default:
      return state;
  }
};

// Combine with metadata
function combineReducersWithMetadata(reducers, metadata = {}) {
  const combinedReducer = combineReducers(reducers);
  
  return function(state = {}, action) {
    const nextState = combinedReducer(state, action);
    
    // Add metadata
    if (metadata.trackChanges) {
      nextState._meta = {
        lastAction: action.type,
        timestamp: Date.now()
      };
    }
    
    return nextState;
  };
}

// Combine with validation
function combineReducersWithValidation(reducers, validator) {
  return function(state = {}, action) {
    if (validator && !validator(action)) {
      console.warn('Invalid action:', action);
      return state;
    }
    
    return combineReducers(reducers)(state, action);
  };
}

// Combine with middleware-like behavior
function combineReducersWithMiddleware(reducers, middleware = []) {
  return function(state = {}, action) {
    // Run middleware
    let processedAction = action;
    for (const mw of middleware) {
      processedAction = mw(state, processedAction);
    }
    
    // Run reducers
    return combineReducers(reducers)(state, processedAction);
  };
}`}
        title="Custom Combine Utilities"
      />
    </section>
  );
}

