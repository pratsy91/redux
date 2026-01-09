import CodeBlock from '../../../components/CodeBlock';

export default function MemoryManagementSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Memory Management
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cleaning up Subscriptions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Always unsubscribe to prevent memory leaks.
      </p>
      <CodeBlock
        code={`import { useEffect } from 'react';
import { store } from './store';

// ✅ GOOD: Cleanup subscription
function TodoList() {
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      // Handle state changes
    });
    
    return () => {
      unsubscribe(); // Cleanup
    };
  }, []);
  
  return <div>{/* ... */}</div>;
}

// ✅ GOOD: Multiple subscriptions cleanup
function Component() {
  useEffect(() => {
    const unsubscribe1 = store.subscribe(handler1);
    const unsubscribe2 = store.subscribe(handler2);
    
    return () => {
      unsubscribe1();
      unsubscribe2();
    };
  }, []);
}

// ✅ GOOD: Conditional subscription
function Component() {
  useEffect(() => {
    if (!shouldSubscribe) return;
    
    const unsubscribe = store.subscribe(handler);
    
    return () => {
      unsubscribe();
    };
  }, [shouldSubscribe]);
}

// ❌ BAD: No cleanup
function Component() {
  useEffect(() => {
    store.subscribe(handler); // Memory leak!
  }, []);
}

// ✅ GOOD: RTK Query subscription cleanup
import { apiSlice } from './apiSlice';

function Component() {
  useEffect(() => {
    const unsubscribe = apiSlice.util.subscribe(
      (state) => state.api.queries,
      (queries) => {
        // Handle cache changes
      }
    );
    
    return () => {
      unsubscribe();
    };
  }, []);
}

// ✅ GOOD: WebSocket cleanup
function Component() {
  useEffect(() => {
    const ws = new WebSocket('ws://api.example.com');
    
    ws.onmessage = (event) => {
      // Handle messages
    };
    
    return () => {
      ws.close(); // Cleanup
    };
  }, []);
}`}
        title="Cleaning up Subscriptions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cache Management
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage cache to prevent memory issues.
      </p>
      <CodeBlock
        code={`import { apiSlice } from './apiSlice';

// ✅ GOOD: Clear unused cache
function cleanupCache() {
  // Remove old queries
  apiSlice.util.resetApiState();
}

// ✅ GOOD: Limit cache size
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  keepUnusedDataFor: 60, // Keep for 60 seconds
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      keepUnusedDataFor: 30 // Override for specific endpoint
    })
  })
});

// ✅ GOOD: Manual cache cleanup
function cleanupOldCache() {
  const state = store.getState();
  const queries = state.api.queries;
  
  Object.keys(queries).forEach(queryKey => {
    const query = queries[queryKey];
    const timeSinceLastFetch = Date.now() - (query.fulfilledTimeStamp || 0);
    
    // Remove queries older than 5 minutes
    if (timeSinceLastFetch > 5 * 60 * 1000) {
      store.dispatch(apiSlice.util.invalidateTags([queryKey]));
    }
  });
}

// ✅ GOOD: Periodic cache cleanup
useEffect(() => {
  const interval = setInterval(() => {
    cleanupOldCache();
  }, 60000); // Every minute
  
  return () => clearInterval(interval);
}, []);

// ✅ GOOD: Clear cache on logout
function handleLogout() {
  // Clear all cache
  store.dispatch(apiSlice.util.resetApiState());
  
  // Or clear specific tags
  store.dispatch(apiSlice.util.invalidateTags(['User', 'Post']));
}

// ✅ GOOD: Limit cache entries
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      // Only keep last 10 queries
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems) => {
        const merged = [...currentCache, ...newItems];
        return merged.slice(-10); // Keep last 10
      }
    })
  })
});`}
        title="Cache Management"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Preventing Memory Leaks
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Prevent memory leaks in Redux applications.
      </p>
      <CodeBlock
        code={`// ✅ GOOD: Cleanup all subscriptions
function Component() {
  useEffect(() => {
    const subscriptions = [];
    
    // Store subscription
    subscriptions.push(store.subscribe(handler1));
    
    // RTK Query subscription
    subscriptions.push(apiSlice.util.subscribe(handler2));
    
    // WebSocket
    const ws = new WebSocket('ws://api.example.com');
    subscriptions.push(() => ws.close());
    
    // Cleanup all
    return () => {
      subscriptions.forEach(unsubscribe => unsubscribe());
    };
  }, []);
}

// ✅ GOOD: Remove event listeners
function Component() {
  useEffect(() => {
    const handleResize = () => {
      // Handle resize
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
}

// ✅ GOOD: Cancel pending requests
function Component() {
  useEffect(() => {
    const abortController = new AbortController();
    
    fetch('/api/data', { signal: abortController.signal })
      .then(r => r.json())
      .then(data => {
        // Handle data
      });
    
    return () => {
      abortController.abort(); // Cancel request
    };
  }, []);
}

// ✅ GOOD: Clear timers
function Component() {
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Periodic task
    }, 1000);
    
    const timeoutId = setTimeout(() => {
      // Delayed task
    }, 5000);
    
    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);
}

// ✅ GOOD: Unmount cleanup
class Component extends React.Component {
  componentDidMount() {
    this.unsubscribe = store.subscribe(this.handleChange);
    this.intervalId = setInterval(this.update, 1000);
  }
  
  componentWillUnmount() {
    // Cleanup everything
    this.unsubscribe();
    clearInterval(this.intervalId);
  }
}

// ✅ GOOD: RTK Query cleanup
function Component() {
  const { data, refetch } = useGetUsersQuery();
  
  useEffect(() => {
    const intervalId = setInterval(() => {
      refetch();
    }, 5000);
    
    return () => {
      clearInterval(intervalId);
    };
  }, [refetch]);
}`}
        title="Preventing Memory Leaks"
      />
    </section>
  );
}

