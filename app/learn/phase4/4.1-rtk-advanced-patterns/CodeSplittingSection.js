import CodeBlock from '../../../components/CodeBlock';

export default function CodeSplittingSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Code Splitting
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Dynamic Reducer Injection
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Inject reducers dynamically at runtime for code splitting.
      </p>
      <CodeBlock
        code={`import { combineReducers, createStore } from 'redux';
import { configureStore } from '@reduxjs/toolkit';

// Create reducer manager
function createReducerManager(initialReducers) {
  const reducers = { ...initialReducers };
  let combinedReducer = combineReducers(reducers);
  let keysToRemove = [];
  
  return {
    getReducerMap: () => reducers,
    
    reduce: (state, action) => {
      if (keysToRemove.length > 0) {
        state = { ...state };
        keysToRemove.forEach(key => {
          delete state[key];
        });
        keysToRemove = [];
      }
      return combinedReducer(state, action);
    },
    
    add: (key, reducer) => {
      if (!key || reducers[key]) {
        return;
      }
      reducers[key] = reducer;
      combinedReducer = combineReducers(reducers);
    },
    
    remove: (key) => {
      if (!key || !reducers[key]) {
        return;
      }
      delete reducers[key];
      keysToRemove.push(key);
      combinedReducer = combineReducers(reducers);
    }
  };
}

// Store setup
const staticReducers = {
  auth: authReducer,
  ui: uiReducer
};

const reducerManager = createReducerManager(staticReducers);

const store = configureStore({
  reducer: reducerManager.reduce
});

// Inject reducer
store.injectReducer = (key, reducer) => {
  reducerManager.add(key, reducer);
  store.replaceReducer(reducerManager.reduce);
};

// Usage - lazy load feature
async function loadFeature() {
  const { featureReducer } = await import('./features/featureSlice');
  store.injectReducer('feature', featureReducer);
}

// React component with lazy loading
function FeatureComponent() {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    if (!loaded) {
      loadFeature().then(() => setLoaded(true));
    }
  }, [loaded]);
  
  if (!loaded) return <div>Loading...</div>;
  
  return <div>{/* Feature content */}</div>;
}`}
        title="Dynamic Reducer Injection"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Lazy-loaded Slices
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Load slices on demand to reduce initial bundle size.
      </p>
      <CodeBlock
        code={`import { lazy } from 'react';
import { configureStore } from '@reduxjs/toolkit';

// Lazy load slice
const loadTodosSlice = async () => {
  const { todosSlice } = await import('./features/todos/todosSlice');
  return todosSlice;
};

// Store with lazy reducer injection
const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer
  }
});

// Inject lazy reducer
async function injectTodosReducer() {
  const todosSlice = await loadTodosSlice();
  store.replaceReducer(
    combineReducers({
      ...store.getState(),
      todos: todosSlice.reducer
    })
  );
}

// React component with lazy slice
function TodosFeature() {
  const [sliceLoaded, setSliceLoaded] = useState(false);
  
  useEffect(() => {
    if (!sliceLoaded) {
      injectTodosReducer().then(() => setSliceLoaded(true));
    }
  }, [sliceLoaded]);
  
  if (!sliceLoaded) {
    return <div>Loading feature...</div>;
  }
  
  return <TodosList />;
}

// Using React.lazy with reducer injection
const TodosFeature = lazy(() => 
  import('./features/todos/TodosFeature').then(module => {
    // Inject reducer when component loads
    injectTodosReducer();
    return module;
  })
);

// Route-based code splitting
function App() {
  return (
    <Routes>
      <Route path="/todos" element={
        <Suspense fallback={<div>Loading...</div>}>
          <TodosFeature />
        </Suspense>
      } />
    </Routes>
  );
}`}
        title="Lazy-loaded Slices"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Module Federation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use module federation to share Redux state across micro-frontends.
      </p>
      <CodeBlock
        code={`// Host application (shell)
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    shell: shellReducer
  }
});

// Expose store to remote modules
window.__REDUX_STORE__ = store;

// Remote module (feature)
// webpack.config.js
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'todos',
      filename: 'remoteEntry.js',
      exposes: {
        './TodosApp': './src/TodosApp'
      },
      shared: {
        'react-redux': { singleton: true },
        '@reduxjs/toolkit': { singleton: true }
      }
    })
  ]
};

// Remote component
function TodosApp() {
  // Use shared store from host
  const store = window.__REDUX_STORE__;
  
  return (
    <Provider store={store}>
      <TodosList />
    </Provider>
  );
}

// Host consuming remote
// webpack.config.js
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      remotes: {
        todos: 'todos@http://localhost:3001/remoteEntry.js'
      }
    })
  ]
};

// Host component
import { lazy, Suspense } from 'react';

const TodosApp = lazy(() => import('todos/TodosApp'));

function App() {
  return (
    <Provider store={store}>
      <Suspense fallback={<div>Loading...</div>}>
        <TodosApp />
      </Suspense>
    </Provider>
  );
}

// Shared state across federated modules
const sharedStore = configureStore({
  reducer: {
    shared: sharedReducer
  }
});

// Both host and remote use same store
window.__SHARED_REDUX_STORE__ = sharedStore;`}
        title="Module Federation"
      />
    </section>
  );
}

