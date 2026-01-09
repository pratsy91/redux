import CodeBlock from '../../../components/CodeBlock';

export default function FormHandlingSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Form Handling
      </h2>
      
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Form State in Redux
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage form state in Redux for complex forms or when you need to persist form data.
      </p>
      <CodeBlock
        code={`// Form state slice
const formSlice = createSlice({
  name: 'form',
  initialState: {
    values: {
      name: '',
      email: '',
      message: ''
    },
    errors: {},
    touched: {},
    isSubmitting: false
  },
  reducers: {
    setFieldValue: (state, action) => {
      const { field, value } = action.payload;
      state.values[field] = value;
      // Clear error when user types
      delete state.errors[field];
    },
    setFieldError: (state, action) => {
      const { field, error } = action.payload;
      state.errors[field] = error;
    },
    setFieldTouched: (state, action) => {
      const { field } = action.payload;
      state.touched[field] = true;
    },
    resetForm: (state) => {
      state.values = { name: '', email: '', message: '' };
      state.errors = {};
      state.touched = {};
      state.isSubmitting = false;
    },
    setSubmitting: (state, action) => {
      state.isSubmitting = action.payload;
    }
  }
});

// Usage in component
function ContactForm() {
  const dispatch = useDispatch();
  const form = useSelector(state => state.form);
  
  const handleChange = (field) => (e) => {
    dispatch(setFieldValue({ field, value: e.target.value }));
  };
  
  const handleBlur = (field) => () => {
    dispatch(setFieldTouched({ field }));
    // Validate
    if (!form.values[field]) {
      dispatch(setFieldError({ field, error: 'Required' }));
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(setSubmitting(true));
    
    try {
      await submitForm(form.values);
      dispatch(resetForm());
    } catch (error) {
      // Handle error
    } finally {
      dispatch(setSubmitting(false));
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={form.values.name}
        onChange={handleChange('name')}
        onBlur={handleBlur('name')}
      />
      {form.touched.name && form.errors.name && (
        <div>{form.errors.name}</div>
      )}
      <button disabled={form.isSubmitting}>Submit</button>
    </form>
  );
}

// Alternative: Local state for simple forms
function SimpleForm() {
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addUser({ name }));
    setName(''); // Reset
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button>Submit</button>
    </form>
  );
}`}
        title="Form State in Redux"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Validation
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement form validation with Redux.
      </p>
      <CodeBlock
        code={`// Validation utilities
const validators = {
  required: (value) => {
    if (!value || value.trim().length === 0) {
      return 'This field is required';
    }
    return null;
  },
  email: (value) => {
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {
      return 'Invalid email address';
    }
    return null;
  },
  minLength: (min) => (value) => {
    if (value.length < min) {
      return \`Must be at least \${min} characters\`;
    }
    return null;
  }
};

// Validation middleware
const validateForm = (values, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const fieldRules = rules[field];
    const value = values[field];
    
    for (const rule of fieldRules) {
      const error = typeof rule === 'function' 
        ? rule(value) 
        : validators[rule](value);
      
      if (error) {
        errors[field] = error;
        break; // Stop at first error
      }
    }
  });
  
  return errors;
};

// Form slice with validation
const formSlice = createSlice({
  name: 'form',
  initialState: {
    values: { name: '', email: '' },
    errors: {},
    touched: {}
  },
  reducers: {
    setFieldValue: (state, action) => {
      const { field, value } = action.payload;
      state.values[field] = value;
      
      // Validate on change
      const rules = {
        name: ['required', validators.minLength(3)],
        email: ['required', 'email']
      };
      
      const errors = validateForm(state.values, rules);
      state.errors = errors;
    },
    validateForm: (state, action) => {
      const rules = action.payload;
      const errors = validateForm(state.values, rules);
      state.errors = errors;
    }
  }
});

// Usage
function Form() {
  const dispatch = useDispatch();
  const { values, errors, touched } = useSelector(state => state.form);
  
  const handleChange = (field) => (e) => {
    dispatch(setFieldValue({ field, value: e.target.value }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    dispatch(validateForm({
      name: ['required', validators.minLength(3)],
      email: ['required', 'email']
    }));
    
    // Check if form is valid
    const currentErrors = validateForm(values, {
      name: ['required', validators.minLength(3)],
      email: ['required', 'email']
    });
    
    if (Object.keys(currentErrors).length === 0) {
      // Submit form
    }
  };
  
  return <form onSubmit={handleSubmit}>{/* ... */}</form>;
}`}
        title="Validation"
      />

      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-3">
        Submission Patterns
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Handle form submission with Redux.
      </p>
      <CodeBlock
        code={`// Submission with async thunk
export const submitForm = createAsyncThunk(
  'form/submit',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(error);
      }
      
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Form slice with submission
const formSlice = createSlice({
  name: 'form',
  initialState: {
    values: {},
    errors: {},
    isSubmitting: false,
    submitError: null,
    submitSuccess: false
  },
  reducers: {
    setFieldValue: (state, action) => {
      state.values[action.payload.field] = action.payload.value;
    },
    resetForm: (state) => {
      state.values = {};
      state.errors = {};
      state.submitError = null;
      state.submitSuccess = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitForm.pending, (state) => {
        state.isSubmitting = true;
        state.submitError = null;
        state.submitSuccess = false;
      })
      .addCase(submitForm.fulfilled, (state) => {
        state.isSubmitting = false;
        state.submitSuccess = true;
        state.values = {}; // Clear form
      })
      .addCase(submitForm.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = action.payload;
        
        // Set field errors if provided
        if (action.payload.errors) {
          state.errors = action.payload.errors;
        }
      });
  }
});

// Component
function Form() {
  const dispatch = useDispatch();
  const { values, errors, isSubmitting, submitError, submitSuccess } = 
    useSelector(state => state.form);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitForm(values));
  };
  
  if (submitSuccess) {
    return <div>Form submitted successfully!</div>;
  }
  
  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      {submitError && <div>Error: {submitError}</div>}
      <button disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}

// Submission with RTK Query mutation
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    submitForm: builder.mutation({
      query: (formData) => ({
        url: '/submit',
        method: 'POST',
        body: formData
      })
    })
  })
});

function Form() {
  const [submitForm, { isLoading, error, isSuccess }] = useSubmitFormMutation();
  const [values, setValues] = useState({});
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitForm(values).unwrap();
      setValues({}); // Clear form
    } catch (err) {
      // Handle error
    }
  };
  
  return <form onSubmit={handleSubmit}>{/* ... */}</form>;
}`}
        title="Submission Patterns"
      />
    </section>
  );
}

