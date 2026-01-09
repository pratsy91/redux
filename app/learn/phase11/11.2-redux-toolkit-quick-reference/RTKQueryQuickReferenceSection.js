import CodeBlock from '../../../components/CodeBlock';

export default function RTKQueryQuickReferenceSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        RTK Query Quick Reference
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        createApi()
      </h3>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User']
    }),
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }]
    }),
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user
      }),
      invalidatesTags: ['User']
    })
  })
});

export const { useGetUsersQuery, useGetUserQuery, useCreateUserMutation } = api;`}
        title="createApi"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Query Hooks
      </h3>
      <CodeBlock
        code={`// useQuery - Automatic fetching
const { data, isLoading, error, refetch } = useGetUsersQuery();

// useLazyQuery - Manual trigger
const [fetchUser, { data, isLoading }] = useLazyGetUserQuery();

// useMutation - POST/PUT/DELETE
const [createUser, { isLoading, error }] = useCreateUserMutation();

// Usage
function Component() {
  const { data, isLoading } = useGetUsersQuery();
  const [createUser] = useCreateUserMutation();
  
  const handleCreate = async () => {
    try {
      await createUser({ name: 'John' }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };
  
  if (isLoading) return <div>Loading...</div>;
  return <div>{/* ... */}</div>;
}`}
        title="Query Hooks"
      />
    </section>
  );
}

