import CodeBlock from '../../../components/CodeBlock';

export default function OfflineFirstAppsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Offline-first Apps
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Build offline-first applications with Redux and service workers.
      </p>
      <CodeBlock
        code={`// Offline state slice
const offlineSlice = createSlice({
  name: 'offline',
  initialState: {
    isOnline: navigator.onLine,
    pendingActions: [],
    lastSynced: null
  },
  reducers: {
    setOnline: (state, action) => {
      state.isOnline = action.payload;
    },
    addPendingAction: (state, action) => {
      state.pendingActions.push({
        ...action.payload,
        timestamp: Date.now()
      });
    },
    removePendingAction: (state, action) => {
      state.pendingActions = state.pendingActions.filter(
        (_, index) => index !== action.payload
      );
    },
    setLastSynced: (state, action) => {
      state.lastSynced = action.payload;
    },
    clearPendingActions: (state) => {
      state.pendingActions = [];
    }
  }
});

// Offline middleware
const offlineMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Check if action should be synced
  if (action.meta?.sync) {
    const isOnline = store.getState().offline.isOnline;
    
    if (isOnline) {
      // Sync immediately
      syncAction(action);
    } else {
      // Queue for later
      store.dispatch({
        type: 'offline/addPendingAction',
        payload: action
      });
    }
  }
  
  return result;
};

// Sync pending actions
const syncPendingActions = async (store) => {
  const { pendingActions } = store.getState().offline;
  
  for (const action of pendingActions) {
    try {
      await syncAction(action);
      store.dispatch({
        type: 'offline/removePendingAction',
        payload: pendingActions.indexOf(action)
      });
    } catch (error) {
      console.error('Failed to sync action:', error);
    }
  }
  
  store.dispatch({
    type: 'offline/setLastSynced',
    payload: Date.now()
  });
};

// Network status listener
function setupNetworkListener(store) {
  window.addEventListener('online', () => {
    store.dispatch({ type: 'offline/setOnline', payload: true });
    syncPendingActions(store);
  });
  
  window.addEventListener('offline', () => {
    store.dispatch({ type: 'offline/setOnline', payload: false });
  });
}

// Service Worker integration
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(() => {
    // Service worker registered
  });
}

// Cache-first strategy
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: async (args, api, extraOptions) => {
    // Try cache first
    const cached = await getCachedData(args.url);
    if (cached) {
      return { data: cached };
    }
    
    // Fallback to network
    try {
      const result = await fetchBaseQuery({ baseUrl: '/api' })(args, api, extraOptions);
      // Cache result
      await cacheData(args.url, result.data);
      return result;
    } catch (error) {
      // Return cached data if available
      const cached = await getCachedData(args.url);
      if (cached) {
        return { data: cached };
      }
      throw error;
    }
  },
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => '/posts'
    })
  })
});

// Usage
function OfflineApp() {
  const { isOnline, pendingActions } = useSelector(state => state.offline);
  
  return (
    <div>
      <div>Status: {isOnline ? 'Online' : 'Offline'}</div>
      {pendingActions.length > 0 && (
        <div>Pending actions: {pendingActions.length}</div>
      )}
      <AppContent />
    </div>
  );
}`}
        title="Offline-first Apps"
      />
    </section>
  );
}

