import CodeBlock from '../../../components/CodeBlock';

export default function StoreEnhancersSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Store Enhancers
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Enhancer Concept
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Enhancers wrap the store and can override or add methods. They're more powerful than middleware.
      </p>
      <CodeBlock
        code={`// Enhancer signature:
// const enhancer = (createStore) => (reducer, preloadedState) => { ... }

// Basic enhancer structure
function exampleEnhancer(createStore) {
  return function(reducer, preloadedState) {
    // Create the store
    const store = createStore(reducer, preloadedState);
    
    // Enhance the store
    const enhancedStore = {
      ...store,
      // Add new methods
      getStateHistory: () => { /* ... */ },
      // Override existing methods
      dispatch: (action) => {
        console.log('Enhanced dispatch:', action);
        return store.dispatch(action);
      }
    };
    
    return enhancedStore;
  };
}

// Use enhancer
const store = createStore(
  rootReducer,
  undefined,
  exampleEnhancer
);`}
        title="Enhancer Concept"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Composing Enhancers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">compose()</code> to combine multiple enhancers.
      </p>
      <CodeBlock
        code={`import { createStore, compose } from 'redux';

// Multiple enhancers
const enhancer1 = (createStore) => (reducer, preloadedState) => {
  const store = createStore(reducer, preloadedState);
  // ... enhancements
  return store;
};

const enhancer2 = (createStore) => (reducer, preloadedState) => {
  const store = createStore(reducer, preloadedState);
  // ... enhancements
  return store;
};

// Compose enhancers (right to left)
const composedEnhancer = compose(
  enhancer1,
  enhancer2,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

const store = createStore(
  rootReducer,
  undefined,
  composedEnhancer
);`}
        title="Composing Enhancers"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Custom Enhancers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom enhancers for specific functionality.
      </p>
      <CodeBlock
        code={`// Example: State history enhancer
function stateHistoryEnhancer(createStore) {
  return function(reducer, preloadedState) {
    const store = createStore(reducer, preloadedState);
    const history = [store.getState()];
    
    const enhancedStore = {
      ...store,
      getStateHistory: () => [...history],
      getPreviousState: () => history[history.length - 2],
      dispatch: (action) => {
        const result = store.dispatch(action);
        history.push(store.getState());
        return result;
      }
    };
    
    return enhancedStore;
  };
}

// Example: Performance monitor enhancer
function performanceMonitorEnhancer(createStore) {
  return function(reducer, preloadedState) {
    const store = createStore(reducer, preloadedState);
    
    const enhancedStore = {
      ...store,
      dispatch: (action) => {
        const start = performance.now();
        const result = store.dispatch(action);
        const end = performance.now();
        console.log(\`Action \${action.type} took \${end - start}ms\`);
        return result;
      }
    };
    
    return enhancedStore;
  };
}`}
        title="Custom Enhancers"
      />
    </section>
  );
}

