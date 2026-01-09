import CodeBlock from '../../../components/CodeBlock';

export default function DomainDrivenDesignSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Domain-driven Design with Redux
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Organize Redux code using domain-driven design principles.
      </p>
      <CodeBlock
        code={`// Domain structure
src/
  domains/
    user/
      userSlice.js
      userSelectors.js
      userThunks.js
      userTypes.js
    order/
      orderSlice.js
      orderSelectors.js
      orderThunks.js
      orderTypes.js
    product/
      productSlice.js
      productSelectors.js
      productThunks.js
      productTypes.js

// Domain slice
// domains/user/userSlice.js
import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: null,
    users: []
  },
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    addUser: (state, action) => {
      state.users.push(action.payload);
    }
  }
});

// Domain selectors
// domains/user/userSelectors.js
import { createSelector } from '@reduxjs/toolkit';

const selectUserDomain = (state) => state.user;

export const selectCurrentUser = createSelector(
  [selectUserDomain],
  (user) => user.currentUser
);

// Domain services
// domains/user/userService.js
export const userService = {
  async fetchUser(id) {
    const response = await fetch(\`/api/users/\${id}\`);
    return await response.json();
  },
  
  async createUser(userData) {
    const response = await fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    return await response.json();
  }
};

// Domain thunks
// domains/user/userThunks.js
import { createAsyncThunk } from '@reduxjs/toolkit';
import { userService } from './userService';

export const fetchUser = createAsyncThunk(
  'user/fetch',
  async (id) => {
    return await userService.fetchUser(id);
  }
);

// Domain boundaries
// Each domain is self-contained
// Domains communicate through actions/events

// Cross-domain communication
// domains/order/orderSlice.js
import { fetchUser } from '../user/userThunks';

const orderSlice = createSlice({
  name: 'order',
  initialState: { orders: [] },
  reducers: { /* ... */ },
  extraReducers: (builder) => {
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      // React to user domain events
    });
  }
});`}
        title="Domain-driven Design with Redux"
      />
    </section>
  );
}

