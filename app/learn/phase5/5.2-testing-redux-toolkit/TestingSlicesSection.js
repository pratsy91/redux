import CodeBlock from '../../../components/CodeBlock';

export default function TestingSlicesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Testing Slices
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Slice Reducer Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test slice reducers with Immer's mutable-looking syntax.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    deleteTodo: (state, action) => {
      return state.filter(todo => todo.id !== action.payload);
    }
  }
});

// Tests
describe('todosSlice reducer', () => {
  test('returns initial state', () => {
    expect(todosSlice.reducer(undefined, { type: 'unknown' })).toEqual([]);
  });
  
  test('addTodo adds a todo', () => {
    const initialState = [];
    const action = todosSlice.actions.addTodo({
      id: 1,
      text: 'Learn Redux',
      completed: false
    });
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({
      id: 1,
      text: 'Learn Redux',
      completed: false
    });
  });
  
  test('toggleTodo toggles completion', () => {
    const initialState = [
      { id: 1, text: 'Todo 1', completed: false }
    ];
    const action = todosSlice.actions.toggleTodo(1);
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result[0].completed).toBe(true);
  });
  
  test('deleteTodo removes todo', () => {
    const initialState = [
      { id: 1, text: 'Todo 1', completed: false },
      { id: 2, text: 'Todo 2', completed: false }
    ];
    const action = todosSlice.actions.deleteTodo(1);
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });
  
  test('reducer is immutable', () => {
    const initialState = [
      { id: 1, text: 'Todo 1', completed: false }
    ];
    const action = todosSlice.actions.toggleTodo(1);
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result).not.toBe(initialState);
    expect(initialState[0].completed).toBe(false);
  });
});`}
        title="Slice Reducer Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Creator Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test auto-generated action creators from slices.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }
  }
});

// Tests
describe('todosSlice action creators', () => {
  test('addTodo creates correct action', () => {
    const action = todosSlice.actions.addTodo({
      id: 1,
      text: 'Learn Redux',
      completed: false
    });
    
    expect(action).toEqual({
      type: 'todos/addTodo',
      payload: {
        id: 1,
        text: 'Learn Redux',
        completed: false
      }
    });
  });
  
  test('toggleTodo creates correct action', () => {
    const action = todosSlice.actions.toggleTodo(123);
    
    expect(action).toEqual({
      type: 'todos/toggleTodo',
      payload: 123
    });
  });
  
  test('action type follows naming convention', () => {
    const action = todosSlice.actions.addTodo({ id: 1, text: 'Test' });
    expect(action.type).toBe('todos/addTodo');
  });
  
  test('action creators are functions', () => {
    expect(typeof todosSlice.actions.addTodo).toBe('function');
    expect(typeof todosSlice.actions.toggleTodo).toBe('function');
  });
});

// Testing with prepare callback
const todosSliceWithPrepare = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (text) => {
        return {
          payload: {
            id: Date.now(),
            text,
            completed: false
          },
          meta: {
            timestamp: Date.now()
          }
        };
      }
    }
  }
});

describe('action creators with prepare', () => {
  test('prepare callback transforms input', () => {
    const action = todosSliceWithPrepare.actions.addTodo('Learn Redux');
    
    expect(action.payload.text).toBe('Learn Redux');
    expect(action.payload).toHaveProperty('id');
    expect(action.meta).toHaveProperty('timestamp');
  });
});`}
        title="Action Creator Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Extra Reducer Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test extra reducers that handle external actions.
      </p>
      <CodeBlock
        code={`import { createSlice } from '@reduxjs/toolkit';
import { fetchUser } from './userThunks';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.todos;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase('user/logout', (state) => {
        state.items = [];
      });
  }
});

// Tests
describe('todosSlice extra reducers', () => {
  test('handles fetchUser.pending', () => {
    const initialState = { items: [], loading: false, error: null };
    const action = fetchUser.pending('', 123);
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result.loading).toBe(true);
    expect(result.error).toBe(null);
  });
  
  test('handles fetchUser.fulfilled', () => {
    const initialState = { items: [], loading: true, error: null };
    const action = fetchUser.fulfilled({
      id: 1,
      name: 'John',
      todos: [
        { id: 1, text: 'Todo 1', completed: false }
      ]
    }, '', 123);
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result.loading).toBe(false);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].text).toBe('Todo 1');
  });
  
  test('handles fetchUser.rejected', () => {
    const initialState = { items: [], loading: true, error: null };
    const action = fetchUser.rejected(
      new Error('Failed to fetch'),
      '',
      123
    );
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result.loading).toBe(false);
    expect(result.error).toBe('Failed to fetch');
  });
  
  test('handles external action', () => {
    const initialState = {
      items: [{ id: 1, text: 'Todo 1', completed: false }],
      loading: false,
      error: null
    };
    const action = { type: 'user/logout' };
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result.items).toEqual([]);
  });
  
  test('handles addMatcher', () => {
    const todosSlice = createSlice({
      name: 'todos',
      initialState: { items: [], loading: false },
      reducers: {},
      extraReducers: (builder) => {
        builder.addMatcher(
          (action) => action.type.endsWith('/pending'),
          (state) => {
            state.loading = true;
          }
        );
      }
    });
    
    const initialState = { items: [], loading: false };
    const action = { type: 'api/fetch/pending' };
    
    const result = todosSlice.reducer(initialState, action);
    
    expect(result.loading).toBe(true);
  });
});`}
        title="Extra Reducer Tests"
      />
    </section>
  );
}

