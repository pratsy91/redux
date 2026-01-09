import CodeBlock from '../../../components/CodeBlock';

export default function ReduxLoggerSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        redux-logger
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Log Redux actions and state changes for debugging.
      </p>
      <CodeBlock
        code={`// Installation
// npm install redux-logger

// Basic usage
import logger from 'redux-logger';
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger)
});

// Custom logger configuration
import { createLogger } from 'redux-logger';

const logger = createLogger({
  collapsed: true, // Collapse logs by default
  duration: true, // Show action duration
  timestamp: true, // Show timestamps
  level: 'log', // Log level
  colors: {
    title: () => '#000',
    prevState: () => '#9E9E9E',
    action: () => '#03A9F4',
    nextState: () => '#4CAF50',
    error: () => '#F20404'
  },
  predicate: (getState, action) => {
    // Only log specific actions
    return action.type.startsWith('todos/');
  },
  stateTransformer: (state) => {
    // Transform state before logging
    return {
      todos: state.todos,
      // Don't log sensitive data
    };
  },
  actionTransformer: (action) => {
    // Transform action before logging
    if (action.type === 'auth/login') {
      return {
        ...action,
        payload: { ...action.payload, password: '***' }
      };
    }
    return action;
  },
  logErrors: true, // Log errors
  diff: true, // Show state diff
  diffPredicate: (getState, action) => {
    // Only show diff for specific actions
    return action.type.startsWith('todos/');
  }
});

// Conditional logging
const logger = createLogger({
  predicate: (getState, action) => {
    // Only log in development
    return process.env.NODE_ENV === 'development';
  }
});

// Log only errors
const errorLogger = createLogger({
  predicate: (getState, action) => {
    return action.error === true;
  },
  logErrors: true
});

// Custom logger format
const customLogger = createLogger({
  logger: {
    log: (message) => {
      // Send to custom logging service
      customLogService.log(message);
    }
  }
});`}
        title="redux-logger"
      />
    </section>
  );
}

