import { Link } from 'react-router-dom'
import { ShoppingCart, User, Menu, X, Search, Store } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const { itemCount, openCart } = useCart()

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Store className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold text-gray-900">MarketHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/browse"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Browse
            </Link>
            <Link
              to="/browse?category=fashion"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Fashion
            </Link>
            <Link
              to="/browse?category=electronics"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Electronics
            </Link>
            <Link
              to="/browse?category=home"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Home
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search (desktop) */}
            <Link
              to="/browse"
              className="hidden md:flex items-center text-gray-500 hover:text-indigo-600"
            >
              <Search className="h-5 w-5" />
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 text-gray-500 hover:text-indigo-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* User menu */}
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 text-gray-500 hover:text-indigo-600 transition-colors">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName}
                      className="h-8 w-8 rounded-full"
                    />
                  ) : (
                    <User className="h-6 w-6" />
                  )}
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/vendor/dashboard"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Vendor Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-500"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 space-y-3">
            <Link
              to="/browse"
              className="block text-gray-600 hover:text-indigo-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Browse All
            </Link>
            <Link
              to="/browse?category=fashion"
              className="block text-gray-600 hover:text-indigo-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Fashion
            </Link>
            <Link
              to="/browse?category=electronics"
              className="block text-gray-600 hover:text-indigo-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Electronics
            </Link>
            <Link
              to="/browse?category=home"
              className="block text-gray-600 hover:text-indigo-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home & Garden
            </Link>
            {!isAuthenticated && (
              <Link
                to="/login"
                className="block w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
