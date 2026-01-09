import CodeBlock from '../../../components/CodeBlock';

export default function MutationEndpointsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Mutation Endpoints
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        mutation() for POST/PUT/DELETE
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use builder.mutation() to create endpoints for modifying data.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    // POST request
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      })
    }),
    
    // PUT request
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      })
    }),
    
    // PATCH request
    patchUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PATCH',
        body: updates
      })
    }),
    
    // DELETE request
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE'
      })
    }),
    
    // Custom mutation
    uploadFile: builder.mutation({
      query: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        
        return {
          url: '/upload',
          method: 'POST',
          body: formData,
          // Don't set Content-Type, browser will set it with boundary
          prepareHeaders: (headers) => {
            headers.delete('Content-Type');
            return headers;
          }
        };
      }
    })
  })
});`}
        title="Mutation for POST/PUT/DELETE"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Optimistic Updates
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Update the UI optimistically before the server responds.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Post'],
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => '/posts',
      providesTags: ['Post']
    }),
    
    updatePost: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/posts/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      // Optimistic update
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        // Optimistic update
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
            const post = draft.find(p => p.id === id);
            if (post) {
              Object.assign(post, patch);
            }
          })
        );
        
        try {
          await queryFulfilled;
        } catch {
          // Revert on error
          patchResult.undo();
        }
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Post', id }]
    }),
    
    // Optimistic update for specific query
    likePost: builder.mutation({
      query: (id) => ({
        url: \`/posts/\${id}/like\`,
        method: 'POST'
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled, getState }) {
        // Get current user
        const userId = getState().auth.userId;
        
        // Optimistic update
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
            const post = draft.find(p => p.id === id);
            if (post) {
              post.likes.push(userId);
              post.likeCount += 1;
            }
          })
        );
        
        try {
          await queryFulfilled;
        } catch {
          // Revert on error
          patchResult.undo();
        }
      }
    })
  })
});`}
        title="Optimistic Updates"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cache Invalidation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Invalidate cache after mutations to refetch fresh data.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User']
    }),
    
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }]
    }),
    
    // Invalidate all User queries
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      invalidatesTags: ['User']
    }),
    
    // Invalidate specific user
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'User', id }, // Specific user
        'User' // All users
      ]
    }),
    
    // Invalidate multiple tag types
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'User', id },
        'User',
        'Post' // Also invalidate posts
      ]
    })
  })
});`}
        title="Cache Invalidation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Handling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle errors in mutations gracefully.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      // Transform error response
      transformErrorResponse: (response) => {
        return {
          status: response.status,
          message: response.data?.message || 'Failed to create user',
          errors: response.data?.errors
        };
      }
    })
  })
});

// Usage with error handling
function CreateUserForm() {
  const [createUser, { isLoading, error }] = useCreateUserMutation();
  
  const handleSubmit = async (userData) => {
    try {
      const result = await createUser(userData).unwrap();
      // Success - result contains the response data
      console.log('User created:', result);
    } catch (error) {
      // Error handling
      if (error.status === 400) {
        console.error('Validation errors:', error.errors);
      } else if (error.status === 401) {
        console.error('Unauthorized');
      } else {
        console.error('Error:', error.message);
      }
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {error && <div>Error: {error.message}</div>}
      <button disabled={isLoading}>
        {isLoading ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}`}
        title="Error Handling"
      />
    </section>
  );
}

