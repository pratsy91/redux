import CodeBlock from '../../../components/CodeBlock';

export default function PaginationPatternsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Pagination Patterns
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Offset Pagination
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement traditional offset-based pagination.
      </p>
      <CodeBlock
        code={`// Offset pagination state
const paginationSlice = createSlice({
  name: 'pagination',
  initialState: {
    page: 1,
    limit: 10,
    total: 0,
    items: []
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
      state.page = 1; // Reset to first page
    },
    setTotal: (state, action) => {
      state.total = action.payload;
    },
    setItems: (state, action) => {
      state.items = action.payload;
    }
  }
});

// RTK Query with offset pagination
const apiSlice = createApi({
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
          return newItems; // Replace for first page
        }
        return [...currentCache, ...newItems]; // Append
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page;
      }
    })
  })
});

// Component
function PostsList() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetPostsQuery({ page });
  
  const totalPages = Math.ceil((data?.total || 0) / 10);
  
  return (
    <div>
      {data?.items.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      <div>
        <button 
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button 
          onClick={() => setPage(p => p + 1)}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}`}
        title="Offset Pagination"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Cursor-based Pagination
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement cursor-based pagination for efficient data loading.
      </p>
      <CodeBlock
        code={`// Cursor pagination state
const cursorPaginationSlice = createSlice({
  name: 'cursorPagination',
  initialState: {
    items: [],
    nextCursor: null,
    hasMore: true
  },
  reducers: {
    setItems: (state, action) => {
      state.items = action.payload.items;
      state.nextCursor = action.payload.nextCursor;
      state.hasMore = action.payload.hasMore;
    },
    appendItems: (state, action) => {
      state.items = [...state.items, ...action.payload.items];
      state.nextCursor = action.payload.nextCursor;
      state.hasMore = action.payload.hasMore;
    },
    reset: (state) => {
      state.items = [];
      state.nextCursor = null;
      state.hasMore = true;
    }
  }
});

// RTK Query with cursor pagination
const apiSlice = createApi({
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

// Component
function CursorPaginatedPosts() {
  const [cursor, setCursor] = useState(null);
  const { data, isLoading } = useGetPostsQuery({ cursor });
  
  const loadMore = () => {
    if (data?.nextCursor) {
      setCursor(data.nextCursor);
    }
  };
  
  return (
    <div>
      {data?.items.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      {data?.hasMore && (
        <button onClick={loadMore} disabled={isLoading}>
          Load More
        </button>
      )}
    </div>
  );
}`}
        title="Cursor-based Pagination"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Infinite Scroll
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement infinite scroll for seamless pagination.
      </p>
      <CodeBlock
        code={`// Infinite scroll with RTK Query
const apiSlice = createApi({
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
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 1) {
          return newItems;
        }
        return [...currentCache, ...newItems];
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page;
      }
    })
  })
});

// Component with infinite scroll
function InfiniteScrollPosts() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useGetPostsQuery({ page });
  const observerRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetching && data?.hasMore) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1.0 }
    );
    
    if (observerRef.current) {
      observer.observe(observerRef.current);
    }
    
    return () => observer.disconnect();
  }, [isFetching, data?.hasMore]);
  
  return (
    <div>
      {data?.items.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      {isFetching && <div>Loading more...</div>}
      {data?.hasMore && <div ref={observerRef}>Load more trigger</div>}
    </div>
  );
}

// Infinite scroll with cursor
function InfiniteScrollCursor() {
  const [cursor, setCursor] = useState(null);
  const { data, isLoading } = useGetPostsQuery({ cursor });
  const observerRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && data?.nextCursor) {
          setCursor(data.nextCursor);
        }
      },
      { threshold: 1.0 }
    );
    
    if (observerRef.current) {
      observer.observe(observerRef.current);
    }
    
    return () => observer.disconnect();
  }, [isLoading, data?.nextCursor]);
  
  return (
    <div>
      {data?.items.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      {isLoading && <div>Loading...</div>}
      {data?.hasMore && <div ref={observerRef}>Load more</div>}
    </div>
  );
}

// Manual infinite scroll (button)
function ManualInfiniteScroll() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useGetPostsQuery({ page });
  
  const loadMore = () => {
    if (!isLoading && data?.hasMore) {
      setPage(prev => prev + 1);
    }
  };
  
  return (
    <div>
      {data?.items.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
      {data?.hasMore && (
        <button onClick={loadMore} disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
}`}
        title="Infinite Scroll"
      />
    </section>
  );
}

