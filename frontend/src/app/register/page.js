'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    department: '',
    role: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/createEmployee`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      console.log(response);
      
      if (!response.ok) {
        throw Error('Failed to create employee');
      }

      const result = await response.json();
      console.log('Employee created:', result);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        title: '',
        department: '',
        role: ''
      });
      
      // Redirect to home page
      window.location.href = '/';
    } catch (err) {
      setError(err.message || 'An error occurred');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white flex">
      {/* Left Section - Background Image */}
      <div
        className="hidden lg:flex w-1/2 bg-cover bg-center relative items-end justify-start p-12"
        style={{
          backgroundImage: 'url(/register.jpg)',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-bold leading-tight max-w-lg">
            Empower your business with our employee creation!
          </h2>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold mb-2">Create a Employee</h1>
          <Link
            href="/"
            className="text-blue-500 hover:text-blue-400 text-sm mb-8 inline-flex items-center gap-2"
          >
            <span>←</span> Back to all Employee List
          </Link>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-900 border border-red-700 rounded-lg text-red-100 text-sm">
                {error}
              </div>
            )}
            {/* Employee Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Employee Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter You Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            {/* Employee Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Employee Email Id</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            {/* Employee Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Employee Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter Your Employee Title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            {/* Employee Department */}
            <div>
              <label className="block text-sm font-medium mb-2">Employee Department</label>
              <input
                type="text"
                name="department"
                placeholder="Enter Your Employee Department"
                value={formData.department}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            {/* Employee Role */}
            <div>
              <label className="block text-sm font-medium mb-2">Employee Role</label>
              <input
                type="text"
                name="role"
                placeholder="Enter Your Employee Role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 mt-8 cursor-pointer"
            >
              {isLoading ? 'Creating...' : 'Create Employee'} <span>→</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
