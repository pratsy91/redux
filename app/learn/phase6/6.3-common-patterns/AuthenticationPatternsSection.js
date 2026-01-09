import CodeBlock from '../../../components/CodeBlock';

export default function AuthenticationPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Authentication Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Auth State Management
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage authentication state in Redux.
      </p>
      <CodeBlock
        code={`// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  },
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  }
});

// Login async thunk
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        return rejectWithValue('Invalid credentials');
      }
      
      const data = await response.json();
      // Store token
      localStorage.setItem('token', data.token);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Selectors
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthToken = (state) => state.auth.token;

// Usage
function App() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  return (
    <div>
      {isAuthenticated ? <Dashboard /> : <Login />}
    </div>
  );
}`}
        title="Auth State Management"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Token Management
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage authentication tokens securely.
      </p>
      <CodeBlock
        code={`// Token management
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem('token'),
    user: null,
    isAuthenticated: !!localStorage.getItem('token')
  },
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      localStorage.setItem('token', action.payload);
      state.isAuthenticated = true;
    },
    clearToken: (state) => {
      state.token = null;
      localStorage.removeItem('token');
      state.isAuthenticated = false;
    }
  }
});

// Token refresh
export const refreshToken = createAsyncThunk(
  'auth/refresh',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    
    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Authorization': \`Bearer \${token}\`
        }
      });
      
      if (!response.ok) {
        throw new Error('Token refresh failed');
      }
      
      const { token: newToken } = await response.json();
      localStorage.setItem('token', newToken);
      return newToken;
    } catch (error) {
      // Clear token on refresh failure
      localStorage.removeItem('token');
      return rejectWithValue(error.message);
    }
  }
);

// Auto-refresh token middleware
const tokenRefreshMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Check if token is about to expire
  const token = store.getState().auth.token;
  if (token) {
    const decoded = JSON.parse(atob(token.split('.')[1]));
    const expiresIn = decoded.exp * 1000 - Date.now();
    
    // Refresh if expires in less than 5 minutes
    if (expiresIn < 5 * 60 * 1000 && expiresIn > 0) {
      store.dispatch(refreshToken());
    }
  }
  
  return result;
};

// Base query with token
const baseQuery = fetchBaseQuery({
  baseUrl: '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', \`Bearer \${token}\`);
    }
    return headers;
  }
});

// Handle 401 errors
const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  
  if (result?.error?.status === 401) {
    // Try to refresh token
    const refreshResult = await baseQuery('/auth/refresh', api, extraOptions);
    
    if (refreshResult?.data) {
      // Store new token
      api.dispatch(setToken(refreshResult.data.token));
      
      // Retry original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Refresh failed, logout
      api.dispatch(logout());
    }
  }
  
  return result;
};`}
        title="Token Management"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Protected Routes
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement protected routes with Redux auth state.
      </p>
      <CodeBlock
        code={`// Protected route component
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { selectIsAuthenticated } from './authSlice';

function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Usage
function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

// Protected route with role check
function RoleProtectedRoute({ children, requiredRole }) {
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
}

// Usage
<Route
  path="/admin"
  element={
    <RoleProtectedRoute requiredRole="admin">
      <AdminPanel />
    </RoleProtectedRoute>
  }
/>

// Auth check hook
function useRequireAuth() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);
  
  return isAuthenticated;
}

// Usage in component
function Dashboard() {
  const isAuthenticated = useRequireAuth();
  
  if (!isAuthenticated) {
    return null;
  }
  
  return <div>Dashboard</div>;
}

// Route guard with redirect
function PrivateRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const location = useLocation();
  
  return isAuthenticated ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
}

// Redirect after login
function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/dashboard';
  
  const handleLogin = async (credentials) => {
    await dispatch(login(credentials));
    navigate(from, { replace: true });
  };
  
  return <LoginForm onSubmit={handleLogin} />;
}`}
        title="Protected Routes"
      />
    </section>
  );
}

