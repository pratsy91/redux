import CodeBlock from '../../../components/CodeBlock';

export default function TestingReducersSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Testing Reducers
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Pure Function Testing
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test reducers as pure functions with given inputs and expected outputs.
      </p>
      <CodeBlock
        code={`// Reducer
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'INCREMENT_BY_AMOUNT':
      return { count: state.count + action.payload };
    default:
      return state;
  }
}

// Tests
describe('counterReducer', () => {
  test('returns initial state', () => {
    expect(counterReducer(undefined, {})).toEqual({ count: 0 });
  });
  
  test('handles INCREMENT', () => {
    const state = { count: 0 };
    const action = { type: 'INCREMENT' };
    const result = counterReducer(state, action);
    
    expect(result).toEqual({ count: 1 });
    expect(result).not.toBe(state); // New object
  });
  
  test('handles DECREMENT', () => {
    const state = { count: 5 };
    const action = { type: 'DECREMENT' };
    const result = counterReducer(state, action);
    
    expect(result).toEqual({ count: 4 });
  });
  
  test('handles INCREMENT_BY_AMOUNT', () => {
    const state = { count: 10 };
    const action = { type: 'INCREMENT_BY_AMOUNT', payload: 5 };
    const result = counterReducer(state, action);
    
    expect(result).toEqual({ count: 15 });
  });
  
  test('returns same state for unknown action', () => {
    const state = { count: 5 };
    const action = { type: 'UNKNOWN_ACTION' };
    const result = counterReducer(state, action);
    
    expect(result).toBe(state); // Same reference for unknown actions
  });
});

// Testing immutability
describe('Reducer Immutability', () => {
  test('does not mutate input state', () => {
    const state = { count: 0 };
    const originalState = { ...state };
    counterReducer(state, { type: 'INCREMENT' });
    
    expect(state).toEqual(originalState);
  });
  
  test('returns new object', () => {
    const state = { count: 0 };
    const result = counterReducer(state, { type: 'INCREMENT' });
    
    expect(result).not.toBe(state);
  });
});`}
        title="Pure Function Testing"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        State Transition Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test state transitions through multiple actions.
      </p>
      <CodeBlock
        code={`// Testing state transitions
describe('State Transitions', () => {
  test('multiple increments', () => {
    let state = counterReducer(undefined, {});
    expect(state.count).toBe(0);
    
    state = counterReducer(state, { type: 'INCREMENT' });
    expect(state.count).toBe(1);
    
    state = counterReducer(state, { type: 'INCREMENT' });
    expect(state.count).toBe(2);
    
    state = counterReducer(state, { type: 'INCREMENT' });
    expect(state.count).toBe(3);
  });
  
  test('increment and decrement', () => {
    let state = counterReducer(undefined, {});
    state = counterReducer(state, { type: 'INCREMENT' });
    state = counterReducer(state, { type: 'INCREMENT' });
    state = counterReducer(state, { type: 'DECREMENT' });
    
    expect(state.count).toBe(1);
  });
  
  test('complex state transition', () => {
    let state = { count: 0 };
    
    state = counterReducer(state, { type: 'INCREMENT_BY_AMOUNT', payload: 10 });
    expect(state.count).toBe(10);
    
    state = counterReducer(state, { type: 'DECREMENT' });
    expect(state.count).toBe(9);
    
    state = counterReducer(state, { type: 'INCREMENT_BY_AMOUNT', payload: 5 });
    expect(state.count).toBe(14);
  });
});

// Testing todos reducer
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
}

describe('todosReducer transitions', () => {
  test('add, toggle, delete flow', () => {
    let state = todosReducer(undefined, {});
    expect(state).toEqual([]);
    
    // Add todos
    state = todosReducer(state, {
      type: 'ADD_TODO',
      payload: { id: 1, text: 'Todo 1', completed: false }
    });
    state = todosReducer(state, {
      type: 'ADD_TODO',
      payload: { id: 2, text: 'Todo 2', completed: false }
    });
    expect(state.length).toBe(2);
    
    // Toggle first todo
    state = todosReducer(state, { type: 'TOGGLE_TODO', payload: 1 });
    expect(state[0].completed).toBe(true);
    expect(state[1].completed).toBe(false);
    
    // Delete second todo
    state = todosReducer(state, { type: 'DELETE_TODO', payload: 2 });
    expect(state.length).toBe(1);
    expect(state[0].id).toBe(1);
  });
});`}
        title="State Transition Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Edge Cases
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test edge cases and error scenarios in reducers.
      </p>
      <CodeBlock
        code={`// Testing edge cases
describe('Edge Cases', () => {
  test('handles undefined state', () => {
    const result = counterReducer(undefined, { type: 'INCREMENT' });
    expect(result).toEqual({ count: 1 });
  });
  
  test('handles null state', () => {
    const result = counterReducer(null, { type: 'INCREMENT' });
    // Should handle gracefully or use default
  });
  
  test('handles missing payload', () => {
    const state = { count: 0 };
    const action = { type: 'INCREMENT_BY_AMOUNT' };
    // Should handle missing payload gracefully
    const result = counterReducer(state, action);
    expect(result.count).toBeNaN(); // Or handle with default
  });
  
  test('handles negative numbers', () => {
    const state = { count: 5 };
    const action = { type: 'INCREMENT_BY_AMOUNT', payload: -10 };
    const result = counterReducer(state, action);
    expect(result.count).toBe(-5);
  });
  
  test('handles very large numbers', () => {
    const state = { count: 0 };
    const action = { type: 'INCREMENT_BY_AMOUNT', payload: Number.MAX_SAFE_INTEGER };
    const result = counterReducer(state, action);
    expect(result.count).toBe(Number.MAX_SAFE_INTEGER);
  });
  
  test('handles empty action', () => {
    const state = { count: 5 };
    const action = {};
    const result = counterReducer(state, action);
    expect(result).toBe(state);
  });
  
  test('handles action with extra properties', () => {
    const state = { count: 0 };
    const action = {
      type: 'INCREMENT',
      extra: 'property',
      another: 123
    };
    const result = counterReducer(state, action);
    expect(result.count).toBe(1);
  });
});

// Testing todos reducer edge cases
describe('todosReducer edge cases', () => {
  test('toggle non-existent todo', () => {
    const state = [
      { id: 1, text: 'Todo 1', completed: false }
    ];
    const result = todosReducer(state, { type: 'TOGGLE_TODO', payload: 999 });
    expect(result).toEqual(state);
  });
  
  test('delete non-existent todo', () => {
    const state = [
      { id: 1, text: 'Todo 1', completed: false }
    ];
    const result = todosReducer(state, { type: 'DELETE_TODO', payload: 999 });
    expect(result).toEqual(state);
  });
  
  test('add todo with duplicate ID', () => {
    const state = [
      { id: 1, text: 'Todo 1', completed: false }
    ];
    const result = todosReducer(state, {
      type: 'ADD_TODO',
      payload: { id: 1, text: 'Todo 2', completed: false }
    });
    expect(result.length).toBe(2); // Allows duplicates
  });
  
  test('handle empty array', () => {
    const state = [];
    const result = todosReducer(state, { type: 'TOGGLE_TODO', payload: 1 });
    expect(result).toEqual([]);
  });
});`}
        title="Edge Cases"
      />
    </section>
  );
}

