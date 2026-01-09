import CodeBlock from '../../../components/CodeBlock';

export default function TestingActionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Testing Actions
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Creator Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test action creators to ensure they return the correct action objects.
      </p>
      <CodeBlock
        code={`// Action creators
function increment() {
  return { type: 'INCREMENT' };
}

function addTodo(text) {
  return {
    type: 'ADD_TODO',
    payload: { id: Date.now(), text, completed: false }
  };
}

function updateUser(userId, updates) {
  return {
    type: 'UPDATE_USER',
    payload: { id: userId, ...updates }
  };
}

// Tests
describe('Action Creators', () => {
  test('increment returns correct action', () => {
    const action = increment();
    expect(action).toEqual({ type: 'INCREMENT' });
  });
  
  test('addTodo returns correct action with payload', () => {
    const text = 'Learn Redux';
    const action = addTodo(text);
    
    expect(action.type).toBe('ADD_TODO');
    expect(action.payload).toHaveProperty('id');
    expect(action.payload.text).toBe(text);
    expect(action.payload.completed).toBe(false);
  });
  
  test('updateUser returns correct action', () => {
    const userId = 123;
    const updates = { name: 'John', email: 'john@example.com' };
    const action = updateUser(userId, updates);
    
    expect(action).toEqual({
      type: 'UPDATE_USER',
      payload: { id: userId, ...updates }
    });
  });
  
  test('addTodo generates unique IDs', () => {
    const action1 = addTodo('Todo 1');
    const action2 = addTodo('Todo 2');
    
    expect(action1.payload.id).not.toBe(action2.payload.id);
  });
});

// Testing with createAction
import { createAction } from '@reduxjs/toolkit';

const increment = createAction('INCREMENT');
const addTodo = createAction('ADD_TODO', (text) => ({
  payload: { id: Date.now(), text, completed: false }
}));

describe('createAction', () => {
  test('increment returns correct action', () => {
    const action = increment();
    expect(action).toEqual({ type: 'INCREMENT' });
    expect(increment.type).toBe('INCREMENT');
  });
  
  test('addTodo with prepare callback', () => {
    const action = addTodo('Learn Redux');
    expect(action.type).toBe('ADD_TODO');
    expect(action.payload.text).toBe('Learn Redux');
  });
});`}
        title="Action Creator Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Object Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test action objects directly to verify their structure and content.
      </p>
      <CodeBlock
        code={`// Testing action objects
describe('Action Objects', () => {
  test('action has required type property', () => {
    const action = { type: 'INCREMENT' };
    expect(action).toHaveProperty('type');
    expect(typeof action.type).toBe('string');
  });
  
  test('action with payload', () => {
    const action = {
      type: 'ADD_TODO',
      payload: { id: 1, text: 'Learn Redux' }
    };
    
    expect(action.type).toBe('ADD_TODO');
    expect(action.payload).toBeDefined();
    expect(action.payload.id).toBe(1);
    expect(action.payload.text).toBe('Learn Redux');
  });
  
  test('action with error', () => {
    const action = {
      type: 'FETCH_USER_FAILURE',
      error: true,
      payload: new Error('Failed to fetch')
    };
    
    expect(action.error).toBe(true);
    expect(action.payload).toBeInstanceOf(Error);
  });
  
  test('action with meta', () => {
    const action = {
      type: 'UPDATE_USER',
      payload: { id: 1, name: 'John' },
      meta: { timestamp: Date.now(), source: 'user' }
    };
    
    expect(action.meta).toBeDefined();
    expect(action.meta.timestamp).toBeGreaterThan(0);
    expect(action.meta.source).toBe('user');
  });
  
  test('action type follows naming convention', () => {
    const action = { type: 'todos/add' };
    expect(action.type).toMatch(/^[a-z]+\\/[a-z_]+$/);
  });
});

// Testing action shape
function validateAction(action) {
  expect(action).toHaveProperty('type');
  expect(typeof action.type).toBe('string');
  expect(action.type.length).toBeGreaterThan(0);
  
  if (action.payload !== undefined) {
    expect(action).toHaveProperty('payload');
  }
  
  if (action.error !== undefined) {
    expect(typeof action.error).toBe('boolean');
  }
  
  if (action.meta !== undefined) {
    expect(typeof action.meta).toBe('object');
  }
}

test('all actions follow shape', () => {
  const actions = [
    increment(),
    addTodo('Test'),
    updateUser(1, { name: 'John' })
  ];
  
  actions.forEach(validateAction);
});`}
        title="Action Object Tests"
      />
    </section>
  );
}

