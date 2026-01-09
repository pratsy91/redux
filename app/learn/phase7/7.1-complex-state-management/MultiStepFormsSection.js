import CodeBlock from '../../../components/CodeBlock';

export default function MultiStepFormsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Multi-step Forms
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage complex multi-step forms with Redux.
      </p>
      <CodeBlock
        code={`// Multi-step form slice
const multiStepFormSlice = createSlice({
  name: 'multiStepForm',
  initialState: {
    currentStep: 0,
    totalSteps: 3,
    formData: {
      personalInfo: {
        firstName: '',
        lastName: '',
        email: ''
      },
      address: {
        street: '',
        city: '',
        zipCode: ''
      },
      payment: {
        cardNumber: '',
        expiryDate: '',
        cvv: ''
      }
    },
    errors: {},
    isSubmitting: false
  },
  reducers: {
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    updateFormData: (state, action) => {
      const { step, field, value } = action.payload;
      state.formData[step][field] = value;
    },
    setStepErrors: (state, action) => {
      const { step, errors } = action.payload;
      state.errors[step] = errors;
    },
    nextStep: (state) => {
      if (state.currentStep < state.totalSteps - 1) {
        state.currentStep += 1;
      }
    },
    previousStep: (state) => {
      if (state.currentStep > 0) {
        state.currentStep -= 1;
      }
    },
    resetForm: (state) => {
      state.currentStep = 0;
      state.formData = {
        personalInfo: { firstName: '', lastName: '', email: '' },
        address: { street: '', city: '', zipCode: '' },
        payment: { cardNumber: '', expiryDate: '', cvv: '' }
      };
      state.errors = {};
    }
  }
});

// Component
function MultiStepForm() {
  const dispatch = useDispatch();
  const { currentStep, totalSteps, formData, errors } = useSelector(
    state => state.multiStepForm
  );
  
  const handleChange = (step, field) => (e) => {
    dispatch(updateFormData({ step, field, value: e.target.value }));
  };
  
  const handleNext = () => {
    // Validate current step
    const stepErrors = validateStep(currentStep, formData);
    if (Object.keys(stepErrors).length > 0) {
      dispatch(setStepErrors({ step: currentStep, errors: stepErrors }));
      return;
    }
    dispatch(nextStep());
  };
  
  const handlePrevious = () => {
    dispatch(previousStep());
  };
  
  const handleSubmit = async () => {
    dispatch(setSubmitting(true));
    try {
      await submitForm(formData);
      dispatch(resetForm());
    } catch (error) {
      // Handle error
    } finally {
      dispatch(setSubmitting(false));
    }
  };
  
  const steps = [
    <PersonalInfoStep key="personal" data={formData.personalInfo} onChange={handleChange} errors={errors.personalInfo} />,
    <AddressStep key="address" data={formData.address} onChange={handleChange} errors={errors.address} />,
    <PaymentStep key="payment" data={formData.payment} onChange={handleChange} errors={errors.payment} />
  ];
  
  return (
    <div>
      <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
      {steps[currentStep]}
      <div>
        {currentStep > 0 && (
          <button onClick={handlePrevious}>Previous</button>
        )}
        {currentStep < totalSteps - 1 ? (
          <button onClick={handleNext}>Next</button>
        ) : (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
}`}
        title="Multi-step Forms"
      />
    </section>
  );
}

