import CodeBlock from '../../../components/CodeBlock';

export default function WebSocketIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        WebSocket Integration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate WebSocket connections with Redux for real-time updates.
      </p>
      <CodeBlock
        code={`// WebSocket slice
const websocketSlice = createSlice({
  name: 'websocket',
  initialState: {
    isConnected: false,
    messages: [],
    error: null
  },
  reducers: {
    setConnected: (state, action) => {
      state.isConnected = action.payload;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearMessages: (state) => {
      state.messages = [];
    }
  }
});

// WebSocket middleware
const websocketMiddleware = (store) => {
  let socket = null;
  let reconnectTimer = null;
  
  return (next) => (action) => {
    // Connect
    if (action.type === 'websocket/connect') {
      socket = new WebSocket(action.payload.url);
      
      socket.onopen = () => {
        store.dispatch({ type: 'websocket/setConnected', payload: true });
      };
      
      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        store.dispatch({ type: 'websocket/addMessage', payload: message });
        
        // Handle different message types
        switch (message.type) {
          case 'UPDATE':
            store.dispatch({ type: message.action, payload: message.data });
            break;
          case 'NOTIFICATION':
            store.dispatch({ type: 'notifications/add', payload: message.data });
            break;
        }
      };
      
      socket.onerror = (error) => {
        store.dispatch({ type: 'websocket/setError', payload: error.message });
      };
      
      socket.onclose = () => {
        store.dispatch({ type: 'websocket/setConnected', payload: false });
        
        // Auto-reconnect
        reconnectTimer = setTimeout(() => {
          store.dispatch({ type: 'websocket/connect', payload: { url: action.payload.url } });
        }, 3000);
      };
    }
    
    // Disconnect
    if (action.type === 'websocket/disconnect') {
      if (socket) {
        socket.close();
        socket = null;
      }
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
      }
    }
    
    // Send message
    if (action.type === 'websocket/send' && socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(action.payload));
    }
    
    return next(action);
  };
};

// RTK Query with WebSocket
const websocketApi = createApi({
  reducerPath: 'websocketApi',
  baseQuery: () => ({ data: {} }),
  endpoints: (builder) => ({
    subscribe: builder.query({
      queryFn: () => ({ data: {} }),
      async onCacheEntryAdded(
        arg,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const ws = new WebSocket('ws://api.example.com');
        
        await cacheDataLoaded;
        
        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);
          updateCachedData((draft) => {
            draft.push(data);
          });
        };
        
        await cacheEntryRemoved;
        ws.close();
      }
    })
  })
});

// Usage
function WebSocketComponent() {
  const dispatch = useDispatch();
  const { isConnected, messages } = useSelector(state => state.websocket);
  
  useEffect(() => {
    dispatch({ type: 'websocket/connect', payload: { url: 'ws://api.example.com' } });
    
    return () => {
      dispatch({ type: 'websocket/disconnect' });
    };
  }, [dispatch]);
  
  const sendMessage = (message) => {
    dispatch({ type: 'websocket/send', payload: message });
  };
  
  return (
    <div>
      <div>Status: {isConnected ? 'Connected' : 'Disconnected'}</div>
      {messages.map((msg, i) => (
        <div key={i}>{msg.text}</div>
      ))}
      <button onClick={() => sendMessage({ type: 'PING' })}>Ping</button>
    </div>
  );
}`}
        title="WebSocket Integration"
      />
    </section>
  );
}

