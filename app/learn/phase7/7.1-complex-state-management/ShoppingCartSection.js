import CodeBlock from '../../../components/CodeBlock';

export default function ShoppingCartSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Shopping Cart
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement a shopping cart with Redux.
      </p>
      <CodeBlock
        code={`// Shopping cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    total: 0,
    discount: 0,
    shipping: 0
  },
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find(i => i.id === item.id);
      
      if (existingItem) {
        existingItem.quantity += item.quantity || 1;
      } else {
        state.items.push({ ...item, quantity: item.quantity || 1 });
      }
      
      cartSlice.caseReducers.calculateTotal(state);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      cartSlice.caseReducers.calculateTotal(state);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(i => i.id !== id);
        } else {
          item.quantity = quantity;
        }
      }
      cartSlice.caseReducers.calculateTotal(state);
    },
    applyDiscount: (state, action) => {
      state.discount = action.payload;
      cartSlice.caseReducers.calculateTotal(state);
    },
    setShipping: (state, action) => {
      state.shipping = action.payload;
      cartSlice.caseReducers.calculateTotal(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.discount = 0;
      state.shipping = 0;
    },
    calculateTotal: (state) => {
      const subtotal = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      state.total = subtotal - state.discount + state.shipping;
    }
  }
});

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.total;
export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((sum, item) => sum + item.quantity, 0)
);

// Component
function ShoppingCart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const itemCount = useSelector(selectCartItemCount);
  
  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };
  
  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };
  
  return (
    <div>
      <h2>Shopping Cart ({itemCount} items)</h2>
      {items.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={handleRemove}
          onUpdateQuantity={handleUpdateQuantity}
        />
      ))}
      <div>
        <div>Total: \${total.toFixed(2)}</div>
        <button>Checkout</button>
      </div>
    </div>
  );
}`}
        title="Shopping Cart"
      />
    </section>
  );
}

