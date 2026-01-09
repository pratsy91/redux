import CodeBlock from '../../../components/CodeBlock';

export default function ReduxDevtoolsExtensionSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-devtools-extension
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate Redux DevTools browser extension with your Redux store.
      </p>
      <CodeBlock
        code={`// Installation
// Install Redux DevTools browser extension
// npm install @redux-devtools/extension

// Basic usage
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: rootReducer
  // DevTools are enabled by default in development
});

// Manual configuration
import { composeWithDevTools } from '@redux-devtools/extension';

const store = createStore(
  rootReducer,
  composeWithDevTools(
    applyMiddleware(thunk)
  )
);

// Advanced configuration
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: rootReducer,
  devTools: {
    name: 'My App',
    actionCreators: {
      addTodo,
      removeTodo
    },
    trace: true, // Enable stack traces
    traceLimit: 25,
    actionSanitizer: (action) => {
      // Sanitize action before logging
      if (action.type === 'auth/login') {
        return {
          ...action,
          payload: { ...action.payload, password: '***' }
        };
      }
      return action;
    },
    stateSanitizer: (state) => {
      // Sanitize state before logging
      return {
        ...state,
        auth: {
          ...state.auth,
          token: '***'
        }
      };
    },
    serialize: {
      options: {
        // Serialization options
        replacer: (key, value) => {
          // Custom replacer
          return value;
        }
      }
    }
  }
});

// Production configuration
const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

// Custom DevTools connection
import { createStore } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';

const composeEnhancers = composeWithDevTools({
  name: 'My App',
  realtime: true,
  port: 8000
});

const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);`}
        title="redux-devtools-extension"
      />
    </section>
  );
}

