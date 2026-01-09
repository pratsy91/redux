import CodeBlock from '../../../components/CodeBlock';

export default function QueryHookTestsSection() {
  return (
    <section>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Query Hook Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test RTK Query hooks in React components.
      </p>
      <CodeBlock
        code={`import { renderHook, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { useGetUsersQuery } from './apiSlice';

// Test wrapper
function createWrapper() {
  const store = setupStore();
  return ({ children }) => (
    <Provider store={store}>
      {children}
    </Provider>
  );
}

// Tests
describe('useGetUsersQuery hook', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });
  
  test('returns loading state initially', () => {
    global.fetch.mockImplementation(() =>
      new Promise(() => {}) // Never resolves
    );
    
    const { result } = renderHook(() => useGetUsersQuery(), {
      wrapper: createWrapper()
    });
    
    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();
  });
  
  test('returns data on success', async () => {
    const mockUsers = [{ id: 1, name: 'John' }];
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers
    });
    
    const { result } = renderHook(() => useGetUsersQuery(), {
      wrapper: createWrapper()
    });
    
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    
    expect(result.current.data).toEqual(mockUsers);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });
  
  test('returns error on failure', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));
    
    const { result } = renderHook(() => useGetUsersQuery(), {
      wrapper: createWrapper()
    });
    
    await waitFor(() => expect(result.current.isError).toBe(true));
    
    expect(result.current.error).toBeDefined();
    expect(result.current.data).toBeUndefined();
  });
  
  test('refetches on demand', async () => {
    const mockUsers = [{ id: 1, name: 'John' }];
    
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => mockUsers
    });
    
    const { result } = renderHook(() => useGetUsersQuery(), {
      wrapper: createWrapper()
    });
    
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    
    const initialCallCount = global.fetch.mock.calls.length;
    
    result.current.refetch();
    
    await waitFor(() => {
      expect(global.fetch.mock.calls.length).toBeGreaterThan(initialCallCount);
    });
  });
});

// Testing with parameters
describe('useGetUserQuery with parameters', () => {
  test('fetches user by ID', async () => {
    const mockUser = { id: 123, name: 'John' };
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });
    
    const { result } = renderHook(() => useGetUserQuery(123), {
      wrapper: createWrapper()
    });
    
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    
    expect(global.fetch).toHaveBeenCalledWith('/api/users/123', expect.any(Object));
    expect(result.current.data).toEqual(mockUser);
  });
  
  test('skips query when parameter is undefined', () => {
    const { result } = renderHook(() => useGetUserQuery(undefined, { skip: true }), {
      wrapper: createWrapper()
    });
    
    expect(result.current.isLoading).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});`}
        title="Query Hook Tests"
      />
    </section>
  );
}

