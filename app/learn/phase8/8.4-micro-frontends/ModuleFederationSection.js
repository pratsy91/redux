import CodeBlock from '../../../components/CodeBlock';

export default function ModuleFederationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Module Federation
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use Webpack Module Federation with Redux for micro-frontends.
      </p>
      <CodeBlock
        code={`// Host app webpack config
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        microApp1: 'microApp1@http://localhost:3001/remoteEntry.js',
        microApp2: 'microApp2@http://localhost:3002/remoteEntry.js'
      },
      shared: {
        'react': { singleton: true },
        'react-dom': { singleton: true },
        '@reduxjs/toolkit': { singleton: true },
        'react-redux': { singleton: true }
      }
    })
  ]
};

// Host app store
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    host: hostReducer,
    // Remote reducers will be injected
  }
});

// Expose store to remotes
window.hostStore = store;

// Remote app webpack config
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'microApp1',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/App',
        './reducer': './src/reducer'
      },
      shared: {
        'react': { singleton: true },
        'react-dom': { singleton: true },
        '@reduxjs/toolkit': { singleton: true },
        'react-redux': { singleton: true }
      }
    })
  ]
};

// Remote app reducer
// src/reducer.js
import { createSlice } from '@reduxjs/toolkit';

const microApp1Slice = createSlice({
  name: 'microApp1',
  initialState: { data: [] },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
    }
  }
});

export default microApp1Slice.reducer;

// Host app injects remote reducer
import microApp1Reducer from 'microApp1/reducer';

const store = configureStore({
  reducer: {
    host: hostReducer,
    microApp1: microApp1Reducer
  }
});

// Dynamic reducer injection
function injectReducer(store, name, reducer) {
  store.replaceReducer(
    combineReducers({
      ...store.getState(),
      [name]: reducer
    })
  );
}

// Load and inject remote reducer
async function loadMicroApp(name, url) {
  // Load remote module
  const module = await import(/* webpackIgnore: true */ url);
  
  // Inject reducer
  injectReducer(store, name, module.reducer);
  
  return module;
}

// Remote app component
// Uses host store
import { useSelector, useDispatch } from 'react-redux';

function MicroApp1() {
  const dispatch = useDispatch();
  const hostState = useSelector(state => state.host);
  const appState = useSelector(state => state.microApp1);
  
  return (
    <div>
      <div>Host state: {hostState.value}</div>
      <div>App state: {appState.data.length}</div>
    </div>
  );
}

// Shared Redux store
// Host creates store
const sharedStore = configureStore({
  reducer: {
    host: hostReducer
  }
});

// Expose to remotes
window.__REDUX_STORE__ = sharedStore;

// Remote uses shared store
import { Provider } from 'react-redux';

function MicroApp1() {
  const store = window.__REDUX_STORE__;
  
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}`}
        title="Module Federation"
      />
    </section>
  );
}

