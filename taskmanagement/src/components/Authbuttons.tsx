import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';

const AuthButtons: React.FC = () => {
  const { loginWithRedirect, logout, isAuthenticated } = useAuth0();

  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      {!isAuthenticated ? (
        <button onClick={() => loginWithRedirect()}>Log In / Sign Up</button>
      ) : (
        <>
          <Link to="/profile">
            <button>Profile</button>
          </Link>
          <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
            Log Out
          </button>
        </>
      )}
    </div>
  );
};

export default AuthButtons;