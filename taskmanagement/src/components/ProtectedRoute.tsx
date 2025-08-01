import React from 'react';
import { withAuthenticationRequired } from '@auth0/auth0-react';
import type { RouteProps } from 'react-router-dom';

interface ProtectedRouteProps extends RouteProps {
  component: React.ComponentType<any>; // Use any if you don't need strict prop typing for the wrapped component
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ component, ...args }) => {
  const Component = withAuthenticationRequired(component, {
    // Show a message while the user is being redirected to the login page
    onRedirecting: () => (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Loading...</h2>
        <p>Redirecting to login page...</p>
      </div>
    ),
  });
  return <Component {...args} />;
};

export default ProtectedRoute;