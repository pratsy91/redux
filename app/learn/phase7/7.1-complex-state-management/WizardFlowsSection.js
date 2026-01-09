import CodeBlock from '../../../components/CodeBlock';

export default function WizardFlowsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Wizard Flows
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Implement wizard flows with conditional navigation and state management.
      </p>
      <CodeBlock
        code={`// Wizard flow slice
const wizardSlice = createSlice({
  name: 'wizard',
  initialState: {
    currentStep: 'intro',
    steps: ['intro', 'details', 'confirmation'],
    data: {},
    visitedSteps: ['intro'],
    canProceed: false
  },
  reducers: {
    setStep: (state, action) => {
      const step = action.payload;
      if (state.steps.includes(step)) {
        state.currentStep = step;
        if (!state.visitedSteps.includes(step)) {
          state.visitedSteps.push(step);
        }
      }
    },
    updateWizardData: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
    setCanProceed: (state, action) => {
      state.canProceed = action.payload;
    },
    resetWizard: (state) => {
      state.currentStep = 'intro';
      state.data = {};
      state.visitedSteps = ['intro'];
      state.canProceed = false;
    }
  }
});

// Conditional step navigation
function Wizard() {
  const dispatch = useDispatch();
  const { currentStep, data, canProceed } = useSelector(state => state.wizard);
  
  const handleNext = () => {
    // Determine next step based on data
    let nextStep;
    
    if (currentStep === 'intro') {
      nextStep = 'details';
    } else if (currentStep === 'details') {
      // Conditional navigation
      if (data.planType === 'premium') {
        nextStep = 'premium-features';
      } else {
        nextStep = 'confirmation';
      }
    } else {
      nextStep = 'confirmation';
    }
    
    dispatch(setStep(nextStep));
  };
  
  const handleBack = () => {
    const stepIndex = wizard.steps.indexOf(currentStep);
    if (stepIndex > 0) {
      dispatch(setStep(wizard.steps[stepIndex - 1]));
    }
  };
  
  return (
    <div>
      <StepIndicator currentStep={currentStep} />
      {currentStep === 'intro' && <IntroStep />}
      {currentStep === 'details' && <DetailsStep />}
      {currentStep === 'premium-features' && <PremiumFeaturesStep />}
      {currentStep === 'confirmation' && <ConfirmationStep />}
      <div>
        <button onClick={handleBack} disabled={currentStep === 'intro'}>
          Back
        </button>
        <button onClick={handleNext} disabled={!canProceed}>
          Next
        </button>
      </div>
    </div>
  );
}`}
        title="Wizard Flows"
      />
    </section>
  );
}

