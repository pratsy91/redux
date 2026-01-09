import CodeBlock from '../../../components/CodeBlock';

export default function MockAPIResponsesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Testing RTK Query
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mock API Responses
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Mock API responses for testing RTK Query endpoints.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { setupApiStore } from '@reduxjs/toolkit/query/react';

// API slice
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users'
    }),
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`
    })
  })
});

// Mock fetch
global.fetch = jest.fn();

// Helper to setup store
function setupStore() {
  return setupApiStore(apiSlice);
}

// Tests
describe('RTK Query Mock API Responses', () => {
  beforeEach(() => {
    global.fetch.mockClear();
  });
  
  test('mocks successful query response', async () => {
    const mockUsers = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' }
    ];
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers
    });
    
    const store = setupStore();
    const result = await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    expect(result.data).toEqual(mockUsers);
    expect(result.isSuccess).toBe(true);
  });
  
  test('mocks error response', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Server error' })
    });
    
    const store = setupStore();
    const result = await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    expect(result.isError).toBe(true);
    expect(result.error).toBeDefined();
  });
  
  test('mocks query with parameters', async () => {
    const mockUser = { id: 123, name: 'John' };
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });
    
    const store = setupStore();
    const result = await store.dispatch(apiSlice.endpoints.getUser.initiate(123));
    
    expect(global.fetch).toHaveBeenCalledWith('/api/users/123', expect.any(Object));
    expect(result.data).toEqual(mockUser);
  });
});

// Using MSW for mocking
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(ctx.json([
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' }
    ]));
  }),
  rest.get('/api/users/:id', (req, res, ctx) => {
    const { id } = req.params;
    return res(ctx.json({ id: parseInt(id), name: 'John' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('RTK Query with MSW', () => {
  test('handles successful response', async () => {
    const store = setupStore();
    const result = await store.dispatch(apiSlice.endpoints.getUsers.initiate());
    
    expect(result.data).toHaveLength(2);
    expect(result.isSuccess).toBe(true);
  });
});`}
        title="Mock API Responses"
      />
    </section>
  );
}

