import React from 'react';

/**
 * Sidebar for Categories/Filters (LeftPanel.jsx)
 * This component is purely presentational and doesn't rely on global state 
 * for its categories in this mock implementation.
 */
const LeftPanel = () => {
  // Mock data for categories
  const categories = ["Sci-Fi", "Memoir", "Mystery", "Fantasy", "Thriller", "History", "Young Adult"];

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg border border-gray-100">
      
      {/* Categories Section */}
      <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Categories</h3>
      <ul className="space-y-2">
        {categories.map(cat => (
          <li 
            key={cat} 
            // In a real app, clicking this would trigger a filter function from context
            className="text-gray-600 hover:text-indigo-600 cursor-pointer transition duration-150 p-1 rounded-md hover:bg-indigo-50"
          >
            <span className="text-sm font-medium">{cat}</span>
          </li>
        ))}
      </ul>
      
      {/* Price Filter Section */}
      <h3 className="text-xl font-bold text-gray-800 mt-6 mb-4 border-b pb-2">Price Range</h3>
      <div className="space-y-2">
          <div className="flex justify-between text-sm font-semibold text-gray-600">
              <span>$0</span>
              <span>$50+</span>
          </div>
          {/* Simple slider mock */}
          <input 
              type="range" 
              className="w-full h-2 rounded-lg appearance-none bg-gray-200 accent-indigo-600 cursor-pointer" 
              min="0" 
              max="100" 
              defaultValue="50" 
              title="Price Range Slider"
          />
          <p className="text-xs text-gray-500 pt-1">Current max price: ~$25</p>
      </div>
    </div>
  );
};

export default LeftPanel;
