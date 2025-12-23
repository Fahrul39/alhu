'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold hover:text-blue-200">
              Government Portal
            </Link>
            <div className="hidden md:flex space-x-4">
              <Link href="/services" className="hover:text-blue-200">
                Services
              </Link>
              {isAuthenticated && (
                <>
                  <Link href="/dashboard" className="hover:text-blue-200">
                    Dashboard
                  </Link>
                  <Link href="/applications" className="hover:text-blue-200">
                    My Applications
                  </Link>
                </>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm">Welcome, {user?.full_name}</span>
                <button
                  onClick={logout}
                  className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-blue-200"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
