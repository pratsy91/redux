import CodeBlock from '../../../components/CodeBlock';

export default function ImplementationQuestionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Implementation Questions
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How to handle async actions in Redux?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Use redux-thunk or createAsyncThunk:
      </p>
      <CodeBlock
        code={`// With createAsyncThunk (RTK)
export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (userId) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    return await response.json();
  }
);

// In reducer
extraReducers: (builder) => {
  builder
    .addCase(fetchUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    })
    .addCase(fetchUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
}`}
        title="Async Actions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How to prevent unnecessary re-renders?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Use memoized selectors and React.memo:
      </p>
      <CodeBlock
        code={`// 1. Memoized selectors
const selectTodos = createSelector(
  [(state) => state.todos],
  (todos) => todos
);

// 2. React.memo
const TodoItem = React.memo(({ todo }) => {
  return <div>{todo.text}</div>;
});

// 3. Select only needed state
const todos = useSelector(state => state.todos);
// Not: const state = useSelector(state => state);`}
        title="Prevent Re-renders"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How to normalize nested state?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Flatten nested data structure:
      </p>
      <CodeBlock
        code={`// Before (nested)
{
  posts: [
    {
      id: 1,
      author: { id: 1, name: 'John' },
      comments: [
        { id: 1, text: 'Comment', author: { id: 1, name: 'John' } }
      ]
    }
  ]
}

// After (normalized)
{
  posts: {
    byId: { '1': { id: 1, authorId: 1, commentIds: [1] } },
    allIds: [1]
  },
  users: {
    byId: { '1': { id: 1, name: 'John' } },
    allIds: [1]
  },
  comments: {
    byId: { '1': { id: 1, text: 'Comment', authorId: 1 } },
    allIds: [1]
  }
}`}
        title="Normalize State"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: How to test Redux code?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Test reducers, actions, and selectors:
      </p>
      <CodeBlock
        code={`// Test reducer
test('addTodo adds a todo', () => {
  const state = [];
  const action = { type: 'todos/addTodo', payload: { id: 1, text: 'Test' } };
  const result = todosReducer(state, action);
  expect(result).toHaveLength(1);
});

// Test selector
test('selectCompletedTodos returns only completed', () => {
  const state = {
    todos: [
      { id: 1, completed: true },
      { id: 2, completed: false }
    ]
  };
  const result = selectCompletedTodos(state);
  expect(result).toHaveLength(1);
});

// Test async thunk
test('fetchUser dispatches fulfilled', async () => {
  const dispatch = jest.fn();
  await fetchUser(1)(dispatch, () => ({}), undefined);
  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({ type: 'user/fetch/fulfilled' })
  );
});`}
        title="Testing"
      />
    </section>
  );
}

