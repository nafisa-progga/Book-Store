import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, BookOpen, ChevronLeft, ChevronRight, Star } from 'lucide-react';

// Placeholder for the custom hook that provides product data and actions
// In your full application, this would be imported from src/context/BookStoreContext.jsx
const useStore = () => ({
  // Mock data for display
  featuredBooks: [
    { id: 1, title: 'The Silent Patient', author: 'Alex Michaelides', price: 12.99, rating: 4.5, imageUrl: 'https://placehold.co/150x220/334155/ffffff?text=Book+1' },
    { id: 2, title: 'Where the Crawdads Sing', author: 'Delia Owens', price: 14.50, rating: 4.8, imageUrl: 'https://placehold.co/150x220/475569/ffffff?text=Book+2' },
    { id: 3, title: 'The Midnight Library', author: 'Matt Haig', price: 9.99, rating: 4.3, imageUrl: 'https://placehold.co/150x220/64748b/ffffff?text=Book+3' },
    { id: 4, title: 'Project Hail Mary', author: 'Andy Weir', price: 16.25, rating: 4.9, imageUrl: 'https://placehold.co/150x220/94a3b8/ffffff?text=Book+4' },
    { id: 5, title: 'Circe', author: 'Madeline Miller', price: 13.50, rating: 4.6, imageUrl: 'https://placehold.co/150x220/cbd5e1/000000?text=Book+5' },
    // Repeat for banner effect
    { id: 6, title: 'The Silent Patient', author: 'Alex Michaelides', price: 12.99, rating: 4.5, imageUrl: 'https://placehold.co/150x220/334155/ffffff?text=Book+6' },
  ],
  trendingCategories: ['Fiction', 'Thriller', 'Science Fiction', 'Biography', 'Fantasy'],
  addToCart: (bookId) => console.log(`Added book ${bookId} to cart`),
  addToWishlist: (bookId) => console.log(`Added book ${bookId} to wishlist`),
  navigate: (page) => console.log(`Navigating to ${page}`),
});

// Helper component for displaying a single book card
const BookCard = ({ book, addToCart, addToWishlist, navigate }) => (
  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
    <div className="relative p-4">
      {/* Book Cover Image */}
      <img
        src={book.imageUrl}
        alt={book.title}
        className="w-full h-56 object-cover rounded-lg mb-4 transform group-hover:scale-[1.03] transition-transform duration-500"
      />

      {/* Book Info */}
      <h3 
        className="text-lg font-semibold text-gray-800 truncate hover:text-indigo-600"
        onClick={() => navigate('ProductDetails', book.id)}
      >
        {book.title}
      </h3>
      <p className="text-sm text-gray-500 truncate">{book.author}</p>
      
      {/* Rating and Price */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center text-sm font-medium text-amber-500">
          <Star className="w-4 h-4 fill-amber-500 mr-1" />
          {book.rating}
        </div>
        <p className="text-xl font-bold text-indigo-600">${book.price.toFixed(2)}</p>
      </div>
      
      {/* Action Buttons */}
      <div className="flex justify-between mt-4">
        <button 
          onClick={(e) => { e.stopPropagation(); addToCart(book.id); }}
          className="flex-1 flex items-center justify-center p-2 mr-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-150 text-sm font-medium shadow-md active:scale-95"
          title="Add to Cart"
        >
          <ShoppingCart className="w-5 h-5 mr-1" />
          Cart
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); addToWishlist(book.id); }}
          className="p-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-red-100 hover:text-red-500 transition duration-150 shadow-md active:scale-95"
          title="Add to Wishlist"
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
);

/**
 * Main Home Page Component (src/pages/Home.jsx)
 */
const Home = () => {
  const { featuredBooks, trendingCategories, addToCart, addToWishlist, navigate } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Simple automatic carousel (banner)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredBooks.slice(0, 3).length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredBooks.length]);

  // Main banner content
  const Banner = () => (
    <div className="relative w-full h-80 bg-cover bg-center rounded-2xl shadow-xl overflow-hidden mb-12" style={{ backgroundImage: "url('https://placehold.co/1200x400/1e293b/ffffff?text=New+Releases+Banner')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center p-8 sm:p-16">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
          Unlock Your Next Read.
        </h1>
        <p className="mt-2 text-xl text-indigo-200 font-medium">
          Discover thousands of titles across every genre.
        </p>
        <button 
          onClick={() => navigate('Products')}
          className="mt-6 w-48 px-6 py-3 bg-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-indigo-600 transition duration-300 active:scale-95"
        >
          Shop Now
        </button>
      </div>
    </div>
  );
  
  // Book carousel section
  const BookCarousel = ({ title, books }) => {
    const slideTo = (index) => {
      const maxIndex = books.length - 1;
      if (index < 0) setCurrentSlide(maxIndex);
      else if (index > maxIndex) setCurrentSlide(0);
      else setCurrentSlide(index);
    };

    return (
      <div className="my-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-indigo-100 pb-2">{title}</h2>
        
        <div className="relative">
          {/* Carousel container */}
          <div className="flex overflow-x-scroll snap-x snap-mandatory space-x-6 pb-4 scrollbar-hide">
            {books.map((book) => (
              <div key={book.id} className="min-w-[250px] sm:min-w-[300px] snap-center">
                <BookCard book={book} addToCart={addToCart} addToWishlist={addToWishlist} navigate={navigate} />
              </div>
            ))}
          </div>

          {/* Navigation Arrows - optional to add them, requires more complex logic for true horizontal scroll */}
          {/* <button className="absolute top-1/2 left-0 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"><ChevronLeft className="w-6 h-6" /></button>
          <button className="absolute top-1/2 right-0 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"><ChevronRight className="w-6 h-6" /></button> */}
        </div>
      </div>
    );
  };
  
  // Category section
  const Categories = () => (
    <div className="my-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-indigo-100 pb-2">Explore Genres</h2>
      <div className="flex flex-wrap gap-4">
        {trendingCategories.map((category, index) => (
          <button
            key={index}
            onClick={() => navigate('Products', { category })}
            className="px-6 py-3 bg-indigo-100 text-indigo-700 font-medium rounded-full hover:bg-indigo-200 transition duration-200 shadow-md active:scale-95"
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <Banner />
      <BookCarousel title="Bestsellers This Week" books={featuredBooks.slice(0, 4)} />
      <Categories />
      <BookCarousel title="Must-Read Fiction" books={featuredBooks.slice(2, 6)} />
    </div>
  );
};

export default Home;
