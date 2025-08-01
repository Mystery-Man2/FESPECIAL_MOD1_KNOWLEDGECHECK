import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import type { UserProfile } from '../types/index';

const Profile: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div>Loading profile...</div>;
  }

  // Type assertion to treat `user` as `UserProfile | undefined`
  const typedUser = user as UserProfile | undefined;

  return (
    <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '5px' }}>
      <h1>User Profile</h1>
      {isAuthenticated && typedUser ? (
        <div>
          {typedUser.picture && (
            <img
              src={typedUser.picture}
              alt={typedUser.name || 'User Profile'}
              style={{ borderRadius: '50%', width: '100px', height: '100px', marginBottom: '15px' }}
            />
          )}
          <h2>{typedUser.name || 'N/A'}</h2>
          <p><strong>Email:</strong> {typedUser.email || 'N/A'}</p>
          <p><strong>Auth0 ID:</strong> {typedUser.sub || 'N/A'}</p>
          {/* You can display other user properties here if available */}
        </div>
      ) : (
        <p>Please log in to view your profile.</p>
      )}
    </div>
  );
};

export default Profile;