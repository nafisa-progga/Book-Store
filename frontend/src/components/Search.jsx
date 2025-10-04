import React, { useState } from 'react';
import { SearchIcon } from 'lucide-react';

/**
 * Search Bar Component (Search.jsx)
 * This component handles its local input state and exposes a search term.
 * It is designed to be easily integrated into Navbar.
 */
const Search = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Function to handle form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== '') {
      // Passes the search term up to the parent component (Navbar/App)
      onSearch(searchTerm.trim()); 
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center w-full max-w-lg">
      <div className="relative flex items-center w-full bg-gray-100 rounded-lg overflow-hidden">
        
        {/* Search Input Field */}
        <input
          type="text"
          placeholder="Search books, authors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full py-2 px-4 text-gray-700 bg-transparent focus:outline-none placeholder-gray-500 text-sm"
        />
        
        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center bg-gray-200 text-gray-600 hover:bg-gray-300 h-full px-3 transition duration-150"
          aria-label="Search"
          disabled={!searchTerm.trim()}
        >
          <SearchIcon className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};

export default Search;
