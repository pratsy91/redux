import CodeBlock from '../../../components/CodeBlock';

export default function CacheBehaviorTestsSection() {
  return (
    <section>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cache Behavior Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test RTK Query cache behavior and invalidation.
      </p>
      <CodeBlock
        code={`import { setupApiStore } from '@reduxjs/toolkit/query/react';

describe('RTK Query Cache Behavior', () => {
  test('caches query results', async () => {
    const mockUsers = [{ id: 1, name: 'John' }];
    
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => mockUsers
    });
    
    const store = setupStore();
    
    // First call
    await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    expect(global.fetch).toHaveBeenCalledTimes(1);
    
    // Second call - should use cache
    await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    expect(global.fetch).toHaveBeenCalledTimes(1); // Not called again
  });
  
  test('invalidates cache on mutation', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: 'John' }]
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: 1, name: 'John' })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }]
      });
    
    const store = setupStore();
    
    // Initial query
    await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    // Mutation that invalidates
    await store.dispatch(
      apiSlice.endpoints.createUser.initiate({ name: 'Jane' })
    );
    
    // Query should refetch
    await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    expect(global.fetch).toHaveBeenCalledTimes(3);
  });
  
  test('cache tags work correctly', async () => {
    const apiSlice = createApi({
      reducerPath: 'api',
      baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
      tagTypes: ['User'],
      endpoints: (builder) => ({
        getUsers: builder.query({
          query: () => '/users',
          providesTags: ['User']
        }),
        getUser: builder.query({
          query: (id) => \`/users/\${id}\`,
          providesTags: (result, error, id) => [{ type: 'User', id }]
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
    
    const store = setupStore();
    
    // Fetch users
    await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    // Fetch specific user
    await store.dispatch(apiSlice.endpoints.getUser.initiate(1));
    
    // Create user - should invalidate both queries
    await store.dispatch(apiSlice.endpoints.createUser.initiate({ name: 'New' }));
    
    // Both should be invalidated
    const usersQuery = apiSlice.endpoints.getUsers.select()(store.getState());
    const userQuery = apiSlice.endpoints.getUser.select(1)(store.getState());
    
    expect(usersQuery.isInvalidated).toBe(true);
    expect(userQuery.isInvalidated).toBe(true);
  });
  
  test('manual cache updates', async () => {
    const store = setupStore();
    
    // Set initial cache
    store.dispatch(
      apiSlice.util.updateQueryData('getUsers', undefined, (draft) => {
        draft.push({ id: 1, name: 'John' });
      })
    );
    
    const state = store.getState();
    const users = apiSlice.endpoints.getUsers.select()(state);
    
    expect(users.data).toHaveLength(1);
    expect(users.data[0].name).toBe('John');
  });
  
  test('cache subscription', () => {
    const store = setupStore();
    const callback = jest.fn();
    
    const unsubscribe = apiSlice.util.subscribe(
      (state) => state.api.queries,
      callback
    );
    
    store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    expect(callback).toHaveBeenCalled();
    
    unsubscribe();
  });
});`}
        title="Cache Behavior Tests"
      />
    </section>
  );
}

