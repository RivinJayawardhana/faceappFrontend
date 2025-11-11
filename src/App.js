import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import axios from 'axios';
import { Register, Login } from './auth/Auth';
import Payment from './Payment';
import Landing from './Landing';
import Dashboard from './Dashboard';

// Configure axios base URL
axios.defaults.baseURL = 'http://localhost:8000';

// Mock data for testing without backend
const MOCK_EVENTS = {
  'demo-event-123': {
    event_id: 'demo-event-123',
    event_name: 'Sarah & John\'s Wedding',
    host_name: 'Sarah Johnson',
    created_at: '2024-01-15T10:00:00Z',
    photos: [
      {
        filename: 'wedding-photo-1.jpg',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
        uploaded_at: '2024-01-15T10:30:00Z',
        faces: ['face-1', 'face-2']
      },
      {
        filename: 'wedding-photo-2.jpg',
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=400&h=300&fit=crop',
        uploaded_at: '2024-01-15T10:35:00Z',
        faces: ['face-3', 'face-4']
      },
      {
        filename: 'wedding-photo-3.jpg',
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop',
        uploaded_at: '2024-01-15T10:40:00Z',
        faces: ['face-5', 'face-6']
      },
      {
        filename: 'wedding-photo-4.jpg',
        url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop',
        uploaded_at: '2024-01-15T10:45:00Z',
        faces: ['face-7', 'face-8']
      },
      {
        filename: 'wedding-photo-5.jpg',
        url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=300&fit=crop',
        uploaded_at: '2024-01-15T10:50:00Z',
        faces: ['face-9', 'face-10']
      },
      {
        filename: 'wedding-photo-6.jpg',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
        uploaded_at: '2024-01-15T10:55:00Z',
        faces: ['face-11', 'face-12']
      }
    ],
    total_photos: 6
  }
};

const MOCK_MATCHES = [
  {
    photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
    confidence: 95.2,
    face_id: 'face-1'
  },
  {
    photo_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=400&h=300&fit=crop',
    confidence: 87.8,
    face_id: 'face-3'
  },
  {
    photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop',
    confidence: 82.1,
    face_id: 'face-5'
  }
];

// Demo mode toggle
const DEMO_MODE = true; // Set to true for testing without backend

// Event Creation Component
function CreateEvent() {
  const [eventName, setEventName] = useState('');
  const [hostName, setHostName] = useState('');
  const [loading, setLoading] = useState(false);
  const [eventId, setEventId] = useState(null);
  const [shareableLink, setShareableLink] = useState('');

  // Check authentication on mount
  React.useEffect(() => {
    const token = localStorage.getItem('access_token');
    const hasPaid = localStorage.getItem('payment_completed') === 'true';

    if (!token) {
      alert('Please login first to create events');
      window.location.href = '/login';
      return;
    }

    if (!hasPaid) {
      alert('Please complete payment to create events');
      window.location.href = '/pay';
      return;
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (DEMO_MODE) {
        // Mock response for demo
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
        const mockEventId = 'demo-event-' + Math.random().toString(36).substr(2, 9);
        setEventId(mockEventId);
        setShareableLink(`${window.location.origin}/event/${mockEventId}`);
      } else {
        const response = await axios.post('/events', {
          event_name: eventName,
          host_name: hostName
        });

        setEventId(response.data.event_id);
        setShareableLink(`${window.location.origin}/event/${response.data.event_id}`);
      }
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Failed to create event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (eventId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Event Created!</h2>
            <p className="text-gray-600 mb-6">Your event "{eventName}" is ready for photo sharing.</p>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Share this link with your guests:</p>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={shareableLink}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                />
                <button
                  onClick={() => navigator.clipboard.writeText(shareableLink)}
                  className="px-3 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
                >
                  Copy
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={`/event/${eventId}/upload`}
                className="block w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 transition-colors"
              >
                Upload Event Photos
              </a>
              <a
                href={`/event/${eventId}`}
                className="block w-full bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors"
              >
                View Event Gallery
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="mb-4">
          <a href="/dashboard" className="text-sm text-blue-600 hover:text-blue-700">
            ← Back to Dashboard
          </a>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Event</h1>
          <p className="text-gray-600">Set up a photo sharing gallery for your special event</p>
          {DEMO_MODE && (
            <div className="mt-4">
              <a
                href="/event/demo-event-123"
                className="inline-block bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                🎭 Try Demo Event
              </a>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="eventName" className="block text-sm font-medium text-gray-700 mb-2">
              Event Name
            </label>
            <input
              type="text"
              id="eventName"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="e.g., Sarah & John's Wedding"
              required
            />
          </div>

          <div>
            <label htmlFor="hostName" className="block text-sm font-medium text-gray-700 mb-2">
              Host Name
            </label>
            <input
              type="text"
              id="hostName"
              value={hostName}
              onChange={(e) => setHostName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="e.g., Sarah Johnson"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Creating Event...' : 'Create Event'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Photo Upload Component
function UploadPhotos() {
  const { eventId } = useParams();
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);

    try {
      if (DEMO_MODE) {
        // Mock response for demo
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate upload delay
        
        // Generate mock uploaded photos
        const mockUploadedPhotos = files.map((file, index) => ({
          filename: `${eventId}/event-photos/${file.name}`,
          url: URL.createObjectURL(file),
          uploaded_at: new Date().toISOString(),
          faces: [`face-${index + 1}`, `face-${index + 2}`]
        }));

        setUploadedPhotos(mockUploadedPhotos);
        setFiles([]);
      } else {
        const formData = new FormData();
        
        files.forEach(file => {
          formData.append('files', file);
        });

        const response = await axios.post(`/events/${eventId}/upload-event-photos`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        setUploadedPhotos(response.data.uploaded_photos);
        setFiles([]);
      }
    } catch (error) {
      console.error('Error uploading photos:', error);
      alert('Failed to upload photos. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Upload Event Photos</h1>
          
          <div className="mb-8">
            <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-2">
              Select Photos to Upload
            </label>
            <input
              type="file"
              id="photos"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <p className="text-sm text-gray-500 mt-1">You can select multiple photos at once</p>
          </div>

          {files.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-2">Selected Files:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {files.map((file, index) => (
                  <div key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                    {file.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
            className="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {uploading ? 'Uploading Photos...' : `Upload ${files.length} Photo${files.length !== 1 ? 's' : ''}`}
          </button>

          {uploadedPhotos.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Uploaded Photos:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {uploadedPhotos.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo.url}
                      alt={`${eventId} — ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            <a
              href={`/event/${eventId}`}
              className="inline-block bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors"
            >
              View Event Gallery
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Guest Selfie Upload Component
function GuestUpload() {
  const { eventId } = useParams();
  const [selfie, setSelfie] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [matches, setMatches] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleSelfieChange = (e) => {
    setSelfie(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selfie) return;

    setUploading(true);

    try {
      if (DEMO_MODE) {
        // Mock response for demo
        await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate face matching delay
        
        // Use predefined mock matches
        setMatches(MOCK_MATCHES);
        setShowResults(true);
      } else {
        const formData = new FormData();
        formData.append('selfie', selfie);

        const response = await axios.post(`/events/${eventId}/find-faces`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        setMatches(response.data.matches);
        setShowResults(true);
      }
    } catch (error) {
      console.error('Error finding faces:', error);
      alert('Failed to find matching photos. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Find Your Photos</h1>
          
          <div className="text-center mb-8">
            <p className="text-gray-600 mb-4">Upload a selfie to find all photos of you from this event!</p>
            
            <div className="mb-6">
              <label htmlFor="selfie" className="block text-sm font-medium text-gray-700 mb-2">
                Upload Your Selfie
              </label>
              <input
                type="file"
                id="selfie"
                accept="image/*"
                onChange={handleSelfieChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {selfie && (
              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 mb-2">Selected Photo:</p>
                <img
                  src={URL.createObjectURL(selfie)}
                  alt="Selected selfie"
                  className="w-32 h-32 object-cover rounded-lg mx-auto"
                />
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={!selfie || uploading}
              className="bg-pink-600 text-white py-3 px-6 rounded-lg hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {uploading ? 'Finding Photos...' : 'Find My Photos'}
            </button>
          </div>

          {showResults && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Found {matches.length} Photo{matches.length !== 1 ? 's' : ''} of You!
              </h3>
              
              {matches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {matches.map((match, index) => (
                    <div key={index} className="relative">
                      <img
                        src={match.photo_url}
                        alt={`Match ${index + 1}`}
                        className="w-full h-64 object-cover rounded-lg"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 rounded-b-lg">
                        <p className="text-sm">Confidence: {match.confidence.toFixed(1)}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600">No matching photos found. Try uploading a clearer selfie!</p>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 text-center">
            <a
              href={`/event/${eventId}`}
              className="inline-block bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors"
            >
              View All Event Photos
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Event Gallery Component
function EventGallery() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchEvent = async () => {
      try {
        if (DEMO_MODE) {
          // Mock response for demo
          await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
          
          // Use predefined mock event or create a new one
          const mockEvent = MOCK_EVENTS[eventId] || {
            event_name: 'Demo Event',
            photos: MOCK_EVENTS['demo-event-123'].photos,
            total_photos: MOCK_EVENTS['demo-event-123'].photos.length
          };
          
          setEvent(mockEvent);
          setPhotos(mockEvent.photos);
        } else {
          const response = await axios.get(`/events/${eventId}/gallery`);
          setEvent(response.data);
          setPhotos(response.data.photos);
        }
      } catch (error) {
        console.error('Error fetching event:', error);
        alert('Event not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">{event?.event_name}</h1>
          <p className="text-gray-600 text-center mb-6">{event?.total_photos} photos in this gallery</p>
          
          <div className="flex justify-center space-x-4">
            <a
              href={`/event/${eventId}/upload`}
              className="bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors"
            >
              Upload More Photos
            </a>
            <a
              href={`/event/${eventId}/guest`}
              className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Find My Photos
            </a>
          </div>
        </div>

        {photos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photos.map((photo, index) => (
              <div key={index} className="relative group">
                <img
                  src={photo.url}
                  alt={`${event?.event_name ?? eventId} — ${index + 1}`}
                  className="w-full h-64 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No photos uploaded yet.</p>
            <a
              href={`/event/${eventId}/upload`}
              className="inline-block mt-4 bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors"
            >
              Upload First Photos
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

// Demo Mode Banner Component
function DemoBanner() {
  if (!DEMO_MODE) return null;
  
  const isLoggedIn = !!localStorage.getItem('access_token');
  const hasPaid = localStorage.getItem('payment_completed') === 'true';
  const userEmail = localStorage.getItem('user_email');
  
  return (
    <div className="bg-yellow-100 border-b-2 border-yellow-400 p-3">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-yellow-700 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-sm text-yellow-800">
              <strong>🎭 Demo Mode Active</strong> - No backend required. All data is stored in browser.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <span className="text-xs text-yellow-700 font-medium">
                  {userEmail} {hasPaid ? '✅ Paid' : '⏳ Payment pending'}
                </span>
                <a href="/dashboard" className="text-xs bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700">
                  Dashboard
                </a>
              </>
            ) : (
              <a href="/register" className="text-xs bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700">
                Get Started
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <div>
        <DemoBanner />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/pay" element={<Payment />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/event/:eventId" element={<EventGallery />} />
          <Route path="/event/:eventId/upload" element={<UploadPhotos />} />
          <Route path="/event/:eventId/guest" element={<GuestUpload />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
