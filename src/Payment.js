import React, { useState, useEffect } from 'react';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:8000';

const DEMO_MODE = true; // Set to true for demo without backend

export default function Payment() {
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('user_email');
    setUserEmail(email || 'guest');
  }, []);

  const handlePay = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('access_token');
      if (!token) {
        alert('Please login first');
        window.location.href = '/login';
        return;
      }

      if (DEMO_MODE) {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 1500));
        localStorage.setItem('payment_completed', 'true');
        alert('✅ Demo Payment successful! You can now create events and search photos.');
        window.location.href = '/dashboard';
      } else {
        const resp = await axios.post('/payments/create-checkout-session', {}, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const url = resp.data.checkout_url;
        if (url) {
          window.location.href = url; // redirect to Stripe Checkout
        } else {
          alert('Failed to create checkout session');
        }
      }
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.detail || 'Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">One-Time Payment</h2>
        <p className="text-gray-600 mb-6">Complete your payment to unlock full access to event creation and photo search features.</p>
        
        {DEMO_MODE && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-md p-3">
            <p className="text-sm text-blue-800">🎭 Demo Mode: Click "Pay Now" to simulate payment (no charge)</p>
          </div>
        )}

        <div className="mb-6 bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Account:</span>
            <span className="font-medium text-gray-900">{userEmail}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Amount:</span>
            <span className="font-bold text-2xl text-gray-900">$5.00</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">One-time payment • Lifetime access</p>
        </div>

        <button 
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium mb-4" 
          onClick={handlePay} 
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            'Pay Now - $5.00'
          )}
        </button>
        
        <div className="text-center">
          <a href="/" className="text-sm text-blue-600 hover:text-blue-700">← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
