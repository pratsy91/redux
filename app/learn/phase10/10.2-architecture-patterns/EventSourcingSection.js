import CodeBlock from '../../../components/CodeBlock';

export default function EventSourcingSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Event Sourcing Concepts
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement event sourcing patterns with Redux.
      </p>
      <CodeBlock
        code={`// Event sourcing: Store events instead of current state

// Event types
const EventTypes = {
  USER_CREATED: 'user/created',
  USER_UPDATED: 'user/updated',
  USER_DELETED: 'user/deleted'
};

// Event store
const eventStoreSlice = createSlice({
  name: 'events',
  initialState: {
    events: [],
    currentState: {}
  },
  reducers: {
    appendEvent: (state, action) => {
      state.events.push({
        ...action.payload,
        timestamp: Date.now(),
        id: state.events.length + 1
      });
      
      // Rebuild state from events
      state.currentState = rebuildState(state.events);
    },
    rebuildState: (state) => {
      state.currentState = state.events.reduce((acc, event) => {
        return applyEvent(acc, event);
      }, {});
    }
  }
});

// Event application
function applyEvent(state, event) {
  switch (event.type) {
    case EventTypes.USER_CREATED:
      return {
        ...state,
        users: {
          ...state.users,
          [event.payload.id]: event.payload
        }
      };
    case EventTypes.USER_UPDATED:
      return {
        ...state,
        users: {
          ...state.users,
          [event.payload.id]: {
            ...state.users[event.payload.id],
            ...event.payload.updates
          }
        }
      };
    default:
      return state;
  }
}

// Event replay
function replayEvents(events, initialState = {}) {
  return events.reduce((state, event) => {
    return applyEvent(state, event);
  }, initialState);
}

// Event projection
// Project events into read models
const projectionSlice = createSlice({
  name: 'projections',
  initialState: {
    userList: [],
    userCount: 0
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase('events/appendEvent', (state, action) => {
        const event = action.payload;
        
        if (event.type === EventTypes.USER_CREATED) {
          state.userList.push(event.payload);
          state.userCount += 1;
        } else if (event.type === EventTypes.USER_DELETED) {
          state.userList = state.userList.filter(u => u.id !== event.payload.id);
          state.userCount -= 1;
        }
      });
  }
});

// Event sourcing middleware
const eventSourcingMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Store event if it's an event action
  if (action.meta?.isEvent) {
    store.dispatch({
      type: 'events/appendEvent',
      payload: {
        type: action.type,
        payload: action.payload,
        metadata: action.meta
      }
    });
  }
  
  return result;
};

// Snapshot for performance
// Periodically create snapshots
function createSnapshot(events, snapshotInterval = 100) {
  if (events.length % snapshotInterval === 0) {
    const state = replayEvents(events);
    return {
      state,
      eventId: events.length
    };
  }
  return null;
}`}
        title="Event Sourcing Concepts"
      />
    </section>
  );
}

