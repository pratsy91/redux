import CodeBlock from '../../../components/CodeBlock';

export default function CreateReducerSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        createReducer()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Builder Callback Pattern
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use the builder callback pattern for type-safe reducer creation with Immer.
      </p>
      <CodeBlock
        code={`import { createReducer } from '@reduxjs/toolkit';
import { increment, decrement, incrementByAmount } from './counterActions';

const initialState = { value: 0 };

const counterReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(increment, (state) => {
      state.value += 1; // Immer: direct mutation
    })
    .addCase(decrement, (state) => {
      state.value -= 1;
    })
    .addCase(incrementByAmount, (state, action) => {
      state.value += action.payload;
    })
    .addMatcher(
      (action) => action.type.endsWith('/pending'),
      (state) => {
        state.loading = true;
      }
    )
    .addDefaultCase((state, action) => {
      // Handle unknown actions
    });
});

// Usage
const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});`}
        title="Builder Callback Pattern"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Map Object Pattern
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use the map object pattern for simpler reducers (less type-safe but more concise).
      </p>
      <CodeBlock
        code={`import { createReducer } from '@reduxjs/toolkit';
import { increment, decrement, incrementByAmount } from './counterActions';

const initialState = { value: 0 };

const counterReducer = createReducer(initialState, {
  [increment.type]: (state) => {
    state.value += 1;
  },
  [decrement.type]: (state) => {
    state.value -= 1;
  },
  [incrementByAmount.type]: (state, action) => {
    state.value += action.payload;
  },
  // String action types also work
  'counter/reset': (state) => {
    state.value = 0;
  }
});

// With action creators (recommended)
const counterReducer = createReducer(initialState, {
  [increment]: (state) => {
    state.value += 1;
  },
  [decrement]: (state) => {
    state.value -= 1;
  },
  [incrementByAmount]: (state, action) => {
    state.value += action.payload;
  }
});

// Usage
const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});`}
        title="Map Object Pattern"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Immer Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        createReducer uses Immer automatically, so you can write "mutating" logic.
      </p>
      <CodeBlock
        code={`import { createReducer } from '@reduxjs/toolkit';

const initialState = { items: [] };

const todosReducer = createReducer(initialState, (builder) => {
  builder
    // ✅ Direct mutations (Immer handles immutability)
    .addCase('todos/add', (state, action) => {
      state.items.push(action.payload);
    })
    .addCase('todos/update', (state, action) => {
      const todo = state.items.find(t => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
        todo.completed = action.payload.completed;
      }
    })
    .addCase('todos/delete', (state, action) => {
      const index = state.items.findIndex(t => t.id === action.payload);
      if (index !== -1) {
        state.items.splice(index, 1);
      }
    })
    // ✅ Can also return new state
    .addCase('todos/reset', () => {
      return { items: [] };
    })
    .addCase('todos/replace', (state, action) => {
      return { items: action.payload };
    });
});

// Immer benefits:
// - Write simpler, more intuitive code
// - No need for spread operators everywhere
// - Automatic immutability
// - Better performance (structural sharing)`}
        title="Immer Integration"
      />
    </section>
  );
}

