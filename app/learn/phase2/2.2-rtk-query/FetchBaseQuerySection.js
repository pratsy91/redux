import CodeBlock from '../../../components/CodeBlock';

export default function FetchBaseQuerySection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        fetchBaseQuery()
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Base Query Setup
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Configure the base query with common settings for all requests.
      </p>
      <CodeBlock
        code={`import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Basic setup
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  // All requests will use this base URL
});

// With credentials
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  credentials: 'include' // Include cookies
});

// With timeout
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  timeout: 10000 // 10 seconds
});

// With fetch options
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  fetchFn: customFetch, // Custom fetch implementation
  mode: 'cors',
  cache: 'no-cache'
});`}
        title="Base Query Setup"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Headers and Authentication
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Configure headers and authentication for all requests.
      </p>
      <CodeBlock
        code={`import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Static headers
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  prepareHeaders: (headers) => {
    headers.set('Content-Type', 'application/json');
    headers.set('X-Custom-Header', 'value');
    return headers;
  }
});

// Dynamic headers with state access
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    
    if (token) {
      headers.set('authorization', \`Bearer \${token}\`);
    }
    
    return headers;
  }
});

// Headers with extra argument
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  prepareHeaders: (headers, { getState, extra }) => {
    const token = getState().auth.token;
    const apiKey = extra.apiKey;
    
    if (token) {
      headers.set('authorization', \`Bearer \${token}\`);
    }
    
    if (apiKey) {
      headers.set('X-API-Key', apiKey);
    }
    
    return headers;
  }
});

// Conditional headers
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  prepareHeaders: (headers, { endpoint }) => {
    // Only add auth header for certain endpoints
    if (endpoint !== 'login') {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', \`Bearer \${token}\`);
      }
    }
    return headers;
  }
});`}
        title="Headers and Authentication"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Error Handling
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle errors at the base query level.
      </p>
      <CodeBlock
        code={`import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Custom base query with error handling
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', \`Bearer \${token}\`);
    }
    return headers;
  }
});

// Wrapper with error handling
const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  
  // Handle 401 Unauthorized
  if (result?.error?.status === 401) {
    // Try to refresh token
    const refreshResult = await baseQuery(
      '/refresh',
      api,
      extraOptions
    );
    
    if (refreshResult?.data) {
      // Store new token
      api.dispatch(setToken(refreshResult.data.token));
      
      // Retry original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Refresh failed, logout
      api.dispatch(logout());
    }
  }
  
  // Handle network errors
  if (result?.error?.status === 'FETCH_ERROR') {
    // Network error handling
    console.error('Network error:', result.error);
  }
  
  // Handle other errors
  if (result?.error) {
    // Transform error
    result.error = {
      ...result.error,
      message: result.error.data?.message || 'An error occurred'
    };
  }
  
  return result;
};

// Use in createApi
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({})
});`}
        title="Error Handling"
      />
    </section>
  );
}

