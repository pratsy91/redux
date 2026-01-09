import CodeBlock from '../../../components/CodeBlock';

export default function RealTimeUpdatesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Real-time Updates
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        WebSocket Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate WebSockets for real-time data updates.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { useEffect } from 'react';

// WebSocket manager
class WebSocketManager {
  constructor(url) {
    this.url = url;
    this.ws = null;
    this.listeners = new Set();
  }
  
  connect() {
    this.ws = new WebSocket(this.url);
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.listeners.forEach(listener => listener(data));
    };
    
    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    this.ws.onclose = () => {
      // Reconnect after delay
      setTimeout(() => this.connect(), 1000);
    };
  }
  
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  
  send(message) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }
}

const wsManager = new WebSocketManager('ws://api.example.com');

// RTK Query API
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Post'],
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => '/posts',
      providesTags: ['Post']
    })
  })
});

// Hook for WebSocket updates
export function useRealtimePosts() {
  const dispatch = useDispatch();
  const { data } = useGetPostsQuery();
  
  useEffect(() => {
    const unsubscribe = wsManager.subscribe((message) => {
      if (message.type === 'POST_CREATED') {
        // Invalidate cache to refetch
        dispatch(apiSlice.util.invalidateTags(['Post']));
      } else if (message.type === 'POST_UPDATED') {
        // Update specific post in cache
        dispatch(
          apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
            const index = draft.findIndex(p => p.id === message.payload.id);
            if (index !== -1) {
              draft[index] = message.payload;
            }
          })
        );
      } else if (message.type === 'POST_DELETED') {
        // Remove post from cache
        dispatch(
          apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
            return draft.filter(p => p.id !== message.payload.id);
          })
        );
      }
    });
    
    return unsubscribe;
  }, [dispatch]);
  
  return data;
}

// Usage
function PostsList() {
  const posts = useRealtimePosts();
  
  return (
    <div>
      {posts?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}
        title="WebSocket Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Server-sent Events
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use Server-Sent Events (SSE) for one-way real-time updates.
      </p>
      <CodeBlock
        code={`import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { apiSlice } from './apiSlice';

// SSE hook
export function useServerSentEvents(url) {
  const dispatch = useDispatch();
  
  useEffect(() => {
    const eventSource = new EventSource(url);
    
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      // Update cache based on event type
      switch (data.type) {
        case 'post.created':
          dispatch(apiSlice.util.invalidateTags(['Post']));
          break;
        case 'post.updated':
          dispatch(
            apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
              const index = draft.findIndex(p => p.id === data.payload.id);
              if (index !== -1) {
                draft[index] = data.payload;
              }
            })
          );
          break;
        case 'post.deleted':
          dispatch(
            apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
              return draft.filter(p => p.id !== data.payload.id);
            })
          );
          break;
      }
    };
    
    eventSource.onerror = (error) => {
      console.error('SSE error:', error);
      eventSource.close();
    };
    
    return () => {
      eventSource.close();
    };
  }, [url, dispatch]);
}

// Usage
function PostsList() {
  useServerSentEvents('/api/events');
  const { data: posts } = useGetPostsQuery();
  
  return (
    <div>
      {posts?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}

// SSE with reconnection
export function useServerSentEventsWithReconnect(url) {
  const dispatch = useDispatch();
  
  useEffect(() => {
    let eventSource;
    let reconnectTimeout;
    
    const connect = () => {
      eventSource = new EventSource(url);
      
      eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        // Handle updates
      };
      
      eventSource.onerror = () => {
        eventSource.close();
        reconnectTimeout = setTimeout(connect, 1000);
      };
    };
    
    connect();
    
    return () => {
      if (eventSource) eventSource.close();
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, [url, dispatch]);
}`}
        title="Server-sent Events"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Polling Strategies
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement different polling strategies for real-time-like updates.
      </p>
      <CodeBlock
        code={`import { useGetPostsQuery } from './apiSlice';

// Basic polling
function PostsList() {
  const { data } = useGetPostsQuery(undefined, {
    pollingInterval: 5000 // Poll every 5 seconds
  });
  
  return <div>{/* ... */}</div>;
}

// Conditional polling
function PostsList() {
  const [shouldPoll, setShouldPoll] = useState(true);
  
  const { data } = useGetPostsQuery(undefined, {
    pollingInterval: shouldPoll ? 5000 : 0
  });
  
  return <div>{/* ... */}</div>;
}

// Poll only when tab is visible
function PostsList() {
  const { data } = useGetPostsQuery(undefined, {
    pollingInterval: 5000,
    skipPollingIfUnfocused: true
  });
  
  return <div>{/* ... */}</div>;
}

// Adaptive polling (increase interval when idle)
function PostsList() {
  const [pollInterval, setPollInterval] = useState(5000);
  const lastActivityRef = useRef(Date.now());
  
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceActivity = Date.now() - lastActivityRef.current;
      
      if (timeSinceActivity > 60000) {
        // Idle for 1 minute - poll less frequently
        setPollInterval(30000);
      } else {
        setPollInterval(5000);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const { data } = useGetPostsQuery(undefined, {
    pollingInterval: pollInterval
  });
  
  return <div>{/* ... */}</div>;
}

// Exponential backoff polling
function PostsList() {
  const [pollInterval, setPollInterval] = useState(5000);
  const { data, error } = useGetPostsQuery(undefined, {
    pollingInterval: pollInterval
  });
  
  useEffect(() => {
    if (error) {
      // Increase interval on error
      setPollInterval(prev => Math.min(prev * 2, 60000));
    } else {
      // Reset on success
      setPollInterval(5000);
    }
  }, [error]);
  
  return <div>{/* ... */}</div>;
}

// Smart polling (only poll when data might have changed)
function PostsList() {
  const { data, refetch } = useGetPostsQuery();
  const lastUpdateRef = useRef(Date.now());
  
  useEffect(() => {
    const interval = setInterval(() => {
      // Only poll if last update was more than 10 seconds ago
      if (Date.now() - lastUpdateRef.current > 10000) {
        refetch();
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [refetch]);
  
  useEffect(() => {
    if (data) {
      lastUpdateRef.current = Date.now();
    }
  }, [data]);
  
  return <div>{/* ... */}</div>;
}`}
        title="Polling Strategies"
      />
    </section>
  );
}

