import CodeBlock from '../../../components/CodeBlock';

export default function StateMachineIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        State Machine Integration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate state machines (XState) with Redux.
      </p>
      <CodeBlock
        code={`// XState with Redux
// Installation: npm install xstate @xstate/react

import { createMachine } from 'xstate';
import { useMachine } from '@xstate/react';

// Define state machine
const todoMachine = createMachine({
  id: 'todo',
  initial: 'idle',
  states: {
    idle: {
      on: {
        FETCH: 'loading'
      }
    },
    loading: {
      on: {
        SUCCESS: 'loaded',
        ERROR: 'error'
      }
    },
    loaded: {
      on: {
        REFETCH: 'loading'
      }
    },
    error: {
      on: {
        RETRY: 'loading'
      }
    }
  }
});

// Use machine with Redux
function TodoComponent() {
  const [state, send] = useMachine(todoMachine);
  
  useEffect(() => {
    if (state.matches('loading')) {
      dispatch(fetchTodos())
        .then(() => send('SUCCESS'))
        .catch(() => send('ERROR'));
    }
  }, [state, dispatch, send]);
  
  return <div>{/* ... */}</div>;
}

// Redux middleware for state machines
const stateMachineMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Update state machine based on Redux actions
  if (action.type === 'todos/fetch/fulfilled') {
    // Send event to machine
    stateMachine.send('SUCCESS');
  }
  
  return result;
};

// State machine as Redux reducer
function stateMachineReducer(state = todoMachine.initialState, action) {
  const nextState = todoMachine.transition(state, action.type);
  return nextState;
}

// Combined approach
const combinedReducer = combineReducers({
  todos: todosReducer,
  machine: stateMachineReducer
});

// State machine actions
const machineActions = {
  FETCH: () => ({ type: 'FETCH' }),
  SUCCESS: () => ({ type: 'SUCCESS' }),
  ERROR: () => ({ type: 'ERROR' })
};

// Dispatch machine actions from Redux
dispatch(machineActions.FETCH());`}
        title="State Machine Integration"
      />
    </section>
  );
}

