import React from 'react'
import { Plus } from 'lucide-react';
import bgImage from "/Images/banner.png"
import Header from './Header'
import { Star } from "lucide-react";

const Services = () => {
  return (
    <div>
      <Header/>
      <div
      className="w-full aspect-[16/6] bg-cover bg-center flex items-center justify-start"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="p-6 md:p-10 rounded-lg max-w-lg text-[#004449]">
        {/* Heading */}
        <h1 className="text-2xl font-bold leading-snug mb-4">
          Make your rentals easy to manage with our services!
        </h1>

        {/* Paragraph */}
        <p className="text-sm md:text-base mb-6">
          Subscribe & streamline your rental experience with our hassle-free
          management services!
        </p>

        {/* Email Input & Button */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your mail ID"
            className="px-4 py-2 rounded-md text-black bg-white"
          />
          <button className="bg-teal-900 hover:bg-teal-800 text-white px-10 py-2 rounded-md">
            Subscribe
          </button>
        </div>
      </div>
    </div>
    <div className='px-10 py-5 flex justify-between'>
      <h1 className='text-[#004449] font-bold text-l'>Services</h1>
      <button className='flex gap-2 bg-[#004449] text-white text-xs py-2 px-3  rounded-xl'><Plus className='h-3 w-auto items-center justify-center'/> Add Services</button>
    </div>
    <div className='px-10 pb-10'>
      <div className="max-w-sm border border-gray-800 rounded-xl shadow-sm p-4 flex flex-col gap-4">
      {/* Top icon */}
      <div className="w-12 h-12 border border-green-200 flex items-center justify-center rounded-md">
        <img src="/path-to-your-icon.png" alt="icon" className="w-6 h-6" />
      </div>

      {/* Main content */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <img
            src="/path-to-your-avatar.jpg"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-gray-800">Breeze Design Studio</h3>
            <p className="text-gray-500 text-sm">
              Interior design consultation for stylish home makeovers.
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
          <Star size={16} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-medium text-gray-700">4.2</span>
        </div>
      </div>

      {/* Button */}
      <button className="self-end border border-teal-900 text-teal-900 px-4 py-1 rounded-md hover:bg-teal-900 hover:text-white transition">
        More details
      </button>
    </div>
    </div>
    </div>
  )
}

export default Services
