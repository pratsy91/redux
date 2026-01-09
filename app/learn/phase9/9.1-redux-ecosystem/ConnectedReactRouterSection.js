import CodeBlock from '../../../components/CodeBlock';

export default function ConnectedReactRouterSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        connected-react-router
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Synchronize Redux state with React Router location.
      </p>
      <CodeBlock
        code={`// Installation
// npm install connected-react-router

// Setup
import { createBrowserHistory } from 'history';
import { connectRouter, routerMiddleware } from 'connected-react-router';
import { configureStore } from '@reduxjs/toolkit';

const history = createBrowserHistory();

const store = configureStore({
  reducer: {
    router: connectRouter(history),
    // other reducers
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(routerMiddleware(history))
});

// Usage with React Router
import { ConnectedRouter } from 'connected-react-router';
import { Route, Switch } from 'react-router-dom';

function App() {
  return (
    <Provider store={store}>
      <ConnectedRouter history={history}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
        </Switch>
      </ConnectedRouter>
    </Provider>
  );
}

// Navigation actions
import { push, replace, go, goBack, goForward } from 'connected-react-router';

// Dispatch navigation actions
dispatch(push('/about'));
dispatch(replace('/home'));
dispatch(go(-1));
dispatch(goBack());
dispatch(goForward());

// Access router state
import { LOCATION_CHANGE } from 'connected-react-router';

const routerReducer = (state = {}, action) => {
  switch (action.type) {
    case LOCATION_CHANGE:
      return {
        ...state,
        location: action.payload.location,
        action: action.payload.action
      };
    default:
      return state;
  }
};

// Select router state
import { createSelector } from '@reduxjs/toolkit';

const selectRouter = (state) => state.router;
const selectLocation = createSelector(
  [selectRouter],
  (router) => router.location
);

// Use in component
function Component() {
  const location = useSelector(selectLocation);
  const dispatch = useDispatch();
  
  const handleNavigate = () => {
    dispatch(push('/new-page'));
  };
  
  return <div>Current path: {location.pathname}</div>;
}`}
        title="connected-react-router"
      />
    </section>
  );
}

