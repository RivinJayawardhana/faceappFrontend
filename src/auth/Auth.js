import React, { useState } from 'react';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:8000';

const DEMO_MODE = true; // Set to true for demo without backend

export function Register({ navigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (DEMO_MODE) {
        await new Promise(resolve => setTimeout(resolve, 800));
        localStorage.setItem('demo_user_email', email);
        alert('✅ Demo Registration successful! Please login.');
        window.location.href = '/login';
      } else {
        await axios.post('/auth/register', { email, password });
        alert('Registered. Please login.');
        window.location.href = '/login';
      }
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
          <p className="text-gray-600">Join to create events and find your photos</p>
          {DEMO_MODE && (
            <div className="mt-3 bg-blue-50 border border-blue-200 rounded-md p-2">
              <p className="text-xs text-blue-800">🎭 Demo Mode: Use any email/password</p>
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email"
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-pink-500 focus:outline-none" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="you@example.com"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-pink-500 focus:outline-none" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
              required 
            />
          </div>
          <button 
            className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition-colors font-medium" 
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-pink-600 hover:text-pink-700 font-medium">
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (DEMO_MODE) {
        await new Promise(resolve => setTimeout(resolve, 800));
        const demoEmail = localStorage.getItem('demo_user_email');
        if (demoEmail && demoEmail !== email) {
          alert('⚠️ Email not found. Please register first or use the registered email.');
          setLoading(false);
          return;
        }
        // Create a demo JWT token (just a placeholder)
        localStorage.setItem('access_token', 'demo_jwt_token_' + email);
        localStorage.setItem('user_email', email);
        alert('✅ Demo Login successful! Redirecting to payment...');
        window.location.href = '/pay';
      } else {
        const resp = await axios.post('/auth/login', { email, password });
        const token = resp.data.access_token;
        localStorage.setItem('access_token', token);
        localStorage.setItem('user_email', email);
        alert('Login successful. Redirecting to payment...');
        window.location.href = '/pay';
      }
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Login to access your events</p>
          {DEMO_MODE && (
            <div className="mt-3 bg-blue-50 border border-blue-200 rounded-md p-2">
              <p className="text-xs text-blue-800">🎭 Demo Mode: Use registered email</p>
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email"
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="you@example.com"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
              required 
            />
          </div>
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium" 
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="/register" className="text-blue-600 hover:text-blue-700 font-medium">
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

const Auth = { Register, Login };

export default Auth;
