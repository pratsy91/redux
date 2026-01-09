import CodeBlock from '../../../components/CodeBlock';

export default function AdvancedSelectorPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Advanced Selector Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Parameterized Selectors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create selectors that accept parameters for dynamic queries.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Parameterized selector using factory pattern
const makeGetTodoById = () => createSelector(
  [
    (state) => state.todos,
    (state, todoId) => todoId
  ],
  (todos, todoId) => todos.find(todo => todo.id === todoId)
);

// Usage
const getTodoById = makeGetTodoById();
const todo = getTodoById(state, 123);

// Alternative: selector that returns a selector
const getTodoById = createSelector(
  [
    (state) => state.todos,
    (state, todoId) => todoId
  ],
  (todos, todoId) => todos.find(todo => todo.id === todoId)
);

// Usage
const todo = getTodoById(state, 123);

// Multiple parameters
const getTodosByUserAndStatus = createSelector(
  [
    (state) => state.todos,
    (state, userId) => userId,
    (state, userId, status) => status
  ],
  (todos, userId, status) => {
    let filtered = todos.filter(todo => todo.userId === userId);
    if (status === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    }
    return filtered;
  }
);

// Usage
const todos = getTodosByUserAndStatus(state, 1, 'completed');`}
        title="Parameterized Selectors"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Selector Factories
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create reusable selector factories for common patterns.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Factory for entity selectors
function createEntitySelectors(entityType) {
  const getEntities = (state) => state[entityType].byId;
  const getAllIds = (state) => state[entityType].allIds;
  
  const getAll = createSelector(
    [getEntities, getAllIds],
    (byId, allIds) => allIds.map(id => byId[id])
  );
  
  const getById = createSelector(
    [getEntities, (state, id) => id],
    (byId, id) => byId[id]
  );
  
  const getByIds = createSelector(
    [getEntities, (state, ids) => ids],
    (byId, ids) => ids.map(id => byId[id])
  );
  
  return { getAll, getById, getByIds };
}

// Usage
const userSelectors = createEntitySelectors('users');
const postSelectors = createEntitySelectors('posts');

const allUsers = userSelectors.getAll(state);
const user = userSelectors.getById(state, '1');
const users = userSelectors.getByIds(state, ['1', '2']);

// Factory for filtered selectors
function createFilteredSelector(baseSelector, filterFn) {
  return createSelector(
    [baseSelector],
    (items) => items.filter(filterFn)
  );
}

// Usage
const getTodos = (state) => state.todos;
const getCompletedTodos = createFilteredSelector(
  getTodos,
  todo => todo.completed
);
const getActiveTodos = createFilteredSelector(
  getTodos,
  todo => !todo.completed
);`}
        title="Selector Factories"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cross-slice Selectors
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create selectors that combine data from multiple slices.
      </p>
      <CodeBlock
        code={`import { createSelector } from 'reselect';

// Selectors from different slices
const getTodos = (state) => state.todos.items;
const getUsers = (state) => state.users.byId;
const getComments = (state) => state.comments.byId;

// Cross-slice selector
const getTodosWithUsers = createSelector(
  [getTodos, getUsers],
  (todos, users) => todos.map(todo => ({
    ...todo,
    user: users[todo.userId]
  }))
);

// Complex cross-slice selector
const getTodosWithUsersAndComments = createSelector(
  [getTodos, getUsers, getComments],
  (todos, users, comments) => todos.map(todo => ({
    ...todo,
    user: users[todo.userId],
    comments: todo.commentIds.map(id => ({
      ...comments[id],
      user: users[comments[id].userId]
    }))
  }))
);

// Selector using multiple slices
const getCurrentUserTodos = createSelector(
  [
    (state) => state.todos.items,
    (state) => state.auth.currentUserId
  ],
  (todos, currentUserId) => todos.filter(todo => todo.userId === currentUserId)
);

// Aggregating across slices
const getTotalCounts = createSelector(
  [
    (state) => state.todos.items.length,
    (state) => state.posts.items.length,
    (state) => state.comments.items.length
  ],
  (todosCount, postsCount, commentsCount) => ({
    todos: todosCount,
    posts: postsCount,
    comments: commentsCount,
    total: todosCount + postsCount + commentsCount
  })
);`}
        title="Cross-slice Selectors"
      />
    </section>
  );
}

