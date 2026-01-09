import CodeBlock from '../../../components/CodeBlock';

export default function QueryEndpointsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Query Endpoints
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        query() for GET Requests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use builder.query() to create endpoints for fetching data.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    // Simple GET request
    getUsers: builder.query({
      query: () => '/users'
    }),
    
    // GET with parameter
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`
    }),
    
    // GET with query parameters
    searchUsers: builder.query({
      query: (searchTerm) => ({
        url: '/users',
        params: { search: searchTerm }
      })
    }),
    
    // GET with multiple parameters
    getUsersByRole: builder.query({
      query: ({ role, page = 1, limit = 10 }) => ({
        url: '/users',
        params: { role, page, limit }
      })
    }),
    
    // GET with custom headers
    getProtectedData: builder.query({
      query: (id) => ({
        url: \`/protected/\${id}\`,
        headers: {
          'X-Custom-Header': 'value'
        }
      })
    })
  })
});`}
        title="Query for GET Requests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Query Parameters
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Pass query parameters to your endpoints.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    // Query parameters as object
    getUsers: builder.query({
      query: (params) => ({
        url: '/users',
        params: {
          page: params.page,
          limit: params.limit,
          sort: params.sort,
          filter: params.filter
        }
      })
    }),
    
    // Query parameters with defaults
    searchUsers: builder.query({
      query: ({ search, page = 1, limit = 10 }) => ({
        url: '/users',
        params: { search, page, limit }
      })
    }),
    
    // Conditional query parameters
    getUsers: builder.query({
      query: (filters) => {
        const params = {};
        if (filters.role) params.role = filters.role;
        if (filters.status) params.status = filters.status;
        if (filters.search) params.search = filters.search;
        
        return {
          url: '/users',
          params
        };
      }
    })
  })
});

// Usage
const { data } = useGetUsersQuery({ 
  page: 1, 
  limit: 20, 
  sort: 'name' 
});`}
        title="Query Parameters"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Polling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Automatically refetch data at intervals using polling.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getMessages: builder.query({
      query: () => '/messages'
    })
  })
});

// Usage with polling
function MessagesList() {
  // Poll every 5 seconds
  const { data, isLoading } = useGetMessagesQuery(undefined, {
    pollingInterval: 5000
  });
  
  // Poll only when tab is visible
  const { data } = useGetMessagesQuery(undefined, {
    pollingInterval: 5000,
    skipPollingIfUnfocused: true
  });
  
  // Conditional polling
  const [shouldPoll, setShouldPoll] = useState(true);
  const { data } = useGetMessagesQuery(undefined, {
    pollingInterval: shouldPoll ? 5000 : 0
  });
  
  return <div>{/* ... */}</div>;
}

// Manual polling control
function MessagesList() {
  const { data, refetch } = useGetMessagesQuery();
  const [intervalId, setIntervalId] = useState(null);
  
  useEffect(() => {
    const id = setInterval(() => {
      refetch();
    }, 5000);
    setIntervalId(id);
    
    return () => clearInterval(id);
  }, [refetch]);
  
  return <div>{/* ... */}</div>;
}`}
        title="Polling"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Conditional Queries
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Skip queries conditionally based on state or parameters.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`
    })
  })
});

// Skip query conditionally
function UserProfile({ userId }) {
  // Skip if userId is not provided
  const { data, isLoading } = useGetUserQuery(userId, {
    skip: !userId
  });
  
  // Skip based on condition
  const [shouldFetch, setShouldFetch] = useState(false);
  const { data } = useGetUserQuery(userId, {
    skip: !shouldFetch || !userId
  });
  
  // Skip based on other query result
  const { data: currentUser } = useGetCurrentUserQuery();
  const { data: user } = useGetUserQuery(userId, {
    skip: !currentUser || currentUser.id === userId
  });
  
  if (isLoading) return <div>Loading...</div>;
  if (!data) return <div>No user selected</div>;
  
  return <div>{/* ... */}</div>;
}`}
        title="Conditional Queries"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Transform Responses
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Transform query responses before caching.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      // Transform response
      transformResponse: (response) => {
        // API returns: { users: [...], total: 100 }
        // Transform to: [...]
        return response.users.map(user => ({
          id: user.id,
          name: \`\${user.firstName} \${user.lastName}\`,
          email: user.email
        }));
      }
    }),
    
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      transformResponse: (response, meta, arg) => {
        // arg is the query parameter (id)
        return {
          ...response,
          id: arg,
          displayName: \`\${response.firstName} \${response.lastName}\`,
          fullProfile: true
        };
      }
    }),
    
    // Transform with error handling
    getUsers: builder.query({
      query: () => '/users',
      transformResponse: (response) => {
        if (!response || !Array.isArray(response)) {
          throw new Error('Invalid response format');
        }
        return response;
      },
      transformErrorResponse: (response) => {
        return {
          status: response.status,
          message: response.data?.message || 'Failed to fetch users'
        };
      }
    })
  })
});`}
        title="Transform Responses"
      />
    </section>
  );
}

