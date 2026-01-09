import LessonLayout from '../../../components/LessonLayout';
import CodeBlock from '../../../components/CodeBlock';

export default function CoreConceptsPage() {
  return (
    <LessonLayout
      title="1.1 Core Concepts"
      description="Understanding the fundamentals of Redux state management"
    >
      <div className="space-y-8">
        {/* State Management Basics */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            State Management Basics
          </h2>
          
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            Why Redux Exists
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            As applications grow in complexity, managing state becomes challenging. Redux was created to solve common problems:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4 ml-4">
            <li><strong>Prop drilling:</strong> Passing props through multiple component layers</li>
            <li><strong>State synchronization:</strong> Keeping state consistent across components</li>
            <li><strong>Debugging complexity:</strong> Tracking where state changes occur</li>
            <li><strong>Predictability:</strong> Making state changes traceable and testable</li>
          </ul>

          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            Predictable State Container Pattern
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Redux follows a predictable pattern where state changes are explicit and traceable:
          </p>
          <CodeBlock
            code={`// Predictable flow:
// 1. User interaction triggers an action
// 2. Action is dispatched to the store
// 3. Reducer processes the action
// 4. New state is returned
// 5. Components re-render with new state

// Example flow:
User clicks button 
  → dispatch({ type: 'INCREMENT' })
  → reducer(currentState, action)
  → newState
  → components update`}
            title="Predictable State Flow"
          />

          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            Single Source of Truth
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            All application state is stored in a single JavaScript object called the store. This makes it easier to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4 ml-4">
            <li>Debug and inspect state</li>
            <li>Persist state to localStorage</li>
            <li>Implement undo/redo functionality</li>
            <li>Share state between components</li>
          </ul>
          <CodeBlock
            code={`// Single store contains all state
const store = {
  user: { name: 'John', email: 'john@example.com' },
  todos: [
    { id: 1, text: 'Learn Redux', completed: false },
    { id: 2, text: 'Build app', completed: true }
  ],
  ui: { theme: 'dark', sidebarOpen: true }
};

// All components read from this single source`}
            title="Single Source of Truth Example"
          />

          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            State Immutability
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Redux state is immutable - you never modify state directly. Instead, you create new state objects:
          </p>
          <CodeBlock
            code={`// ❌ WRONG: Mutating state directly
const state = { count: 0 };
state.count = 1; // Mutation!

// ✅ CORRECT: Creating new state
const state = { count: 0 };
const newState = { ...state, count: 1 }; // New object

// Why immutability?
// 1. Predictability - easier to track changes
// 2. Performance - React can quickly detect changes
// 3. Time-travel debugging - can store previous states
// 4. Undo/redo - can revert to previous states`}
            title="Immutability Pattern"
          />
        </section>

        {/* Redux Architecture */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
            Redux Architecture
          </h2>
          
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            Store, Actions, Reducers, Dispatch
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Redux architecture consists of four main concepts:
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-4">
            <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">1. Store</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              The store is the single source of truth that holds the entire state tree.
            </p>
            <CodeBlock
              code={`import { createStore } from 'redux';

// Store holds the state
const store = createStore(reducer);

// Get current state
const currentState = store.getState();`}
              title="Store"
            />
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg mb-4">
            <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">2. Actions</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Actions are plain JavaScript objects that describe what happened.
            </p>
            <CodeBlock
              code={`// Action is a plain object with a 'type' property
const action = {
  type: 'INCREMENT',
  payload: 1  // optional data
};

// Action creators are functions that return actions
function increment(amount) {
  return {
    type: 'INCREMENT',
    payload: amount
  };
}`}
              title="Actions"
            />
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg mb-4">
            <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">3. Reducers</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Reducers are pure functions that specify how state changes in response to actions.
            </p>
            <CodeBlock
              code={`// Reducer: (state, action) => newState
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + action.payload };
    case 'DECREMENT':
      return { count: state.count - action.payload };
    default:
      return state; // Return current state for unknown actions
  }
}`}
              title="Reducer"
            />
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg mb-4">
            <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">4. Dispatch</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Dispatch is the only way to trigger state changes in Redux.
            </p>
            <CodeBlock
              code={`// Dispatch sends actions to the store
store.dispatch({ type: 'INCREMENT', payload: 1 });

// Or using action creator
store.dispatch(increment(5));

// Dispatch triggers the reducer
// Reducer returns new state
// Store updates
// Components re-render`}
              title="Dispatch"
            />
          </div>
        </section>

        {/* Unidirectional Data Flow */}
        <section>
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            Unidirectional Data Flow
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Redux enforces a strict unidirectional data flow:
          </p>
          <CodeBlock
            code={`// 1. User interaction in component
function Counter() {
  const handleClick = () => {
    // 2. Dispatch action
    store.dispatch({ type: 'INCREMENT' });
  };
  
  // 5. Read state from store
  const count = store.getState().count;
  
  return <button onClick={handleClick}>{count}</button>;
}

// 3. Action goes to reducer
function reducer(state, action) {
  // 4. Reducer returns new state
  return { count: state.count + 1 };
}

// Flow: Action → Reducer → New State → Component Update`}
            title="Unidirectional Data Flow"
          />
        </section>

        {/* State Tree Structure */}
        <section>
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
            State Tree Structure
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            The state tree is a nested object structure. Best practices:
          </p>
          <CodeBlock
            code={`// ✅ GOOD: Normalized, flat structure
const state = {
  users: {
    byId: {
      '1': { id: '1', name: 'John' },
      '2': { id: '2', name: 'Jane' }
    },
    allIds: ['1', '2']
  },
  todos: {
    byId: {
      '1': { id: '1', text: 'Learn Redux', userId: '1' },
      '2': { id: '2', text: 'Build app', userId: '2' }
    },
    allIds: ['1', '2']
  }
};

// ❌ BAD: Nested, duplicated data
const badState = {
  users: [
    {
      id: '1',
      name: 'John',
      todos: [
        { id: '1', text: 'Learn Redux' }
      ]
    }
  ]
};`}
            title="State Tree Structure"
          />
        </section>

        {/* Three Principles */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
            Three Principles
          </h2>
          
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
              1. Single Source of Truth
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              The state of your entire application is stored in a single store.
            </p>
            <CodeBlock
              code={`// All state in one place
const store = createStore(rootReducer);

// Access from anywhere
const state = store.getState();
const user = state.user;
const todos = state.todos;

// Benefits:
// - Easy to debug
// - Easy to persist
// - Easy to share between components`}
              title="Single Source of Truth"
            />
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
              2. State is Read-Only
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              The only way to change state is to dispatch an action.
            </p>
            <CodeBlock
              code={`// ❌ CANNOT do this:
store.getState().count = 5; // Error! State is read-only

// ✅ MUST do this:
store.dispatch({ type: 'SET_COUNT', payload: 5 });

// This ensures:
// - All state changes are explicit
// - All state changes are logged
// - All state changes are traceable
// - Time-travel debugging is possible`}
              title="State is Read-Only"
            />
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-4">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
              3. Changes via Pure Functions
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Reducers are pure functions that take previous state and action, and return new state.
            </p>
            <CodeBlock
              code={`// Pure function characteristics:
// 1. No side effects (no API calls, no mutations)
// 2. Same input = same output
// 3. Doesn't depend on external state

// ✅ PURE REDUCER
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }; // New object
    case 'DECREMENT':
      return { count: state.count - 1 }; // New object
    default:
      return state;
  }
}

// ❌ IMPURE (has side effects)
function badReducer(state, action) {
  console.log('State changed'); // Side effect!
  state.count++; // Mutation!
  fetch('/api/update'); // Side effect!
  return state;
}`}
              title="Pure Functions"
            />
          </div>
        </section>
      </div>
    </LessonLayout>
  );
}

