import CodeBlock from '../../../components/CodeBlock';

export default function ThreePrinciplesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Three Principles of Redux
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        1. Single Source of Truth
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        The entire application state is stored in a single store object tree.
      </p>
      <CodeBlock
        code={`// ✅ Single store
const store = createStore(rootReducer);

// ❌ Multiple stores (anti-pattern)
const userStore = createStore(userReducer);
const todoStore = createStore(todoReducer);`}
        title="Single Source of Truth"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        2. State is Read-Only
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        The only way to change state is to dispatch an action.
      </p>
      <CodeBlock
        code={`// ✅ Change state via action
store.dispatch({ type: 'INCREMENT' });

// ❌ Direct mutation (anti-pattern)
state.count = state.count + 1;`}
        title="State is Read-Only"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        3. Changes are Made with Pure Functions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Reducers are pure functions that take previous state and action, return new state.
      </p>
      <CodeBlock
        code={`// ✅ Pure reducer
function reducer(state, action) {
  return { ...state, count: state.count + 1 };
}

// ❌ Impure reducer (side effects)
function reducer(state, action) {
  fetch('/api'); // Side effect!
  return state;
}`}
        title="Pure Functions"
      />
    </section>
  );
}

