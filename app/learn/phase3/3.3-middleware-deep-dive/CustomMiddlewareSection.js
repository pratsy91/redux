import CodeBlock from '../../../components/CodeBlock';

export default function CustomMiddlewareSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Custom Middleware
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Middleware Structure
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Middleware follows a specific structure: store {'=>'} next {'=>'} action {'=>'} result.
      </p>
      <CodeBlock
        code={`// Middleware structure
const middleware = (store) => (next) => (action) => {
  // Before action reaches reducer
  console.log('Before:', store.getState());
  
  // Call next middleware or reducer
  const result = next(action);
  
  // After action is processed
  console.log('After:', store.getState());
  
  return result;
};

// Basic middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Dispatching:', action);
  const result = next(action);
  console.log('Next state:', store.getState());
  return result;
};

// Middleware with state access
const stateLoggerMiddleware = (store) => (next) => (action) => {
  const prevState = store.getState();
  const result = next(action);
  const nextState = store.getState();
  
  console.log('State changed:', {
    action,
    prevState,
    nextState
  });
  
  return result;
};

// Middleware that can stop action
const filterMiddleware = (store) => (next) => (action) => {
  // Only allow certain actions
  if (action.type.startsWith('USER_')) {
    return next(action);
  }
  
  console.warn('Action filtered:', action);
  return action; // Don't pass to next middleware
};`}
        title="Middleware Structure"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Next/Action Pattern
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Understanding how next() and action flow through middleware.
      </p>
      <CodeBlock
        code={`// Middleware chain flow
// dispatch(action)
//   → middleware1 (store => next => action => ...)
//     → middleware2 (store => next => action => ...)
//       → middleware3 (store => next => action => ...)
//         → store.dispatch (original)
//           → reducer
//             → new state

// Example: Multiple middleware
const middleware1 = (store) => (next) => (action) => {
  console.log('Middleware 1: Before');
  const result = next(action); // Calls middleware2
  console.log('Middleware 1: After');
  return result;
};

const middleware2 = (store) => (next) => (action) => {
  console.log('Middleware 2: Before');
  const result = next(action); // Calls middleware3
  console.log('Middleware 2: After');
  return result;
};

const middleware3 = (store) => (next) => (action) => {
  console.log('Middleware 3: Before');
  const result = next(action); // Calls reducer
  console.log('Middleware 3: After');
  return result;
};

// Output when dispatching:
// Middleware 1: Before
// Middleware 2: Before
// Middleware 3: Before
// (reducer processes action)
// Middleware 3: After
// Middleware 2: After
// Middleware 1: After

// Modifying action
const actionModifierMiddleware = (store) => (next) => (action) => {
  // Modify action before passing
  const modifiedAction = {
    ...action,
    meta: {
      ...action.meta,
      timestamp: Date.now()
    }
  };
  
  return next(modifiedAction);
};

// Dispatching new actions
const actionDispatcherMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Dispatch additional action
  if (action.type === 'USER_LOGIN') {
    store.dispatch({ type: 'FETCH_USER_PROFILE', payload: action.payload.userId });
  }
  
  return result;
};`}
        title="Next/Action Pattern"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Middleware Composition
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Compose multiple middleware together for complex functionality.
      </p>
      <CodeBlock
        code={`import { applyMiddleware, compose } from 'redux';

// Simple composition
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Action:', action);
  return next(action);
};

const errorMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error('Error in reducer:', error);
    throw error;
  }
};

const store = createStore(
  rootReducer,
  applyMiddleware(loggerMiddleware, errorMiddleware)
);

// Conditional middleware
const conditionalLoggerMiddleware = (store) => (next) => (action) => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Action:', action);
  }
  return next(action);
};

// Composed middleware
const composedMiddleware = (store) => {
  const logger = loggerMiddleware(store);
  const error = errorMiddleware(store);
  
  return (next) => (action) => {
    return error(logger(next))(action);
  };
};

// Middleware factory
function createLoggerMiddleware(options = {}) {
  return (store) => (next) => (action) => {
    if (options.logActions) {
      console.log('Action:', action);
    }
    
    if (options.logState) {
      console.log('State:', store.getState());
    }
    
    const result = next(action);
    
    if (options.logStateAfter) {
      console.log('Next state:', store.getState());
    }
    
    return result;
  };
}

// Usage
const logger = createLoggerMiddleware({
  logActions: true,
  logState: false,
  logStateAfter: true
});

// Middleware with dependencies
function createApiMiddleware(api) {
  return (store) => (next) => (action) => {
    if (action.type === 'API_CALL') {
      api.call(action.payload).then(response => {
        store.dispatch({ type: 'API_CALL_SUCCESS', payload: response });
      });
    }
    return next(action);
  };
}

// Usage
const apiMiddleware = createApiMiddleware(myApi);
const store = createStore(
  rootReducer,
  applyMiddleware(apiMiddleware)
);`}
        title="Middleware Composition"
      />
    </section>
  );
}

