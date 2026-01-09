import CodeBlock from '../../../components/CodeBlock';

export default function RealTimeCollaborationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Real-time Collaboration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement real-time collaboration with WebSocket and Redux.
      </p>
      <CodeBlock
        code={`// Real-time collaboration slice
const collaborationSlice = createSlice({
  name: 'collaboration',
  initialState: {
    users: [],
    cursors: {},
    changes: [],
    isConnected: false
  },
  reducers: {
    setConnected: (state, action) => {
      state.isConnected = action.payload;
    },
    addUser: (state, action) => {
      const user = action.payload;
      if (!state.users.find(u => u.id === user.id)) {
        state.users.push(user);
      }
    },
    removeUser: (state, action) => {
      state.users = state.users.filter(u => u.id !== action.payload);
      delete state.cursors[action.payload];
    },
    updateCursor: (state, action) => {
      const { userId, position } = action.payload;
      state.cursors[userId] = position;
    },
    addChange: (state, action) => {
      state.changes.push({
        ...action.payload,
        timestamp: Date.now()
      });
    },
    applyRemoteChange: (state, action) => {
      // Apply change from another user
      const change = action.payload;
      // Apply change to state
    }
  }
});

// WebSocket middleware
const websocketMiddleware = (store) => {
  let socket = null;
  
  return (next) => (action) => {
    // Initialize WebSocket connection
    if (action.type === 'websocket/connect') {
      socket = new WebSocket(action.payload.url);
      
      socket.onopen = () => {
        store.dispatch({ type: 'collaboration/setConnected', payload: true });
      };
      
      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        
        switch (message.type) {
          case 'user_joined':
            store.dispatch({ type: 'collaboration/addUser', payload: message.user });
            break;
          case 'user_left':
            store.dispatch({ type: 'collaboration/removeUser', payload: message.userId });
            break;
          case 'cursor_update':
            store.dispatch({ 
              type: 'collaboration/updateCursor', 
              payload: { userId: message.userId, position: message.position }
            });
            break;
          case 'change':
            store.dispatch({ type: 'collaboration/applyRemoteChange', payload: message.change });
            break;
        }
      };
      
      socket.onclose = () => {
        store.dispatch({ type: 'collaboration/setConnected', payload: false });
      };
    }
    
    // Send action to server
    if (socket && socket.readyState === WebSocket.OPEN) {
      if (action.type.startsWith('collaboration/')) {
        socket.send(JSON.stringify({
          type: 'action',
          action: action.type,
          payload: action.payload
        }));
      }
    }
    
    return next(action);
  };
};

// Usage
function CollaborativeEditor() {
  const dispatch = useDispatch();
  const { users, cursors, isConnected } = useSelector(state => state.collaboration);
  
  useEffect(() => {
    dispatch({ type: 'websocket/connect', payload: { url: 'ws://api.example.com' } });
    
    return () => {
      dispatch({ type: 'websocket/disconnect' });
    };
  }, [dispatch]);
  
  const handleChange = (change) => {
    dispatch({ type: 'collaboration/addChange', payload: change });
  };
  
  return (
    <div>
      <div>Connected: {isConnected ? 'Yes' : 'No'}</div>
      <div>Users online: {users.length}</div>
      <Editor onChange={handleChange} />
      <UserCursors cursors={cursors} users={users} />
    </div>
  );
}`}
        title="Real-time Collaboration"
      />
    </section>
  );
}

