import React, { useState } from 'react';
import { CreditCard, Lock, ArrowLeft, CheckCircle } from 'lucide-react';

// Placeholder for the custom hook that provides state, cart data, and payment logic
const useStore = () => ({
  // Mock Cart Data for total calculation
  cart: [
    { price: 12.99, quantity: 2 },
    { price: 14.50, quantity: 1 },
    { price: 9.99, quantity: 3 },
  ],
  navigate: (page) => console.log(`Navigating to ${page}`),
});

// Mock Payment Service Hook
const usePaymentService = () => {
  const processPayment = (details, total) => {
    return new Promise((resolve) => {
      console.log(`Processing payment for $${total.toFixed(2)} with details:`, details);
      // Simulate API delay
      setTimeout(() => {
        // Mock success 90% of the time, failure 10%
        if (Math.random() < 0.9) {
          resolve({ success: true, transactionId: `TXN-${Date.now()}` });
        } else {
          resolve({ success: false, error: 'Payment gateway declined the transaction.' });
        }
      }, 1500);
    });
  };
  return { processPayment };
};


/**
 * Payment Page Component (src/pages/Payment.jsx)
 */
const Payment = () => {
  const { cart, navigate } = useStore();
  const { processPayment } = usePaymentService();

  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvc: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null); // null, 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Calculate Order Total
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0.00 : 5.99;
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Basic formatting for card number
    if (name === 'cardNumber') {
      const formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim();
      setPaymentDetails({ ...paymentDetails, [name]: formattedValue.slice(0, 19) });
    } 
    // Basic formatting for expiry date
    else if (name === 'expiryDate') {
      const formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(?=\d)/g, '$1/').trim();
      setPaymentDetails({ ...paymentDetails, [name]: formattedValue.slice(0, 5) });
    }
    else {
      setPaymentDetails({ ...paymentDetails, [name]: value });
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setPaymentStatus(null);
    setErrorMessage('');
    setIsLoading(true);

    // Basic Validation (Could be more robust)
    if (!paymentDetails.cardNumber || !paymentDetails.cardName || !paymentDetails.expiryDate || !paymentDetails.cvc) {
        setErrorMessage('Please fill in all payment details.');
        setIsLoading(false);
        return;
    }

    try {
      const result = await processPayment(paymentDetails, total);
      if (result.success) {
        setPaymentStatus('success');
        // In a real app, clear the cart and navigate to Order Confirmation page
        setTimeout(() => navigate('OrderConfirmation'), 2000); 
      } else {
        setPaymentStatus('error');
        setErrorMessage(result.error || 'Payment failed due to an unknown error.');
      }
    } catch (err) {
      setPaymentStatus('error');
      setErrorMessage('A communication error occurred with the payment gateway.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const InputField = ({ label, name, type = 'text', placeholder, icon: Icon, required = true, maxLength, pattern }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="mt-1 relative rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {Icon && <Icon className="h-5 w-5 text-gray-400" aria-hidden="true" />}
        </div>
        <input
          type={type}
          name={name}
          id={name}
          required={required}
          placeholder={placeholder}
          maxLength={maxLength}
          pattern={pattern}
          value={paymentDetails[name]}
          onChange={handleInputChange}
          className="block w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
        />
      </div>
    </div>
  );


  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 border-b-2 border-indigo-100 pb-4 mb-8">
        Secure Payment
      </h1>

      <div className="flex flex-col-reverse lg:flex-row gap-8">
        
        {/* Payment Form (Left Side) */}
        <div className="lg:w-3/5 bg-white p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <CreditCard className="w-6 h-6 mr-2 text-indigo-600" />
            Credit Card Details
          </h2>

          <form onSubmit={handlePayment} className="space-y-6">
            
            {/* Card Number */}
            <InputField
              label="Card Number"
              name="cardNumber"
              placeholder="XXXX XXXX XXXX XXXX"
              icon={CreditCard}
            />

            {/* Card Holder Name */}
            <InputField
              label="Card Holder Name"
              name="cardName"
              placeholder="John Doe"
              icon={Lock}
            />

            <div className="flex space-x-4">
              {/* Expiry Date */}
              <div className="w-1/2">
                <InputField
                  label="Expiration Date (MM/YY)"
                  name="expiryDate"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              
              {/* CVC */}
              <div className="w-1/2">
                <InputField
                  label="CVC"
                  name="cvc"
                  type="password"
                  placeholder="***"
                  maxLength={3}
                />
              </div>
            </div>

            {/* Status Messages */}
            {errorMessage && (
              <div className="p-3 bg-red-100 text-red-700 border border-red-300 rounded-lg text-center font-medium">
                {errorMessage}
              </div>
            )}

            {paymentStatus === 'success' && (
              <div className="p-3 bg-green-100 text-green-700 border border-green-300 rounded-lg text-center font-medium flex items-center justify-center">
                <CheckCircle className="w-5 h-5 mr-2" /> Payment Successful! Redirecting...
              </div>
            )}


            {/* Pay Button */}
            <button
              type="submit"
              disabled={isLoading || paymentStatus === 'success'}
              className={`w-full py-3 text-white font-semibold rounded-full transition duration-200 shadow-lg active:scale-95 text-lg flex items-center justify-center ${
                isLoading || paymentStatus === 'success'
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isLoading ? (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <Lock className="w-5 h-5 mr-2" />
              )}
              {paymentStatus === 'success' ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </button>

            <button
              type="button"
              onClick={() => navigate('Cart')}
              className="w-full mt-4 py-2 text-indigo-600 border border-indigo-200 bg-white rounded-full hover:bg-indigo-50 transition duration-200 font-semibold flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Return to Cart
            </button>
          </form>
        </div>

        {/* Order Summary (Right Side) */}
        <div className="lg:w-2/5">
          <div className="bg-gray-50 p-6 rounded-2xl shadow-xl sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">Order Total</h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium">{shipping === 0.00 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 mt-6 pt-4 flex justify-between items-center">
              <span className="text-2xl font-bold text-gray-900">Total Due</span>
              <span className="text-3xl font-extrabold text-indigo-600">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
      
    </div>
  );
};

export default Payment;
