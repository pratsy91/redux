import CodeBlock from '../../../components/CodeBlock';

export default function TestingMiddlewareSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Testing Middleware
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Middleware Unit Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test middleware in isolation by mocking the store and next function.
      </p>
      <CodeBlock
        code={`// Logger middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Dispatching:', action);
  const result = next(action);
  console.log('Next state:', store.getState());
  return result;
};

// Tests
describe('loggerMiddleware', () => {
  let store, next, middleware;
  
  beforeEach(() => {
    store = {
      getState: jest.fn(() => ({ count: 0 }))
    };
    next = jest.fn((action) => action);
    middleware = loggerMiddleware(store);
  });
  
  test('calls next with action', () => {
    const action = { type: 'INCREMENT' };
    middleware(next)(action);
    
    expect(next).toHaveBeenCalledWith(action);
  });
  
  test('returns result from next', () => {
    const action = { type: 'INCREMENT' };
    const result = middleware(next)(action);
    
    expect(result).toBe(action);
  });
  
  test('calls getState', () => {
    const action = { type: 'INCREMENT' };
    middleware(next)(action);
    
    expect(store.getState).toHaveBeenCalled();
  });
});

// Error handling middleware
const errorMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error('Error in reducer:', error);
    throw error;
  }
};

describe('errorMiddleware', () => {
  test('passes through normal actions', () => {
    const store = { getState: jest.fn() };
    const next = jest.fn((action) => action);
    const middleware = errorMiddleware(store);
    
    const action = { type: 'INCREMENT' };
    const result = middleware(next)(action);
    
    expect(result).toBe(action);
  });
  
  test('catches and re-throws errors', () => {
    const store = { getState: jest.fn() };
    const error = new Error('Reducer error');
    const next = jest.fn(() => { throw error; });
    const middleware = errorMiddleware(store);
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    expect(() => middleware(next)({ type: 'TEST' })).toThrow(error);
    expect(consoleSpy).toHaveBeenCalledWith('Error in reducer:', error);
    
    consoleSpy.mockRestore();
  });
});

// Action filter middleware
const filterMiddleware = (store) => (next) => (action) => {
  if (action.type.startsWith('USER_')) {
    return next(action);
  }
  return action;
};

describe('filterMiddleware', () => {
  test('allows USER_ actions', () => {
    const store = { getState: jest.fn() };
    const next = jest.fn((action) => action);
    const middleware = filterMiddleware(store);
    
    const action = { type: 'USER_LOGIN' };
    middleware(next)(action);
    
    expect(next).toHaveBeenCalledWith(action);
  });
  
  test('filters non-USER_ actions', () => {
    const store = { getState: jest.fn() };
    const next = jest.fn();
    const middleware = filterMiddleware(store);
    
    const action = { type: 'OTHER_ACTION' };
    const result = middleware(next)(action);
    
    expect(next).not.toHaveBeenCalled();
    expect(result).toBe(action);
  });
});`}
        title="Middleware Unit Tests"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Integration Tests
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Test middleware integration with the store and reducers.
      </p>
      <CodeBlock
        code={`import { createStore, applyMiddleware } from 'redux';

// Reducer
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    default:
      return state;
  }
}

// Middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Action:', action);
  return next(action);
};

// Integration tests
describe('Middleware Integration', () => {
  let store, consoleSpy;
  
  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    store = createStore(
      counterReducer,
      applyMiddleware(loggerMiddleware)
    );
  });
  
  afterEach(() => {
    consoleSpy.mockRestore();
  });
  
  test('middleware processes actions', () => {
    store.dispatch({ type: 'INCREMENT' });
    
    expect(consoleSpy).toHaveBeenCalledWith('Action:', { type: 'INCREMENT' });
    expect(store.getState().count).toBe(1);
  });
  
  test('middleware chain works correctly', () => {
    const middleware1 = (store) => (next) => (action) => {
      action.meta = { ...action.meta, middleware1: true };
      return next(action);
    };
    
    const middleware2 = (store) => (next) => (action) => {
      action.meta = { ...action.meta, middleware2: true };
      return next(action);
    };
    
    const store = createStore(
      counterReducer,
      applyMiddleware(middleware1, middleware2)
    );
    
    const action = { type: 'INCREMENT' };
    store.dispatch(action);
    
    expect(action.meta).toEqual({
      middleware1: true,
      middleware2: true
    });
  });
  
  test('middleware can dispatch additional actions', () => {
    const actionDispatcherMiddleware = (store) => (next) => (action) => {
      const result = next(action);
      if (action.type === 'INCREMENT') {
        store.dispatch({ type: 'INCREMENT' }); // Double increment
      }
      return result;
    };
    
    const store = createStore(
      counterReducer,
      applyMiddleware(actionDispatcherMiddleware)
    );
    
    store.dispatch({ type: 'INCREMENT' });
    
    expect(store.getState().count).toBe(2);
  });
});

// Testing async middleware (redux-thunk)
import thunk from 'redux-thunk';

function incrementAsync() {
  return (dispatch) => {
    setTimeout(() => {
      dispatch({ type: 'INCREMENT' });
    }, 100);
  };
}

describe('Async Middleware Integration', () => {
  test('thunk middleware handles async actions', async () => {
    const store = createStore(
      counterReducer,
      applyMiddleware(thunk)
    );
    
    store.dispatch(incrementAsync());
    
    expect(store.getState().count).toBe(0);
    
    await new Promise(resolve => setTimeout(resolve, 150));
    
    expect(store.getState().count).toBe(1);
  });
});`}
        title="Integration Tests"
      />
    </section>
  );
}

