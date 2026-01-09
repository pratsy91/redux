import CodeBlock from '../../../components/CodeBlock';

export default function TransformPaginationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Transform and Pagination
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Response Transformation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Transform API responses to match your application's data structure.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      transformResponse: (response) => {
        // API returns: { data: { users: [...] }, meta: {...} }
        // Transform to: [...]
        return response.data.users.map(user => ({
          id: user.id,
          name: \`\${user.firstName} \${user.lastName}\`,
          email: user.email,
          fullName: \`\${user.firstName} \${user.lastName}\`
        }));
      }
    }),
    
    getUser: builder.query({
      query: (id) => \`/users/\${id}\`,
      transformResponse: (response, meta, arg) => {
        // arg is the query parameter (id)
        return {
          ...response.data,
          id: arg,
          displayName: \`\${response.data.firstName} \${response.data.lastName}\`,
          // Normalize nested data
          posts: response.data.posts.map(post => ({
            ...post,
            userId: arg
          }))
        };
      }
    }),
    
    // Transform with error handling
    getUsers: builder.query({
      query: () => '/users',
      transformResponse: (response) => {
        if (!response || !Array.isArray(response.data)) {
          throw new Error('Invalid response format');
        }
        return response.data;
      },
      transformErrorResponse: (response) => {
        return {
          status: response.status,
          message: response.data?.message || 'Failed to fetch users',
          errors: response.data?.errors
        };
      }
    })
  })
});`}
        title="Response Transformation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Infinite Scroll Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement infinite scroll with RTK Query.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: '/posts',
        params: { page, limit }
      }),
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems) => {
        // Merge new items with existing cache
        return [...currentCache, ...newItems];
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page;
      }
    })
  })
});

// Usage with infinite scroll
function PostsList() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useGetPostsQuery({ page });
  
  const loadMore = () => {
    setPage(prev => prev + 1);
  };
  
  return (
    <div>
      {data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      <button onClick={loadMore} disabled={isFetching}>
        {isFetching ? 'Loading...' : 'Load More'}
      </button>
    </div>
  );
}

// Using Intersection Observer
function InfiniteScrollPosts() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetPostsQuery({ page });
  const observerRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1.0 }
    );
    
    if (observerRef.current) {
      observer.observe(observerRef.current);
    }
    
    return () => observer.disconnect();
  }, [isLoading]);
  
  return (
    <div>
      {data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      <div ref={observerRef}>Loading more...</div>
    </div>
  );
}`}
        title="Infinite Scroll Patterns"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cursor-based Pagination
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement cursor-based pagination for efficient data loading.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: ({ cursor, limit = 10 }) => ({
        url: '/posts',
        params: cursor ? { cursor, limit } : { limit }
      }),
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.cursor) {
          // Append new items
          return [...currentCache, ...newItems];
        }
        // Replace cache for initial load
        return newItems;
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.cursor !== previousArg?.cursor;
      }
    })
  })
});

// Usage
function CursorPaginatedPosts() {
  const [cursor, setCursor] = useState(null);
  const { data, isLoading } = useGetPostsQuery({ cursor });
  
  const loadMore = () => {
    // Get cursor from last item
    const lastItem = data[data.length - 1];
    setCursor(lastItem.cursor);
  };
  
  return (
    <div>
      {data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      {data && data.length > 0 && (
        <button onClick={loadMore} disabled={isLoading}>
          Load More
        </button>
      )}
    </div>
  );
}

// API response format:
// {
//   items: [...],
//   nextCursor: "abc123",
//   hasMore: true
// }`}
        title="Cursor-based Pagination"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Offset-based Pagination
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement traditional offset-based pagination.
      </p>
      <CodeBlock
        code={`import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: '/posts',
        params: { page, limit, offset: (page - 1) * limit }
      }),
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 1) {
          // Replace cache for first page
          return newItems;
        }
        // Append for subsequent pages
        return [...currentCache, ...newItems];
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page;
      }
    })
  })
});

// Usage
function OffsetPaginatedPosts() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetPostsQuery({ page });
  
  const nextPage = () => setPage(prev => prev + 1);
  const prevPage = () => setPage(prev => Math.max(1, prev - 1));
  
  return (
    <div>
      {data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      <div>
        <button onClick={prevPage} disabled={page === 1}>
          Previous
        </button>
        <span>Page {page}</span>
        <button onClick={nextPage} disabled={isLoading}>
          Next
        </button>
      </div>
    </div>
  );
}

// API response format:
// {
//   items: [...],
//   total: 100,
//   page: 1,
//   limit: 10,
//   totalPages: 10
// }`}
        title="Offset-based Pagination"
      />
    </section>
  );
}

