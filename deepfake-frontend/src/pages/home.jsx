import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navbar */}
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">Deepfake Detection</h1>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <span className="text-gray-300">Welcome, {currentUser.displayName || currentUser.email}</span>
                <Link
                  to="/profile"
                  className="text-blue-400 hover:text-blue-300 transition"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-blue-400 hover:text-blue-300 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Detect Deepfakes with AI
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Advanced AI-powered deepfake detection system to identify manipulated media and protect against misinformation.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-6 w-6 rounded-md bg-blue-500 text-white">
                    ✓
                  </div>
                </div>
                <p className="text-gray-300">Fast and accurate detection</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-6 w-6 rounded-md bg-blue-500 text-white">
                    ✓
                  </div>
                </div>
                <p className="text-gray-300">Support for video and image analysis</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-6 w-6 rounded-md bg-blue-500 text-white">
                    ✓
                  </div>
                </div>
                <p className="text-gray-300">Detailed reports and analysis</p>
              </div>
            </div>

            {!currentUser && (
              <div className="mt-8 space-x-4">
                <Link
                  to="/signup"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="inline-block bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>

          {/* Right Content - Feature Image */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center text-white">
              <svg
                className="w-24 h-24 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-xl font-semibold">AI Detection</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Why Choose Our Platform?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-700 p-6 rounded-lg">
              <div className="text-blue-400 text-3xl mb-4">⚡</div>
              <h4 className="text-xl font-semibold text-white mb-2">Lightning Fast</h4>
              <p className="text-gray-300">
                Get results in seconds with our optimized AI model
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-700 p-6 rounded-lg">
              <div className="text-blue-400 text-3xl mb-4">🔒</div>
              <h4 className="text-xl font-semibold text-white mb-2">Secure & Private</h4>
              <p className="text-gray-300">
                Your data is encrypted and never shared with third parties
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-700 p-6 rounded-lg">
              <div className="text-blue-400 text-3xl mb-4">📊</div>
              <h4 className="text-xl font-semibold text-white mb-2">Detailed Analytics</h4>
              <p className="text-gray-300">
                Get comprehensive reports with detailed analysis and confidence scores
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2025 Deepfake Detection AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
