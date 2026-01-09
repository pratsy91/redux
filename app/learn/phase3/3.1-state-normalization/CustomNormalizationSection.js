import CodeBlock from '../../../components/CodeBlock';

export default function CustomNormalizationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Custom Normalization
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Manual Normalization Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom normalization functions without external libraries.
      </p>
      <CodeBlock
        code={`// Manual normalization function
function normalizeUsers(users) {
  const byId = {};
  const allIds = [];
  
  users.forEach(user => {
    byId[user.id] = user;
    allIds.push(user.id);
  });
  
  return { byId, allIds };
}

// Normalize nested data
function normalizePostsWithUsers(posts) {
  const postsById = {};
  const postsAllIds = [];
  const usersById = {};
  const usersAllIds = [];
  
  posts.forEach(post => {
    // Normalize post
    postsById[post.id] = {
      id: post.id,
      title: post.title,
      userId: post.author.id // Store reference
    };
    postsAllIds.push(post.id);
    
    // Normalize author
    if (!usersById[post.author.id]) {
      usersById[post.author.id] = post.author;
      usersAllIds.push(post.author.id);
    }
  });
  
  return {
    posts: {
      byId: postsById,
      allIds: postsAllIds
    },
    users: {
      byId: usersById,
      allIds: usersAllIds
    }
  };
}

// Recursive normalization
function normalizeEntity(entity, entityType, entities = {}) {
  if (!entities[entityType]) {
    entities[entityType] = { byId: {}, allIds: [] };
  }
  
  // Extract ID
  const id = entity.id;
  
  // Store entity (without nested relations)
  const normalizedEntity = { ...entity };
  
  // Process nested entities
  Object.keys(entity).forEach(key => {
    if (Array.isArray(entity[key])) {
      // Array of entities
      normalizedEntity[\`\${key}Ids\`] = entity[key].map(item => {
        if (item.id) {
          normalizeEntity(item, key, entities);
          return item.id;
        }
        return item;
      });
      delete normalizedEntity[key];
    } else if (entity[key] && typeof entity[key] === 'object' && entity[key].id) {
      // Single entity
      normalizeEntity(entity[key], key, entities);
      normalizedEntity[\`\${key}Id\`] = entity[key].id;
      delete normalizedEntity[key];
    }
  });
  
  // Store in entities
  entities[entityType].byId[id] = normalizedEntity;
  if (!entities[entityType].allIds.includes(id)) {
    entities[entityType].allIds.push(id);
  }
  
  return entities;
}

// Usage
const data = {
  id: 1,
  title: 'Post',
  author: { id: 1, name: 'John' },
  comments: [
    { id: 1, text: 'Comment 1', author: { id: 2, name: 'Jane' } }
  ]
};

const entities = normalizeEntity(data, 'posts');
// Result:
// {
//   posts: {
//     byId: {
//       '1': { id: 1, title: 'Post', authorId: '1', commentIds: ['1'] }
//     },
//     allIds: ['1']
//   },
//   users: {
//     byId: {
//       '1': { id: 1, name: 'John' },
//       '2': { id: 2, name: 'Jane' }
//     },
//     allIds: ['1', '2']
//   },
//   comments: {
//     byId: {
//       '1': { id: 1, text: 'Comment 1', authorId: '2' }
//     },
//     allIds: ['1']
//   }
// }

// Denormalization
function denormalizePost(postId, entities) {
  const post = entities.posts.byId[postId];
  if (!post) return null;
  
  return {
    ...post,
    author: entities.users.byId[post.authorId],
    comments: post.commentIds.map(id => ({
      ...entities.comments.byId[id],
      author: entities.users.byId[entities.comments.byId[id].authorId]
    }))
  };
}`}
        title="Manual Normalization Patterns"
      />
    </section>
  );
}

