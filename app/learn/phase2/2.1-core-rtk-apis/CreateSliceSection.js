import CodeBlock from '../../../components/CodeBlock';

export default function CreateSliceSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        createSlice()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Slice Definition
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">createSlice()</code> automatically generates action creators and action types based on reducer functions you provide.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1; // Immer allows direct mutation!
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    }
  }
});

// Auto-generated:
// - Actions: counter/increment, counter/decrement, counter/incrementByAmount
// - Action creators: counterSlice.actions.increment(), etc.
// - Reducer: counterSlice.reducer`}
        title="Slice Definition"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Initial State
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Define the initial state for your slice.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

// Simple initial state
const counterSlice = createSlice({
  name: 'counter',
  initialState: 0, // Can be primitive
  reducers: { /* ... */ }
});

// Object initial state
const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all',
    loading: false
  },
  reducers: { /* ... */ }
});

// Function initial state (for complex initialization)
const userSlice = createSlice({
  name: 'user',
  initialState: () => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  },
  reducers: { /* ... */ }
});`}
        title="Initial State"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Reducers (Case Reducers)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Define reducers that handle specific actions. Immer allows you to write "mutating" logic.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    // Case reducer with no payload
    clearTodos: (state) => {
      return []; // Can return new state
    },
    
    // Case reducer with payload
    addTodo: (state, action) => {
      state.push(action.payload); // Immer: direct mutation
    },
    
    // Case reducer with prepare callback
    addTodoWithMeta: {
      reducer: (state, action) => {
        state.push({
          ...action.payload,
          createdAt: action.meta.createdAt
        });
      },
      prepare: (text) => {
        return {
          payload: { id: Date.now(), text, completed: false },
          meta: { createdAt: new Date().toISOString() }
        };
      }
    },
    
    // Toggle todo
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed; // Immer: direct mutation
      }
    },
    
    // Delete todo
    deleteTodo: (state, action) => {
      return state.filter(todo => todo.id !== action.payload);
    }
  }
});`}
        title="Case Reducers"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Auto-generated Action Creators
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Action creators are automatically generated from your reducer names.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    }
  }
});

// Auto-generated action creators
const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Usage
store.dispatch(increment());
// Dispatches: { type: 'counter/increment' }

store.dispatch(incrementByAmount(5));
// Dispatches: { type: 'counter/incrementByAmount', payload: 5 }

// Action type strings
console.log(increment.type); // 'counter/increment'
console.log(decrement.type); // 'counter/decrement'`}
        title="Auto-generated Action Creators"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Immer Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Immer is built-in, allowing you to write "mutating" logic that's actually immutable.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    // ✅ CORRECT: Immer allows direct mutations
    addTodo: (state, action) => {
      state.push(action.payload); // Looks like mutation, but creates new array
    },
    
    updateTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text; // Direct mutation
        todo.completed = action.payload.completed;
      }
    },
    
    // ✅ CORRECT: Can also return new state
    resetTodos: (state) => {
      return []; // Explicit return
    },
    
    // ✅ CORRECT: Mix of mutation and return
    replaceTodos: (state, action) => {
      return action.payload; // Return new state
    }
  }
});

// Behind the scenes, Immer:
// 1. Creates a draft of current state
// 2. Applies your "mutations" to the draft
// 3. Returns a new immutable state based on the draft`}
        title="Immer Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Extra Reducers
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle actions from other slices or async thunks using extraReducers.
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
      })
      // Handle actions from other slices
      .addCase('user/logout', (state) => {
        state.items = [];
      })
      // Match multiple actions
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.loading = true;
        }
      )
      // Default case
      .addDefaultCase((state, action) => {
        // Handle unknown actions
      });
  }
});

// Alternative: Object notation (less type-safe)
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: { /* ... */ },
  extraReducers: {
    [fetchUser.fulfilled]: (state, action) => {
      return action.payload.todos;
    },
    'user/logout': (state) => {
      return [];
    }
  }
});`}
        title="Extra Reducers"
      />
    </section>
  );
}

