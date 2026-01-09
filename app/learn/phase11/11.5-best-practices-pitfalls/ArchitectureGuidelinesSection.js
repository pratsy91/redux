import CodeBlock from '../../../components/CodeBlock';

export default function ArchitectureGuidelinesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Architecture Guidelines
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Project Structure
      </h3>
      <CodeBlock
        code={`// ✅ Recommended structure
src/
  features/
    todos/
      todosSlice.js
      todosSelectors.js
      todosThunks.js
      TodoList.js
      TodoItem.js
      index.js
    users/
      usersSlice.js
      usersSelectors.js
      UserProfile.js
      index.js
  store/
    store.js
    rootReducer.js
  shared/
    components/
    utils/
    hooks/`}
        title="Project Structure"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Naming Conventions
      </h3>
      <CodeBlock
        code={`// Actions: feature/action
'todos/add'
'todos/toggle'
'user/login'

// Slices: featureSlice
todosSlice
usersSlice

// Selectors: selectFeature
selectTodos
selectUser
selectCompletedTodos

// Thunks: actionName
fetchTodos
createUser
updateTodo`}
        title="Naming Conventions"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        State Shape Guidelines
      </h3>
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
        <li>Keep state normalized and flat</li>
        <li>Avoid deep nesting (max 2-3 levels)</li>
        <li>Store minimal necessary data</li>
        <li>Use IDs for relationships</li>
        <li>Separate UI state from domain state</li>
        <li>Keep state serializable</li>
      </ul>
    </section>
  );
}

