import CodeBlock from '../../../components/CodeBlock';

export default function CacheManagementSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Cache Management
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cache Tags
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use tags to organize and invalidate cached data.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post', 'Comment'], // Define tag types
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
    })
  })
});`}
        title="Cache Tags"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Tag Invalidation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Invalidate cache entries by tags to trigger refetching.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }]
    }),
    
    // Invalidate specific tag
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'User', id } // Invalidate specific user
      ]
    }),
    
    // Invalidate multiple tags
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'User', id },
        'User', // Invalidate all users
        'Post'  // Also invalidate posts
      ]
    }),
    
    // Conditional invalidation
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      invalidatesTags: (result, error, { id }) => {
        if (error) return []; // Don't invalidate on error
        return [{ type: 'User', id }, 'User'];
      }
    })
  })
});`}
        title="Tag Invalidation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Manual Cache Updates
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manually update cache entries without refetching.
      </p>
      <CodeBlock
        code={`import { apiSlice } from './apiSlice';
import { useDispatch } from 'react-redux';

function UpdateUserButton({ userId, updates }) {
  const dispatch = useDispatch();
  
  const handleUpdate = () => {
    // Update cache manually
    dispatch(
      apiSlice.util.updateQueryData('getUser', userId, (draft) => {
        Object.assign(draft, updates);
      })
    );
    
    // Or update multiple queries
    dispatch(
      apiSlice.util.updateQueryData('getUsers', undefined, (draft) => {
        const user = draft.find(u => u.id === userId);
        if (user) {
          Object.assign(user, updates);
        }
      })
    );
  };
  
  return <button onClick={handleUpdate}>Update</button>;
}

// In mutation (optimistic update)
const updateUser = builder.mutation({
  query: ({ id, ...updates }) => ({
    url: \`/users/\${id}\`,
    method: 'PUT',
    body: updates
  }),
  async onQueryStarted({ id, ...updates }, { dispatch, queryFulfilled }) {
    // Optimistic update
    const patchResult = dispatch(
      apiSlice.util.updateQueryData('getUser', id, (draft) => {
        Object.assign(draft, updates);
      })
    );
    
    try {
      await queryFulfilled;
    } catch {
      // Revert on error
      patchResult.undo();
    }
  }
});

// Invalidate and refetch
dispatch(
  apiSlice.util.invalidateTags(['User'])
);`}
        title="Manual Cache Updates"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cache Subscriptions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Subscribe to cache changes and perform side effects.
      </p>
      <CodeBlock
        code={`import { apiSlice } from './apiSlice';
import { useEffect } from 'react';

function UserProfile({ userId }) {
  const { data } = useGetUserQuery(userId);
  
  useEffect(() => {
    // Subscribe to cache changes
    const unsubscribe = apiSlice.util.subscribe(
      (state) => state.api.queries[\`getUser("\${userId}")\`],
      (queryState) => {
        if (queryState?.status === 'fulfilled') {
          console.log('User data updated:', queryState.data);
          // Perform side effect
        }
      }
    );
    
    return unsubscribe;
  }, [userId]);
  
  return <div>{/* ... */}</div>;
}

// Subscribe to all queries
function CacheMonitor() {
  useEffect(() => {
    const unsubscribe = apiSlice.util.subscribe(
      (state) => state.api,
      (apiState) => {
        console.log('Cache state changed:', apiState);
        // Monitor cache changes
      }
    );
    
    return unsubscribe;
  }, []);
  
  return null;
}

// Get cache entry
const cacheEntry = apiSlice.util.getRunningQueryThunk('getUser', userId);
if (cacheEntry) {
  console.log('Query is running:', cacheEntry);
}`}
        title="Cache Subscriptions"
      />
    </section>
  );
}

