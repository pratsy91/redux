import CodeBlock from '../../../components/CodeBlock';

export default function CreateApiSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        createApi()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Base Query Configuration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Configure the base query that all endpoints will use.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api', // Reducer path in store
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    // Default headers
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set('authorization', \`Bearer \${token}\`);
      }
      return headers;
    }
  }),
  tagTypes: ['User', 'Post', 'Comment'],
  endpoints: (builder) => ({
    // Endpoints defined here
  })
});

// Custom base query
const customBaseQuery = async (args, api, extraOptions) => {
  const result = await fetchBaseQuery({
    baseUrl: '/api'
  })(args, api, extraOptions);
  
  // Transform or handle result
  if (result.error && result.error.status === 401) {
    // Handle unauthorized
    api.dispatch(logout());
  }
  
  return result;
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: customBaseQuery,
  endpoints: (builder) => ({})
});`}
        title="Base Query Configuration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Endpoint Definitions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Define query and mutation endpoints in the endpoints builder.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // Query endpoint
    getUsers: builder.query({
      query: () => '/users',
      // Optional: transform response
      transformResponse: (response) => response.data,
      // Optional: transform error
      transformErrorResponse: (response) => response.data?.message,
      // Optional: provides tags for cache
      providesTags: ['User']
    }),
    
    // Query with parameters
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }]
    }),
    
    // Mutation endpoint
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      // Invalidate cache after mutation
      invalidatesTags: ['User']
    })
  })
});`}
        title="Endpoint Definitions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Tag-based Invalidation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use tags to manage cache invalidation across related endpoints.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'], // Define tag types
  endpoints: (builder) => ({
    // Provide tags (mark data with tags)
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User'] // All users tagged
    }),
    
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      providesTags: (result, error, id) => [
        { type: 'User', id }, // Specific user
        'User' // All users
      ]
    }),
    
    getPosts: builder.query({
      query: () => '/posts',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Post', id })),
              'Post'
            ]
          : ['Post']
    }),
    
    // Invalidate tags (clear cache)
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      invalidatesTags: ['User'] // Invalidate all User queries
    }),
    
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'User', id }, // Invalidate specific user
        'User' // Invalidate all users
      ]
    }),
    
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'User', id },
        'User'
      ]
    })
  })
});`}
        title="Tag-based Invalidation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Transform Responses
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Transform API responses before they're cached.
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
        // API returns: { data: [...], meta: {...} }
        // Transform to: [...]
        return response.data.map(user => ({
          ...user,
          fullName: \`\${user.firstName} \${user.lastName}\`
        }));
      }
    }),
    
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      transformResponse: (response, meta, arg) => {
        // arg is the query parameter (id)
        return {
          ...response.data,
          id: arg, // Ensure ID is set
          displayName: \`\${response.data.firstName} \${response.data.lastName}\`
        };
      }
    }),
    
    // Transform error response
    getUsers: builder.query({
      query: () => '/users',
      transformErrorResponse: (response, meta, arg) => {
        // Extract error message from response
        return {
          status: response.status,
          message: response.data?.message || 'An error occurred',
          data: response.data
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

