import CodeBlock from '../../../components/CodeBlock';

export default function UILibraryIntegrationSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 mt-8">
        UI Library Integration
      </h2>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Integrate Redux with UI libraries like Material-UI, Ant Design, and Chakra UI.
      </p>
      <CodeBlock
        code={`// Material-UI integration
import { Button, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';

function MaterialUIRedux() {
  const dispatch = useDispatch();
  const value = useSelector(state => state.form.value);
  
  return (
    <div>
      <TextField
        value={value}
        onChange={(e) => dispatch(setValue(e.target.value))}
        label="Input"
      />
      <Button
        variant="contained"
        onClick={() => dispatch(submitForm())}
      >
        Submit
      </Button>
    </div>
  );
}

// Ant Design integration
import { Input, Button } from 'antd';
import { useDispatch, useSelector } from 'react-redux';

function AntDesignRedux() {
  const dispatch = useDispatch();
  const value = useSelector(state => state.form.value);
  
  return (
    <div>
      <Input
        value={value}
        onChange={(e) => dispatch(setValue(e.target.value))}
      />
      <Button
        type="primary"
        onClick={() => dispatch(submitForm())}
      >
        Submit
      </Button>
    </div>
  );
}

// Chakra UI integration
import { Input, Button } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';

function ChakraUIRedux() {
  const dispatch = useDispatch();
  const value = useSelector(state => state.form.value);
  
  return (
    <div>
      <Input
        value={value}
        onChange={(e) => dispatch(setValue(e.target.value))}
      />
      <Button
        colorScheme="blue"
        onClick={() => dispatch(submitForm())}
      >
        Submit
      </Button>
    </div>
  );
}

// Theme integration with Redux
const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: 'light',
    primaryColor: '#1976d2'
  },
  reducers: {
    setThemeMode: (state, action) => {
      state.mode = action.payload;
    },
    setPrimaryColor: (state, action) => {
      state.primaryColor = action.payload;
    }
  }
});

// Material-UI theme provider with Redux
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';

function ThemedApp() {
  const { mode, primaryColor } = useSelector(state => state.theme);
  
  const theme = createTheme({
    palette: {
      mode,
      primary: {
        main: primaryColor
      }
    }
  });
  
  return (
    <ThemeProvider theme={theme}>
      <AppContent />
    </ThemeProvider>
  );
}

// Notification integration
const notificationSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: []
  },
  reducers: {
    addNotification: (state, action) => {
      state.items.push({
        id: Date.now(),
        ...action.payload
      });
    },
    removeNotification: (state, action) => {
      state.items = state.items.filter(n => n.id !== action.payload);
    }
  }
});

// Notification component
function NotificationSystem() {
  const notifications = useSelector(state => state.notifications.items);
  const dispatch = useDispatch();
  
  return (
    <SnackbarProvider>
      {notifications.map(notification => (
        <Snackbar
          key={notification.id}
          open
          autoHideDuration={6000}
          onClose={() => dispatch(removeNotification(notification.id))}
        >
          <Alert severity={notification.severity}>
            {notification.message}
          </Alert>
        </Snackbar>
      ))}
    </SnackbarProvider>
  );
}`}
        title="UI Library Integration"
      />
    </section>
  );
}

