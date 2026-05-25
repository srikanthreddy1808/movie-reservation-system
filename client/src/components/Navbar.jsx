import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Film, User, LogOut, History, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
          <Film className="w-8 h-8" />
          <span>CineReserve</span>
        </Link>
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link to="/history" className="flex items-center gap-1 hover:text-primary transition-colors">
                <History className="w-5 h-5" />
                <span>My Bookings</span>
              </Link>
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Shield className="w-5 h-5" />
                  <span>Admin</span>
                </Link>
              )}
              <div className="flex items-center gap-2 border-l border-slate-700 pl-6">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
                  <User className="w-5 h-5 text-slate-300" />
                </div>
                <span className="text-sm font-medium">{user.email}</span>
                <button onClick={handleLogout} className="ml-4 p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="px-4 py-2 hover:text-primary transition-colors">Login</Link>
              <Link to="/signup" className="px-6 py-2 primary-gradient rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
