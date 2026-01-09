import CodeBlock from '../../../components/CodeBlock';

export default function StateHydrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        State Hydration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Hydrate Redux state on the server and client for SSR.
      </p>
      <CodeBlock
        code={`// Server-side store creation
import { configureStore } from '@reduxjs/toolkit';

function createStore(preloadedState = {}) {
  return configureStore({
    reducer: rootReducer,
    preloadedState
  });
}

// Server-side rendering
import { renderToString } from 'react-dom/server';
import { Provider } from 'react-redux';

function renderApp(req, res) {
  // Create store for each request
  const store = createStore();
  
  // Fetch data on server
  await store.dispatch(fetchUser(req.userId));
  await store.dispatch(fetchTodos());
  
  // Render app with store
  const html = renderToString(
    <Provider store={store}>
      <App />
    </Provider>
  );
  
  // Get state from store
  const preloadedState = store.getState();
  
  // Send HTML with state
  res.send(\`
    <html>
      <body>
        <div id="root">\${html}</div>
        <script>
          window.__PRELOADED_STATE__ = \${JSON.stringify(preloadedState)}
        </script>
      </body>
    </html>
  \`);
}

// Client-side hydration
import { hydrateRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

// Get preloaded state from server
const preloadedState = window.__PRELOADED_STATE__;

// Create store with preloaded state
const store = createStore(preloadedState);

// Hydrate app
hydrateRoot(
  document.getElementById('root'),
  <Provider store={store}>
    <App />
  </Provider>
);

// Clean up preloaded state
delete window.__PRELOADED_STATE__;

// Safe hydration
function createStore(preloadedState) {
  // Validate preloaded state
  if (preloadedState && typeof preloadedState === 'object') {
    return configureStore({
      reducer: rootReducer,
      preloadedState
    });
  }
  
  // Fallback to initial state
  return configureStore({
    reducer: rootReducer
  });
}`}
        title="State Hydration"
      />
    </section>
  );
}

