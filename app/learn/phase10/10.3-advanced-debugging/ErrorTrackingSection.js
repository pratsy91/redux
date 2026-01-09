import CodeBlock from '../../../components/CodeBlock';

export default function ErrorTrackingSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Error Tracking
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Track and monitor errors in Redux applications.
      </p>
      <CodeBlock
        code={`// Error tracking middleware
const errorTrackingMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    // Send to error tracking service
    if (window.errorTracker) {
      window.errorTracker.captureException(error, {
        extra: {
          action,
          state: store.getState(),
          actionType: action.type
        }
      });
    }
    throw error;
  }
};

// Track async thunk errors
export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(\`/api/users/\${id}\`);
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      return await response.json();
    } catch (error) {
      // Track error
      if (window.errorTracker) {
        window.errorTracker.captureException(error, {
          tags: { action: 'fetchUser', userId: id }
        });
      }
      return rejectWithValue(error.message);
    }
  }
);

// Error reducer
const errorSlice = createSlice({
  name: 'errors',
  initialState: {
    errors: [],
    lastError: null
  },
  reducers: {
    addError: (state, action) => {
      state.errors.push({
        ...action.payload,
        timestamp: Date.now(),
        id: Date.now()
      });
      state.lastError = action.payload;
    },
    clearErrors: (state) => {
      state.errors = [];
      state.lastError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          state.errors.push({
            type: action.type,
            error: action.error.message,
            timestamp: Date.now()
          });
        }
      );
  }
});

// Global error handler
window.addEventListener('error', (event) => {
  // Track JavaScript errors
  if (window.errorTracker) {
    window.errorTracker.captureException(event.error);
  }
});

window.addEventListener('unhandledrejection', (event) => {
  // Track unhandled promise rejections
  if (window.errorTracker) {
    window.errorTracker.captureException(event.reason);
  }
});

// Error boundary integration
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    // Dispatch error to Redux
    this.props.dispatch({
      type: 'errors/addError',
      payload: {
        error: error.message,
        errorInfo,
        stack: error.stack
      }
    });
    
    // Send to tracking service
    if (window.errorTracker) {
      window.errorTracker.captureException(error, {
        contexts: { react: errorInfo }
      });
    }
  }
}

// Error reporting action
export const reportError = createAction('errors/report', (error, context) => ({
  error: error.message,
  stack: error.stack,
  context,
  timestamp: Date.now()
}));`}
        title="Error Tracking"
      />
    </section>
  );
}

