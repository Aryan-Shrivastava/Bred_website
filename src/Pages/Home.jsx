import React from 'react'
import Navbar from '../Components/Navbar'

const Home = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200">
      <Navbar/>
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-indigo-700 mb-6">Welcome to BRED</h1>
        <p className="text-lg text-gray-600">
          You've successfully navigated to the home page! This is where your main content will go.
        </p>
      </div>
    </div>
  )
}

export default Home
