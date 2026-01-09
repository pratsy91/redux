import CodeBlock from '../../../components/CodeBlock';

export default function ServerSideStateSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Server-side State
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage state on the server for SSR applications.
      </p>
      <CodeBlock
        code={`// Server-side data fetching
import { configureStore } from '@reduxjs/toolkit';

async function renderApp(req) {
  const store = configureStore({
    reducer: rootReducer
  });
  
  // Fetch data based on request
  const promises = [
    store.dispatch(fetchUser(req.userId)),
    store.dispatch(fetchPosts({ userId: req.userId })),
    store.dispatch(fetchNotifications(req.userId))
  ];
  
  // Wait for all data
  await Promise.all(promises);
  
  return store;
}

// Request-specific state
function createStore(req) {
  return configureStore({
    reducer: rootReducer,
    preloadedState: {
      // Initialize with request data
      auth: {
        user: req.user,
        isAuthenticated: !!req.user
      },
      router: {
        location: req.url
      }
    }
  });
}

// Server-side selectors
function getServerSideProps(req) {
  const store = createStore(req);
  
  // Fetch required data
  await store.dispatch(fetchRequiredData(req));
  
  // Get state
  const state = store.getState();
  
  // Extract needed data
  return {
    user: selectUser(state),
    posts: selectPosts(state)
  };
}

// Error handling on server
async function renderApp(req, res) {
  try {
    const store = createStore(req);
    await store.dispatch(fetchData());
    
    const html = renderToString(
      <Provider store={store}>
        <App />
      </Provider>
    );
    
    const preloadedState = store.getState();
    
    res.send(renderFullPage(html, preloadedState));
  } catch (error) {
    // Handle error
    res.status(500).send('Error rendering app');
  }
}

// Server-side caching
const cache = new Map();

async function renderApp(req) {
  const cacheKey = req.url;
  
  // Check cache
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  
  const store = createStore(req);
  await store.dispatch(fetchData());
  
  const result = {
    html: renderToString(<Provider store={store}><App /></Provider>),
    state: store.getState()
  };
  
  // Cache result
  cache.set(cacheKey, result);
  
  return result;
}`}
        title="Server-side State"
      />
    </section>
  );
}

