'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { FiUser, FiLogOut, FiFilm } from 'react-icons/fi';
import { MdAdminPanelSettings } from 'react-icons/md';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="bg-secondary/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <FiFilm className="text-primary text-3xl" />
            <span className="text-2xl font-bold text-primary">MovieFlix</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="hover:text-primary transition duration-300"
            >
              Home
            </Link>
            <Link
              href="/movies"
              className="hover:text-primary transition duration-300"
            >
              Browse
            </Link>
            <Link
              href="/search"
              className="hover:text-primary transition duration-300"
            >
              Search
            </Link>
            {isAdmin() && (
              <Link
                href="/admin/dashboard"
                className="flex items-center space-x-1 hover:text-primary transition duration-300"
              >
                <MdAdminPanelSettings />
                <span>Admin</span>
              </Link>
            )}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FiUser className="text-gray-400" />
                  <span className="text-sm">{user.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition duration-300"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition duration-300"
                >
                  Login
                </Link>
                <Link href="/register" className="btn-primary">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
