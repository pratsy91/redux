import CodeBlock from '../../../components/CodeBlock';

export default function PerformanceMonitoringSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Performance Monitoring
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Monitor and track Redux application performance.
      </p>
      <CodeBlock
        code={`// Performance monitoring middleware
const performanceMiddleware = (store) => (next) => (action) => {
  const startTime = performance.now();
  const result = next(action);
  const endTime = performance.now();
  
  const duration = endTime - startTime;
  
  // Log slow actions
  if (duration > 16) { // > 1 frame
    console.warn(\`Slow action: \${action.type} took \${duration.toFixed(2)}ms\`);
  }
  
  // Track metrics
  if (window.performanceTracker) {
    window.performanceTracker.track('redux_action', {
      action: action.type,
      duration,
      timestamp: Date.now()
    });
  }
  
  return result;
};

// Selector performance monitoring
function createMonitoredSelector(selector, name) {
  return (state) => {
    const startTime = performance.now();
    const result = selector(state);
    const endTime = performance.now();
    
    const duration = endTime - startTime;
    
    if (duration > 5) {
      console.warn(\`Slow selector: \${name} took \${duration.toFixed(2)}ms\`);
    }
    
    return result;
  };
}

// Component render monitoring
function useRenderMonitoring(componentName) {
  const renderCount = useRef(0);
  const lastRenderTime = useRef(Date.now());
  
  useEffect(() => {
    renderCount.current += 1;
    const now = Date.now();
    const timeSinceLastRender = now - lastRenderTime.current;
    lastRenderTime.current = now;
    
    if (timeSinceLastRender < 16) {
      console.warn(\`\${componentName} rendered too frequently: \${timeSinceLastRender}ms\`);
    }
  });
  
  return renderCount.current;
}

// Action frequency monitoring
const actionFrequencyMiddleware = (store) => {
  const actionCounts = {};
  const timeWindow = 1000; // 1 second
  
  setInterval(() => {
    Object.keys(actionCounts).forEach(actionType => {
      if (actionCounts[actionType] > 10) {
        console.warn(\`High frequency action: \${actionType} (\${actionCounts[actionType]} in 1s)\`);
      }
      actionCounts[actionType] = 0;
    });
  }, timeWindow);
  
  return (next) => (action) => {
    actionCounts[action.type] = (actionCounts[action.type] || 0) + 1;
    return next(action);
  };
};

// State size monitoring
const stateSizeMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  const state = store.getState();
  const size = JSON.stringify(state).length;
  
  if (size > 1000000) { // 1MB
    console.warn(\`Large state size: \${(size / 1024 / 1024).toFixed(2)}MB\`);
  }
  
  return result;
};

// Performance metrics collection
const metricsSlice = createSlice({
  name: 'metrics',
  initialState: {
    actionDurations: {},
    selectorDurations: {},
    renderCounts: {}
  },
  reducers: {
    recordActionDuration: (state, action) => {
      const { type, duration } = action.payload;
      if (!state.actionDurations[type]) {
        state.actionDurations[type] = [];
      }
      state.actionDurations[type].push(duration);
    },
    recordSelectorDuration: (state, action) => {
      const { name, duration } = action.payload;
      if (!state.selectorDurations[name]) {
        state.selectorDurations[name] = [];
      }
      state.selectorDurations[name].push(duration);
    }
  }
});

// Performance dashboard
function PerformanceDashboard() {
  const metrics = useSelector(state => state.metrics);
  
  return (
    <div>
      <h3>Action Performance</h3>
      {Object.entries(metrics.actionDurations).map(([type, durations]) => (
        <div key={type}>
          {type}: {durations.reduce((a, b) => a + b, 0) / durations.length}ms avg
        </div>
      ))}
    </div>
  );
}`}
        title="Performance Monitoring"
      />
    </section>
  );
}

