import CodeBlock from '../../../components/CodeBlock';

export default function CrossAppCommunicationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Cross-app Communication
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Enable communication between micro-frontends using Redux.
      </p>
      <CodeBlock
        code={`// Event bus pattern
class EventBus {
  constructor() {
    this.listeners = {};
  }
  
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }
  
  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
  
  off(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
  }
}

// Global event bus
window.eventBus = new EventBus();

// App 1 dispatches event
function App1() {
  const dispatch = useDispatch();
  
  const handleAction = () => {
    // Dispatch to own store
    dispatch({ type: 'app1/action' });
    
    // Emit to other apps
    window.eventBus.emit('app1:action', { data: 'value' });
  };
  
  return <button onClick={handleAction}>Action</button>;
}

// App 2 listens for events
function App2() {
  const dispatch = useDispatch();
  
  useEffect(() => {
    const handler = (data) => {
      dispatch({ type: 'app2/handleApp1Action', payload: data });
    };
    
    window.eventBus.on('app1:action', handler);
    
    return () => {
      window.eventBus.off('app1:action', handler);
    };
  }, [dispatch]);
  
  return <AppContent />;
}

// Redux action broadcasting
const broadcastMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Broadcast cross-app actions
  if (action.meta?.broadcast) {
    window.postMessage({
      type: 'REDUX_ACTION',
      action
    }, '*');
  }
  
  return result;
};

// Listen for broadcasted actions
window.addEventListener('message', (event) => {
  if (event.data.type === 'REDUX_ACTION') {
    store.dispatch(event.data.action);
  }
});

// Shared action types
// shared/actionTypes.js
export const CROSS_APP_ACTIONS = {
  USER_UPDATED: 'crossApp/userUpdated',
  DATA_CHANGED: 'crossApp/dataChanged'
};

// App 1 dispatches shared action
dispatch({
  type: CROSS_APP_ACTIONS.USER_UPDATED,
  payload: { userId: 123, name: 'John' },
  meta: { broadcast: true }
});

// App 2 handles shared action
const reducer = (state, action) => {
  switch (action.type) {
    case CROSS_APP_ACTIONS.USER_UPDATED:
      return {
        ...state,
        user: action.payload
      };
    default:
      return state;
  }
};

// State synchronization
function syncState(store) {
  // Get current state
  const state = store.getState();
  
  // Broadcast state
  window.postMessage({
    type: 'STATE_SYNC',
    state: {
      auth: state.auth,
      user: state.user
    }
  }, '*');
}

// Listen for state sync
window.addEventListener('message', (event) => {
  if (event.data.type === 'STATE_SYNC') {
    store.dispatch({
      type: 'SYNC_STATE',
      payload: event.data.state
    });
  }
});

// Namespaced communication
// App 1 namespace: 'app1'
// App 2 namespace: 'app2'

function createNamespacedStore(namespace) {
  const store = configureStore({
    reducer: rootReducer
  });
  
  // Namespace actions
  const originalDispatch = store.dispatch;
  store.dispatch = (action) => {
    if (!action.type.includes('/')) {
      action.type = \`\${namespace}/\${action.type}\`;
    }
    return originalDispatch(action);
  };
  
  return store;
}

// Cross-app Redux actions
const crossAppMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Check if action should be shared
  if (action.meta?.crossApp) {
    // Broadcast to other apps
    window.dispatchEvent(new CustomEvent('redux-action', {
      detail: action
    }));
  }
  
  return result;
};

// Listen for cross-app actions
window.addEventListener('redux-action', (event) => {
  const action = event.detail;
  // Only handle if not from this app
  if (!action.meta?.fromApp || action.meta.fromApp !== 'currentApp') {
    store.dispatch(action);
  }
});`}
        title="Cross-app Communication"
      />
    </section>
  );
}

