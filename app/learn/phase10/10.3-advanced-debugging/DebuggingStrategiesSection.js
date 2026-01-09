import CodeBlock from '../../../components/CodeBlock';

export default function DebuggingStrategiesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Debugging Strategies
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Effective strategies for debugging Redux applications.
      </p>
      <CodeBlock
        code={`// 1. Action logging
const loggingMiddleware = (store) => (next) => (action) => {
  console.group(action.type);
  console.log('Previous state:', store.getState());
  console.log('Action:', action);
  const result = next(action);
  console.log('Next state:', store.getState());
  console.groupEnd();
  return result;
};

// 2. State snapshots
function takeSnapshot(store) {
  const snapshot = {
    state: store.getState(),
    timestamp: Date.now()
  };
  localStorage.setItem('reduxSnapshot', JSON.stringify(snapshot));
  return snapshot;
}

function restoreSnapshot(store, snapshot) {
  store.dispatch({
    type: 'RESTORE_SNAPSHOT',
    payload: snapshot.state
  });
}

// 3. Action replay
function replayActions(store, actions) {
  actions.forEach(action => {
    store.dispatch(action);
  });
}

// 4. Conditional breakpoints
const debugMiddleware = (store) => (next) => (action) => {
  if (action.type === 'SPECIFIC_ACTION') {
    debugger; // Breakpoint
  }
  return next(action);
};

// 5. State diff debugging
function logStateDiff(prevState, nextState, action) {
  const diff = {};
  
  Object.keys(nextState).forEach(key => {
    if (prevState[key] !== nextState[key]) {
      diff[key] = {
        prev: prevState[key],
        next: nextState[key]
      };
    }
  });
  
  console.log('State diff:', diff);
  console.log('Action:', action);
}

// 6. Error boundary for Redux
class ReduxErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log to Redux
    this.props.dispatch({
      type: 'ERROR_OCCURRED',
      payload: { error, errorInfo }
    });
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

// 7. Redux DevTools time travel
// Use DevTools to:
// - Jump to any action
// - See state at that point
// - Replay from that point
// - Export/import state

// 8. Action filtering
const filterMiddleware = (store) => (next) => (action) => {
  // Only process specific actions in debug mode
  if (process.env.NODE_ENV === 'development') {
    if (action.type.startsWith('DEBUG_')) {
      console.log('Debug action:', action);
    }
  }
  return next(action);
};`}
        title="Debugging Strategies"
      />
    </section>
  );
}

