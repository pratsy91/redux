import CodeBlock from '../../../components/CodeBlock';

export default function ActionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Actions
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Objects (type, payload)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Actions are plain JavaScript objects that describe what happened. They must have a <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">type</code> property.
      </p>
      <CodeBlock
        code={`// Basic action
const incrementAction = {
  type: 'INCREMENT'
};

// Action with payload
const addTodoAction = {
  type: 'ADD_TODO',
  payload: {
    id: 1,
    text: 'Learn Redux',
    completed: false
  }
};

// Action with error
const errorAction = {
  type: 'FETCH_USER_FAILURE',
  error: true,
  payload: new Error('Failed to fetch user')
};

// Action structure conventions:
// - type: string (required)
// - payload: any data (optional)
// - error: boolean (optional)
// - meta: additional info (optional)`}
        title="Action Objects"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Creators (Plain Functions)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Action creators are functions that create and return action objects.
      </p>
      <CodeBlock
        code={`// Simple action creator
function increment() {
  return {
    type: 'INCREMENT'
  };
}

// Action creator with parameters
function addTodo(text) {
  return {
    type: 'ADD_TODO',
    payload: {
      id: Date.now(),
      text: text,
      completed: false
    }
  };
}

// Action creator with multiple parameters
function updateUser(userId, updates) {
  return {
    type: 'UPDATE_USER',
    payload: {
      id: userId,
      ...updates
    }
  };
}

// Usage
store.dispatch(increment());
store.dispatch(addTodo('Learn Redux'));
store.dispatch(updateUser(1, { name: 'John' }));`}
        title="Action Creators"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Type Constants
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Using constants for action types prevents typos and makes refactoring easier.
      </p>
      <CodeBlock
        code={`// Define action types as constants
const ActionTypes = {
  INCREMENT: 'INCREMENT',
  DECREMENT: 'DECREMENT',
  ADD_TODO: 'ADD_TODO',
  TOGGLE_TODO: 'TOGGLE_TODO',
  DELETE_TODO: 'DELETE_TODO'
};

// Use in action creators
function increment() {
  return { type: ActionTypes.INCREMENT };
}

function addTodo(text) {
  return {
    type: ActionTypes.ADD_TODO,
    payload: { text }
  };
}

// Use in reducers
function todosReducer(state = [], action) {
  switch (action.type) {
    case ActionTypes.ADD_TODO:
      return [...state, action.payload];
    case ActionTypes.TOGGLE_TODO:
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    default:
      return state;
  }
}

// Benefits:
// - Prevents typos
// - IDE autocomplete
// - Easy refactoring
// - Single source of truth`}
        title="Action Type Constants"
      />
    </section>
  );
}

