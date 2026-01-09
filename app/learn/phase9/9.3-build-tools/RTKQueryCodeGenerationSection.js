import CodeBlock from '../../../components/CodeBlock';

export default function RTKQueryCodeGenerationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        RTK Query Code Generation
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Generate RTK Query API slices from OpenAPI/Swagger schemas.
      </p>
      <CodeBlock
        code={`// Installation
// npm install @rtk-query/codegen-openapi

// Configuration (rtk-query.config.js)
module.exports = {
  schemaFile: 'https://api.example.com/openapi.json',
  apiFile: './src/store/api/baseApi.ts',
  apiImport: 'baseApi',
  outputFile: './src/store/api/generated.ts',
  exportName: 'api',
  hooks: true
};

// Generate code
// npx @rtk-query/codegen-openapi

// Generated API slice
import { api } from './generated';

// Use generated hooks
function UsersList() {
  const { data, isLoading } = api.useGetUsersQuery();
  
  return (
    <div>
      {isLoading ? 'Loading...' : data?.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}

// Custom configuration
module.exports = {
  schemaFile: './openapi.yaml',
  apiFile: './src/store/api/baseApi.ts',
  apiImport: 'baseApi',
  outputFile: './src/store/api/generated.ts',
  exportName: 'api',
  hooks: true,
  tag: true, // Generate tags
  filterEndpoints: ['getUsers', 'createUser'], // Only generate these
  transformEndpoints: (endpoint) => {
    // Transform endpoint
    return endpoint;
  }
};

// Watch mode
// npx @rtk-query/codegen-openapi --watch

// TypeScript support
module.exports = {
  schemaFile: './openapi.json',
  apiFile: './src/store/api/baseApi.ts',
  apiImport: 'baseApi',
  outputFile: './src/store/api/generated.ts',
  exportName: 'api',
  hooks: true,
  tag: true,
  flattenArg: true
};`}
        title="RTK Query Code Generation"
      />
    </section>
  );
}

