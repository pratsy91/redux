import CodeBlock from '../../../components/CodeBlock';

export default function KeyTerminologySection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Key Terminology
      </h2>
      
      <CodeBlock
        code={`// STORE - Holds application state
const store = createStore(reducer);

// STATE - Current state tree
const state = store.getState();

// ACTION - Plain object with 'type' property
{ type: 'ADD_TODO', payload: 'Learn Redux' }

// ACTION CREATOR - Function that creates action
const addTodo = (text) => ({ type: 'ADD_TODO', payload: text });

// REDUCER - Pure function (state, action) => newState
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    default:
      return state;
  }
}

// DISPATCH - Method to send action to store
store.dispatch(addTodo('Learn Redux'));

// SUBSCRIBE - Listen to state changes
const unsubscribe = store.subscribe(() => {
  console.log(store.getState());
});

// SELECTOR - Function to extract data from state
const selectTodos = (state) => state.todos;

// MIDDLEWARE - Function that intercepts actions
const logger = (store) => (next) => (action) => {
  console.log('Dispatching:', action);
  return next(action);
};

// COMBINE REDUCERS - Combine multiple reducers
const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer
});`}
        title="Key Terminology"
      />
    </section>
  );
}

