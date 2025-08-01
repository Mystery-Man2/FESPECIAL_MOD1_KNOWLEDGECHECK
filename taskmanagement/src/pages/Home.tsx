import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth0();

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to Task Manager!</h1>
      <p>Your simple solution for managing tasks efficiently.</p>
      {isAuthenticated ? (
        <Link to="/dashboard">
          <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>Go to Dashboard</button>
        </Link>
      ) : (
        <p>Please log in to start managing your tasks.</p>
      )}
    </div>
  );
};

export default Home;