import React from 'react';
import { Trash2, ShoppingCart, BookOpen, Heart } from 'lucide-react';

// Placeholder for the custom hook that provides state and actions
const useStore = () => ({
  // Mock Wishlist Data
  wishlist: [
    { id: 1, title: 'The Silent Patient', author: 'Alex Michaelides', price: 12.99, imageUrl: 'https://placehold.co/100x150/334155/ffffff?text=Book+1' },
    { id: 2, title: 'Where the Crawdads Sing', author: 'Delia Owens', price: 14.50, imageUrl: 'https://placehold.co/100x150/475569/ffffff?text=Book+2' },
    { id: 3, title: 'The Midnight Library', author: 'Matt Haig', price: 9.99, imageUrl: 'https://placehold.co/100x150/64748b/ffffff?text=Book+3' },
  ],
  removeFromWishlist: (bookId) => console.log(`Removed book ${bookId} from wishlist`),
  addToCart: (bookId) => console.log(`Moved book ${bookId} to cart`),
  navigate: (page) => console.log(`Navigating to ${page}`),
});

// Helper component for displaying a single wishlist item
const WishlistItem = ({ item, removeFromWishlist, addToCart, navigate }) => {
  return (
    <div className="flex items-center bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
      
      {/* Book Image */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="w-16 h-24 sm:w-20 sm:h-32 object-cover rounded-md shadow-md cursor-pointer"
        onClick={() => navigate('ProductDetails', item.id)}
      />

      {/* Book Details */}
      <div className="flex-1 ml-4 sm:ml-6">
        <h3 
          className="text-lg sm:text-xl font-semibold text-gray-800 hover:text-indigo-600 transition cursor-pointer"
          onClick={() => navigate('ProductDetails', item.id)}
        >
          {item.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">By {item.author}</p>
        <p className="text-2xl font-bold text-indigo-600 mt-2">${item.price.toFixed(2)}</p>
      </div>

      {/* Actions */}
      <div className="flex flex-col space-y-3 ml-4 sm:ml-8">
        <button
          onClick={() => addToCart(item.id)}
          className="flex items-center justify-center p-2 sm:p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition duration-150 shadow-md active:scale-95 text-sm sm:text-base font-medium"
          title="Move to Cart"
        >
          <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={() => removeFromWishlist(item.id)}
          className="flex items-center justify-center p-2 sm:p-3 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition duration-150 shadow-md active:scale-95"
          title="Remove from Wishlist"
        >
          <Trash2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
};


/**
 * WishList Page Component (src/pages/WishList.jsx)
 */
const WishList = () => {
  const { wishlist, removeFromWishlist, addToCart, navigate } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 bg-white rounded-2xl shadow-xl">
        <Heart className="w-20 h-20 text-red-400 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Wishlist is Empty</h2>
        <p className="text-lg text-gray-500 mb-6">Start browsing to save your favorite books!</p>
        <button 
          onClick={() => navigate('Home')}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition duration-200 shadow-lg active:scale-95"
        >
          Discover Books
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-4xl font-extrabold text-gray-900 border-b-2 border-indigo-100 pb-4">
        Your Wishlist ({wishlist.length} Items)
      </h1>
      
      <div className="space-y-6">
        {wishlist.map(item => (
          <WishlistItem 
            key={item.id} 
            item={item} 
            removeFromWishlist={removeFromWishlist} 
            addToCart={addToCart} 
            navigate={navigate}
          />
        ))}
      </div>
    </div>
  );
};

export default WishList;
