import CodeBlock from '../../../components/CodeBlock';

export default function E2ETestingSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        E2E Testing
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Full Flow Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test complete user flows through the application.
      </p>
      <CodeBlock
        code={`import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// E2E test: Complete todo flow
describe('Todo App E2E Flow', () => {
  test('complete todo creation and completion flow', async () => {
    const user = userEvent.setup();
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <TodoApp />
      </TestWrapper>
    );
    
    // 1. User sees empty list
    expect(screen.getByText('No todos')).toBeInTheDocument();
    
    // 2. User adds a todo
    const input = screen.getByPlaceholderText('Enter todo');
    const addButton = screen.getByText('Add');
    
    await user.type(input, 'Learn Redux');
    await user.click(addButton);
    
    // 3. Todo appears in list
    expect(screen.getByText('Learn Redux')).toBeInTheDocument();
    expect(screen.queryByText('No todos')).not.toBeInTheDocument();
    
    // 4. User marks todo as complete
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    
    // 5. Todo is marked as completed
    expect(checkbox).toBeChecked();
    
    // 6. User deletes todo
    const deleteButton = screen.getByText('Delete');
    await user.click(deleteButton);
    
    // 7. Todo is removed
    expect(screen.queryByText('Learn Redux')).not.toBeInTheDocument();
    expect(screen.getByText('No todos')).toBeInTheDocument();
  });
  
  test('user authentication flow', async () => {
    const user = userEvent.setup();
    const store = createTestStore({
      auth: { isAuthenticated: false, user: null }
    });
    
    render(
      <TestWrapper store={store}>
        <App />
      </TestWrapper>
    );
    
    // 1. User sees login form
    expect(screen.getByText('Login')).toBeInTheDocument();
    
    // 2. User enters credentials
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('Password');
    const loginButton = screen.getByText('Login');
    
    await user.type(emailInput, 'user@example.com');
    await user.type(passwordInput, 'password123');
    
    // Mock successful login
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ token: 'abc123', user: { id: 1, email: 'user@example.com' } })
    });
    
    await user.click(loginButton);
    
    // 3. User is logged in and sees dashboard
    await waitFor(() => {
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
    });
    
    expect(screen.queryByText('Login')).not.toBeInTheDocument();
    
    const state = store.getState();
    expect(state.auth.isAuthenticated).toBe(true);
  });
  
  test('data fetching and display flow', async () => {
    const mockUsers = [
      { id: 1, name: 'John', email: 'john@example.com' },
      { id: 2, name: 'Jane', email: 'jane@example.com' }
    ];
    
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockUsers
    });
    
    const store = createTestStore();
    
    render(
      <TestWrapper store={store}>
        <UsersList />
      </TestWrapper>
    );
    
    // 1. Shows loading state
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    // 2. Data loads and displays
    await waitFor(() => {
      expect(screen.getByText('John')).toBeInTheDocument();
      expect(screen.getByText('Jane')).toBeInTheDocument();
    });
    
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    
    // 3. Verify store state
    const state = store.getState();
    expect(state.users.items).toHaveLength(2);
  });
});

// E2E test with RTK Query
describe('RTK Query E2E Flow', () => {
  test('query, mutation, and cache invalidation flow', async () => {
    const user = userEvent.setup();
    
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: 'John' }]
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: 2, name: 'Jane' })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }]
      });
    
    const store = setupApiStore(apiSlice);
    
    render(
      <Provider store={store}>
        <UsersApp />
      </Provider>
    );
    
    // 1. Initial query loads users
    await waitFor(() => {
      expect(screen.getByText('John')).toBeInTheDocument();
    });
    
    // 2. User creates new user
    const createButton = screen.getByText('Create User');
    await user.click(createButton);
    
    const nameInput = screen.getByPlaceholderText('Name');
    await user.type(nameInput, 'Jane');
    await user.click(screen.getByText('Submit'));
    
    // 3. Cache is invalidated and refetches
    await waitFor(() => {
      expect(screen.getByText('Jane')).toBeInTheDocument();
    });
    
    // Verify fetch was called for refetch
    expect(global.fetch).toHaveBeenCalledTimes(3);
  });
});`}
        title="Full Flow Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        State Persistence Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test state persistence and rehydration.
      </p>
      <CodeBlock
        code={`import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Persist configuration
const persistConfig = {
  key: 'root',
  storage
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Tests
describe('State Persistence', () => {
  beforeEach(() => {
    // Clear storage before each test
    localStorage.clear();
  });
  
  test('saves state to localStorage', () => {
    const store = configureStore({
      reducer: persistedReducer
    });
    const persistor = persistStore(store);
    
    // Dispatch actions
    store.dispatch(addTodo({ id: 1, text: 'Todo 1', completed: false }));
    store.dispatch(addTodo({ id: 2, text: 'Todo 2', completed: false }));
    
    // Wait for persistence
    return new Promise((resolve) => {
      persistor.flush().then(() => {
        const persistedState = JSON.parse(localStorage.getItem('persist:root'));
        expect(persistedState).toBeDefined();
        resolve();
      });
    });
  });
  
  test('rehydrates state from localStorage', () => {
    // Set up persisted state
    const persistedState = {
      todos: JSON.stringify([
        { id: 1, text: 'Persisted Todo', completed: false }
      ])
    };
    localStorage.setItem('persist:root', JSON.stringify(persistedState));
    
    const store = configureStore({
      reducer: persistedReducer
    });
    const persistor = persistStore(store);
    
    return new Promise((resolve) => {
      persistor.persist().then(() => {
        const state = store.getState();
        expect(state.todos).toHaveLength(1);
        expect(state.todos[0].text).toBe('Persisted Todo');
        resolve();
      });
    });
  });
  
  test('handles corrupted persisted state', () => {
    // Set corrupted state
    localStorage.setItem('persist:root', 'invalid json');
    
    const store = configureStore({
      reducer: persistedReducer
    });
    const persistor = persistStore(store);
    
    // Should handle gracefully and use initial state
    return new Promise((resolve) => {
      persistor.persist().then(() => {
        const state = store.getState();
        expect(state.todos).toEqual([]); // Initial state
        resolve();
      });
    });
  });
  
  test('selective persistence', () => {
    const persistConfig = {
      key: 'root',
      storage,
      whitelist: ['todos'] // Only persist todos
    };
    
    const persistedReducer = persistReducer(persistConfig, rootReducer);
    const store = configureStore({
      reducer: persistedReducer
    });
    const persistor = persistStore(store);
    
    store.dispatch(addTodo({ id: 1, text: 'Todo', completed: false }));
    store.dispatch(setUser({ id: 1, name: 'John' }));
    
    return new Promise((resolve) => {
      persistor.flush().then(() => {
        const persistedState = JSON.parse(localStorage.getItem('persist:root'));
        const state = JSON.parse(persistedState.todos);
        
        expect(state).toHaveLength(1);
        // User should not be persisted
        expect(persistedState.users).toBeUndefined();
        resolve();
      });
    });
  });
});

// Testing with sessionStorage
describe('Session Storage Persistence', () => {
  test('persists to sessionStorage', () => {
    const persistConfig = {
      key: 'root',
      storage: require('redux-persist/lib/storage/session').default
    };
    
    const persistedReducer = persistReducer(persistConfig, rootReducer);
    const store = configureStore({
      reducer: persistedReducer
    });
    const persistor = persistStore(store);
    
    store.dispatch(addTodo({ id: 1, text: 'Todo', completed: false }));
    
    return new Promise((resolve) => {
      persistor.flush().then(() => {
        const persistedState = JSON.parse(sessionStorage.getItem('persist:root'));
        expect(persistedState).toBeDefined();
        resolve();
      });
    });
  });
});

// Testing migration
describe('State Migration', () => {
  test('migrates old state format', () => {
    const oldState = {
      todos: [{ id: 1, text: 'Old Todo' }] // Old format
    };
    
    const migrate = (state) => {
      // Migrate to new format
      return {
        todos: state.todos.map(todo => ({
          ...todo,
          completed: false // Add missing field
        }))
      };
    };
    
    const persistConfig = {
      key: 'root',
      storage,
      migrate
    };
    
    localStorage.setItem('persist:root', JSON.stringify({ todos: JSON.stringify(oldState.todos) }));
    
    const persistedReducer = persistReducer(persistConfig, rootReducer);
    const store = configureStore({
      reducer: persistedReducer
    });
    const persistor = persistStore(store);
    
    return new Promise((resolve) => {
      persistor.persist().then(() => {
        const state = store.getState();
        expect(state.todos[0].completed).toBe(false);
        resolve();
      });
    });
  });
});`}
        title="State Persistence Tests"
      />
    </section>
  );
}

