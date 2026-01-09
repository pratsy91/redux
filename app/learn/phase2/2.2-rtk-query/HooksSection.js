import CodeBlock from '../../../components/CodeBlock';

export default function HooksSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        RTK Query Hooks
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        useQuery(), useMutation()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use auto-generated hooks for queries and mutations.
      </p>
      <CodeBlock
        code={`import { useGetUsersQuery, useCreateUserMutation } from './apiSlice';

// Query hook
function UsersList() {
  const { data, isLoading, error, refetch } = useGetUsersQuery();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      {data?.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}

// Mutation hook
function CreateUserForm() {
  const [createUser, { isLoading, error }] = useCreateUserMutation();
  
  const handleSubmit = async (userData) => {
    try {
      const result = await createUser(userData).unwrap();
      console.log('Created:', result);
    } catch (err) {
      console.error('Error:', err);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button disabled={isLoading}>
        {isLoading ? 'Creating...' : 'Create'}
      </button>
    </form>
  );
}`}
        title="useQuery and useMutation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        useLazyQuery()
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Use lazy queries to fetch data on demand (e.g., on button click).
      </p>
      <CodeBlock
        code={`import { useLazyGetUserQuery } from './apiSlice';

function UserProfile() {
  const [getUser, { data, isLoading, error }] = useLazyGetUserQuery();
  
  const handleLoadUser = () => {
    getUser(123); // Fetch user with ID 123
  };
  
  return (
    <div>
      <button onClick={handleLoadUser}>Load User</button>
      
      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}
      {data && <div>{data.name}</div>}
    </div>
  );
}

// With parameters
function SearchUsers() {
  const [searchUsers, { data, isLoading }] = useLazySearchUsersQuery();
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleSearch = () => {
    if (searchTerm) {
      searchUsers({ search: searchTerm, page: 1 });
    }
  };
  
  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      
      {isLoading && <div>Searching...</div>}
      {data && (
        <div>
          {data.map(user => (
            <div key={user.id}>{user.name}</div>
          ))}
        </div>
      )}
    </div>
  );
}`}
        title="useLazyQuery"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Hook Options and Return Values
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Configure hooks with options and access return values.
      </p>
      <CodeBlock
        code={`import { useGetUsersQuery } from './apiSlice';

function UsersList() {
  // Query hook options
  const {
    data,           // Response data
    error,          // Error object
    isLoading,      // Initial load
    isFetching,     // Any fetch (including refetch)
    isSuccess,      // Query succeeded
    isError,        // Query failed
    refetch,        // Function to refetch
    status,         // 'pending' | 'fulfilled' | 'rejected'
    originalArgs,   // Original query argument
    requestId,      // Unique request ID
    startedTimeStamp, // When query started
    fulfilledTimeStamp // When query completed
  } = useGetUsersQuery(undefined, {
    // Options
    pollingInterval: 5000,        // Poll every 5 seconds
    skip: false,                  // Skip query
    refetchOnMountOrArgChange: true, // Refetch on mount
    refetchOnFocus: true,         // Refetch on window focus
    refetchOnReconnect: true,     // Refetch on reconnect
    selectFromResult: (result) => ({
      // Transform result
      users: result.data || [],
      isLoading: result.isLoading
    })
  });
  
  return <div>{/* ... */}</div>;
}

// Mutation hook return values
function CreateUserForm() {
  const [createUser, {
    data,           // Response data
    error,          // Error object
    isLoading,      // Mutation in progress
    isSuccess,      // Mutation succeeded
    isError,        // Mutation failed
    reset           // Reset mutation state
  }] = useCreateUserMutation();
  
  return <div>{/* ... */}</div>;
}`}
        title="Hook Options and Return Values"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Loading, Error, Data States
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle different states in your components.
      </p>
      <CodeBlock
        code={`import { useGetUsersQuery } from './apiSlice';

function UsersList() {
  const { data, isLoading, isFetching, error, isSuccess, isError } = useGetUsersQuery();
  
  // Loading state (initial fetch)
  if (isLoading) {
    return <div>Loading users...</div>;
  }
  
  // Error state
  if (isError) {
    return (
      <div>
        <p>Error: {error.message}</p>
        {error.status && <p>Status: {error.status}</p>}
        {error.data && <p>Details: {JSON.stringify(error.data)}</p>}
      </div>
    );
  }
  
  // Success state
  if (isSuccess) {
    return (
      <div>
        {isFetching && <div>Refreshing...</div>}
        {data.length === 0 ? (
          <div>No users found</div>
        ) : (
          <ul>
            {data.map(user => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  
  return null;
}

// With status enum
function UsersList() {
  const { data, status } = useGetUsersQuery();
  
  switch (status) {
    case 'pending':
      return <div>Loading...</div>;
    case 'fulfilled':
      return (
        <ul>
          {data.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      );
    case 'rejected':
      return <div>Error loading users</div>;
    default:
      return null;
  }
}`}
        title="Loading, Error, Data States"
      />
    </section>
  );
}

