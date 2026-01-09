import CodeBlock from '../../../components/CodeBlock';

export default function NormalizrSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        normalizr Library
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Schema Definition
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Define schemas to describe the structure of your nested data.
      </p>
      <CodeBlock
        code={`import { schema, normalize } from 'normalizr';

// Define schemas
const user = new schema.Entity('users');
const comment = new schema.Entity('comments', {
  author: user
});
const post = new schema.Entity('posts', {
  author: user,
  comments: [comment]
});

// Nested data
const data = {
  id: 1,
  title: 'My Post',
  author: {
    id: 1,
    name: 'John'
  },
  comments: [
    {
      id: 1,
      text: 'Great post!',
      author: {
        id: 2,
        name: 'Jane'
      }
    },
    {
      id: 2,
      text: 'Thanks!',
      author: {
        id: 1,
        name: 'John'
      }
    }
  ]
};

// Normalize
const normalized = normalize(data, post);

// Result:
// {
//   entities: {
//     users: {
//       '1': { id: 1, name: 'John' },
//       '2': { id: 2, name: 'Jane' }
//     },
//     comments: {
//       '1': { id: 1, text: 'Great post!', author: '2' },
//       '2': { id: 2, text: 'Thanks!', author: '1' }
//     },
//     posts: {
//       '1': { id: 1, title: 'My Post', author: '1', comments: ['1', '2'] }
//     }
//   },
//   result: '1'
// }

// Array of entities
const posts = [
  { id: 1, title: 'Post 1', author: { id: 1, name: 'John' } },
  { id: 2, title: 'Post 2', author: { id: 2, name: 'Jane' } }
];

const normalized = normalize(posts, [post]);
// result: ['1', '2']`}
        title="Schema Definition"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Normalization/Denormalization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Convert between nested and normalized data structures.
      </p>
      <CodeBlock
        code={`import { schema, normalize, denormalize } from 'normalizr';

// Define schemas
const user = new schema.Entity('users');
const comment = new schema.Entity('comments', {
  author: user
});
const post = new schema.Entity('posts', {
  author: user,
  comments: [comment]
});

// Nested data
const nestedData = {
  id: 1,
  title: 'My Post',
  author: { id: 1, name: 'John' },
  comments: [
    { id: 1, text: 'Comment 1', author: { id: 2, name: 'Jane' } }
  ]
};

// Normalize
const normalized = normalize(nestedData, post);

// Store in Redux
const state = {
  entities: normalized.entities,
  posts: {
    byId: normalized.entities.posts,
    allIds: [normalized.result]
  }
};

// Denormalize (convert back to nested)
const denormalized = denormalize(
  normalized.result,
  post,
  normalized.entities
);

// Result: Original nested structure
// {
//   id: 1,
//   title: 'My Post',
//   author: { id: 1, name: 'John' },
//   comments: [
//     { id: 1, text: 'Comment 1', author: { id: 2, name: 'Jane' } }
//   ]
// }

// Denormalize from Redux state
function getPostWithRelations(state, postId) {
  return denormalize(
    postId,
    post,
    state.entities
  );
}

// Custom idAttribute
const user = new schema.Entity('users', {}, {
  idAttribute: 'userId' // Use 'userId' instead of 'id'
});

// Process strategy
const user = new schema.Entity('users', {}, {
  processStrategy: (value, parent, key) => {
    return {
      ...value,
      parentId: parent.id
    };
  }
});`}
        title="Normalization/Denormalization"
      />
    </section>
  );
}

