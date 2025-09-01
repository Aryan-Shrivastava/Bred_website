import React from 'react'
import { Link } from 'react-router-dom';
import { BookOpen, BarChart3, Download } from 'lucide-react';
const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <main className="container mx-auto px-6 py-8 text-center">
        <header className="mb-8">
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            Behavioural Research Experimental Design
          </h2>
          <p className="text-lg mt-20 md:text-3xl text-gray-600 max-w-5xl mx-auto">
            A modern learning experience combining in-depth theory, interactive data visualizations, and essential resources.
          </p>
        </header>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 mt-20 mb-8">
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <BookOpen className="h-12 w-12 mx-auto text-indigo-500 mb-4" />
            <h3 className="text-3xl font-semibold mb-2">Engaging Theory</h3>
            <p className="text-gray-600 text-xl">
              Explore comprehensive course materials presented in a clear, digestible format.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <BarChart3 className="h-12 w-12 mx-auto text-indigo-500 mb-4" />
            <h3 className="text-3xl font-semibold mb-2">Interactive Charts</h3>
            <p className="text-gray-600 text-xl">
              Visualize complex data with dynamic charts that bring concepts to life.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <Download className="h-12 w-12 mx-auto text-indigo-500 mb-4" />
            <h3 className="text-3xl font-semibold mb-2">Downloadable Files</h3>
            <p className="text-gray-600 text-xl">
              Access and download supplementary materials like PDFs, code samples, and more.
            </p>
          </div>
        </div>

        <div>
            <Link to="/login">
              <button className="mt-10 bg-indigo-600 text-white font-bold py-4 px-10 rounded-full border-none focus:outline-none hover:bg-indigo-700 transition-transform duration-300 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-110">
                Get Started
              </button>
            </Link>
        </div>
      </main>

  <footer className="w-full absolute bottom-0 left-0 text-center py-4 border-t bg-gray-50">
        <p className="text-gray-500">&copy; 2025 Course Platform. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default Landing;
