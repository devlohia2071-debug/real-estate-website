import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import { FaHome, FaUser, FaSignOutAlt } from 'react-icons/fa';

function Header() {
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <FaHome /> Real Estate
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/properties" className="text-gray-700 hover:text-blue-600">Properties</Link>
            <Link to="/add-property" className="text-gray-700 hover:text-blue-600">Sell/Rent</Link>
          </nav>
          <div className="flex gap-4">
            {user ? (
              <>
                <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                  <FaUser /> {user.name}
                </Link>
                <button onClick={() => dispatch(logout())} className="flex items-center gap-2 text-red-600">
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">Login</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
