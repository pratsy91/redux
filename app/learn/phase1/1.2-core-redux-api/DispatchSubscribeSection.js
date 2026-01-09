import CodeBlock from '../../../components/CodeBlock';

export default function DispatchSubscribeSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Dispatch & Subscribe
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Synchronous Dispatching
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Redux dispatch is synchronous - actions are processed immediately.
      </p>
      <CodeBlock
        code={`const store = createStore(counterReducer);

console.log(store.getState()); // { count: 0 }

// Dispatch is synchronous
store.dispatch({ type: 'INCREMENT' });

// State is immediately updated
console.log(store.getState()); // { count: 1 }

// Multiple dispatches
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'DECREMENT' });

console.log(store.getState()); // { count: 2 }

// Note: For async operations, you need middleware like redux-thunk`}
        title="Synchronous Dispatch"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Action Flow
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Understanding how actions flow through the Redux system.
      </p>
      <CodeBlock
        code={`// 1. Component dispatches action
function Counter() {
  const handleClick = () => {
    store.dispatch({ type: 'INCREMENT' });
  };
  // ...
}

// 2. Store receives action
// store.dispatch(action)

// 3. Store calls root reducer with current state and action
// const newState = rootReducer(currentState, action)

// 4. Root reducer may call child reducers
// const todosState = todosReducer(state.todos, action)
// const userState = userReducer(state.user, action)

// 5. New state is returned
// return { todos: todosState, user: userState }

// 6. Store updates its state
// store.state = newState

// 7. Store notifies all subscribers
// subscribers.forEach(listener => listener())

// 8. Components re-render with new state`}
        title="Action Flow"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Store Subscription
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Subscribe to store changes to update UI or perform side effects.
      </p>
      <CodeBlock
        code={`const store = createStore(counterReducer);

// Subscribe to state changes
function render() {
  const state = store.getState();
  document.getElementById('count').textContent = state.count;
}

// Initial render
render();

// Subscribe - listener is called after every dispatch
const unsubscribe = store.subscribe(render);

// Dispatch actions - render will be called
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'INCREMENT' });

// Unsubscribe when component unmounts
unsubscribe();

// Now dispatch won't trigger render
store.dispatch({ type: 'DECREMENT' });`}
        title="Store Subscription"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Unsubscribing
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Always unsubscribe to prevent memory leaks.
      </p>
      <CodeBlock
        code={`// subscribe() returns an unsubscribe function
const unsubscribe = store.subscribe(() => {
  console.log('State:', store.getState());
});

// Later, when done
unsubscribe();

// React component example
class Counter extends React.Component {
  componentDidMount() {
    this.unsubscribe = store.subscribe(() => {
      this.forceUpdate();
    });
  }
  
  componentWillUnmount() {
    // Important: unsubscribe to prevent memory leaks
    this.unsubscribe();
  }
  
  render() {
    return <div>{store.getState().count}</div>;
  }
}`}
        title="Unsubscribing"
      />
    </section>
  );
}

