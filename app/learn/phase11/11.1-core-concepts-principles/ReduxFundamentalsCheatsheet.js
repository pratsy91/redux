import CodeBlock from '../../../components/CodeBlock';

export default function ReduxFundamentalsCheatsheet() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Redux Fundamentals Cheatsheet
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        What is Redux?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Redux is a predictable state container for JavaScript apps. It helps manage application state in a single store.
      </p>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Key Concepts
      </h3>
      <CodeBlock
        code={`// STORE - Single source of truth
const store = createStore(reducer);

// STATE - Read-only, immutable
const state = store.getState();

// ACTION - Plain object describing what happened
{ type: 'INCREMENT', payload: 1 }

// ACTION CREATOR - Function that returns action
const increment = (amount) => ({ type: 'INCREMENT', payload: amount });

// REDUCER - Pure function (state, action) => newState
function counterReducer(state = 0, action) {
  switch (action.type) {
    case 'INCREMENT':
      return state + action.payload;
    default:
      return state;
  }
}

// DISPATCH - Send action to store
store.dispatch(increment(1));

// SUBSCRIBE - Listen to state changes
const unsubscribe = store.subscribe(() => {
  console.log(store.getState());
});`}
        title="Key Concepts"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Data Flow
      </h3>
      <CodeBlock
        code={`// UNIDIRECTIONAL DATA FLOW:
// 1. User interaction triggers action
// 2. Action dispatched to store
// 3. Reducer processes action
// 4. New state returned
// 5. Components re-render with new state

// Example flow:
button.onClick() 
  → dispatch({ type: 'INCREMENT' })
  → reducer(state, action)
  → newState
  → component re-renders`}
        title="Data Flow"
      />
    </section>
  );
}

