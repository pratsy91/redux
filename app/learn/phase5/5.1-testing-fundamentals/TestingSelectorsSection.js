import CodeBlock from '../../../components/CodeBlock';

export default function TestingSelectorsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Testing Selectors
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Selector Unit Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test selectors as pure functions with mock state.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Selectors
const getTodos = (state) => state.todos;
const getFilter = (state) => state.filter;

const getVisibleTodos = createSelector(
  [getTodos, getFilter],
  (todos, filter) => {
    switch (filter) {
      case 'SHOW_ALL':
        return todos;
      case 'SHOW_COMPLETED':
        return todos.filter(todo => todo.completed);
      case 'SHOW_ACTIVE':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  }
);

// Tests
describe('Selectors', () => {
  const mockState = {
    todos: [
      { id: 1, text: 'Todo 1', completed: false },
      { id: 2, text: 'Todo 2', completed: true },
      { id: 3, text: 'Todo 3', completed: false }
    ],
    filter: 'SHOW_ALL'
  };
  
  test('getTodos returns todos from state', () => {
    const result = getTodos(mockState);
    expect(result).toEqual(mockState.todos);
  });
  
  test('getFilter returns filter from state', () => {
    const result = getFilter(mockState);
    expect(result).toBe('SHOW_ALL');
  });
  
  test('getVisibleTodos returns all todos for SHOW_ALL', () => {
    const result = getVisibleTodos(mockState);
    expect(result).toHaveLength(3);
  });
  
  test('getVisibleTodos returns only completed todos', () => {
    const state = { ...mockState, filter: 'SHOW_COMPLETED' };
    const result = getVisibleTodos(state);
    expect(result).toHaveLength(1);
    expect(result[0].completed).toBe(true);
  });
  
  test('getVisibleTodos returns only active todos', () => {
    const state = { ...mockState, filter: 'SHOW_ACTIVE' };
    const result = getVisibleTodos(state);
    expect(result).toHaveLength(2);
    expect(result.every(todo => !todo.completed)).toBe(true);
  });
  
  test('getVisibleTodos handles empty todos', () => {
    const state = { todos: [], filter: 'SHOW_ALL' };
    const result = getVisibleTodos(state);
    expect(result).toEqual([]);
  });
});

// Testing parameterized selectors
const getTodoById = createSelector(
  [getTodos, (state, id) => id],
  (todos, id) => todos.find(todo => todo.id === id)
);

describe('Parameterized Selectors', () => {
  const mockState = {
    todos: [
      { id: 1, text: 'Todo 1', completed: false },
      { id: 2, text: 'Todo 2', completed: true }
    ]
  };
  
  test('getTodoById returns correct todo', () => {
    const result = getTodoById(mockState, 1);
    expect(result).toEqual({ id: 1, text: 'Todo 1', completed: false });
  });
  
  test('getTodoById returns undefined for non-existent id', () => {
    const result = getTodoById(mockState, 999);
    expect(result).toBeUndefined();
  });
});`}
        title="Selector Unit Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Memoization Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test that selectors properly memoize results.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Selector with expensive computation
let computationCount = 0;
const getExpensiveComputation = createSelector(
  [getTodos],
  (todos) => {
    computationCount++;
    return todos.map(todo => ({
      ...todo,
      expensive: todo.text.toUpperCase()
    }));
  }
);

describe('Selector Memoization', () => {
  beforeEach(() => {
    computationCount = 0;
  });
  
  test('selector memoizes results', () => {
    const state = {
      todos: [
        { id: 1, text: 'Todo 1', completed: false }
      ]
    };
    
    // First call - should compute
    const result1 = getExpensiveComputation(state);
    expect(computationCount).toBe(1);
    
    // Second call with same state - should use cache
    const result2 = getExpensiveComputation(state);
    expect(computationCount).toBe(1); // Not incremented
    expect(result1).toBe(result2); // Same reference
  });
  
  test('selector recalculates when input changes', () => {
    const state1 = {
      todos: [{ id: 1, text: 'Todo 1', completed: false }]
    };
    
    const state2 = {
      todos: [{ id: 1, text: 'Todo 1', completed: false }, { id: 2, text: 'Todo 2', completed: false }]
    };
    
    getExpensiveComputation(state1);
    expect(computationCount).toBe(1);
    
    getExpensiveComputation(state2);
    expect(computationCount).toBe(2); // Recalculated
  });
  
  test('selector does not recalculate for unrelated state changes', () => {
    const state1 = {
      todos: [{ id: 1, text: 'Todo 1', completed: false }],
      filter: 'SHOW_ALL'
    };
    
    const state2 = {
      todos: [{ id: 1, text: 'Todo 1', completed: false }],
      filter: 'SHOW_COMPLETED' // Changed but not used by selector
    };
    
    getExpensiveComputation(state1);
    expect(computationCount).toBe(1);
    
    getExpensiveComputation(state2);
    expect(computationCount).toBe(1); // Not recalculated
  });
  
  test('selector handles multiple input selectors', () => {
    const getTodosAndUsers = createSelector(
      [getTodos, (state) => state.users],
      (todos, users) => {
        computationCount++;
        return todos.map(todo => ({
          ...todo,
          user: users[todo.userId]
        }));
      }
    );
    
    const state = {
      todos: [{ id: 1, userId: 1, text: 'Todo 1' }],
      users: { 1: { id: 1, name: 'John' } }
    };
    
    getTodosAndUsers(state);
    expect(computationCount).toBe(1);
    
    // Change unrelated state
    const state2 = { ...state, filter: 'SHOW_ALL' };
    getTodosAndUsers(state2);
    expect(computationCount).toBe(1); // Not recalculated
    
    // Change users (input selector)
    const state3 = {
      ...state,
      users: { 1: { id: 1, name: 'Jane' } }
    };
    getTodosAndUsers(state3);
    expect(computationCount).toBe(2); // Recalculated
  });
});`}
        title="Memoization Tests"
      />
    </section>
  );
}

