import CodeBlock from '../../../components/CodeBlock';

export default function OptimisticUpdatesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Optimistic Updates
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Optimistic Mutations
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Update the UI immediately before the server responds.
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
    
    // Optimistic create
    createPost: builder.mutation({
      query: (post) => ({
        url: '/posts',
        method: 'POST',
        body: post
      }),
      async onQueryStarted(post, { dispatch, queryFulfilled }) {
        // Optimistically add post
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
            draft.unshift({ ...post, id: 'temp-' + Date.now() });
          })
        );
        
        try {
          const { data } = await queryFulfilled;
          // Replace temp post with real one
          dispatch(
            apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
              const index = draft.findIndex(p => p.id.startsWith('temp-'));
              if (index !== -1) {
                draft[index] = data;
              }
            })
          );
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: ['Post']
    }),
    
    // Optimistic delete
    deletePost: builder.mutation({
      query: (id) => ({
        url: \`/posts/\${id}\`,
        method: 'DELETE'
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        // Store deleted post for rollback
        let deletedPost;
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
            const index = draft.findIndex(p => p.id === id);
            if (index !== -1) {
              deletedPost = draft[index];
              draft.splice(index, 1);
            }
          })
        );
        
        try {
          await queryFulfilled;
        } catch {
          // Restore deleted post
          if (deletedPost) {
            dispatch(
              apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
                draft.push(deletedPost);
              })
            );
          }
        }
      },
      invalidatesTags: (result, error, id) => [{ type: 'Post', id }]
    })
  })
});`}
        title="Optimistic Mutations"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Rollback Strategies
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle rollbacks when optimistic updates fail.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    updatePost: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/posts/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled, getState }) {
        // Store original state
        const originalPost = getState().api.queries[\`getPost("\${id}")\`]?.data;
        
        // Optimistic update
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPost', id, (draft) => {
            Object.assign(draft, patch);
          })
        );
        
        try {
          await queryFulfilled;
        } catch (error) {
          // Rollback to original state
          if (originalPost) {
            dispatch(
              apiSlice.util.updateQueryData('getPost', id, () => originalPost)
            );
          } else {
            patchResult.undo();
          }
          
          // Show error notification
          dispatch({ type: 'notifications/add', payload: {
            message: 'Failed to update post',
            type: 'error'
          }});
        }
      }
    }),
    
    // Rollback with retry
    updatePostWithRetry: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/posts/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPost', id, (draft) => {
            Object.assign(draft, patch);
          })
        );
        
        try {
          await queryFulfilled;
        } catch (error) {
          patchResult.undo();
          
          // Retry logic
          const retry = async (attempts = 3) => {
            for (let i = 0; i < attempts; i++) {
              try {
                await queryFulfilled;
                return;
              } catch (e) {
                if (i === attempts - 1) {
                  throw e;
                }
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
              }
            }
          };
          
          await retry();
        }
      }
    })
  })
});`}
        title="Rollback Strategies"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Conflict Resolution
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle conflicts when optimistic updates conflict with server state.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    updatePost: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/posts/\${id}\`,
        method: 'PUT',
        body: updates
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled, getState }) {
        // Store version for conflict detection
        const currentPost = getState().api.queries[\`getPost("\${id}")\`]?.data;
        const version = currentPost?.version || 0;
        
        // Optimistic update
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPost', id, (draft) => {
            Object.assign(draft, patch);
            draft.version = version + 1;
          })
        );
        
        try {
          const { data } = await queryFulfilled;
          
          // Check for conflicts
          if (data.version !== version + 1) {
            // Conflict detected - merge or ask user
            dispatch(
              apiSlice.util.updateQueryData('getPost', id, (draft) => {
                // Merge strategy: prefer server data
                Object.assign(draft, data);
              })
            );
            
            dispatch({ type: 'notifications/add', payload: {
              message: 'Post was updated by someone else. Changes merged.',
              type: 'warning'
            }});
          }
        } catch (error) {
          if (error.status === 409) {
            // Conflict error
            patchResult.undo();
            
            // Refetch to get latest
            dispatch(apiSlice.endpoints.getPost.initiate(id, { forceRefetch: true }));
            
            dispatch({ type: 'notifications/add', payload: {
              message: 'Conflict detected. Please review changes.',
              type: 'error'
            }});
          } else {
            patchResult.undo();
          }
        }
      }
    }),
    
    // Last-write-wins strategy
    updatePostLWW: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/posts/\${id}\`,
        method: 'PUT',
        body: { ...updates, timestamp: Date.now() }
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          apiSlice.util.updateQueryData('getPost', id, (draft) => {
            Object.assign(draft, patch);
          })
        );
        
        try {
          await queryFulfilled;
        } catch (error) {
          if (error.status === 409) {
            // Server rejected - refetch
            dispatch(apiSlice.endpoints.getPost.initiate(id, { forceRefetch: true }));
          }
          patchResult.undo();
        }
      }
    })
  })
});`}
        title="Conflict Resolution"
      />
    </section>
  );
}

