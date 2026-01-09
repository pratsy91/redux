import CodeBlock from '../../../components/CodeBlock';

export default function FormLibrariesIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        Form Libraries Integration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate Redux with form libraries like Formik and React Hook Form.
      </p>
      <CodeBlock
        code={`// Formik integration
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';

function FormikReduxForm() {
  const dispatch = useDispatch();
  const initialValues = useSelector(state => state.form.values);
  
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => {
        dispatch(submitForm(values));
      }}
      validate={(values) => {
        const errors = {};
        if (!values.email) errors.email = 'Required';
        return errors;
      }}
    >
      {({ values, handleChange, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            value={values.email}
            onChange={(e) => {
              handleChange(e);
              dispatch(updateFormField({ field: 'email', value: e.target.value }));
            }}
          />
          <button type="submit">Submit</button>
        </form>
      )}
    </Formik>
  );
}

// React Hook Form integration
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

function ReactHookFormRedux() {
  const dispatch = useDispatch();
  const formData = useSelector(state => state.form.values);
  
  const { register, handleSubmit, watch } = useForm({
    defaultValues: formData
  });
  
  // Sync form changes to Redux
  const watchedValues = watch();
  useEffect(() => {
    dispatch(updateFormData(watchedValues));
  }, [watchedValues, dispatch]);
  
  const onSubmit = (data) => {
    dispatch(submitForm(data));
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      <button type="submit">Submit</button>
    </form>
  );
}

// Redux Form (legacy)
import { reduxForm, Field } from 'redux-form';

function ReduxFormComponent({ handleSubmit }) {
  return (
    <form onSubmit={handleSubmit}>
      <Field name="email" component="input" type="email" />
      <button type="submit">Submit</button>
    </form>
  );
}

const ConnectedForm = reduxForm({
  form: 'contact',
  validate: (values) => {
    const errors = {};
    if (!values.email) errors.email = 'Required';
    return errors;
  }
})(ReduxFormComponent);

// Custom form hook with Redux
function useReduxForm(formName) {
  const dispatch = useDispatch();
  const formState = useSelector(state => state.forms[formName]);
  
  const setFieldValue = (field, value) => {
    dispatch(updateFormField({ form: formName, field, value }));
  };
  
  const setFieldError = (field, error) => {
    dispatch(setFormError({ form: formName, field, error }));
  };
  
  const submit = (values) => {
    dispatch(submitForm({ form: formName, values }));
  };
  
  return {
    values: formState?.values || {},
    errors: formState?.errors || {},
    setFieldValue,
    setFieldError,
    submit
  };
}`}
        title="Form Libraries Integration"
      />
    </section>
  );
}

