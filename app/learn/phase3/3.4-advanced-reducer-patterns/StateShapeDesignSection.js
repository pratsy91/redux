import CodeBlock from '../../../components/CodeBlock';

export default function StateShapeDesignSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        State Shape Design
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Flat vs Nested State
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Choose between flat and nested state structures based on your needs.
      </p>
      <CodeBlock
        code={`// ❌ BAD: Deeply nested state
const badState = {
  app: {
    user: {
      profile: {
        personal: {
          name: 'John',
          email: 'john@example.com'
        },
        settings: {
          theme: 'dark',
          notifications: true
        }
      },
      posts: [
        {
          id: 1,
          title: 'Post 1',
          comments: [
            { id: 1, text: 'Comment 1' }
          ]
        }
      ]
    }
  }
};

// ✅ GOOD: Flat, normalized state
const goodState = {
  users: {
    byId: {
      '1': { id: '1', name: 'John', email: 'john@example.com' }
    },
    allIds: ['1']
  },
  profiles: {
    byId: {
      '1': { userId: '1', theme: 'dark', notifications: true }
    },
    allIds: ['1']
  },
  posts: {
    byId: {
      '1': { id: '1', title: 'Post 1', userId: '1', commentIds: ['1'] }
    },
    allIds: ['1']
  },
  comments: {
    byId: {
      '1': { id: '1', text: 'Comment 1', postId: '1' }
    },
    allIds: ['1']
  }
};

// Benefits of flat state:
// - Easier to update
// - No deep nesting
// - Better performance
// - Easier to normalize
// - Better for selectors

// When to use nested:
// - Simple, isolated data
// - No shared references
// - Small, rarely updated data`}
        title="Flat vs Nested State"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Feature Slices
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Organize state by feature for better maintainability.
      </p>
      <CodeBlock
        code={`// Feature-based state organization
const state = {
  // Todos feature
  todos: {
    items: [],
    filter: 'all',
    loading: false,
    error: null
  },
  
  // Users feature
  users: {
    byId: {},
    allIds: [],
    current: null,
    loading: false
  },
  
  // Auth feature
  auth: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false
  },
  
  // UI feature
  ui: {
    sidebarOpen: false,
    theme: 'light',
    notifications: []
  }
};

// Feature slice structure
// features/todos/todosSlice.js
const todosSlice = {
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all',
    loading: false,
    error: null
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
};

// Root state
const rootState = {
  todos: todosSlice.initialState,
  users: usersSlice.initialState,
  auth: authSlice.initialState
};

// Benefits:
// - Clear feature boundaries
// - Easier to find code
// - Better code splitting
// - Independent feature development`}
        title="Feature Slices"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Shared State Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle state that needs to be shared across features.
      </p>
      <CodeBlock
        code={`// Shared state patterns

// Pattern 1: Common slice
const state = {
  // Feature slices
  todos: { /* ... */ },
  users: { /* ... */ },
  
  // Shared state
  common: {
    loading: false,
    errors: {},
    notifications: []
  }
};

// Pattern 2: Separate shared slices
const state = {
  // Feature slices
  todos: { /* ... */ },
  users: { /* ... */ },
  
  // Shared slices
  ui: {
    loading: false,
    sidebarOpen: false
  },
  errors: {
    global: null,
    byFeature: {}
  }
};

// Pattern 3: Normalized shared entities
const state = {
  // Feature slices
  todos: { /* ... */ },
  posts: { /* ... */ },
  
  // Shared entities
  entities: {
    users: {
      byId: {},
      allIds: []
    },
    comments: {
      byId: {},
      allIds: []
    }
  }
};

// Pattern 4: Cross-feature state
const state = {
  todos: {
    items: [],
    selectedUserId: null // References users feature
  },
  users: {
    byId: {},
    allIds: []
  }
};

// Accessing shared state
const getTodosForUser = (state, userId) => {
  return state.todos.items.filter(todo => todo.userId === userId);
};

// Updating shared state
function updateSharedState(state, updates) {
  return {
    ...state,
    common: {
      ...state.common,
      ...updates
    }
  };
}

// Best practices:
// - Keep shared state minimal
// - Use normalized entities for shared data
// - Avoid circular dependencies
// - Document shared state clearly`}
        title="Shared State Patterns"
      />
    </section>
  );
}

