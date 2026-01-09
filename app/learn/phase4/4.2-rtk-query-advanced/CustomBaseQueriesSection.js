import CodeBlock from '../../../components/CodeBlock';

export default function CustomBaseQueriesSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Custom Base Queries
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        GraphQL Integration
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create custom base queries for GraphQL APIs.
      </p>
      <CodeBlock
        code={`import { createApi } from '@reduxjs/toolkit/query/react';

// GraphQL base query
const graphqlBaseQuery = async ({ body, variables }, api, extraOptions) => {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': \`Bearer \${getState().auth.token}\`
    },
    body: JSON.stringify({
      query: body,
      variables
    })
  });
  
  const result = await response.json();
  
  if (result.errors) {
    return { error: { status: 'CUSTOM_ERROR', data: result.errors } };
  }
  
  return { data: result.data };
};

// GraphQL API
export const graphqlApi = createApi({
  reducerPath: 'graphql',
  baseQuery: graphqlBaseQuery,
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => ({
        body: \`
          query {
            users {
              id
              name
              email
            }
          }
        \`
      })
    }),
    getUser: builder.query({
      query: (id) => ({
        body: \`
          query GetUser($id: ID!) {
            user(id: $id) {
              id
              name
              email
            }
          }
        \`,
        variables: { id }
      })
    }),
    createUser: builder.mutation({
      query: (userData) => ({
        body: \`
          mutation CreateUser($input: UserInput!) {
            createUser(input: $input) {
              id
              name
              email
            }
          }
        \`,
        variables: { input: userData }
      })
    })
  })
});

// Usage
const { data } = useGetUsersQuery();
const { data: user } = useGetUserQuery(123);
const [createUser] = useCreateUserMutation();`}
        title="GraphQL Integration"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        WebSocket Connections
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Create base queries for WebSocket connections.
      </p>
      <CodeBlock
        code={`import { createApi } from '@reduxjs/toolkit/query/react';

// WebSocket base query
const wsBaseQuery = async ({ url, message }, api, extraOptions) => {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    
    ws.onopen = () => {
      ws.send(JSON.stringify(message));
    };
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      ws.close();
      resolve({ data });
    };
    
    ws.onerror = (error) => {
      ws.close();
      reject({ error: { status: 'WEBSOCKET_ERROR', data: error } });
    };
    
    ws.onclose = () => {
      // Handle close if needed
    };
  });
};

// WebSocket API
export const wsApi = createApi({
  reducerPath: 'ws',
  baseQuery: wsBaseQuery,
  endpoints: (builder) => ({
    getRealtimeData: builder.query({
      query: (channel) => ({
        url: 'ws://api.example.com',
        message: { type: 'subscribe', channel }
      })
    }),
    sendMessage: builder.mutation({
      query: (message) => ({
        url: 'ws://api.example.com',
        message
      })
    })
  })
});

// Persistent WebSocket connection
class WebSocketManager {
  constructor(url) {
    this.url = url;
    this.ws = null;
    this.listeners = new Map();
    this.reconnectAttempts = 0;
  }
  
  connect() {
    this.ws = new WebSocket(this.url);
    
    this.ws.onopen = () => {
      this.reconnectAttempts = 0;
      this.notifyListeners('open');
    };
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.notifyListeners('message', data);
    };
    
    this.ws.onerror = (error) => {
      this.notifyListeners('error', error);
    };
    
    this.ws.onclose = () => {
      this.reconnect();
    };
  }
  
  reconnect() {
    if (this.reconnectAttempts < 5) {
      this.reconnectAttempts++;
      setTimeout(() => this.connect(), 1000 * this.reconnectAttempts);
    }
  }
  
  subscribe(listener) {
    const id = Date.now();
    this.listeners.set(id, listener);
    return () => this.listeners.delete(id);
  }
  
  notifyListeners(event, data) {
    this.listeners.forEach(listener => listener(event, data));
  }
  
  send(message) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }
}`}
        title="WebSocket Connections"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Custom Serialization
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Customize how data is serialized and deserialized.
      </p>
      <CodeBlock
        code={`import { createApi } from '@reduxjs/toolkit/query/react';

// Custom serialization base query
const customSerializationBaseQuery = async (args, api, extraOptions) => {
  const { url, method = 'GET', body, serialize, deserialize } = args;
  
  // Serialize request body
  const serializedBody = serialize ? serialize(body) : JSON.stringify(body);
  
  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: serializedBody
  });
  
  const text = await response.text();
  
  // Deserialize response
  const data = deserialize ? deserialize(text) : JSON.parse(text);
  
  if (!response.ok) {
    return { error: { status: response.status, data } };
  }
  
  return { data };
};

// Custom serializers
const formDataSerializer = (data) => {
  const formData = new FormData();
  Object.keys(data).forEach(key => {
    formData.append(key, data[key]);
  });
  return formData;
};

const xmlSerializer = (data) => {
  // Convert to XML
  return \`<root>\${JSON.stringify(data)}</root>\`;
};

const xmlDeserializer = (text) => {
  // Parse XML
  const parser = new DOMParser();
  const xml = parser.parseFromString(text, 'text/xml');
  return JSON.parse(xml.querySelector('root').textContent);
};

// API with custom serialization
export const customApi = createApi({
  reducerPath: 'custom',
  baseQuery: customSerializationBaseQuery,
  endpoints: (builder) => ({
    uploadFile: builder.mutation({
      query: (file) => ({
        url: '/upload',
        method: 'POST',
        body: { file },
        serialize: formDataSerializer
      })
    }),
    sendXmlData: builder.mutation({
      query: (data) => ({
        url: '/xml',
        method: 'POST',
        body: data,
        serialize: xmlSerializer,
        deserialize: xmlDeserializer
      })
    })
  })
});`}
        title="Custom Serialization"
      />
    </section>
  );
}

