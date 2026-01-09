import CodeBlock from '../../../components/CodeBlock';

export default function CoreConceptsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Core Concepts
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Data Fetching and Caching
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        RTK Query is a powerful data fetching and caching solution built on top of Redux Toolkit. It eliminates the need to write data fetching logic manually.
      </p>
      <CodeBlock
        code={`// RTK Query provides:
// 1. Automatic caching
// 2. Request deduplication
// 3. Background refetching
// 4. Cache invalidation
// 5. Optimistic updates
// 6. TypeScript support

// Traditional approach (without RTK Query)
useEffect(() => {
  setIsLoading(true);
  fetch('/api/users')
    .then(res => res.json())
    .then(data => {
      setUsers(data);
      setIsLoading(false);
    })
    .catch(error => {
      setError(error);
      setIsLoading(false);
    });
}, []);

// RTK Query approach
const { data, isLoading, error } = useGetUsersQuery();

// Benefits:
// - Less boilerplate
// - Automatic caching
// - Request deduplication
// - Background updates
// - TypeScript support`}
        title="Data Fetching and Caching"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        API Slice Creation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create an API slice using createApi to define your endpoints.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Create API slice
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: (builder) => ({
    // Query endpoints (GET requests)
    getUsers: builder.query({
      query: () => '/users'
    }),
    // Mutation endpoints (POST/PUT/DELETE)
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      })
    })
  })
});

// Export hooks
export const { useGetUsersQuery, useCreateUserMutation } = apiSlice;

// Add to store
const store = configureStore({
  reducer: {
    api: apiSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware)
});`}
        title="API Slice Creation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Endpoints (Query, Mutation)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        RTK Query has two types of endpoints: queries (for fetching) and mutations (for modifying data).
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    // QUERY: For fetching data (GET requests)
    // - Automatically cached
    // - Can be refetched
    // - Supports polling
    // - Returns: { data, isLoading, error, refetch }
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User']
    }),
    
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }]
    }),
    
    // MUTATION: For modifying data (POST/PUT/DELETE)
    // - Not cached by default
    // - Can invalidate cache
    // - Supports optimistic updates
    // - Returns: [trigger, { data, isLoading, error }]
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      invalidatesTags: ['User']
    }),
    
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'User', id }]
    }),
    
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, id) => [{ type: 'User', id }]
    })
  })
});`}
        title="Endpoints"
      />
    </section>
  );
}

