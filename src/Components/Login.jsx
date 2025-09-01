import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true); // true: Sign In, false: Login

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-200">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md border border-indigo-100">
        <div className="flex flex-col items-center mb-6">
          <h2 className="text-3xl font-extrabold text-indigo-700 mb-2">
            {isSignIn ? 'Sign In' : 'Login'}
          </h2>
          <p className="text-gray-500 text-center">
            {isSignIn ? 'Create a new account to get started' : 'Sign in to continue to your account'}
          </p>
        </div>
        <form className="space-y-6">
          <div>
            <label className="block text-left text-gray-700 font-semibold mb-1" htmlFor="username">Username</label>
            <input id="username" type="text" placeholder="Enter your username" className="w-full px-4 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 transition duration-200" />
          </div>
          {!isSignIn && (
            <div>
              <label className="block text-left text-gray-700 font-semibold mb-1" htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="Enter your password" className="w-full px-4 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 transition duration-200" />
            </div>
          )}
          {isSignIn && (
            <>
              <div>
                <label className="block text-left text-gray-700 font-semibold mb-1" htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="Enter your email" className="w-full px-4 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 transition duration-200" />
              </div>
              <div>
                <label className="block text-left text-gray-700 font-semibold mb-1" htmlFor="signInPassword">Password</label>
                <input id="signInPassword" type="password" placeholder="Create a password" className="w-full px-4 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 transition duration-200" />
              </div>
            </>
          )}
          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-full font-bold text-lg shadow-lg hover:bg-indigo-700 transition-colors duration-300 transform hover:scale-105">
            {isSignIn ? 'Sign In' : 'Login'}
          </button>
        </form>
        {!isSignIn && (
          <div className="mt-6 text-center">
            <a href="#" className="text-indigo-600 hover:underline font-semibold">Forgot password?</a>
          </div>
        )}
        <div className="mt-4 text-center">
          {isSignIn ? (
            <button
              className="text-indigo-700 font-semibold hover:underline focus:outline-none cursor-pointer"
              onClick={() => setIsSignIn(false)}
            >
              Already signed in? Login instead
            </button>
          ) : (
            <button
              className="text-indigo-700 font-semibold hover:underline focus:outline-none cursor-pointer"
              onClick={() => setIsSignIn(true)}
            >
              New user? Sign In instead
            </button>
          )}
        </div>
        <div className="mt-4 text-center">
          <Link to='/home' className='inline-block text-indigo-600 font-semibold hover:underline'>FOR NOW CLICK HERE TO GO TO HOME</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
