import React, { useMemo } from 'react';
import { Trash2, Plus, Minus, X, ShoppingCart } from 'lucide-react';

// Placeholder for the custom hook that provides state and actions
const useStore = () => ({
  // Mock Cart Data
  cart: [
    { id: 1, title: 'The Silent Patient', author: 'Alex Michaelides', price: 12.99, quantity: 2, imageUrl: 'https://placehold.co/100x150/334155/ffffff?text=Book+1' },
    { id: 2, title: 'Where the Crawdads Sing', author: 'Delia Owens', price: 14.50, quantity: 1, imageUrl: 'https://placehold.co/100x150/475569/ffffff?text=Book+2' },
    { id: 3, title: 'The Midnight Library', author: 'Matt Haig', price: 9.99, quantity: 3, imageUrl: 'https://placehold.co/100x150/64748b/ffffff?text=Book+3' },
  ],
  removeFromCart: (bookId) => console.log(`Removed book ${bookId} from cart`),
  updateQuantity: (bookId, newQuantity) => console.log(`Updated book ${bookId} quantity to ${newQuantity}`),
  navigate: (page) => console.log(`Navigating to ${page}`),
});

// Helper component for displaying a single cart item
const CartItem = ({ item, updateQuantity, removeFromCart }) => {
  return (
    <div className="flex items-center bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-100">
      
      {/* Image */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="w-16 h-24 sm:w-20 sm:h-32 object-cover rounded-md shadow-md flex-shrink-0"
      />

      {/* Details */}
      <div className="flex-1 ml-4 sm:ml-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{item.title}</h3>
        <p className="text-sm text-gray-500 mt-1">By {item.author}</p>
        <p className="text-xl font-bold text-indigo-600 mt-2">${item.price.toFixed(2)}</p>
      </div>

      {/* Quantity Control */}
      <div className="flex items-center space-x-2 border border-gray-300 rounded-full p-1 mx-4">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
          className="p-1 text-gray-600 hover:bg-gray-100 rounded-full disabled:opacity-50 transition"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="font-semibold text-lg w-6 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="p-1 text-gray-600 hover:bg-gray-100 rounded-full transition"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Item Subtotal & Remove Button */}
      <div className="flex flex-col items-end space-y-2 ml-4">
        <div className="text-xl font-bold text-gray-800">
            ${(item.price * item.quantity).toFixed(2)}
        </div>
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition duration-150 active:scale-95"
          title="Remove Item"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};


/**
 * Shopping Cart Page Component (src/pages/Cart.jsx)
 */
const Cart = () => {
  const { cart, updateQuantity, removeFromCart, navigate } = useStore();

  // Calculate Subtotal and Total (Mocking tax/shipping for simplicity)
  const subtotal = useMemo(() => 
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0), 
    [cart]
  );
  const shipping = subtotal > 50 ? 0.00 : 5.99; // Free shipping over $50
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const total = subtotal + shipping + tax;


  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 bg-white rounded-2xl shadow-xl">
        <ShoppingCart className="w-20 h-20 text-indigo-400 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-lg text-gray-500 mb-6">Add some books to continue your purchase.</p>
        <button 
          onClick={() => navigate('Home')}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition duration-200 shadow-lg active:scale-95"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 border-b-2 border-indigo-100 pb-4 mb-8">
        Your Shopping Cart ({cart.length} Items)
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="lg:w-3/5 space-y-6">
          {cart.map(item => (
            <CartItem 
              key={item.id} 
              item={item} 
              updateQuantity={updateQuantity} 
              removeFromCart={removeFromCart}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-2/5">
          <div className="bg-gray-50 p-6 rounded-2xl shadow-xl sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">Order Summary</h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} items)</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Estimate</span>
                <span className="font-medium">{shipping === 0.00 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax Estimate (8%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 mt-6 pt-4 flex justify-between items-center">
              <span className="text-2xl font-bold text-gray-900">Order Total</span>
              <span className="text-3xl font-extrabold text-indigo-600">${total.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate('Checkout')}
              className="w-full mt-8 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition duration-200 shadow-lg active:scale-95 text-lg"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={() => navigate('Home')}
              className="w-full mt-4 py-2 text-indigo-600 border border-indigo-200 bg-white rounded-full hover:bg-indigo-50 transition duration-200 font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
