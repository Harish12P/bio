import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Welcome() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex items-center justify-center text-white"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: "url('/img-2.png')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center space-y-8">
        <h1 className="text-4xl sm:text-5xl font-bold">
          Welcome {user?.name || user?.email || 'Guest'}
        </h1>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-emerald-600 rounded hover:bg-emerald-700 transition"
          >
            Go to Dashboard
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="px-6 py-3 bg-indigo-600 rounded hover:bg-indigo-700 transition"
          >
            Edit Profile
          </button>
          <button
            onClick={() => navigate('/data-input')}
            className="px-6 py-3 bg-teal-600 rounded hover:bg-teal-700 transition"
          >
            Add Biometric Data
          </button>
          <button
            onClick={logout}
            className="px-6 py-3 bg-rose-600 rounded hover:bg-rose-700 transition"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
