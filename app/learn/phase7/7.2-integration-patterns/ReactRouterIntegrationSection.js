import CodeBlock from '../../../components/CodeBlock';

export default function ReactRouterIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        React Router Integration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate Redux with React Router for navigation and route-based state.
      </p>
      <CodeBlock
        code={`// Router state in Redux
const routerSlice = createSlice({
  name: 'router',
  initialState: {
    currentPath: '/',
    history: []
  },
  reducers: {
    setPath: (state, action) => {
      state.currentPath = action.payload;
      state.history.push(action.payload);
    },
    goBack: (state) => {
      if (state.history.length > 1) {
        state.history.pop();
        state.currentPath = state.history[state.history.length - 1];
      }
    }
  }
});

// Connected router
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';

function ConnectedRouter() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(setPath(location.pathname));
  }, [location.pathname, dispatch]);
  
  return null;
}

// Navigation actions
const navigationActions = {
  navigateTo: (path) => (dispatch, getState) => {
    // Update Redux state
    dispatch(setPath(path));
    // Navigate
    window.history.pushState({}, '', path);
  }
};

// Route-based data fetching
function useRouteData() {
  const location = useLocation();
  const dispatch = useDispatch();
  
  useEffect(() => {
    // Fetch data based on route
    if (location.pathname.startsWith('/users/')) {
      const userId = location.pathname.split('/')[2];
      dispatch(fetchUser(userId));
    }
  }, [location.pathname, dispatch]);
  
  return useSelector(state => state.user);
}

// Protected routes with Redux
function ProtectedRoute({ children, requiredRole }) {
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (requiredRole && user.role !== requiredRole) {
      navigate('/unauthorized');
    }
  }, [isAuthenticated, user, requiredRole, navigate]);
  
  if (!isAuthenticated || (requiredRole && user.role !== requiredRole)) {
    return null;
  }
  
  return children;
}

// Route state sync
function RouteSync() {
  const dispatch = useDispatch();
  const location = useLocation();
  
  useEffect(() => {
    // Sync route params to Redux
    const params = new URLSearchParams(location.search);
    dispatch(setRouteParams(Object.fromEntries(params)));
  }, [location.search, dispatch]);
  
  return null;
}`}
        title="React Router Integration"
      />
    </section>
  );
}

