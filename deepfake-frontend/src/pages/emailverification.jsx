import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function EmailVerification() {
  const { currentUser, sendVerificationEmail } = useAuth();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [canResend, setCanResend] = useState(true);
  const [countdown, setCountdown] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser?.emailVerified) {
      navigate("/profile");
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    let interval;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && !canResend) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [countdown, canResend]);

  async function handleResendEmail() {
    try {
      setError("");
      setMessage("");
      setLoading(true);
      await sendVerificationEmail();
      setMessage("Verification email sent! Check your inbox.");
      setCanResend(false);
      setCountdown(60);
    } catch (error) {
      setError(error.message || "Failed to send verification email");
    } finally {
      setLoading(false);
    }
  }

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 py-12 px-4">
      <div className="w-full max-w-md bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-white mb-2 text-center">
          Verify Your Email
        </h2>
        <p className="text-gray-400 text-center mb-6">
          We've sent a verification email to <span className="font-semibold">{currentUser?.email}</span>
        </p>

        {error && (
          <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-900 border border-green-700 text-green-100 px-4 py-3 rounded mb-4">
            {message}
          </div>
        )}

        <div className="bg-blue-900 border border-blue-700 text-blue-100 px-4 py-3 rounded mb-6">
          <p className="font-semibold mb-2">Next steps:</p>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Check your email inbox</li>
            <li>Click the verification link</li>
            <li>Refresh this page or log in again</li>
          </ol>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleRefresh}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
          >
            I've Verified My Email
          </button>

          <button
            onClick={handleResendEmail}
            disabled={loading || !canResend}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded transition duration-200"
          >
            {loading
              ? "Sending..."
              : !canResend
              ? `Resend in ${countdown}s`
              : "Resend Verification Email"}
          </button>
        </div>

        <div className="text-center mt-6 space-y-2">
          <p className="text-gray-400">
            Wrong email?{" "}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300">
              Sign up again
            </Link>
          </p>
          <p className="text-gray-400">
            <Link to="/login" className="text-blue-400 hover:text-blue-300">
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
