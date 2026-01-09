import CodeBlock from '../../../components/CodeBlock';

export default function SharedStateSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Shared State
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Share Redux state across micro-frontends.
      </p>
      <CodeBlock
        code={`// Shared store pattern
// Host app creates shared store
import { configureStore } from '@reduxjs/toolkit';

const sharedStore = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    // Shared slices
  }
});

// Expose store to micro-frontends
window.sharedStore = sharedStore;

// Micro-frontend uses shared store
import { Provider } from 'react-redux';

function MicroApp() {
  const store = window.sharedStore;
  
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

// Namespaced shared state
const sharedStore = configureStore({
  reducer: {
    shared: {
      auth: authReducer,
      user: userReducer
    },
    microApp1: microApp1Reducer,
    microApp2: microApp2Reducer
  }
});

// Micro-frontend accesses only its namespace
function MicroApp1() {
  const auth = useSelector(state => state.shared.auth);
  const appState = useSelector(state => state.microApp1);
  
  return <AppContent />;
}

// State synchronization
function createSharedStore() {
  const store = configureStore({
    reducer: rootReducer
  });
  
  // Sync state changes across apps
  store.subscribe(() => {
    const state = store.getState();
    // Broadcast to other micro-frontends
    window.postMessage({
      type: 'STATE_UPDATE',
      state
    }, '*');
  });
  
  // Listen for state updates
  window.addEventListener('message', (event) => {
    if (event.data.type === 'STATE_UPDATE') {
      store.dispatch({
        type: 'SYNC_STATE',
        payload: event.data.state
      });
    }
  });
  
  return store;
}

// Selective state sharing
const sharedStore = configureStore({
  reducer: {
    // Shared slices
    auth: authReducer,
    user: userReducer,
    // Private slices (not shared)
    private: privateReducer
  }
});

// Expose only shared state
window.sharedState = {
  getState: () => {
    const state = sharedStore.getState();
    return {
      auth: state.auth,
      user: state.user
      // private is not exposed
    };
  },
  dispatch: (action) => {
    // Only allow certain actions
    if (action.type.startsWith('auth/') || action.type.startsWith('user/')) {
      return sharedStore.dispatch(action);
    }
    console.warn('Action not allowed:', action);
  }
};`}
        title="Shared State"
      />
    </section>
  );
}

