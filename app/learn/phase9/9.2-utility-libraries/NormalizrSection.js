import CodeBlock from '../../../components/CodeBlock';

export default function NormalizrSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        normalizr
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Normalize nested JSON data for Redux state.
      </p>
      <CodeBlock
        code={`// Installation
// npm install normalizr

// Define schema
import { schema, normalize } from 'normalizr';

const user = new schema.Entity('users');
const comment = new schema.Entity('comments', {
  author: user
});
const article = new schema.Entity('articles', {
  author: user,
  comments: [comment]
});

// Normalize data
const originalData = {
  id: 1,
  title: 'Article',
  author: {
    id: 1,
    name: 'John'
  },
  comments: [
    {
      id: 1,
      text: 'Comment 1',
      author: {
        id: 1,
        name: 'John'
      }
    }
  ]
};

const normalized = normalize(originalData, article);

// Result:
{
  entities: {
    users: {
      '1': { id: 1, name: 'John' }
    },
    comments: {
      '1': { id: 1, text: 'Comment 1', author: 1 }
    },
    articles: {
      '1': { id: 1, title: 'Article', author: 1, comments: [1] }
    }
  },
  result: 1
}

// Denormalize
import { denormalize } from 'normalizr';

const denormalized = denormalize(
  normalized.result,
  article,
  normalized.entities
);

// Array normalization
const articles = [article1, article2];
const normalized = normalize(articles, [article]);

// Custom id attribute
const user = new schema.Entity('users', {}, {
  idAttribute: 'userId'
});

// Process strategy
const user = new schema.Entity('users', {}, {
  processStrategy: (value, parent, key) => {
    return {
      ...value,
      parentId: parent.id
    };
  }
});

// Merge strategy
const user = new schema.Entity('users', {}, {
  mergeStrategy: (entityA, entityB) => {
    return { ...entityA, ...entityB };
  }
});`}
        title="normalizr"
      />
    </section>
  );
}

