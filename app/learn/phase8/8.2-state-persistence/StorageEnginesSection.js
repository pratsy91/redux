import CodeBlock from '../../../components/CodeBlock';

export default function StorageEnginesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Storage Engines
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use different storage engines for persistence.
      </p>
      <CodeBlock
        code={`// localStorage (default)
import storage from 'redux-persist/lib/storage';

const persistConfig = {
  key: 'root',
  storage // Uses localStorage
};

// sessionStorage
import sessionStorage from 'redux-persist/lib/storage/session';

const persistConfig = {
  key: 'root',
  storage: sessionStorage
};

// IndexedDB
import { createTransform } from 'redux-persist';
import localForage from 'localforage';

const persistConfig = {
  key: 'root',
  storage: localForage,
  whitelist: ['largeData']
};

// AsyncStorage (React Native)
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage
};

// Custom storage engine
const customStorage = {
  getItem: async (key) => {
    // Custom get implementation
    return await customGet(key);
  },
  setItem: async (key, value) => {
    // Custom set implementation
    await customSet(key, value);
  },
  removeItem: async (key) => {
    // Custom remove implementation
    await customRemove(key);
  }
};

const persistConfig = {
  key: 'root',
  storage: customStorage
};

// Encrypted storage
import createEncryptor from 'redux-persist-transform-encrypt';

const encryptor = createEncryptor({
  secretKey: 'my-secret-key',
  onError: (error) => {
    console.error('Encryption error:', error);
  }
});

const persistConfig = {
  key: 'root',
  storage,
  transforms: [encryptor]
};

// Compressed storage
import createCompressor from 'redux-persist-transform-compress';

const compressor = createCompressor({
  whitelist: ['largeData']
});

const persistConfig = {
  key: 'root',
  storage,
  transforms: [compressor]
};

// Multiple storage engines
const persistConfig = {
  key: 'root',
  storage: {
    // Use localStorage for small data
    getItem: async (key) => {
      return localStorage.getItem(key);
    },
    setItem: async (key, value) => {
      localStorage.setItem(key, value);
    },
    removeItem: async (key) => {
      localStorage.removeItem(key);
    }
  }
};`}
        title="Storage Engines"
      />
    </section>
  );
}

