import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // Check if user is authenticated and has paid
    const token = localStorage.getItem('access_token');
    const hasPaid = localStorage.getItem('payment_completed') === 'true';
    const email = localStorage.getItem('user_email');

    if (!token) {
      alert('Please login first');
      window.location.href = '/login';
      return;
    }

    if (!hasPaid) {
      alert('Please complete payment first');
      window.location.href = '/pay';
      return;
    }

    setUserEmail(email || 'Guest');
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    alert('Logged out successfully');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {userEmail}!</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Status Card */}
        <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-8 rounded-lg">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-semibold text-green-900">Payment Complete</p>
              <p className="text-sm text-green-700">You have full access to all features</p>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <a
            href="/create-event"
            className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-2 border-transparent hover:border-pink-500"
          >
            <div className="flex items-start">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Create New Event</h3>
                <p className="text-gray-600">Set up a new photo gallery for your event</p>
              </div>
            </div>
          </a>

          <a
            href="/event/demo-event-123"
            className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Search Photos</h3>
                <p className="text-gray-600">Try the demo event to see face matching in action</p>
              </div>
            </div>
          </a>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start Guide</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                1
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Create an Event</h4>
                <p className="text-gray-600 text-sm">Click "Create New Event", enter event details, and get a shareable link</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                2
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Upload Event Photos</h4>
                <p className="text-gray-600 text-sm">Upload all photos from your event - our AI will index faces automatically</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                3
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Share with Guests</h4>
                <p className="text-gray-600 text-sm">Send the event link to guests so they can find their photos by uploading a selfie</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                4
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Guests Upload Selfies</h4>
                <p className="text-gray-600 text-sm">Guests visit the event page, upload a selfie, and instantly see all their photos!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
