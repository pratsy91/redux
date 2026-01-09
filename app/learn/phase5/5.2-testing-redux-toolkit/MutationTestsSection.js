import CodeBlock from '../../../components/CodeBlock';

export default function MutationTestsSection() {
  return (
    <section>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mutation Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test RTK Query mutations.
      </p>
      <CodeBlock
        code={`import { renderHook, waitFor } from '@testing-library/react';
import { useCreateUserMutation } from './apiSlice';

// API slice with mutation
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      })
    }),
    updateUser: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body: updates
      })
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE'
      })
    })
  })
});

// Tests
describe('useCreateUserMutation', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });
  
  test('creates user successfully', async () => {
    const newUser = { name: 'John', email: 'john@example.com' };
    const createdUser = { id: 1, ...newUser };
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => createdUser
    });
    
    const { result } = renderHook(() => useCreateUserMutation(), {
      wrapper: createWrapper()
    });
    
    const [createUser] = result.current;
    
    const promise = createUser(newUser);
    
    await waitFor(() => expect(result.current[1].isLoading).toBe(true));
    
    const response = await promise;
    
    expect(response.data).toEqual(createdUser);
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/users',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(newUser)
      })
    );
  });
  
  test('handles mutation error', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));
    
    const { result } = renderHook(() => useCreateUserMutation(), {
      wrapper: createWrapper()
    });
    
    const [createUser] = result.current;
    
    try {
      await createUser({ name: 'John' });
    } catch (error) {
      expect(error).toBeDefined();
    }
    
    await waitFor(() => expect(result.current[1].isError).toBe(true));
  });
  
  test('resets mutation state', async () => {
    const { result } = renderHook(() => useCreateUserMutation(), {
      wrapper: createWrapper()
    });
    
    const [, { reset }] = result.current;
    
    reset();
    
    expect(result.current[1].isSuccess).toBe(false);
    expect(result.current[1].isError).toBe(false);
  });
});

// Testing optimistic updates
describe('Mutation with optimistic updates', () => {
  test('optimistic update is applied', async () => {
    const apiSlice = createApi({
      reducerPath: 'api',
      baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
      tagTypes: ['User'],
      endpoints: (builder) => ({
        getUsers: builder.query({
          query: () => '/users',
          providesTags: ['User']
        }),
        updateUser: builder.mutation({
          query: ({ id, ...updates }) => ({
            url: \`/users/\${id}\`,
            method: 'PUT',
            body: updates
          }),
          async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
            const patchResult = dispatch(
              apiSlice.util.updateQueryData('getUsers', undefined, (draft) => {
                const user = draft.find(u => u.id === id);
                if (user) {
                  Object.assign(user, patch);
                }
              })
            );
            
            try {
              await queryFulfilled;
            } catch {
              patchResult.undo();
            }
          }
        })
      })
    });
    
    const store = setupStore();
    
    // Set initial data
    store.dispatch(
      apiSlice.util.updateQueryData('getUsers', undefined, () => [
        { id: 1, name: 'John' }
      ])
    );
    
    // Trigger mutation
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, name: 'Jane' })
    });
    
    await store.dispatch(
      apiSlice.endpoints.updateUser.initiate({ id: 1, name: 'Jane' })
    );
    
    const state = store.getState();
    const users = apiSlice.endpoints.getUsers.select()(state);
    
    expect(users.data?.[0].name).toBe('Jane');
  });
});`}
        title="Mutation Tests"
      />
    </section>
  );
}

