import CodeBlock from '../../../components/CodeBlock';

export default function ProblemSolvingQuestionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Problem-Solving Questions
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How would you implement optimistic updates?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Update UI immediately, rollback on error:
      </p>
      <CodeBlock
        code={`const updateTodo = createAsyncThunk(
  'todos/update',
  async ({ id, updates }, { dispatch, getState }) => {
    // Optimistic update
    dispatch({
      type: 'todos/optimisticUpdate',
      payload: { id, updates }
    });
    
    try {
      const response = await fetch(\`/api/todos/\${id}\`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return await response.json();
    } catch (error) {
      // Rollback
      dispatch({
        type: 'todos/rollback',
        payload: { id, previousState: getState().todos.byId[id] }
      });
      throw error;
    }
  }
);`}
        title="Optimistic Updates"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How to handle pagination with Redux?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Store pagination state and merge results:
      </p>
      <CodeBlock
        code={`const fetchTodos = createAsyncThunk(
  'todos/fetch',
  async ({ page, limit }) => {
    const response = await fetch(\`/api/todos?page=\${page}&limit=\${limit}\`);
    return await response.json();
  }
);

// In reducer
extraReducers: (builder) => {
  builder.addCase(fetchTodos.fulfilled, (state, action) => {
    const { page, items } = action.payload;
    if (page === 1) {
      state.items = items;
    } else {
      state.items = [...state.items, ...items];
    }
    state.currentPage = page;
    state.hasMore = items.length === action.meta.arg.limit;
  });
}`}
        title="Pagination"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How to implement undo/redo functionality?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Store action history:
      </p>
      <CodeBlock
        code={`const historySlice = createSlice({
  name: 'history',
  initialState: {
    past: [],
    present: initialState,
    future: []
  },
  reducers: {
    undo: (state) => {
      if (state.past.length > 0) {
        state.future.unshift(state.present);
        state.present = state.past.pop();
      }
    },
    redo: (state) => {
      if (state.future.length > 0) {
        state.past.push(state.present);
        state.present = state.future.shift();
      }
    },
    recordAction: (state, action) => {
      state.past.push(state.present);
      state.present = action.payload;
      state.future = [];
    }
  }
});`}
        title="Undo/Redo"
      />
    </section>
  );
}

