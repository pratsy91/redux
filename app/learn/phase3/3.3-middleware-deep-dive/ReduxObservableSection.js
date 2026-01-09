import CodeBlock from '../../../components/CodeBlock';

export default function ReduxObservableSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-observable
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        RxJS Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        redux-observable uses RxJS observables to handle async actions and side effects.
      </p>
      <CodeBlock
        code={`import { createEpicMiddleware } from 'redux-observable';
import { ofType } from 'redux-observable';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

// Basic RxJS observable
import { Observable } from 'rxjs';

const observable = new Observable(observer => {
  observer.next(1);
  observer.next(2);
  observer.next(3);
  observer.complete();
});

observable.subscribe({
  next: value => console.log(value),
  error: err => console.error(err),
  complete: () => console.log('Done')
});

// RxJS operators
import { map, filter, debounceTime, switchMap } from 'rxjs/operators';

const numbers$ = of(1, 2, 3, 4, 5);

numbers$
  .pipe(
    filter(n => n % 2 === 0),
    map(n => n * 2)
  )
  .subscribe(value => console.log(value)); // 4, 8

// Store setup
import { createEpicMiddleware } from 'redux-observable';

const epicMiddleware = createEpicMiddleware();
const store = createStore(
  rootReducer,
  applyMiddleware(epicMiddleware)
);

epicMiddleware.run(rootEpic);`}
        title="RxJS Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Epics
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Epics are functions that take a stream of actions and return a stream of actions.
      </p>
      <CodeBlock
        code={`import { ofType } from 'redux-observable';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

// Basic epic
const fetchUserEpic = (action$, state$) => {
  return action$.pipe(
    ofType('FETCH_USER'),
    mergeMap(action =>
      fetch(\`/api/users/\${action.payload}\`)
        .then(response => response.json())
        .then(user => ({ type: 'FETCH_USER_SUCCESS', payload: user }))
        .catch(error => ({ type: 'FETCH_USER_FAILURE', error: error.message }))
    )
  );
};

// Epic with RxJS operators
import { ajax } from 'rxjs/ajax';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

const fetchUserEpic = (action$, state$) => {
  return action$.pipe(
    ofType('FETCH_USER'),
    mergeMap(action =>
      ajax.getJSON(\`/api/users/\${action.payload}\`).pipe(
        map(user => ({ type: 'FETCH_USER_SUCCESS', payload: user })),
        catchError(error =>
          of({ type: 'FETCH_USER_FAILURE', error: error.message })
        )
      )
    )
  );
};

// Epic with state access
const fetchUserIfNeededEpic = (action$, state$) => {
  return action$.pipe(
    ofType('FETCH_USER'),
    mergeMap(action => {
      const state = state$.value;
      const user = state.users.byId[action.payload];
      
      if (user && !user.isStale) {
        return of({ type: 'FETCH_USER_SUCCESS', payload: user });
      }
      
      return ajax.getJSON(\`/api/users/\${action.payload}\`).pipe(
        map(user => ({ type: 'FETCH_USER_SUCCESS', payload: user })),
        catchError(error =>
          of({ type: 'FETCH_USER_FAILURE', error: error.message })
        )
      );
    })
  );
};

// Root epic
const rootEpic = combineEpics(
  fetchUserEpic,
  fetchPostsEpic,
  authEpic
);`}
        title="Epics"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Stream Composition
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Compose multiple streams to create complex async flows.
      </p>
      <CodeBlock
        code={`import { combineEpics } from 'redux-observable';
import { merge, race, combineLatest } from 'rxjs';
import { map, switchMap, debounceTime, takeUntil } from 'rxjs/operators';

// Combine multiple epics
const rootEpic = combineEpics(
  fetchUserEpic,
  fetchPostsEpic,
  authEpic
);

// Merge streams
const searchEpic = (action$, state$) => {
  const search$ = action$.pipe(
    ofType('SEARCH'),
    debounceTime(300),
    switchMap(action =>
      ajax.getJSON(\`/api/search?q=\${action.payload}\`).pipe(
        map(results => ({ type: 'SEARCH_SUCCESS', payload: results })),
        catchError(error =>
          of({ type: 'SEARCH_FAILURE', error: error.message })
        )
      )
    )
  );
  
  const cancel$ = action$.pipe(
    ofType('SEARCH_CANCEL'),
    map(() => ({ type: 'SEARCH_CANCELLED' }))
  );
  
  return merge(search$, cancel$);
};

// Race streams (first to complete wins)
const fetchUserWithTimeoutEpic = (action$, state$) => {
  return action$.pipe(
    ofType('FETCH_USER'),
    mergeMap(action =>
      race(
        ajax.getJSON(\`/api/users/\${action.payload}\`).pipe(
          map(user => ({ type: 'FETCH_USER_SUCCESS', payload: user }))
        ),
        timer(5000).pipe(
          map(() => ({ type: 'FETCH_USER_TIMEOUT' }))
        )
      )
    )
  );
};

// Combine latest (wait for all)
const fetchUserDataEpic = (action$, state$) => {
  return action$.pipe(
    ofType('FETCH_USER_DATA'),
    mergeMap(action =>
      combineLatest([
        ajax.getJSON(\`/api/users/\${action.payload}\`),
        ajax.getJSON(\`/api/users/\${action.payload}/posts\`),
        ajax.getJSON(\`/api/users/\${action.payload}/comments\`)
      ]).pipe(
        map(([user, posts, comments]) => ({
          type: 'FETCH_USER_DATA_SUCCESS',
          payload: { user, posts, comments }
        })),
        catchError(error =>
          of({ type: 'FETCH_USER_DATA_FAILURE', error: error.message })
        )
      )
    )
  );
};

// Sequential composition
const createUserAndFetchEpic = (action$, state$) => {
  return action$.pipe(
    ofType('CREATE_USER_AND_FETCH'),
    mergeMap(action =>
      ajax.post('/api/users', action.payload).pipe(
        mergeMap(newUser =>
          ajax.getJSON('/api/users').pipe(
            map(users => ({
              type: 'CREATE_USER_AND_FETCH_SUCCESS',
              payload: { newUser, users }
            }))
          )
        ),
        catchError(error =>
          of({ type: 'CREATE_USER_AND_FETCH_FAILURE', error: error.message })
        )
      )
    )
  );
};

// Cancellation
const fetchUserCancellableEpic = (action$, state$) => {
  return action$.pipe(
    ofType('FETCH_USER'),
    mergeMap(action =>
      ajax.getJSON(\`/api/users/\${action.payload}\`).pipe(
        map(user => ({ type: 'FETCH_USER_SUCCESS', payload: user })),
        takeUntil(action$.pipe(ofType('CANCEL_FETCH_USER'))),
        catchError(error =>
          of({ type: 'FETCH_USER_FAILURE', error: error.message })
        )
      )
    )
  );
};`}
        title="Stream Composition"
      />
    </section>
  );
}

