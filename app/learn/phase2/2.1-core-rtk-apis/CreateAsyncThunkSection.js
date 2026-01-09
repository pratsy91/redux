import CodeBlock from '../../../components/CodeBlock';

export default function CreateAsyncThunkSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        createAsyncThunk()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Async Action Creators
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">createAsyncThunk()</code> generates async action creators that dispatch pending, fulfilled, and rejected actions.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

// Basic async thunk
const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    return await response.json();
  }
);

// Usage
store.dispatch(fetchUser(123));

// Automatically dispatches:
// 1. user/fetch/pending
// 2. user/fetch/fulfilled (with response data)
// 3. user/fetch/rejected (if error occurs)

// With error handling
const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      if (!response.ok) {
        return rejectWithValue('User not found');
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);`}
        title="Async Action Creators"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Pending, Fulfilled, Rejected States
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle the three states of async operations in your reducers.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const fetchUser = createAsyncThunk('user/fetch', async (userId) => {
  const response = await fetch(\`/api/users/\${userId}\`);
  return await response.json();
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {
    clearUser: (state) => {
      state.data = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Pending state
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Fulfilled state
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      // Rejected state
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch user';
      });
  }
});

// Action types available:
// fetchUser.pending.type   // 'user/fetch/pending'
// fetchUser.fulfilled.type // 'user/fetch/fulfilled'
// fetchUser.rejected.type  // 'user/fetch/rejected'`}
        title="Async States"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Handling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle errors gracefully with rejectWithValue and custom error handling.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

// Using rejectWithValue for custom error payload
const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      
      if (!response.ok) {
        // Return custom error payload
        return rejectWithValue({
          status: response.status,
          message: 'User not found'
        });
      }
      
      return await response.json();
    } catch (error) {
      // Return error message
      return rejectWithValue(error.message);
    }
  }
);

// In reducer
const userSlice = createSlice({
  name: 'user',
  initialState: { data: null, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        // action.payload contains the value from rejectWithValue
        state.error = action.payload;
      });
  }
});

// Conditional error handling
const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      const data = await response.json();
      
      if (data.error) {
        return rejectWithValue(data.error);
      }
      
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);`}
        title="Error Handling"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Conditional Dispatching
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Conditionally dispatch actions based on state or conditions.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk } from '@reduxjs/toolkit';

// Conditional dispatch based on getState
const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    
    // Skip if already loading
    if (state.user.loading) {
      return rejectWithValue('Already loading');
    }
    
    // Skip if data is fresh
    if (state.user.data?.id === userId && state.user.lastFetch > Date.now() - 60000) {
      return state.user.data; // Return cached data
    }
    
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Conditional dispatch based on condition
const updateUser = createAsyncThunk(
  'user/update',
  async (userData, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    
    // Only update if user is logged in
    if (!state.auth.isAuthenticated) {
      return rejectWithValue('Not authenticated');
    }
    
    // Dispatch another action conditionally
    if (userData.email !== state.user.data?.email) {
      dispatch(verifyEmail(userData.email));
    }
    
    try {
      const response = await fetch(\`/api/users/\${userData.id}\`, {
        method: 'PUT',
        body: JSON.stringify(userData)
      });
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);`}
        title="Conditional Dispatching"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Thunk API (dispatch, getState, extra)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Access dispatch, getState, and extra arguments in your async thunks.
      </p>
      <CodeBlock
        code={`import { createAsyncThunk, configureStore } from '@reduxjs/toolkit';

// Thunk API provides: dispatch, getState, extra, requestId, signal, rejectWithValue, fulfillWithValue
const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId, thunkAPI) => {
    const { dispatch, getState, extra, requestId, signal, rejectWithValue } = thunkAPI;
    
    // dispatch - dispatch other actions
    dispatch(setLoading(true));
    
    // getState - access current state
    const state = getState();
    if (state.user.data?.id === userId) {
      return state.user.data; // Return cached
    }
    
    // extra - access extra argument from middleware
    const api = extra.api;
    const user = await api.getUser(userId);
    
    // requestId - unique ID for this request
    console.log('Request ID:', requestId);
    
    // signal - AbortController signal for cancellation
    const response = await fetch(\`/api/users/\${userId}\`, {
      signal // Can be used to cancel request
    });
    
    // rejectWithValue - return custom error
    if (!response.ok) {
      return rejectWithValue('Failed to fetch');
    }
    
    return await response.json();
  }
);

// Configure store with extra argument
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: {
          api: myApi,
          logger: myLogger
        }
      }
    })
});

// Usage with cancellation
const controller = new AbortController();
store.dispatch(fetchUser(123));
// Later: controller.abort() will cancel the request`}
        title="Thunk API"
      />
    </section>
  );
}

