import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// import { toast } from 'react-hot-toast'; // Uncomment if using toast notifications
// import { CheckIcon } from '@heroicons/react/24/outline'; // Replace with your own icon or remove

export default function Signup() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (response.ok) {
          const data = await response.json();
          if (data.id) {
            navigate('/dashboard');
            return;
          }
        }
      } catch (error) {
        // User not authenticated
      } finally {
        setIsChecking(false);
      }
    };
    checkAuth();
  }, [navigate]);

  const handleGoogleSignup = async () => {
    try {
      setIsLoading(true);
      window.location.href = '/api/auth/google';
    } catch (error) {
      // toast && toast.error('Failed to initiate Google signup');
      setIsLoading(false);
    }
  };

  const features = [
    '14-day free trial',
    'No credit card required',
    'Full access to all features',
    'Cancel anytime',
    'Premium support included'
  ];

  if (isChecking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Start Your Free Trial
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
            Sign in
          </Link>
        </p>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <div className="space-y-4">
              <button
                onClick={handleGoogleSignup}
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Signing up...' : 'Sign up with Google'}
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">What's included</span>
              </div>
            </div>
            <div className="space-y-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start">
                  <div className="flex-shrink-0">
                    {/* Replace with your own icon or remove */}
                    <span role="img" aria-label="check" className="h-5 w-5 text-green-500">✔️</span>
                  </div>
                  <p className="ml-3 text-sm text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
            <div className="text-sm text-center text-gray-500">
              By signing up, you agree to our{' '}
              <Link to="/terms" className="font-medium text-primary-600 hover:text-primary-500">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="font-medium text-primary-600 hover:text-primary-500">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 