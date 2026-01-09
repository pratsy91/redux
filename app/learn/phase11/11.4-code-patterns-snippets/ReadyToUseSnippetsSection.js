import CodeBlock from '../../../components/CodeBlock';

export default function ReadyToUseSnippetsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Ready-to-Use Snippets
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Loading State Pattern
      </h3>
      <CodeBlock
        code={`// Slice
const slice = createSlice({
  name: 'data',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

// Component
const { items, loading, error } = useAppSelector(state => state.data);

if (loading) return <Spinner />;
if (error) return <Error message={error} />;
return <DataList items={items} />;`}
        title="Loading State"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        CRUD Operations
      </h3>
      <CodeBlock
        code={`// Create
export const createItem = createAsyncThunk(
  'items/create',
  async (itemData) => {
    const response = await fetch('/api/items', {
      method: 'POST',
      body: JSON.stringify(itemData)
    });
    return await response.json();
  }
);

// Read
export const fetchItems = createAsyncThunk(
  'items/fetch',
  async () => {
    const response = await fetch('/api/items');
    return await response.json();
  }
);

// Update
export const updateItem = createAsyncThunk(
  'items/update',
  async ({ id, updates }) => {
    const response = await fetch(\`/api/items/\${id}\`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return await response.json();
  }
);

// Delete
export const deleteItem = createAsyncThunk(
  'items/delete',
  async (id) => {
    await fetch(\`/api/items/\${id}\`, { method: 'DELETE' });
    return id;
  }
);`}
        title="CRUD Operations"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Memoized Selector Pattern
      </h3>
      <CodeBlock
        code={`import { createSelector } from '@reduxjs/toolkit';

const selectTodos = (state) => state.todos.items;
const selectFilter = (state) => state.filter;

export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => {
    switch (filter) {
      case 'COMPLETED':
        return todos.filter(t => t.completed);
      case 'ACTIVE':
        return todos.filter(t => !t.completed);
      default:
        return todos;
    }
  }
);

export const selectTodosCount = createSelector(
  [selectTodos],
  (todos) => todos.length
);

// Usage
const filteredTodos = useAppSelector(selectFilteredTodos);
const count = useAppSelector(selectTodosCount);`}
        title="Memoized Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Handling Pattern
      </h3>
      <CodeBlock
        code={`export const fetchData = createAsyncThunk(
  'data/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/data');
      if (!response.ok) {
        return rejectWithValue('Failed to fetch');
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// In reducer
.addCase(fetchData.rejected, (state, action) => {
  state.error = action.payload || action.error.message;
  state.loading = false;
});

// In component
const { error } = useAppSelector(state => state.data);
if (error) {
  return <ErrorMessage error={error} />;
}`}
        title="Error Handling"
      />
    </section>
  );
}

