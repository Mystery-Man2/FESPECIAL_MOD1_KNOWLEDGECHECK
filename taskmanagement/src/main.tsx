import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // You can add basic global styles here
import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter as Router } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext'; // Import your TaskProvider

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <Auth0Provider
      domain="YOUR_AUTH0_DOMAIN" // Replace with your Auth0 Domain
      clientId="YOUR_AUTH0_CLIENT_ID" // Replace with your Auth0 Client ID
      authorizationParams={{
        redirect_uri: window.location.origin,
        // If you have a backend API, you'd add audience and scope here:
        // audience: "YOUR_API_IDENTIFIER",
        // scope: "openid profile email read:tasks create:tasks update:tasks delete:tasks"
      }}
    >
      <Router>
        <TaskProvider> {/* Wrap the app with TaskProvider for global task state */}
          <App />
        </TaskProvider>
      </Router>
    </Auth0Provider>
  </React.StrictMode>
);