import CodeBlock from '../../../components/CodeBlock';

export default function ReduxSagaSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-saga
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Generator Functions
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Sagas use generator functions to handle async operations with better control flow.
      </p>
      <CodeBlock
        code={`import { call, put, takeEvery } from 'redux-saga/effects';
import createSagaMiddleware from 'redux-saga';

// Generator function (saga)
function* fetchUser(action) {
  try {
    const user = yield call(api.getUser, action.payload);
    yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
  } catch (error) {
    yield put({ type: 'FETCH_USER_FAILURE', error: error.message });
  }
}

// Root saga
function* rootSaga() {
  yield takeEvery('FETCH_USER', fetchUser);
}

// Store setup
const sagaMiddleware = createSagaMiddleware();
const store = createStore(
  rootReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

// Generator function basics
function* myGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = myGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }`}
        title="Generator Functions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Effects (call, put, take, fork, etc.)
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Saga effects provide declarative instructions for side effects.
      </p>
      <CodeBlock
        code={`import {
  call, put, take, takeEvery, takeLatest, fork, cancel,
  select, all, race, delay, throttle, debounce
} from 'redux-saga/effects';

// call - call a function
function* fetchUser(action) {
  const user = yield call(api.getUser, action.payload);
  yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
}

// put - dispatch an action
function* incrementAsync() {
  yield delay(1000);
  yield put({ type: 'INCREMENT' });
}

// take - wait for action
function* watchLogin() {
  while (true) {
    const action = yield take('LOGIN');
    yield call(handleLogin, action);
  }
}

// takeEvery - take every action
function* rootSaga() {
  yield takeEvery('FETCH_USER', fetchUser);
}

// takeLatest - cancel previous, take latest
function* rootSaga() {
  yield takeLatest('FETCH_USER', fetchUser);
}

// fork - non-blocking call
function* fetchUserAndPosts(userId) {
  yield fork(fetchUser, userId);
  yield fork(fetchPosts, userId);
}

// cancel - cancel a forked task
function* fetchUserWithCancel(userId) {
  const task = yield fork(fetchUser, userId);
  yield take('CANCEL_FETCH');
  yield cancel(task);
}

// select - get state
function* fetchUserIfNeeded(action) {
  const user = yield select(state => state.users.byId[action.payload]);
  if (!user) {
    yield call(fetchUser, action);
  }
}

// all - run in parallel
function* fetchUserData(userId) {
  const [user, posts, comments] = yield all([
    call(api.getUser, userId),
    call(api.getPosts, userId),
    call(api.getComments, userId)
  ]);
  yield put({ type: 'FETCH_USER_DATA_SUCCESS', payload: { user, posts, comments } });
}

// race - first to complete wins
function* fetchUserWithTimeout(userId) {
  const { user, timeout } = yield race({
    user: call(api.getUser, userId),
    timeout: delay(5000)
  });
  
  if (user) {
    yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
  } else {
    yield put({ type: 'FETCH_USER_TIMEOUT' });
  }
}

// throttle - limit execution frequency
function* rootSaga() {
  yield throttle(1000, 'SEARCH', handleSearch);
}

// debounce - wait for pause
function* rootSaga() {
  yield debounce(500, 'SEARCH', handleSearch);
}`}
        title="Effects"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Saga Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Common patterns for organizing and structuring sagas.
      </p>
      <CodeBlock
        code={`import { takeEvery, takeLatest, fork, all } from 'redux-saga/effects';

// Pattern: Watcher/Worker
function* watchFetchUser() {
  yield takeEvery('FETCH_USER', fetchUser);
}

function* fetchUser(action) {
  // Worker saga
  try {
    const user = yield call(api.getUser, action.payload);
    yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
  } catch (error) {
    yield put({ type: 'FETCH_USER_FAILURE', error: error.message });
  }
}

// Pattern: Root saga
function* rootSaga() {
  yield all([
    fork(watchFetchUser),
    fork(watchFetchPosts),
    fork(watchAuth)
  ]);
}

// Pattern: Request/Response
function* fetchUser(action) {
  yield put({ type: 'FETCH_USER_REQUEST' });
  
  try {
    const user = yield call(api.getUser, action.payload);
    yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
  } catch (error) {
    yield put({ type: 'FETCH_USER_FAILURE', error: error.message });
  }
}

// Pattern: Polling
function* pollUser(userId) {
  while (true) {
    yield call(fetchUser, { payload: userId });
    yield delay(5000); // Poll every 5 seconds
  }
}

// Pattern: Retry
function* fetchUserWithRetry(action, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const user = yield call(api.getUser, action.payload);
      yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
      return;
    } catch (error) {
      if (i === maxRetries - 1) {
        yield put({ type: 'FETCH_USER_FAILURE', error: error.message });
      } else {
        yield delay(1000 * (i + 1)); // Exponential backoff
      }
    }
  }
}

// Pattern: Take leading (only first)
function* watchFetchUser() {
  yield takeLeading('FETCH_USER', fetchUser);
}

// Pattern: Channel (event source)
import { eventChannel } from 'redux-saga';

function createWebSocketChannel(url) {
  return eventChannel(emitter => {
    const ws = new WebSocket(url);
    ws.onmessage = (event) => {
      emitter(JSON.parse(event.data));
    };
    return () => ws.close();
  });
}

function* watchWebSocket() {
  const channel = yield call(createWebSocketChannel, 'ws://api.example.com');
  while (true) {
    const message = yield take(channel);
    yield put({ type: 'WEBSOCKET_MESSAGE', payload: message });
  }
}`}
        title="Saga Patterns"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Handling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle errors in sagas with try/catch and error channels.
      </p>
      <CodeBlock
        code={`import { call, put } from 'redux-saga/effects';

// Basic error handling
function* fetchUser(action) {
  try {
    const user = yield call(api.getUser, action.payload);
    yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
  } catch (error) {
    yield put({ type: 'FETCH_USER_FAILURE', error: error.message });
  }
}

// Error handling with retry
function* fetchUserWithRetry(action) {
  let retries = 0;
  const maxRetries = 3;
  
  while (retries < maxRetries) {
    try {
      const user = yield call(api.getUser, action.payload);
      yield put({ type: 'FETCH_USER_SUCCESS', payload: user });
      return;
    } catch (error) {
      retries++;
      if (retries >= maxRetries) {
        yield put({ type: 'FETCH_USER_FAILURE', error: error.message });
      } else {
        yield delay(1000 * retries);
      }
    }
  }
}

// Global error handler
function* rootSaga() {
  yield all([
    fork(watchFetchUser),
    fork(watchFetchPosts)
  ]);
}

// Error boundary saga
function* rootSaga() {
  try {
    yield all([
      fork(watchFetchUser),
      fork(watchFetchPosts)
    ]);
  } catch (error) {
    console.error('Saga error:', error);
    // Handle global error
  }
}

// Error channel
import { eventChannel, END } from 'redux-saga';

function createErrorChannel() {
  return eventChannel(emitter => {
    window.addEventListener('error', (event) => {
      emitter({ type: 'GLOBAL_ERROR', error: event.error });
    });
    return () => {};
  });
}

function* watchErrors() {
  const errorChannel = yield call(createErrorChannel);
  while (true) {
    const error = yield take(errorChannel);
    yield put({ type: 'HANDLE_ERROR', payload: error });
  }
}`}
        title="Error Handling"
      />
    </section>
  );
}

