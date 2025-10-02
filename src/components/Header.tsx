import React from 'react';

export default function Header() {
  return (
    <div className="text-center mb-6 sm:mb-8">
      <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full mb-3 sm:mb-4 shadow-lg">
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2 px-2">
        Flood Relief Chiniot
      </h1>
      <p className="text-sm sm:text-base text-gray-600 font-medium px-2">Donation Tracking System</p>
      <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto mt-3"></div>
    </div>
  );
}
