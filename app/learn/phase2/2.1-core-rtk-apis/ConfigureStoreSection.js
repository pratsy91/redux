import CodeBlock from '../../../components/CodeBlock';

export default function ConfigureStoreSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        configureStore()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Store Setup
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">configureStore()</code> is the recommended way to create a Redux store. It provides good defaults and simplifies store configuration.
      </p>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';

// Basic store setup
const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
    user: userReducer
  }
});

// Equivalent to:
// const store = createStore(
//   combineReducers({
//     counter: counterReducer,
//     todos: todosReducer,
//     user: userReducer
//   }),
//   applyMiddleware(...defaultMiddleware)
// );`}
        title="Basic Store Setup"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Default Middleware
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        configureStore automatically includes useful middleware by default.
      </p>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: rootReducer,
  // Default middleware includes:
  // - redux-thunk (for async actions)
  // - Immutability check middleware (dev only)
  // - Serializability check middleware (dev only)
  // - Action creator check middleware (dev only)
});

// Customize middleware
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: { api, logger }
      },
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
        ignoredPaths: ['register', 'rehydrate']
      }
    }).concat(loggerMiddleware)
});

// Remove default middleware
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(customMiddleware)
});`}
        title="Default Middleware"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        DevTools Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Redux DevTools Extension is automatically enabled in development.
      </p>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';

// DevTools automatically enabled in development
const store = configureStore({
  reducer: rootReducer
});

// Customize DevTools
const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

// With DevTools options
const store = configureStore({
  reducer: rootReducer,
  devTools: {
    name: 'My App Store',
    trace: true,
    traceLimit: 25
  }
});

// Disable DevTools
const store = configureStore({
  reducer: rootReducer,
  devTools: false
});`}
        title="DevTools Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Preloaded State
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Initialize the store with preloaded state (e.g., from localStorage or SSR).
      </p>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';

// Preloaded state from localStorage
const preloadedState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  todos: JSON.parse(localStorage.getItem('todos') || '[]')
};

const store = configureStore({
  reducer: rootReducer,
  preloadedState
});

// Preloaded state from server (SSR)
const store = configureStore({
  reducer: rootReducer,
  preloadedState: window.__PRELOADED_STATE__
});

// Delete preloaded state after use (SSR)
delete window.__PRELOADED_STATE__;`}
        title="Preloaded State"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Enhancers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Add custom store enhancers to extend functionality.
      </p>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';

// Single enhancer
const store = configureStore({
  reducer: rootReducer,
  enhancers: [customEnhancer]
});

// Multiple enhancers (composed automatically)
const store = configureStore({
  reducer: rootReducer,
  enhancers: (getDefaultEnhancers) =>
    getDefaultEnhancers().concat(customEnhancer1, customEnhancer2)
});

// Example: Redux Persist
const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    })
});

const persistor = persistStore(store);`}
        title="Enhancers"
      />
    </section>
  );
}

