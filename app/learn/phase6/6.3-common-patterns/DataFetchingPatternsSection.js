import CodeBlock from '../../../components/CodeBlock';

export default function DataFetchingPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Data Fetching Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Loading States
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle loading states consistently across your application.
      </p>
      <CodeBlock
        code={`// Loading state pattern
const initialState = {
  data: null,
  loading: false,
  error: null
};

// Reducer
function dataReducer(state = initialState, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, data: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

// With RTK Query
const { data, isLoading, isFetching, error } = useGetUsersQuery();

// Component
function UsersList() {
  const { data, isLoading, error } = useGetUsersQuery();
  
  if (isLoading) {
    return <div>Loading users...</div>;
  }
  
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  
  return (
    <ul>
      {data?.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Loading skeleton pattern
function UsersList() {
  const { data, isLoading } = useGetUsersQuery();
  
  if (isLoading) {
    return <UsersListSkeleton />;
  }
  
  return (
    <ul>
      {data?.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Partial loading (optimistic updates)
function UsersList() {
  const { data, isLoading, isFetching } = useGetUsersQuery();
  
  return (
    <div>
      {isFetching && <div>Refreshing...</div>}
      <ul>
        {data?.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}`}
        title="Loading States"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Handling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement consistent error handling patterns.
      </p>
      <CodeBlock
        code={`// Error handling pattern
const initialState = {
  data: null,
  loading: false,
  error: null
};

// Reducer
function dataReducer(state = initialState, action) {
  switch (action.type) {
    case 'FETCH_FAILURE':
      return {
        ...state,
        loading: false,
        error: {
          message: action.payload.message,
          code: action.payload.code,
          timestamp: Date.now()
        }
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

// With RTK Query
const { data, error, isError } = useGetUsersQuery();

// Component error handling
function UsersList() {
  const { data, error, isError } = useGetUsersQuery();
  
  if (isError) {
    if (error.status === 404) {
      return <div>Users not found</div>;
    }
    if (error.status === 500) {
      return <div>Server error. Please try again later.</div>;
    }
    return <div>Error: {error.message}</div>;
  }
  
  return <div>{/* ... */}</div>;
}

// Error boundary pattern
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log to error reporting service
    console.error('Error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

// Global error handler
const errorMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    // Log error
    console.error('Redux error:', error);
    
    // Dispatch error action
    store.dispatch({
      type: 'ERROR_OCCURRED',
      payload: { error: error.message }
    });
    
    throw error;
  }
};`}
        title="Error Handling"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Retry Logic
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement retry logic for failed requests.
      </p>
      <CodeBlock
        code={`// Retry utility
async function fetchWithRetry(url, options = {}, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return await response.json();
      }
      throw new Error(\`HTTP \${response.status}\`);
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      // Exponential backoff
      await new Promise(resolve => 
        setTimeout(resolve, 1000 * Math.pow(2, i))
      );
    }
  }
}

// With createAsyncThunk
export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue, retry }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      return await response.json();
    } catch (error) {
      // Retry up to 3 times
      return retry(error, { maxRetries: 3 });
    }
  }
);

// Custom retry logic
export const fetchUserWithRetry = createAsyncThunk(
  'user/fetch',
  async (userId, { dispatch, rejectWithValue }) => {
    let lastError;
    
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        if (response.ok) {
          return await response.json();
        }
        throw new Error(\`HTTP \${response.status}\`);
      } catch (error) {
        lastError = error;
        
        if (attempt < 2) {
          // Wait before retry (exponential backoff)
          await new Promise(resolve => 
            setTimeout(resolve, 1000 * Math.pow(2, attempt))
          );
        }
      }
    }
    
    return rejectWithValue(lastError.message);
  }
);

// RTK Query retry
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: async (args, api, extraOptions) => {
    const result = await fetchBaseQuery({ baseUrl: '/api' })(args, api, extraOptions);
    
    // Retry on network errors
    if (result.error && result.error.status === 'FETCH_ERROR') {
      // Retry logic
    }
    
    return result;
  },
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      // Retry failed requests
      extraOptions: { maxRetries: 3 }
    })
  })
});`}
        title="Retry Logic"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Caching Strategies
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement effective caching strategies for data fetching.
      </p>
      <CodeBlock
        code={`// Cache time configuration
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  keepUnusedDataFor: 60, // Keep for 60 seconds
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      keepUnusedDataFor: 300 // 5 minutes for this endpoint
    }),
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      keepUnusedDataFor: 0 // Don't cache
    })
  })
});

// Stale-while-revalidate pattern
function UsersList() {
  const { data, isLoading, isFetching } = useGetUsersQuery(undefined, {
    refetchOnMountOrArgChange: false,
    refetchOnFocus: true
  });
  
  // Show stale data while refetching
  return (
    <div>
      {isFetching && <div>Updating...</div>}
      <ul>
        {data?.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Cache invalidation strategy
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User'],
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
      invalidatesTags: ['User'] // Invalidate on create
    })
  })
});

// Manual cache management
function refreshUsers() {
  // Refetch
  dispatch(apiSlice.endpoints.getUsers.initiate(undefined, { forceRefetch: true }));
  
  // Or invalidate
  dispatch(apiSlice.util.invalidateTags(['User']));
}

// Cache-first strategy
function UsersList() {
  const { data, isLoading } = useGetUsersQuery(undefined, {
    // Use cache if available, don't refetch
    refetchOnMountOrArgChange: false
  });
  
  return <div>{/* ... */}</div>;
}

// Network-first strategy
function UsersList() {
  const { data, isLoading } = useGetUsersQuery(undefined, {
    // Always refetch on mount
    refetchOnMountOrArgChange: true
  });
  
  return <div>{/* ... */}</div>;
}`}
        title="Caching Strategies"
      />
    </section>
  );
}

