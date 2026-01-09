import CodeBlock from '../../../components/CodeBlock';

export default function DevToolsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Time-travel Debugging
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Redux DevTools Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Redux DevTools allows you to inspect state, time-travel through actions, and replay state changes.
      </p>
      <CodeBlock
        code={`import { createStore } from 'redux';

// Basic DevTools integration
const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// With preloaded state
const store = createStore(
  rootReducer,
  preloadedState,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// With middleware and DevTools
import { applyMiddleware, compose } from 'redux';

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(
    applyMiddleware(logger, thunk)
  )
);

// DevTools features:
// - Inspect current state
// - See action history
// - Time-travel to any previous state
// - Dispatch actions manually
// - Export/import state
// - Action filtering
// - State diff view`}
        title="Redux DevTools Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        DevTools Extension API
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Advanced usage of Redux DevTools Extension API.
      </p>
      <CodeBlock
        code={`// Connect to DevTools with options
const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__({
    // Options
    name: 'My App Store',
    actionsBlacklist: ['SOME_ACTION'], // Hide actions
    actionsWhitelist: ['IMPORTANT_ACTION'], // Show only these
    serialize: {
      // Custom serialization
      options: {
        replacer: (key, value) => {
          // Custom replacer
          return value;
        }
      }
    },
    trace: true, // Enable stack trace
    traceLimit: 25 // Limit stack trace
  })
);

// Using redux-devtools-extension package (recommended)
import { composeWithDevTools } from 'redux-devtools-extension';

const store = createStore(
  rootReducer,
  composeWithDevTools(
    applyMiddleware(logger, thunk)
  )
);

// With development-only DevTools
const composeEnhancers =
  (typeof window !== 'undefined' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

const store = createStore(
  rootReducer,
  process.env.NODE_ENV === 'development'
    ? composeEnhancers(applyMiddleware(logger))
    : applyMiddleware(logger)
);`}
        title="DevTools Extension API"
      />
    </section>
  );
}

