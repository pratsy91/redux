import CodeBlock from '../../../components/CodeBlock';

export default function NormalizedStateSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Normalized State Shape
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Entity Organization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Normalized state organizes data by entity type, storing entities in objects keyed by ID for efficient lookups.
      </p>
      <CodeBlock
        code={`// ❌ BAD: Nested, denormalized state
const badState = {
  users: [
    {
      id: 1,
      name: 'John',
      posts: [
        {
          id: 1,
          title: 'Post 1',
          comments: [
            { id: 1, text: 'Comment 1' },
            { id: 2, text: 'Comment 2' }
          ]
        }
      ]
    }
  ]
};

// ✅ GOOD: Normalized state
const normalizedState = {
  users: {
    byId: {
      '1': { id: 1, name: 'John' },
      '2': { id: 2, name: 'Jane' }
    },
    allIds: ['1', '2']
  },
  posts: {
    byId: {
      '1': { id: 1, title: 'Post 1', userId: '1' },
      '2': { id: 2, title: 'Post 2', userId: '1' }
    },
    allIds: ['1', '2']
  },
  comments: {
    byId: {
      '1': { id: 1, text: 'Comment 1', postId: '1' },
      '2': { id: 2, text: 'Comment 2', postId: '1' }
    },
    allIds: ['1', '2']
  }
};

// Benefits:
// - Single source of truth for each entity
// - Easy to update entities
// - No data duplication
// - Efficient lookups by ID
// - Easier to maintain relationships`}
        title="Entity Organization"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Relationships
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Store relationships using IDs instead of nested objects.
      </p>
      <CodeBlock
        code={`// Normalized state with relationships
const state = {
  users: {
    byId: {
      '1': { id: '1', name: 'John', postIds: ['1', '2'] },
      '2': { id: '2', name: 'Jane', postIds: ['3'] }
    },
    allIds: ['1', '2']
  },
  posts: {
    byId: {
      '1': { id: '1', title: 'Post 1', userId: '1', commentIds: ['1', '2'] },
      '2': { id: '2', title: 'Post 2', userId: '1', commentIds: ['3'] },
      '3': { id: '3', title: 'Post 3', userId: '2', commentIds: []
    },
    allIds: ['1', '2', '3']
  },
  comments: {
    byId: {
      '1': { id: '1', text: 'Comment 1', postId: '1', userId: '2' },
      '2': { id: '2', text: 'Comment 2', postId: '1', userId: '1' },
      '3': { id: '3', text: 'Comment 3', postId: '2', userId: '2' }
    },
    allIds: ['1', '2', '3']
  }
};

// Accessing relationships
function getUserWithPosts(userId) {
  const user = state.users.byId[userId];
  const posts = user.postIds.map(id => state.posts.byId[id]);
  return { ...user, posts };
}

// Updating relationships
function addPostToUser(userId, postId) {
  const user = state.users.byId[userId];
  return {
    ...user,
    postIds: [...user.postIds, postId]
  };
}

// Benefits:
// - Easy to update relationships
// - No nested updates needed
// - Relationships are explicit
// - Can query in any direction`}
        title="Relationships"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Normalization Utilities
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create utility functions to work with normalized state.
      </p>
      <CodeBlock
        code={`// Utility functions for normalized state

// Get all entities
function getAllUsers(state) {
  return state.users.allIds.map(id => state.users.byId[id]);
}

// Get entity by ID
function getUserById(state, userId) {
  return state.users.byId[userId];
}

// Get entities by IDs
function getUsersByIds(state, userIds) {
  return userIds.map(id => state.users.byId[id]);
}

// Add entity
function addUser(state, user) {
  return {
    ...state,
    users: {
      byId: {
        ...state.users.byId,
        [user.id]: user
      },
      allIds: state.users.allIds.includes(user.id)
        ? state.users.allIds
        : [...state.users.allIds, user.id]
    }
  };
}

// Update entity
function updateUser(state, userId, updates) {
  return {
    ...state,
    users: {
      ...state.users,
      byId: {
        ...state.users.byId,
        [userId]: {
          ...state.users.byId[userId],
          ...updates
        }
      }
    }
  };
}

// Delete entity
function deleteUser(state, userId) {
  const { [userId]: deleted, ...byId } = state.users.byId;
  return {
    ...state,
    users: {
      byId,
      allIds: state.users.allIds.filter(id => id !== userId)
    }
  };
}

// Get related entities
function getUserPosts(state, userId) {
  const user = state.users.byId[userId];
  return user.postIds.map(id => state.posts.byId[id]);
}

// Usage in reducer
function usersReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_USER':
      return addUser(state, action.payload);
    case 'UPDATE_USER':
      return updateUser(state, action.payload.id, action.payload.updates);
    case 'DELETE_USER':
      return deleteUser(state, action.payload);
    default:
      return state;
  }
}`}
        title="Normalization Utilities"
      />
    </section>
  );
}

