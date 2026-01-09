import CodeBlock from '../../../components/CodeBlock';

export default function ThirdPartyAPIIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Third-party API Integration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate third-party APIs with Redux.
      </p>
      <CodeBlock
        code={`// Third-party API slice
const thirdPartySlice = createSlice({
  name: 'thirdParty',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setData: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    }
  }
});

// Google Maps integration
export const fetchLocationData = createAsyncThunk(
  'thirdParty/fetchLocation',
  async (address, { rejectWithValue }) => {
    try {
      const response = await fetch(
        \`https://maps.googleapis.com/maps/api/geocode/json?address=\${address}&key=API_KEY\`
      );
      const data = await response.json();
      return data.results[0];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Stripe integration
export const createPaymentIntent = createAsyncThunk(
  'thirdParty/createPaymentIntent',
  async (amount, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/stripe/create-intent', {
        method: 'POST',
        body: JSON.stringify({ amount })
      });
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Firebase integration
import { getDatabase, ref, get } from 'firebase/database';

export const fetchFirebaseData = createAsyncThunk(
  'thirdParty/fetchFirebase',
  async (path, { rejectWithValue }) => {
    try {
      const db = getDatabase();
      const snapshot = await get(ref(db, path));
      return snapshot.val();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// RTK Query with third-party API
const thirdPartyApi = createApi({
  reducerPath: 'thirdPartyApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.thirdparty.com'
  }),
  endpoints: (builder) => ({
    getThirdPartyData: builder.query({
      query: (id) => \`/data/\${id}\`,
      transformResponse: (response) => {
        // Transform third-party response format
        return {
          id: response.data.id,
          name: response.data.attributes.name
        };
      }
    })
  })
});

// Custom base query for third-party APIs
const customBaseQuery = async (args, api, extraOptions) => {
  const { url, method = 'GET', body, headers } = args;
  
  // Add authentication
  const token = api.getState().auth.token;
  const customHeaders = {
    ...headers,
    'Authorization': \`Bearer \${token}\`,
    'X-API-Key': process.env.REACT_APP_API_KEY
  };
  
  try {
    const response = await fetch(url, {
      method,
      body: body ? JSON.stringify(body) : undefined,
      headers: customHeaders
    });
    
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}\`);
    }
    
    return { data: await response.json() };
  } catch (error) {
    return { error: { status: 'FETCH_ERROR', error: error.message } };
  }
};`}
        title="Third-party API Integration"
      />
    </section>
  );
}

