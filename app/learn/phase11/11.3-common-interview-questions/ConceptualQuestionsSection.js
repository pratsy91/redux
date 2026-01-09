import CodeBlock from '../../../components/CodeBlock';

export default function ConceptualQuestionsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Conceptual Questions
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: What is Redux and why use it?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Redux is a predictable state container for JavaScript apps. Use it when:
      </p>
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
        <li>Multiple components need the same state</li>
        <li>State needs to be shared across routes</li>
        <li>Complex state logic with many interactions</li>
        <li>Need time-travel debugging</li>
        <li>State needs to be persisted or rehydrated</li>
      </ul>

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: Explain Redux data flow
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Unidirectional data flow:
      </p>
      <CodeBlock
        code={`1. User interaction → Component
2. Component → dispatch(action)
3. Store → reducer(state, action)
4. Reducer → returns newState
5. Store → updates state
6. Store → notifies subscribers
7. Components → re-render with new state`}
        title="Data Flow"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: What are the three principles of Redux?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong>
      </p>
      <ol className="list-decimal list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
        <li><strong>Single Source of Truth:</strong> State stored in one store</li>
        <li><strong>State is Read-Only:</strong> Only changed via actions</li>
        <li><strong>Changes via Pure Functions:</strong> Reducers are pure functions</li>
      </ol>

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: Redux vs Context API?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong>
      </p>
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
        <li><strong>Redux:</strong> Better for complex state, time-travel, middleware, DevTools</li>
        <li><strong>Context:</strong> Simpler, built-in, good for simple state, theme, auth</li>
        <li><strong>Use Redux when:</strong> Large apps, complex state, need middleware</li>
        <li><strong>Use Context when:</strong> Small apps, simple state, avoid extra dependencies</li>
      </ul>

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Q: What is middleware in Redux?
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        <strong>A:</strong> Middleware provides a third-party extension point between dispatching an action and the moment it reaches the reducer. Common uses:
      </p>
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
        <li>Logging actions</li>
        <li>Async operations (redux-thunk, redux-saga)</li>
        <li>Error handling</li>
        <li>State persistence</li>
      </ul>
    </section>
  );
}

