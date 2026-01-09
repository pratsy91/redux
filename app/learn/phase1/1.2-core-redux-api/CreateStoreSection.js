import CodeBlock from '../../../components/CodeBlock';

export default function CreateStoreSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        createStore()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Store Creation and Configuration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        The <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">createStore()</code> function creates a Redux store that holds the complete state tree.
      </p>
      <CodeBlock
        code={`import { createStore } from 'redux';

// Basic store creation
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

const store = createStore(counterReducer);

// Store with preloaded state
const preloadedState = { count: 10 };
const storeWithState = createStore(counterReducer, preloadedState);

// Store with enhancer (like Redux DevTools)
const storeWithEnhancer = createStore(
  counterReducer,
  preloadedState,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);`}
        title="Store Creation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Store Methods: getState(), dispatch(), subscribe()
      </h3>
      
      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-4">
        <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">getState()</h4>
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          Returns the current state tree of your application.
        </p>
        <CodeBlock
          code={`const store = createStore(counterReducer);

// Get current state
const currentState = store.getState();
console.log(currentState); // { count: 0 }

// After dispatching an action
store.dispatch({ type: 'INCREMENT' });
const newState = store.getState();
console.log(newState); // { count: 1 }`}
          title="getState()"
        />
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg mb-4">
        <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">dispatch(action)</h4>
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          Dispatches an action to change the state. Returns the dispatched action.
        </p>
        <CodeBlock
          code={`const store = createStore(counterReducer);

// Dispatch an action
const action = { type: 'INCREMENT' };
const dispatchedAction = store.dispatch(action);

// Dispatch returns the action
console.log(dispatchedAction === action); // true

// Dispatch with payload
store.dispatch({ 
  type: 'ADD_TODO', 
  payload: { id: 1, text: 'Learn Redux' } 
});

// Chaining dispatches
store
  .dispatch({ type: 'INCREMENT' })
  .dispatch({ type: 'INCREMENT' })
  .dispatch({ type: 'DECREMENT' });`}
          title="dispatch()"
        />
      </div>

      <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg mb-4">
        <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">subscribe(listener)</h4>
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          Adds a change listener that is called whenever the state changes.
        </p>
        <CodeBlock
          code={`const store = createStore(counterReducer);

// Subscribe to state changes
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// Dispatch actions - listener will be called
store.dispatch({ type: 'INCREMENT' });
// Logs: State changed: { count: 1 }

store.dispatch({ type: 'INCREMENT' });
// Logs: State changed: { count: 2 }

// Unsubscribe when done
unsubscribe();

// Now dispatch won't trigger the listener
store.dispatch({ type: 'DECREMENT' });
// No log`}
          title="subscribe()"
        />
      </div>

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Store Enhancers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Enhancers wrap the store and add extra functionality (like middleware, time-travel debugging, etc.).
      </p>
      <CodeBlock
        code={`import { createStore, applyMiddleware, compose } from 'redux';

// Simple enhancer example
function loggerEnhancer(createStore) {
  return function(reducer, preloadedState) {
    const store = createStore(reducer, preloadedState);
    
    function dispatch(action) {
      console.log('Dispatching:', action);
      const result = store.dispatch(action);
      console.log('New state:', store.getState());
      return result;
    }
    
    return { ...store, dispatch };
  };
}

// Using enhancer
const store = createStore(
  counterReducer,
  undefined,
  loggerEnhancer
);

// Composing multiple enhancers
const composedEnhancer = compose(
  loggerEnhancer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

const enhancedStore = createStore(
  counterReducer,
  undefined,
  composedEnhancer
);`}
        title="Store Enhancers"
      />
    </section>
  );
}

