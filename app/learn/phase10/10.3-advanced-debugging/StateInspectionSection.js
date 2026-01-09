import CodeBlock from '../../../components/CodeBlock';

export default function StateInspectionSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        State Inspection Techniques
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Advanced techniques for inspecting Redux state.
      </p>
      <CodeBlock
        code={`// 1. State inspector component
function StateInspector() {
  const state = useSelector(state => state);
  
  return (
    <div>
      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
}

// 2. Selective state inspection
function SelectiveInspector({ path }) {
  const value = useSelector(state => {
    return path.split('.').reduce((obj, key) => obj?.[key], state);
  });
  
  return <pre>{JSON.stringify(value, null, 2)}</pre>;
}

// 3. State diff inspector
function StateDiffInspector() {
  const [prevState, setPrevState] = useState(null);
  const currentState = useSelector(state => state);
  
  useEffect(() => {
    if (prevState) {
      const diff = getStateDiff(prevState, currentState);
      console.log('State diff:', diff);
    }
    setPrevState(currentState);
  }, [currentState, prevState]);
  
  return null;
}

function getStateDiff(prev, next) {
  const diff = {};
  
  Object.keys(next).forEach(key => {
    if (prev[key] !== next[key]) {
      if (typeof next[key] === 'object' && next[key] !== null) {
        diff[key] = getStateDiff(prev[key], next[key]);
      } else {
        diff[key] = { prev: prev[key], next: next[key] };
      }
    }
  });
  
  return diff;
}

// 4. State validator
function validateState(state) {
  const errors = [];
  
  if (!state.todos || !Array.isArray(state.todos)) {
    errors.push('todos must be an array');
  }
  
  if (state.user && !state.user.id) {
    errors.push('user must have an id');
  }
  
  return errors;
}

// 5. State snapshot comparison
function compareSnapshots(snapshot1, snapshot2) {
  const diff = {};
  
  Object.keys(snapshot2.state).forEach(key => {
    if (JSON.stringify(snapshot1.state[key]) !== JSON.stringify(snapshot2.state[key])) {
      diff[key] = {
        before: snapshot1.state[key],
        after: snapshot2.state[key]
      };
    }
  });
  
  return diff;
}

// 6. State size inspector
function StateSizeInspector() {
  const state = useSelector(state => state);
  const size = JSON.stringify(state).length;
  
  return (
    <div>
      State size: {(size / 1024).toFixed(2)} KB
      {size > 1000000 && <div>Warning: State is large!</div>}
    </div>
  );
}

// 7. Circular reference detection
function detectCircularReferences(state) {
  const seen = new WeakSet();
  
  function check(obj, path = '') {
    if (typeof obj !== 'object' || obj === null) {
      return [];
    }
    
    if (seen.has(obj)) {
      return [\`Circular reference at \${path}\`];
    }
    
    seen.add(obj);
    const errors = [];
    
    Object.keys(obj).forEach(key => {
      errors.push(...check(obj[key], \`\${path}.\${key}\`));
    });
    
    seen.delete(obj);
    return errors;
  }
  
  return check(state);
}`}
        title="State Inspection Techniques"
      />
    </section>
  );
}

