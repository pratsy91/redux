import CodeBlock from '../../../components/CodeBlock';

export default function DosAndDontsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Do's and Don'ts
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        ✅ DO's
      </h3>
      <CodeBlock
        code={`// ✅ DO: Normalize state
{
  todos: {
    byId: { '1': {...}, '2': {...} },
    allIds: ['1', '2']
  }
}

// ✅ DO: Use memoized selectors
const selectTodos = createSelector(
  [(state) => state.todos],
  (todos) => todos
);

// ✅ DO: Keep reducers pure
function reducer(state, action) {
  return { ...state, count: state.count + 1 };
}

// ✅ DO: Use action creators
const addTodo = (text) => ({ type: 'ADD_TODO', payload: text });

// ✅ DO: Select only needed state
const todos = useSelector(state => state.todos);

// ✅ DO: Use RTK for new projects
import { configureStore, createSlice } from '@reduxjs/toolkit';`}
        title="Do's"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        ❌ DON'Ts
      </h3>
      <CodeBlock
        code={`// ❌ DON'T: Mutate state directly
state.count = state.count + 1; // Wrong!

// ❌ DON'T: Put everything in Redux
const [localState, setLocalState] = useState(''); // Use local state for UI

// ❌ DON'T: Select entire state
const state = useSelector(state => state); // Causes unnecessary re-renders

// ❌ DON'T: Side effects in reducers
function reducer(state, action) {
  fetch('/api'); // Wrong! Use middleware or thunks
  return state;
}

// ❌ DON'T: Deep nesting
{
  a: { b: { c: { d: { value: 1 } } } }
}

// ❌ DON'T: Store non-serializable data
{
  functions: () => {}, // Wrong!
  promises: Promise.resolve(), // Wrong!
  dates: new Date() // Use ISO strings
}`}
        title="Don'ts"
      />
    </section>
  );
}

