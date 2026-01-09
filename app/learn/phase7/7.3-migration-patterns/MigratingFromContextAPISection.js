import CodeBlock from '../../../components/CodeBlock';

export default function MigratingFromContextAPISection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Migrating from Context API
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Migrate from React Context API to Redux.
      </p>
      <CodeBlock
        code={`// Before: Context API
const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const login = async (credentials) => {
    setLoading(true);
    try {
      const user = await api.login(credentials);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <UserContext.Provider value={{ user, loading, login }}>
      {children}
    </UserContext.Provider>
  );
}

// After: Redux
const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null,
    loading: false
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const login = createAsyncThunk(
  'user/login',
  async (credentials) => {
    return await api.login(credentials);
  }
);

// Migration steps:
// 1. Create Redux slice equivalent to Context
// 2. Replace Context.Provider with Redux Provider
// 3. Replace useContext with useSelector/useDispatch
// 4. Move async logic to async thunks

// Before: Using Context
function Component() {
  const { user, loading, login } = useContext(UserContext);
  
  return <div>{/* ... */}</div>;
}

// After: Using Redux
function Component() {
  const user = useSelector(state => state.user.user);
  const loading = useSelector(state => state.user.loading);
  const dispatch = useDispatch();
  
  const handleLogin = (credentials) => {
    dispatch(login(credentials));
  };
  
  return <div>{/* ... */}</div>;
}

// Gradual migration
// Keep both Context and Redux during migration
function HybridProvider({ children }) {
  return (
    <Provider store={store}>
      <UserContext.Provider value={useReduxAsContext()}>
        {children}
      </UserContext.Provider>
    </Provider>
  );
}

function useReduxAsContext() {
  const user = useSelector(state => state.user.user);
  const loading = useSelector(state => state.user.loading);
  const dispatch = useDispatch();
  
  return {
    user,
    loading,
    login: (credentials) => dispatch(login(credentials))
  };
}`}
        title="Migrating from Context API"
      />
    </section>
  );
}

