import CodeBlock from '../../../components/CodeBlock';

export default function CustomDevToolsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Custom DevTools
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        DevTools Middleware
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom DevTools middleware for specialized debugging.
      </p>
      <CodeBlock
        code={`// Custom DevTools middleware
const customDevToolsMiddleware = (store) => (next) => (action) => {
  // Log action to custom system
  if (window.customDevTools) {
    window.customDevTools.logAction(action, store.getState());
  }
  
  // Track performance
  const startTime = performance.now();
  const result = next(action);
  const endTime = performance.now();
  
  if (window.customDevTools) {
    window.customDevTools.logPerformance(action.type, endTime - startTime);
  }
  
  return result;
};

// Apply custom middleware
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(customDevToolsMiddleware)
});

// Action filter middleware
const actionFilterMiddleware = (store) => (next) => (action) => {
  // Only log specific actions
  if (action.type.startsWith('todos/')) {
    console.log('Todo action:', action);
  }
  
  return next(action);
};

// State snapshot middleware
const snapshotMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Take snapshot on specific actions
  if (action.type === 'SNAPSHOT') {
    const snapshot = store.getState();
    localStorage.setItem('stateSnapshot', JSON.stringify(snapshot));
  }
  
  return result;
};

// Custom action logger
const customLoggerMiddleware = (store) => (next) => (action) => {
  const prevState = store.getState();
  const result = next(action);
  const nextState = store.getState();
  
  // Custom logging format
  console.group(\`Action: \${action.type}\`);
  console.log('Previous state:', prevState);
  console.log('Action:', action);
  console.log('Next state:', nextState);
  console.groupEnd();
  
  return result;
};

// Error tracking middleware
const errorTrackingMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    // Send to error tracking service
    if (window.errorTracker) {
      window.errorTracker.captureException(error, {
        extra: {
          action,
          state: store.getState()
        }
      });
    }
    throw error;
  }
};`}
        title="DevTools Middleware"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Custom Monitors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom DevTools monitors for specialized views.
      </p>
      <CodeBlock
        code={`// Custom monitor structure
const customMonitor = {
  // Called when DevTools is opened
  init: (initialState) => {
    console.log('Monitor initialized', initialState);
  },
  
  // Called on each action
  onAction: (action, state) => {
    console.log('Action dispatched:', action);
    console.log('New state:', state);
  },
  
  // Called when state changes
  onStateChange: (state) => {
    console.log('State changed:', state);
  },
  
  // Called when DevTools is closed
  cleanup: () => {
    console.log('Monitor cleaned up');
  }
};

// Register custom monitor
if (window.__REDUX_DEVTOOLS_EXTENSION__) {
  window.__REDUX_DEVTOOLS_EXTENSION__.registerMonitor(customMonitor);
}

// Performance monitor
const performanceMonitor = {
  init: () => {
    this.metrics = [];
  },
  
  onAction: (action, state) => {
    const startTime = performance.now();
    
    // Measure action processing time
    setTimeout(() => {
      const endTime = performance.now();
      this.metrics.push({
        action: action.type,
        duration: endTime - startTime,
        timestamp: Date.now()
      });
    }, 0);
  },
  
  getMetrics: () => {
    return this.metrics;
  }
};

// State size monitor
const stateSizeMonitor = {
  init: () => {
    this.sizes = [];
  },
  
  onStateChange: (state) => {
    const size = JSON.stringify(state).length;
    this.sizes.push({
      size,
      timestamp: Date.now()
    });
    
    if (size > 1000000) { // 1MB
      console.warn('State size exceeded 1MB:', size);
    }
  },
  
  getSizes: () => {
    return this.sizes;
  }
};

// Action frequency monitor
const actionFrequencyMonitor = {
  init: () => {
    this.frequency = {};
  },
  
  onAction: (action) => {
    this.frequency[action.type] = (this.frequency[action.type] || 0) + 1;
  },
  
  getFrequency: () => {
    return this.frequency;
  }
};

// Custom DevTools component
function CustomDevTools() {
  const [actions, setActions] = useState([]);
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Connect to Redux store
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });
    
    // Monitor actions
    const originalDispatch = store.dispatch;
    store.dispatch = (action) => {
      setActions(prev => [...prev, action]);
      return originalDispatch(action);
    };
    
    return () => {
      unsubscribe();
      store.dispatch = originalDispatch;
    };
  }, []);
  
  return (
    <div>
      <h3>Custom DevTools</h3>
      <div>Actions: {actions.length}</div>
      <div>State: {JSON.stringify(state, null, 2)}</div>
    </div>
  );
}`}
        title="Custom Monitors"
      />
    </section>
  );
}

