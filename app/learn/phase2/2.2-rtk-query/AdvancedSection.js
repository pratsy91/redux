import CodeBlock from '../../../components/CodeBlock';

export default function AdvancedSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Advanced RTK Query
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Code Splitting with injectEndpoints()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Split API definitions across multiple files using injectEndpoints.
      </p>
      <CodeBlock
        code={`// api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: () => ({}) // Empty initially
});

// api/usersApi.js
import { baseApi } from './baseApi';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User']
    }),
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      invalidatesTags: ['User']
    })
  })
});

export const { useGetUsersQuery, useCreateUserMutation } = usersApi;

// api/postsApi.js
import { baseApi } from './baseApi';

export const postsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => '/posts',
      providesTags: ['Post']
    }),
    createPost: builder.mutation({
      query: (post) => ({
        url: '/posts',
        method: 'POST',
        body: post
      }),
      invalidatesTags: ['Post']
    })
  })
});

export const { useGetPostsQuery, useCreatePostMutation } = postsApi;

// Store setup
import { baseApi } from './api/baseApi';
import './api/usersApi'; // Import to inject endpoints
import './api/postsApi'; // Import to inject endpoints

const store = configureStore({
  reducer: {
    api: baseApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware)
});`}
        title="Code Splitting with injectEndpoints"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Custom Base Queries
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom base queries for GraphQL, WebSockets, or other protocols.
      </p>
      <CodeBlock
        code={`import { createApi } from '@reduxjs/toolkit/query/react';

// GraphQL base query
const graphqlBaseQuery = async ({ body, variables }, api, extraOptions) => {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': \`Bearer \${getState().auth.token}\`
    },
    body: JSON.stringify({
      query: body,
      variables
    })
  });
  
  const result = await response.json();
  
  if (result.errors) {
    return { error: { status: 'CUSTOM_ERROR', data: result.errors } };
  }
  
  return { data: result.data };
};

export const graphqlApi = createApi({
  reducerPath: 'graphql',
  baseQuery: graphqlBaseQuery,
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => ({
        body: \`
          query {
            users {
              id
              name
              email
            }
          }
        \`
      })
    })
  })
});

// WebSocket base query
const wsBaseQuery = async ({ url, message }, api, extraOptions) => {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    
    ws.onopen = () => {
      ws.send(JSON.stringify(message));
    };
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      ws.close();
      resolve({ data });
    };
    
    ws.onerror = (error) => {
      ws.close();
      reject({ error: { status: 'WEBSOCKET_ERROR', data: error } });
    };
  });
};`}
        title="Custom Base Queries"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Streaming and Subscriptions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle streaming data and real-time subscriptions.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Streaming query
const streamingBaseQuery = async (args, api, extraOptions) => {
  const response = await fetch(args.url, {
    signal: extraOptions?.signal
  });
  
  if (!response.ok) {
    return { error: { status: response.status } };
  }
  
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  
  // Stream data
  while (true) {
    const { done, value } = await reader.read();
    
    if (done) break;
    
    const chunk = decoder.decode(value);
    // Process chunk
    extraOptions?.onChunk?.(chunk);
  }
  
  return { data: 'Stream complete' };
};

// WebSocket subscription
function useWebSocketSubscription(url, onMessage) {
  useEffect(() => {
    const ws = new WebSocket(url);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    };
    
    return () => ws.close();
  }, [url, onMessage]);
}

// Usage
function RealTimeData() {
  const [data, setData] = useState(null);
  
  useWebSocketSubscription('ws://api.example.com/stream', (message) => {
    setData(message);
  });
  
  return <div>{data && JSON.stringify(data)}</div>;
}`}
        title="Streaming and Subscriptions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Prefetching
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Prefetch data before it's needed to improve perceived performance.
      </p>
      <CodeBlock
        code={`import { useGetUserQuery, usePrefetch } from './apiSlice';
import { Link } from 'react-router-dom';

function UserList() {
  const { data: users } = useGetUsersQuery();
  const prefetchUser = usePrefetch('getUser');
  
  return (
    <ul>
      {users?.map(user => (
        <li key={user.id}>
          <Link
            to={\`/users/\${user.id}\`}
            onMouseEnter={() => prefetchUser(user.id)}
          >
            {user.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Prefetch on mount
function UserProfile({ userId }) {
  const dispatch = useDispatch();
  
  useEffect(() => {
    // Prefetch related data
    dispatch(apiSlice.endpoints.getUserPosts.initiate(userId));
    dispatch(apiSlice.endpoints.getUserComments.initiate(userId));
  }, [userId, dispatch]);
  
  const { data: user } = useGetUserQuery(userId);
  
  return <div>{/* ... */}</div>;
}

// Prefetch with options
function UserLink({ userId }) {
  const prefetchUser = usePrefetch('getUser');
  
  const handleMouseEnter = () => {
    prefetchUser(userId, {
      // Options
      force: false, // Don't refetch if already cached
      ifOlderThan: 60 // Only prefetch if data is older than 60 seconds
    });
  };
  
  return (
    <Link
      to={\`/users/\${userId}\`}
      onMouseEnter={handleMouseEnter}
    >
      User {userId}
    </Link>
  );
}`}
        title="Prefetching"
      />
    </section>
  );
}

