import CodeBlock from '../../../components/CodeBlock';

export default function CQRSPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        CQRS Patterns
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement Command Query Responsibility Segregation (CQRS) with Redux.
      </p>
      <CodeBlock
        code={`// CQRS: Separate commands (writes) from queries (reads)

// Commands (mutations)
// commands/userCommands.js
export const createUser = createAsyncThunk(
  'user/command/create',
  async (userData) => {
    const response = await fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    return await response.json();
  }
);

export const updateUser = createAsyncThunk(
  'user/command/update',
  async ({ id, updates }) => {
    const response = await fetch(\`/api/users/\${id}\`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return await response.json();
  }
);

// Queries (reads)
// queries/userQueries.js
export const getUser = createAsyncThunk(
  'user/query/get',
  async (id) => {
    const response = await fetch(\`/api/users/\${id}\`);
    return await response.json();
  }
);

export const getUsers = createAsyncThunk(
  'user/query/list',
  async (filters) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(\`/api/users?\${params}\`);
    return await response.json();
  }
);

// Separate command and query slices
// slices/userCommandSlice.js
const userCommandSlice = createSlice({
  name: 'userCommands',
  initialState: { pending: [] },
  reducers: {
    addPending: (state, action) => {
      state.pending.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createUser.pending, (state) => {
        state.pending.push('create');
      })
      .addCase(createUser.fulfilled, (state) => {
        state.pending = state.pending.filter(p => p !== 'create');
      });
  }
});

// slices/userQuerySlice.js
const userQuerySlice = createSlice({
  name: 'userQueries',
  initialState: { cache: {}, loading: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state, action) => {
        state.loading[action.meta.arg] = true;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.cache[action.meta.arg] = action.payload;
        state.loading[action.meta.arg] = false;
      });
  }
});

// RTK Query with CQRS
const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    // Queries
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`
    }),
    // Commands
    createUser: builder.mutation({
      query: (userData) => ({
        url: '/users',
        method: 'POST',
        body: userData
      })
    })
  })
});`}
        title="CQRS Patterns"
      />
    </section>
  );
}

