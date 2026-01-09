import CodeBlock from '../../../components/CodeBlock';

export default function CommonMistakesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Common Mistakes
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mistake 1: Mutating State
      </h3>
      <CodeBlock
        code={`// ❌ Wrong
function reducer(state, action) {
  state.items.push(action.payload); // Mutating!
  return state;
}

// ✅ Correct
function reducer(state, action) {
  return {
    ...state,
    items: [...state.items, action.payload]
  };
}

// ✅ With RTK (Immer handles it)
const slice = createSlice({
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload); // OK with Immer
    }
  }
});`}
        title="State Mutation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mistake 2: Unnecessary Re-renders
      </h3>
      <CodeBlock
        code={`// ❌ Wrong
const state = useSelector(state => state); // Re-renders on any change

// ✅ Correct
const todos = useSelector(state => state.todos); // Only re-renders when todos change

// ✅ Better: Memoized selector
const filteredTodos = useSelector(selectFilteredTodos);`}
        title="Re-renders"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mistake 3: Side Effects in Reducers
      </h3>
      <CodeBlock
        code={`// ❌ Wrong
function reducer(state, action) {
  fetch('/api'); // Side effect!
  localStorage.setItem('key', 'value'); // Side effect!
  return state;
}

// ✅ Correct: Use middleware or thunks
export const fetchData = createAsyncThunk(
  'data/fetch',
  async () => {
    const response = await fetch('/api');
    return await response.json();
  }
);`}
        title="Side Effects"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mistake 4: Storing Non-Serializable Data
      </h3>
      <CodeBlock
        code={`// ❌ Wrong
{
  callback: () => {},
  promise: Promise.resolve(),
  date: new Date(),
  element: document.createElement('div')
}

// ✅ Correct
{
  callbackId: 'callback-1',
  promiseId: 'promise-1',
  date: '2024-01-01T00:00:00Z',
  elementId: 'element-1'
}`}
        title="Non-Serializable"
      />
    </section>
  );
}

