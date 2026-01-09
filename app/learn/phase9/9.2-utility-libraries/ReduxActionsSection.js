import CodeBlock from '../../../components/CodeBlock';

export default function ReduxActionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-actions
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create Redux action creators and reducers with less boilerplate.
      </p>
      <CodeBlock
        code={`// Installation
// npm install redux-actions

// Create action creators
import { createAction } from 'redux-actions';

const increment = createAction('INCREMENT');
const addTodo = createAction('ADD_TODO', (text) => ({ text }));

// Usage
dispatch(increment());
dispatch(addTodo('Learn Redux'));

// Action type helpers
const increment = createAction('INCREMENT');
console.log(increment.toString()); // 'INCREMENT'
console.log(increment.type); // 'INCREMENT'

// Create reducers
import { handleActions } from 'redux-actions';

const counterReducer = handleActions(
  {
    INCREMENT: (state, action) => state + 1,
    DECREMENT: (state, action) => state - 1,
    [increment]: (state, action) => state + action.payload
  },
  0 // Initial state
);

// Combine action creators and reducers
import { createActions, handleActions } from 'redux-actions';

const { increment, decrement } = createActions({
  INCREMENT: (amount = 1) => amount,
  DECREMENT: (amount = 1) => -amount
});

const counterReducer = handleActions(
  {
    [increment]: (state, { payload }) => state + payload,
    [decrement]: (state, { payload }) => state + payload
  },
  0
);

// Error handling
const fetchUser = createAction('FETCH_USER');

const userReducer = handleActions(
  {
    [fetchUser]: {
      next: (state, action) => ({ ...state, user: action.payload }),
      throw: (state, action) => ({ ...state, error: action.payload })
    }
  },
  { user: null, error: null }
);

// Meta actions
const addTodo = createAction('ADD_TODO', null, (text) => ({
  timestamp: Date.now(),
  source: 'user'
}));`}
        title="redux-actions"
      />
    </section>
  );
}

