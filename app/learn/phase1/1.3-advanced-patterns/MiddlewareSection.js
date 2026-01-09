import CodeBlock from '../../../components/CodeBlock';

export default function MiddlewareSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Middleware
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Middleware Concept and Chain
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Middleware provides a way to extend Redux with custom functionality. It sits between dispatching an action and the moment it reaches the reducer.
      </p>
      <CodeBlock
        code={`// Middleware signature:
// const middleware = (store) => (next) => (action) => { ... }

// Middleware chain flow:
// dispatch(action)
//   → middleware1
//     → middleware2
//       → middleware3
//         → store.dispatch (original)
//           → reducer
//             → new state

// Each middleware can:
// - Inspect the action
// - Pass action to next middleware
// - Transform the action
// - Dispatch new actions
// - Stop the action from reaching reducer`}
        title="Middleware Concept"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        applyMiddleware()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">applyMiddleware()</code> to add middleware to your store.
      </p>
      <CodeBlock
        code={`import { createStore, applyMiddleware } from 'redux';

// Simple logger middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Dispatching:', action);
  console.log('Previous state:', store.getState());
  
  const result = next(action);
  
  console.log('Next state:', store.getState());
  return result;
};

// Create store with middleware
const store = createStore(
  rootReducer,
  applyMiddleware(loggerMiddleware)
);

// Multiple middleware (executed in order)
const store = createStore(
  rootReducer,
  applyMiddleware(
    loggerMiddleware,
    anotherMiddleware,
    yetAnotherMiddleware
  )
);`}
        title="applyMiddleware()"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Custom Middleware
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom middleware for specific needs.
      </p>
      <CodeBlock
        code={`// Middleware structure
const customMiddleware = (store) => (next) => (action) => {
  // Before action reaches reducer
  console.log('Before:', store.getState());
  
  // Call next middleware or reducer
  const result = next(action);
  
  // After action is processed
  console.log('After:', store.getState());
  
  return result;
};

// Example: Crash reporter middleware
const crashReporter = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (err) {
    console.error('Caught an exception!', err);
    console.error('Action:', action);
    console.error('State:', store.getState());
    throw err;
  }
};

// Example: Action filter middleware
const actionFilter = (store) => (next) => (action) => {
  // Only allow certain actions
  if (action.type.startsWith('USER_')) {
    return next(action);
  }
  console.warn('Action filtered out:', action);
  return action;
};

// Example: Async action middleware
const asyncMiddleware = (store) => (next) => (action) => {
  if (typeof action === 'function') {
    // Handle thunk actions
    return action(store.dispatch, store.getState);
  }
  return next(action);
};`}
        title="Custom Middleware"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Popular Middleware
      </h3>
      
      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-4">
        <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">redux-logger</h4>
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          Logs actions and state changes to the console.
        </p>
        <CodeBlock
          code={`import { createStore, applyMiddleware } from 'redux';
import logger from 'redux-logger';

const store = createStore(
  rootReducer,
  applyMiddleware(logger)
);

// Automatically logs:
// - Action dispatched
// - Previous state
// - Action details
// - Next state`}
          title="redux-logger"
        />
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg mb-4">
        <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">redux-thunk</h4>
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          Allows dispatching functions (thunks) instead of just action objects, enabling async operations.
        </p>
        <CodeBlock
          code={`import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

// Now you can dispatch functions
function fetchUser(userId) {
  return async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USER_START' });
    
    try {
      const user = await fetch(\`/api/users/\${userId}\`).then(r => r.json());
      dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_FAILURE', error: true, payload: error });
    }
  };
}

// Dispatch the thunk
store.dispatch(fetchUser(123));`}
          title="redux-thunk"
        />
      </div>
    </section>
  );
}

