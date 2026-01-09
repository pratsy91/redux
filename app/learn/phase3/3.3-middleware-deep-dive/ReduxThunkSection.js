import CodeBlock from '../../../components/CodeBlock';

export default function ReduxThunkSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        redux-thunk
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Thunk Action Creators
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Thunks are functions that return functions, allowing you to dispatch actions asynchronously.
      </p>
      <CodeBlock
        code={`import thunk from 'redux-thunk';
import { applyMiddleware, createStore } from 'redux';

// Basic thunk
function incrementAsync() {
  return (dispatch, getState) => {
    setTimeout(() => {
      dispatch({ type: 'INCREMENT' });
    }, 1000);
  };
}

// Async thunk
function fetchUser(userId) {
  return async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USER_START' });
    
    try {
      const response = await fetch(\`/api/users/\${userId}\`);
      const user = await response.json();
      dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_FAILURE', error: error.message });
    }
  };
}

// Thunk with getState
function addTodoIfEmpty(text) {
  return (dispatch, getState) => {
    const state = getState();
    
    if (state.todos.length === 0) {
      dispatch({ type: 'ADD_TODO', payload: { text } });
    }
  };
}

// Conditional thunk
function fetchUserIfNeeded(userId) {
  return (dispatch, getState) => {
    const state = getState();
    const user = state.users.byId[userId];
    
    if (user && !user.isStale) {
      return; // Already have fresh data
    }
    
    dispatch(fetchUser(userId));
  };
}

// Store setup
const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

// Usage
store.dispatch(fetchUser(123));`}
        title="Thunk Action Creators"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Async Operations
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle async operations like API calls with thunks.
      </p>
      <CodeBlock
        code={`// Async API call
function fetchUsers() {
  return async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USERS_START' });
    
    try {
      const response = await fetch('/api/users');
      const users = await response.json();
      dispatch({ type: 'FETCH_USERS_SUCCESS', payload: users });
    } catch (error) {
      dispatch({ type: 'FETCH_USERS_FAILURE', error: error.message });
    }
  };
}

// Multiple async operations
function fetchUserWithPosts(userId) {
  return async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USER_START' });
    
    try {
      // Fetch user
      const userResponse = await fetch(\`/api/users/\${userId}\`);
      const user = await userResponse.json();
      dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
      
      // Fetch posts
      const postsResponse = await fetch(\`/api/users/\${userId}/posts\`);
      const posts = await postsResponse.json();
      dispatch({ type: 'FETCH_POSTS_SUCCESS', payload: posts });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_FAILURE', error: error.message });
    }
  };
}

// Sequential async operations
function createUserAndFetch(userData) {
  return async (dispatch, getState) => {
    try {
      // Create user
      const createResponse = await fetch('/api/users', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
      const newUser = await createResponse.json();
      dispatch({ type: 'CREATE_USER_SUCCESS', payload: newUser });
      
      // Then fetch updated list
      const listResponse = await fetch('/api/users');
      const users = await listResponse.json();
      dispatch({ type: 'FETCH_USERS_SUCCESS', payload: users });
    } catch (error) {
      dispatch({ type: 'CREATE_USER_FAILURE', error: error.message });
    }
  };
}

// Parallel async operations
function fetchUserData(userId) {
  return async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USER_DATA_START' });
    
    try {
      const [user, posts, comments] = await Promise.all([
        fetch(\`/api/users/\${userId}\`).then(r => r.json()),
        fetch(\`/api/users/\${userId}/posts\`).then(r => r.json()),
        fetch(\`/api/users/\${userId}/comments\`).then(r => r.json())
      ]);
      
      dispatch({ type: 'FETCH_USER_DATA_SUCCESS', payload: { user, posts, comments } });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_DATA_FAILURE', error: error.message });
    }
  };
}`}
        title="Async Operations"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Conditional Dispatching
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Conditionally dispatch actions based on state or conditions.
      </p>
      <CodeBlock
        code={`// Conditional dispatch based on state
function fetchUserIfNeeded(userId) {
  return (dispatch, getState) => {
    const state = getState();
    const user = state.users.byId[userId];
    
    // Don't fetch if already loading
    if (state.users.loading) {
      return;
    }
    
    // Don't fetch if data is fresh
    if (user && Date.now() - user.lastFetch < 60000) {
      return;
    }
    
    dispatch(fetchUser(userId));
  };
}

// Conditional dispatch based on condition
function updateUserIfAuthenticated(userId, updates) {
  return (dispatch, getState) => {
    const state = getState();
    
    if (!state.auth.isAuthenticated) {
      dispatch({ type: 'UPDATE_USER_ERROR', error: 'Not authenticated' });
      return;
    }
    
    dispatch(updateUser(userId, updates));
  };
}

// Conditional dispatch with retry
function fetchUserWithRetry(userId, maxRetries = 3) {
  return async (dispatch, getState) => {
    let retries = 0;
    
    while (retries < maxRetries) {
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const user = await response.json();
        dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
        return;
      } catch (error) {
        retries++;
        if (retries >= maxRetries) {
          dispatch({ type: 'FETCH_USER_FAILURE', error: error.message });
        } else {
          await new Promise(resolve => setTimeout(resolve, 1000 * retries));
        }
      }
    }
  };
}

// Conditional dispatch with cancellation
function fetchUserCancellable(userId) {
  return (dispatch, getState) => {
    const state = getState();
    
    // Cancel if user is already being fetched
    if (state.users.fetchingIds.includes(userId)) {
      return;
    }
    
    dispatch({ type: 'FETCH_USER_START', payload: userId });
    
    fetch(\`/api/users/\${userId}\`)
      .then(r => r.json())
      .then(user => {
        // Check if still needed
        const currentState = getState();
        if (!currentState.users.fetchingIds.includes(userId)) {
          return; // Cancelled
        }
        dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
      })
      .catch(error => {
        dispatch({ type: 'FETCH_USER_FAILURE', error: error.message });
      });
  };
}`}
        title="Conditional Dispatching"
      />
    </section>
  );
}

