import CodeBlock from '../../../components/CodeBlock';

export default function ReduxPersistEcosystemSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-persist
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Persist Redux state to storage and rehydrate on app load.
      </p>
      <CodeBlock
        code={`// Installation
// npm install redux-persist

// Basic setup
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { configureStore } from '@reduxjs/toolkit';

const persistConfig = {
  key: 'root',
  storage
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer
});

const persistor = persistStore(store);

// Usage with React
import { PersistGate } from 'redux-persist/integration/react';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}

// Transform examples
import createEncryptor from 'redux-persist-transform-encrypt';

const encryptor = createEncryptor({
  secretKey: 'my-secret-key'
});

import createCompressor from 'redux-persist-transform-compress';

const compressor = createCompressor();

const persistConfig = {
  key: 'root',
  storage,
  transforms: [encryptor, compressor]
};

// Migration
const persistConfig = {
  key: 'root',
  storage,
  version: 2,
  migrate: (state) => {
    // Migrate state
    return migrateState(state);
  }
};

// Selective persistence
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'user'],
  blacklist: ['ui']
};`}
        title="redux-persist"
      />
    </section>
  );
}

