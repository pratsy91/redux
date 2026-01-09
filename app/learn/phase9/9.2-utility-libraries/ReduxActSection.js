import CodeBlock from '../../../components/CodeBlock';

export default function ReduxActSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-act
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create actions and reducers with type safety and less boilerplate.
      </p>
      <CodeBlock
        code={`// Installation
// npm install redux-act

// Create actions
import { createAction } from 'redux-act';

const increment = createAction('increment');
const addTodo = createAction('add todo', (text) => ({ text }));

// Usage
dispatch(increment());
dispatch(addTodo('Learn Redux'));

// Action creators with payload
const updateUser = createAction('update user', (id, name) => ({ id, name }));

dispatch(updateUser(123, 'John'));

// Create reducers
import { createReducer } from 'redux-act';

const counterReducer = createReducer({
  [increment]: (state) => state + 1,
  [decrement]: (state) => state - 1
}, 0);

// Async actions
const fetchUser = createAction('fetch user');

const fetchUserAsync = (id) => (dispatch) => {
  dispatch(fetchUser.pending());
  return fetch(\`/api/users/\${id}\`)
    .then(r => r.json())
    .then(user => dispatch(fetchUser.success(user)))
    .catch(error => dispatch(fetchUser.error(error)));
};

// Reducer with async actions
const userReducer = createReducer({
  [fetchUser.pending]: (state) => ({ ...state, loading: true }),
  [fetchUser.success]: (state, user) => ({ ...state, user, loading: false }),
  [fetchUser.error]: (state, error) => ({ ...state, error, loading: false })
}, { user: null, loading: false, error: null });

// Action composition
const addTodo = createAction('add todo');
const removeTodo = createAction('remove todo');

const todoActions = {
  add: addTodo,
  remove: removeTodo
};

// Batch actions
import { batchActions } from 'redux-act';

dispatch(batchActions([
  addTodo('Todo 1'),
  addTodo('Todo 2')
]));`}
        title="redux-act"
      />
    </section>
  );
}

