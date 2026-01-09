import CodeBlock from '../../../components/CodeBlock';

export default function TestingAsyncThunkSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Testing createAsyncThunk
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Async Thunk Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test async thunks by mocking API calls and verifying dispatched actions.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk
export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return await response.json();
  }
);

// Tests
describe('fetchUser async thunk', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });
  
  afterEach(() => {
    jest.restoreAllMocks();
  });
  
  test('dispatches pending and fulfilled actions on success', async () => {
    const mockUser = { id: 1, name: 'John', email: 'john@example.com' };
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(dispatch).toHaveBeenCalledTimes(2);
    expect(dispatch).toHaveBeenNthCalledWith(1, {
      type: 'user/fetch/pending',
      meta: expect.objectContaining({
        arg: 1,
        requestId: expect.any(String)
      })
    });
    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'user/fetch/fulfilled',
      payload: mockUser,
      meta: expect.objectContaining({
        arg: 1,
        requestId: expect.any(String)
      })
    });
  });
  
  test('dispatches pending and rejected actions on error', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(dispatch).toHaveBeenCalledTimes(2);
    expect(dispatch).toHaveBeenNthCalledWith(1, {
      type: 'user/fetch/pending',
      meta: expect.objectContaining({ arg: 1 })
    });
    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'user/fetch/rejected',
      error: expect.objectContaining({
        message: 'Network error'
      }),
      meta: expect.objectContaining({ arg: 1 })
    });
  });
  
  test('calls API with correct URL', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, name: 'John' })
    });
    
    const dispatch = jest.fn();
    const thunk = fetchUser(123);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(global.fetch).toHaveBeenCalledWith('/api/users/123');
  });
});

// Testing with rejectWithValue
export const fetchUserWithReject = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      if (!response.ok) {
        return rejectWithValue({
          status: response.status,
          message: 'User not found'
        });
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

describe('fetchUserWithReject', () => {
  test('uses rejectWithValue for custom error payload', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });
    
    const dispatch = jest.fn();
    const thunk = fetchUserWithReject(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    const rejectedAction = dispatch.mock.calls[1][0];
    expect(rejectedAction.type).toBe('user/fetch/rejected');
    expect(rejectedAction.payload).toEqual({
      status: 404,
      message: 'User not found'
    });
  });
});`}
        title="Async Thunk Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mock API Calls
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Mock API calls for testing async thunks.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

// Mock fetch
global.fetch = jest.fn();

// Helper to create mock response
function createMockResponse(data, ok = true) {
  return {
    ok,
    status: ok ? 200 : 404,
    json: async () => data,
    text: async () => JSON.stringify(data)
  };
}

describe('Mock API Calls', () => {
  beforeEach(() => {
    global.fetch.mockClear();
  });
  
  test('mocks successful API call', async () => {
    const mockUser = { id: 1, name: 'John' };
    global.fetch.mockResolvedValueOnce(createMockResponse(mockUser));
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'user/fetch/fulfilled',
        payload: mockUser
      })
    );
  });
  
  test('mocks failed API call', async () => {
    global.fetch.mockResolvedValueOnce(createMockResponse(
      { error: 'Not found' },
      false
    ));
    
    const dispatch = jest.fn();
    const thunk = fetchUser(999);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'user/fetch/rejected'
      })
    );
  });
  
  test('mocks network error', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'user/fetch/rejected',
        error: expect.objectContaining({
          message: 'Network error'
        })
      })
    );
  });
});

// Using MSW (Mock Service Worker)
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users/:id', (req, res, ctx) => {
    const { id } = req.params;
    return res(ctx.json({ id: parseInt(id), name: 'John' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('Async thunk with MSW', () => {
  test('handles successful response', async () => {
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'user/fetch/fulfilled',
        payload: { id: 1, name: 'John' }
      })
    );
  });
});`}
        title="Mock API Calls"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Scenarios
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test various error scenarios in async thunks.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      
      if (!response.ok) {
        if (response.status === 404) {
          return rejectWithValue('User not found');
        }
        if (response.status === 500) {
          return rejectWithValue('Server error');
        }
        return rejectWithValue(\`HTTP error! status: \${response.status}\`);
      }
      
      return await response.json();
    } catch (error) {
      if (error.name === 'TypeError') {
        return rejectWithValue('Network error');
      }
      return rejectWithValue(error.message);
    }
  }
);

// Tests
describe('Error Scenarios', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });
  
  test('handles 404 error', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });
    
    const dispatch = jest.fn();
    const thunk = fetchUser(999);
    
    await thunk(dispatch, () => ({}), undefined);
    
    const rejectedAction = dispatch.mock.calls[1][0];
    expect(rejectedAction.payload).toBe('User not found');
  });
  
  test('handles 500 error', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500
    });
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    const rejectedAction = dispatch.mock.calls[1][0];
    expect(rejectedAction.payload).toBe('Server error');
  });
  
  test('handles network error', async () => {
    global.fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    const rejectedAction = dispatch.mock.calls[1][0];
    expect(rejectedAction.payload).toBe('Network error');
  });
  
  test('handles timeout', async () => {
    global.fetch.mockImplementationOnce(() =>
      new Promise((resolve) => setTimeout(() => resolve({
        ok: true,
        json: async () => ({ id: 1, name: 'John' })
      }), 10000))
    );
    
    // Test timeout handling
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    // Use Promise.race with timeout
    await Promise.race([
      thunk(dispatch, () => ({}), undefined),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), 1000)
      )
    ]).catch(() => {
      // Handle timeout
    });
  });
  
  test('handles invalid JSON response', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => {
        throw new Error('Invalid JSON');
      }
    });
    
    const dispatch = jest.fn();
    const thunk = fetchUser(1);
    
    await thunk(dispatch, () => ({}), undefined);
    
    const rejectedAction = dispatch.mock.calls[1][0];
    expect(rejectedAction.type).toBe('user/fetch/rejected');
  });
});`}
        title="Error Scenarios"
      />
    </section>
  );
}

