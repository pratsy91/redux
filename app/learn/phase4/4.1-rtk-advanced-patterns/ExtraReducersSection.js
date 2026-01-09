import CodeBlock from '../../../components/CodeBlock';

export default function ExtraReducersSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Extra Reducers
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        builder.addCase()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">builder.addCase()</code> to handle specific action types in extraReducers.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';
import { fetchUser } from './userThunks';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    // Handle specific action type
    builder.addCase(fetchUser.pending, (state) => {
      state.loading = true;
    });
    
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload.todos;
    });
    
    builder.addCase(fetchUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
    
    // Handle actions from other slices
    builder.addCase('user/logout', (state) => {
      state.items = [];
    });
    
    // Handle string action types
    builder.addCase('todos/clear', (state) => {
      state.items = [];
    });
  }
});

// Chaining addCase calls
const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.todos;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});`}
        title="builder.addCase()"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        builder.addMatcher()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">builder.addMatcher()</code> to handle multiple action types that match a condition.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';
import { isAnyOf, isPending, isFulfilled, isRejected } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    // Match any pending action
    builder.addMatcher(
      (action) => action.type.endsWith('/pending'),
      (state) => {
        state.loading = true;
        state.error = null;
      }
    );
    
    // Match any fulfilled action
    builder.addMatcher(
      (action) => action.type.endsWith('/fulfilled'),
      (state) => {
        state.loading = false;
      }
    );
    
    // Match any rejected action
    builder.addMatcher(
      (action) => action.type.endsWith('/rejected'),
      (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      }
    );
    
    // Using RTK matchers
    builder
      .addMatcher(isPending, (state) => {
        state.loading = true;
      })
      .addMatcher(isFulfilled, (state) => {
        state.loading = false;
      })
      .addMatcher(isRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    
    // Match multiple specific actions
    builder.addMatcher(
      isAnyOf(fetchUser.pending, fetchPosts.pending),
      (state) => {
        state.loading = true;
      }
    );
    
    // Custom matcher function
    builder.addMatcher(
      (action) => action.type.startsWith('api/') && action.type.includes('/error'),
      (state, action) => {
        state.errors.push(action.payload);
      }
    );
  }
});`}
        title="builder.addMatcher()"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        builder.addDefaultCase()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">builder.addDefaultCase()</code> to handle actions that don't match any other cases.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], unknownActions: [] },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase('todos/clear', (state) => {
        state.items = [];
      })
      .addMatcher(
        (action) => action.type.startsWith('todos/'),
        (state, action) => {
          // Handle todos actions
        }
      )
      .addDefaultCase((state, action) => {
        // Handle any action that doesn't match above cases
        state.unknownActions.push({
          type: action.type,
          timestamp: Date.now()
        });
      });
  }
});

// Default case for logging
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase('todos/add', (state, action) => {
        state.push(action.payload);
      })
      .addDefaultCase((state, action) => {
        // Log unhandled actions in development
        if (process.env.NODE_ENV === 'development') {
          console.warn('Unhandled action in todos slice:', action.type);
        }
      });
  }
});`}
        title="builder.addDefaultCase()"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        External Action Handling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle actions from other slices, thunks, or external sources.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';
import { fetchUser } from './userThunks';
import { logout } from './authSlice';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    // Handle async thunk actions
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.todos;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    
    // Handle actions from other slices
    builder.addCase(logout, (state) => {
      state.items = [];
      state.loading = false;
    });
    
    // Handle string action types
    builder.addCase('user/setCurrentUser', (state, action) => {
      // Filter todos for current user
      state.items = state.items.filter(
        todo => todo.userId === action.payload.id
      );
    });
    
    // Handle multiple external actions
    builder
      .addCase('user/login', (state) => {
        state.loading = true;
      })
      .addCase('user/loginSuccess', (state, action) => {
        state.loading = false;
        state.items = action.payload.todos;
      })
      .addCase('user/loginFailure', (state) => {
        state.loading = false;
      });
  }
});

// Using action creators from other slices
import { logout } from '../auth/authSlice';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(logout, (state) => {
      return [];
    });
  }
});`}
        title="External Action Handling"
      />
    </section>
  );
}

