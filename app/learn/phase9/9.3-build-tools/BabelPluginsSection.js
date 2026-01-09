import CodeBlock from '../../../components/CodeBlock';

export default function BabelPluginsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Babel Plugins
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use Babel plugins to optimize Redux code at build time.
      </p>
      <CodeBlock
        code={`// babel-plugin-redux-action-creators
// Automatically generate action creators

// Before
const INCREMENT = 'INCREMENT';
const increment = () => ({ type: INCREMENT });

// After (with plugin)
const increment = createAction('INCREMENT');

// Configuration (.babelrc)
{
  "plugins": [
    ["babel-plugin-redux-action-creators", {
      "prefix": "app/"
    }]
  ]
}

// babel-plugin-transform-redux-actions
// Transform redux-actions at build time

// Before
import { createAction } from 'redux-actions';
const increment = createAction('INCREMENT');

// After (transformed)
const increment = () => ({ type: 'INCREMENT' });

// Configuration
{
  "plugins": [
    "babel-plugin-transform-redux-actions"
  ]
}

// babel-plugin-import
// Tree-shake Redux imports

// Before
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// After (with plugin)
import createSlice from '@reduxjs/toolkit/createSlice';
import createAsyncThunk from '@reduxjs/toolkit/createAsyncThunk';

// Configuration
{
  "plugins": [
    ["import", {
      "libraryName": "@reduxjs/toolkit",
      "libraryDirectory": "",
      "camel2DashComponentName": false
    }]
  ]
}

// Custom Babel plugin for Redux
// Transform action types to constants

function babelPluginReduxActionTypes({ types: t }) {
  return {
    visitor: {
      CallExpression(path) {
        if (path.node.callee.name === 'createAction') {
          const actionType = path.node.arguments[0].value;
          // Transform to constant
        }
      }
    }
  };
}

// Usage in .babelrc
{
  "plugins": [
    "./babel-plugin-redux-action-types"
  ]
}`}
        title="Babel Plugins"
      />
    </section>
  );
}

