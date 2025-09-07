import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <header className="w-full py-6 px-8 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-700">MiniCRM</div>
        <Link to="/login" className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition">Login</Link>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Supercharge Your Customer Relationships
        </h1>
        <p className="text-lg md:text-2xl text-gray-700 mb-8 max-w-2xl">
          MiniCRM helps you segment customers, deliver personalized campaigns, and gain intelligent insights—all in one modern, easy-to-use platform.
        </p>
        <Link to="/login" className="inline-block bg-indigo-600 text-white text-lg font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-indigo-700 transition mb-12">
          Get Started
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full">
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-4xl mb-2">🔍</span>
            <h3 className="font-bold text-xl mb-2">Smart Segmentation</h3>
            <p className="text-gray-600">Create dynamic audience segments with flexible rule logic and natural language prompts.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-4xl mb-2">📢</span>
            <h3 className="font-bold text-xl mb-2">Personalized Campaigns</h3>
            <p className="text-gray-600">Deliver targeted messages and track delivery stats with real-time analytics.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-4xl mb-2">🤖</span>
            <h3 className="font-bold text-xl mb-2">AI-Powered Insights</h3>
            <p className="text-gray-600">Leverage AI for message suggestions and rule generation to boost engagement.</p>
          </div>
        </div>
      </main>
      <footer className="w-full py-6 text-center text-gray-500 text-sm mt-8">
        &copy; {new Date().getFullYear()} MiniCRM. All rights reserved.
      </footer>
    </div>
  );
} 