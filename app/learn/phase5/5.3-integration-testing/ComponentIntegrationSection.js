import CodeBlock from '../../../components/CodeBlock';

export default function ComponentIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Component Integration
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Connected Component Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test React components connected to Redux store.
      </p>
      <CodeBlock
        code={`import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { connect } from 'react-redux';
import TodoList from './TodoList';

// Component
function TodoList({ todos, addTodo, toggleTodo }) {
  return (
    <div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            {todo.text}
          </li>
        ))}
      </ul>
      <button onClick={() => addTodo({ id: Date.now(), text: 'New Todo', completed: false })}>
        Add Todo
      </button>
    </div>
  );
}

const mapStateToProps = (state) => ({
  todos: state.todos
});

const mapDispatchToProps = {
  addTodo,
  toggleTodo
};

const ConnectedTodoList = connect(mapStateToProps, mapDispatchToProps)(TodoList);

// Test helper
function renderWithRedux(component, { initialState, store } = {}) {
  const testStore = store || configureStore({
    reducer: {
      todos: todosReducer
    },
    preloadedState: initialState
  });
  
  return {
    ...render(<Provider store={testStore}>{component}</Provider>),
    store: testStore
  };
}

// Tests
describe('ConnectedTodoList', () => {
  test('renders todos from store', () => {
    const initialState = {
      todos: [
        { id: 1, text: 'Todo 1', completed: false },
        { id: 2, text: 'Todo 2', completed: true }
      ]
    };
    
    renderWithRedux(<ConnectedTodoList />, { initialState });
    
    expect(screen.getByText('Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Todo 2')).toBeInTheDocument();
  });
  
  test('dispatches addTodo action', () => {
    const store = configureStore({
      reducer: { todos: todosReducer }
    });
    
    const { getByText } = renderWithRedux(<ConnectedTodoList />, { store });
    
    fireEvent.click(getByText('Add Todo'));
    
    const state = store.getState();
    expect(state.todos.length).toBe(1);
  });
  
  test('dispatches toggleTodo action', () => {
    const initialState = {
      todos: [{ id: 1, text: 'Todo 1', completed: false }]
    };
    
    const store = configureStore({
      reducer: { todos: todosReducer },
      preloadedState: initialState
    });
    
    const { getByRole } = renderWithRedux(<ConnectedTodoList />, { store });
    
    const checkbox = getByRole('checkbox');
    fireEvent.click(checkbox);
    
    const state = store.getState();
    expect(state.todos[0].completed).toBe(true);
  });
});

// Testing with useSelector and useDispatch hooks
import { useSelector, useDispatch } from 'react-redux';

function TodoListHook() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  
  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
      <button onClick={() => dispatch(addTodo({ id: 1, text: 'New', completed: false }))}>
        Add
      </button>
    </div>
  );
}

describe('TodoListHook with hooks', () => {
  test('renders todos from store', () => {
    const initialState = {
      todos: [{ id: 1, text: 'Todo 1', completed: false }]
    };
    
    renderWithRedux(<TodoListHook />, { initialState });
    
    expect(screen.getByText('Todo 1')).toBeInTheDocument();
  });
  
  test('dispatches action on button click', () => {
    const store = configureStore({
      reducer: { todos: todosReducer }
    });
    
    const { getByText } = renderWithRedux(<TodoListHook />, { store });
    
    fireEvent.click(getByText('Add'));
    
    const state = store.getState();
    expect(state.todos.length).toBe(1);
  });
});`}
        title="Connected Component Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Mock Store Setup
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Set up mock stores for component testing.
      </p>
      <CodeBlock
        code={`import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

// Helper to create test store
function createTestStore(preloadedState = {}) {
  return configureStore({
    reducer: {
      todos: todosReducer,
      users: usersReducer,
      auth: authReducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false, // Disable for tests
        thunk: {
          extraArgument: {
            api: mockApi
          }
        }
      })
  });
}

// Test wrapper component
function TestWrapper({ children, store, initialState }) {
  const testStore = store || createTestStore(initialState);
  return <Provider store={testStore}>{children}</Provider>;
}

// Usage
describe('Component with mock store', () => {
  test('renders with initial state', () => {
    const initialState = {
      todos: [{ id: 1, text: 'Test', completed: false }],
      auth: { isAuthenticated: true }
    };
    
    render(
      <TestWrapper initialState={initialState}>
        <TodoList />
      </TestWrapper>
    );
    
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
  
  test('updates store on interaction', () => {
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoList />
      </TestWrapper>
    );
    
    fireEvent.click(screen.getByText('Add Todo'));
    
    const state = store.getState();
    expect(state.todos.length).toBe(1);
  });
});

// Mock store with middleware
function createTestStoreWithMiddleware(middleware = []) {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(...middleware)
  });
}

// Mock store with enhancers
function createTestStoreWithEnhancers(enhancers = []) {
  return configureStore({
    reducer: rootReducer,
    enhancers: (getDefaultEnhancers) =>
      getDefaultEnhancers().concat(...enhancers)
  });
}

// Partial store mock
function createPartialStore(partialState) {
  return {
    getState: jest.fn(() => partialState),
    dispatch: jest.fn(),
    subscribe: jest.fn(),
    replaceReducer: jest.fn()
  };
}

// Usage
test('works with partial store mock', () => {
  const mockStore = createPartialStore({
    todos: [{ id: 1, text: 'Test', completed: false }]
  });
  
  render(
    <Provider store={mockStore}>
      <TodoList />
    </Provider>
  );
  
  expect(screen.getByText('Test')).toBeInTheDocument();
});`}
        title="Mock Store Setup"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        User Interaction Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test user interactions and their effects on Redux state.
      </p>
      <CodeBlock
        code={`import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Component with async action
function TodoListWithAsync() {
  const todos = useSelector(state => state.todos);
  const loading = useSelector(state => state.loading);
  const dispatch = useDispatch();
  
  const handleAdd = async () => {
    await dispatch(fetchTodos());
  };
  
  return (
    <div>
      {loading && <div>Loading...</div>}
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
      <button onClick={handleAdd}>Load Todos</button>
    </div>
  );
}

// Tests
describe('User Interaction Tests', () => {
  test('user clicks button to add todo', async () => {
    const user = userEvent.setup();
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoList />
      </TestWrapper>
    );
    
    const button = screen.getByText('Add Todo');
    await user.click(button);
    
    const state = store.getState();
    expect(state.todos.length).toBe(1);
  });
  
  test('user types in input and submits', async () => {
    const user = userEvent.setup();
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoForm />
      </TestWrapper>
    );
    
    const input = screen.getByPlaceholderText('Enter todo');
    const submitButton = screen.getByText('Submit');
    
    await user.type(input, 'New Todo');
    await user.click(submitButton);
    
    const state = store.getState();
    expect(state.todos[0].text).toBe('New Todo');
  });
  
  test('user interaction triggers async action', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, text: 'Todo 1', completed: false }]
    });
    
    const user = userEvent.setup();
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoListWithAsync />
      </TestWrapper>
    );
    
    const button = screen.getByText('Load Todos');
    await user.click(button);
    
    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });
    
    expect(screen.getByText('Todo 1')).toBeInTheDocument();
  });
  
  test('multiple user interactions', async () => {
    const user = userEvent.setup();
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoList />
      </TestWrapper>
    );
    
    // Add multiple todos
    const addButton = screen.getByText('Add Todo');
    await user.click(addButton);
    await user.click(addButton);
    await user.click(addButton);
    
    const state = store.getState();
    expect(state.todos.length).toBe(3);
  });
  
  test('user interaction with form validation', async () => {
    const user = userEvent.setup();
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoForm />
      </TestWrapper>
    );
    
    const submitButton = screen.getByText('Submit');
    await user.click(submitButton);
    
    // Should show validation error
    expect(screen.getByText('Todo text is required')).toBeInTheDocument();
    
    // State should not change
    const state = store.getState();
    expect(state.todos.length).toBe(0);
  });
});`}
        title="User Interaction Tests"
      />
    </section>
  );
}

