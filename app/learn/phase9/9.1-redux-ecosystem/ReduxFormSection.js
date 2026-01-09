import CodeBlock from '../../../components/CodeBlock';

export default function ReduxFormSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        redux-form / react-redux-form
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Manage form state in Redux with redux-form or react-redux-form.
      </p>
      <CodeBlock
        code={`// redux-form
// Installation: npm install redux-form

import { reduxForm, Field } from 'redux-form';

function ContactForm({ handleSubmit }) {
  return (
    <form onSubmit={handleSubmit}>
      <Field
        name="email"
        component="input"
        type="email"
        placeholder="Email"
      />
      <Field
        name="message"
        component="textarea"
        placeholder="Message"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

const ContactFormRedux = reduxForm({
  form: 'contact',
  validate: (values) => {
    const errors = {};
    if (!values.email) {
      errors.email = 'Required';
    }
    return errors;
  }
})(ContactForm);

// Connect to store
import { reducer as formReducer } from 'redux-form';

const store = configureStore({
  reducer: {
    form: formReducer,
    // other reducers
  }
});

// react-redux-form
// Installation: npm install react-redux-form

import { Control, Form } from 'react-redux-form';

function ContactForm() {
  return (
    <Form model="user" onSubmit={(val) => console.log(val)}>
      <Control.text
        model=".email"
        placeholder="Email"
      />
      <Control.textarea
        model=".message"
        placeholder="Message"
      />
      <button type="submit">Submit</button>
    </Form>
  );
}

// Connect to store
import { combineForms } from 'react-redux-form';

const store = configureStore({
  reducer: {
    forms: combineForms({
      user: { email: '', message: '' }
    })
  }
});

// Form state in Redux
// State structure:
{
  form: {
    contact: {
      values: {
        email: '',
        message: ''
      },
      errors: {},
      touched: {},
      submitting: false
    }
  }
}`}
        title="redux-form / react-redux-form"
      />
    </section>
  );
}

