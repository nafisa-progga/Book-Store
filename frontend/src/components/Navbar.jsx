import React from 'react';
import { ShoppingCart, Heart, BookOpen, User } from 'lucide-react';
// FIX: Changed import path to ensure proper resolution in the current environment
import Search from './Search.jsx'; 

// Placeholder for the custom hook that provides state and navigation functions
// In your full application, this would be imported from src/services/BookStoreContext.jsx
const useStore = () => ({
  navigate: (page) => console.log(`Navigating to ${page}`), // Mock navigation
  getCartCount: 3, // Mock cart count
  wishlist: [1, 2], // Mock wishlist to get length
  setSearchQuery: (query) => console.log(`Setting global search query to: ${query}`),
});


/**
 * Global Navigation Bar
 */
const Navbar = () => {
  const { navigate, getCartCount, wishlist, setSearchQuery } = useStore();

  const navItemClass = "flex items-center text-gray-700 hover:text-indigo-600 transition duration-150 cursor-pointer p-2 rounded-lg";
  const counterClass = "ml-1.5 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full bg-indigo-500 text-white";

  // Function to pass to the Search component
  const handleSearch = (query) => {
    // 1. Update global search state
    setSearchQuery(query);
    // 2. Optionally navigate to the products page to show results
    navigate('Products'); 
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo/Home */}
          <div className="flex items-center flex-shrink-0">
            <div className="flex-shrink-0 cursor-pointer flex items-center" onClick={() => navigate('Home')}>
              <BookOpen className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-extrabold text-gray-900 tracking-tight">BookMart</span>
            </div>
          </div>

          {/* Search Bar (Middle - takes up most space on wider screens) */}
          <div className="hidden md:flex flex-1 justify-center mx-4 lg:mx-8 max-w-lg">
            <Search onSearch={handleSearch} />
          </div>

          {/* Nav Links and Icons (Right Side) */}
          <div className="flex items-center space-x-4">
            
            {/* Home Link (Desktop only) */}
            <a onClick={() => navigate('Home')} className={`hidden lg:flex ${navItemClass}`}>
              Home
            </a>
            
            {/* Dashboard Link */}
            <a onClick={() => navigate('Dashboard')} className={`hidden sm:flex ${navItemClass}`}>
              Dashboard
            </a>

            {/* User Icon */}
            <a onClick={() => navigate('Profile')} className={`${navItemClass} hidden sm:flex`}>
              <User className="h-6 w-6" />
              <span className="hidden lg:inline ml-1">Account</span>
            </a>

            {/* Wishlist Icon */}
            <a onClick={() => navigate('WishList')} className={navItemClass}>
              <Heart className="h-6 w-6" />
              <span className="hidden lg:inline ml-1">Wishlist</span>
              <span className={counterClass}>{wishlist.length}</span>
            </a>

            {/* Cart Icon (Highlighted) */}
            <a onClick={() => navigate('Cart')} className={`border-2 border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold rounded-xl ${navItemClass} active:scale-95`}>
              <ShoppingCart className="h-6 w-6" />
              <span className="hidden lg:inline ml-1">Cart</span>
              <span className={counterClass}>{getCartCount}</span>
            </a>
          </div>
        </div>
        
        {/* Search Bar (Mobile - centered under the main bar) */}
        <div className="md:hidden py-2">
            <Search onSearch={handleSearch} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
