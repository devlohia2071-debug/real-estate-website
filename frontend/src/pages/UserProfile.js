import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

function UserProfile() {
  const { user } = useSelector(state => state.auth);
  if (!user) return <Navigate to="/login" />;
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-lg shadow p-8">
          <h1 className="text-3xl font-bold mb-6">My Profile</h1>
          <div className="space-y-4">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Account Type:</strong> {user.userType}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
