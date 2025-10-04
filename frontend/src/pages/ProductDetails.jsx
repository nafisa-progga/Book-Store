import React, { useState } from 'react';
import { ShoppingCart, Heart, Star, Minus, Plus, Share2 } from 'lucide-react';

// Placeholder for the custom hook that provides state and actions
const useStore = () => ({
  // Mock function to fetch specific book details based on a hypothetical ID
  getBookDetails: (id) => ({
    id: id,
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    price: 16.25,
    rating: 4.9,
    reviews: 1420,
    description: "Ryland Grace is the sole survivor on a desperate, last-chance mission to save Earth from a 'light-eating' microorganism. But when he wakes up, he can't remember who he is, or why he's there. He's floating millions of miles from home, with two dead crewmates for company and a mission he must complete: solve the planet-killing crisis, or humanity and Earth are doomed.",
    imageUrl: 'https://placehold.co/400x600/155e75/ffffff?text=Book+Cover',
    format: 'Hardcover',
    publisher: 'Ballantine Books',
    pages: 496,
    isbn: '978-0593135204',
    relatedBooks: [1, 2, 3], // Mock related IDs
  }),
  addToCart: (bookId, quantity) => console.log(`Added book ${bookId} x${quantity} to cart`),
  addToWishlist: (bookId) => console.log(`Added book ${bookId} to wishlist`),
  navigate: (page) => console.log(`Navigating to ${page}`),
});

/**
 * ProductDetails Page Component (src/pages/ProductDetails.jsx)
 * Assumes receiving a bookId, e.g., via route parameters or context.
 */
const ProductDetails = ({ bookId = 4 }) => { // Default to ID 4 for mock data display
  const { getBookDetails, addToCart, addToWishlist } = useStore();
  const book = getBookDetails(bookId);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!book) {
    return <div className="text-center py-20 text-xl font-semibold text-gray-600">Book Not Found.</div>;
  }

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  // Helper component for star rating
  const RatingStars = ({ rating }) => (
    <div className="flex items-center space-x-0.5 text-amber-500">
      {Array(5).fill(0).map((_, i) => (
        <Star 
          key={i} 
          className={`w-5 h-5 ${rating >= i + 1 ? 'fill-amber-500' : 'text-gray-300'}`} 
        />
      ))}
      <span className="ml-2 text-gray-700 font-semibold">{rating.toFixed(1)}</span>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-xl">
      
      {/* Product Header: Image and Primary Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Image */}
        <div className="flex justify-center items-start">
          <img 
            src={book.imageUrl} 
            alt={book.title} 
            className="w-full max-w-sm h-auto object-cover rounded-xl shadow-2xl transition-all duration-500 hover:scale-[1.02]" 
          />
        </div>
        
        {/* Right Column: Details and Actions */}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">{book.title}</h1>
          <h2 className="text-2xl font-medium text-indigo-600 mt-2">By {book.author}</h2>
          
          {/* Rating and Reviews */}
          <div className="flex items-center space-x-4 mt-4 pb-4 border-b border-gray-100">
            <RatingStars rating={book.rating} />
            <span className="text-sm text-gray-500">({book.reviews.toLocaleString()} reviews)</span>
            <button className="text-sm text-indigo-500 hover:text-indigo-700 flex items-center">
                <Share2 className="w-4 h-4 mr-1" /> Share
            </button>
          </div>

          {/* Pricing */}
          <div className="mt-6">
            <p className="text-5xl font-bold text-gray-900">${book.price.toFixed(2)}</p>
            <p className="text-sm text-green-600 mt-1 font-medium">In Stock and Ready to Ship</p>
          </div>

          {/* Quantity Selector */}
          <div className="mt-8 flex items-center space-x-4">
            <label className="text-lg font-semibold text-gray-700">Quantity:</label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <button 
                onClick={() => handleQuantityChange(-1)} 
                className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 transition active:scale-95"
                disabled={quantity <= 1}
              >
                <Minus className="w-5 h-5" />
              </button>
              <input 
                type="text" 
                value={quantity} 
                readOnly 
                className="w-12 text-center text-lg font-semibold border-x border-gray-300 focus:outline-none"
              />
              <button 
                onClick={() => handleQuantityChange(1)} 
                className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 transition active:scale-95"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => addToCart(book.id, quantity)}
              className="flex-1 flex items-center justify-center px-8 py-4 bg-indigo-600 text-white text-xl font-bold rounded-xl hover:bg-indigo-700 transition duration-300 shadow-xl active:scale-[0.98]"
            >
              <ShoppingCart className="w-6 h-6 mr-3" /> Add to Cart
            </button>
            <button 
              onClick={() => addToWishlist(book.id)}
              className="sm:w-16 flex items-center justify-center px-4 py-4 bg-red-50 text-red-600 text-xl font-bold rounded-xl hover:bg-red-100 transition duration-300 shadow-md active:scale-[0.98]"
              title="Add to Wishlist"
            >
              <Heart className="w-6 h-6" />
            </button>
          </div>

        </div>
      </div>

      {/* Product Tabs: Description, Details, Reviews */}
      <div className="mt-16 pt-10 border-t border-gray-200">
        
        {/* Tab Headers */}
        <div className="flex border-b border-gray-200">
          {['description', 'details', 'reviews'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-6 text-lg font-semibold capitalize transition duration-150 ${
                activeTab === tab 
                  ? 'border-b-4 border-indigo-600 text-indigo-700' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-6 p-4">
          {activeTab === 'description' && (
            <p className="text-gray-700 leading-relaxed text-lg">{book.description}</p>
          )}
          
          {activeTab === 'details' && (
            <div className="space-y-3">
              <p className="text-gray-700"><span className="font-semibold text-gray-900 w-24 inline-block">Format:</span> {book.format}</p>
              <p className="text-gray-700"><span className="font-semibold text-gray-900 w-24 inline-block">Publisher:</span> {book.publisher}</p>
              <p className="text-gray-700"><span className="font-semibold text-gray-900 w-24 inline-block">Pages:</span> {book.pages}</p>
              <p className="text-gray-700"><span className="font-semibold text-gray-900 w-24 inline-block">ISBN:</span> {book.isbn}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <p className="text-gray-700 text-lg">Reviews section coming soon! This is where user testimonials and ratings will appear.</p>
          )}
        </div>
      </div>
      
    </div>
  );
};

export default ProductDetails;
