import CodeBlock from '../../../components/CodeBlock';

export default function MigratingFromMobXSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Migrating from MobX
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Migrate from MobX to Redux.
      </p>
      <CodeBlock
        code={`// Before: MobX Store
class TodoStore {
  todos = [];
  
  addTodo(todo) {
    this.todos.push(todo);
  }
  
  removeTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  }
  
  get completedTodos() {
    return this.todos.filter(t => t.completed);
  }
}

// After: Redux Slice
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    removeTodo: (state, action) => {
      return state.filter(t => t.id !== action.payload);
    }
  }
});

// Selector for computed values
export const selectCompletedTodos = createSelector(
  [(state) => state.todos],
  (todos) => todos.filter(t => t.completed)
);

// Before: MobX Component
const TodoList = observer(() => {
  const store = useStore();
  
  return (
    <div>
      {store.todos.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
});

// After: Redux Component
function TodoList() {
  const todos = useSelector(state => state.todos);
  
  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
}

// Before: MobX Actions
class UserStore {
  @action
  async fetchUser(id) {
    this.loading = true;
    try {
      this.user = await api.getUser(id);
    } finally {
      this.loading = false;
    }
  }
}

// After: Redux Async Thunk
export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (id) => {
    return await api.getUser(id);
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: { user: null, loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state) => {
        state.loading = false;
      });
  }
});

// Migration strategy
// 1. Identify MobX stores and convert to Redux slices
// 2. Convert computed values to selectors
// 3. Convert actions to reducers or async thunks
// 4. Replace observer components with regular components using hooks
// 5. Update all store references to use Redux hooks`}
        title="Migrating from MobX"
      />
    </section>
  );
}

