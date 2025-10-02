"use client";

import React from 'react';
import Header from '@/components/Header';
import DonationForm from '@/components/DonationForm';
import SearchSection from '@/components/SearchSection';

export default function Home() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-4 px-4 sm:py-6 sm:px-6 lg:py-8 lg:px-8">
      <div className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
        <Header />
        <DonationForm />
        <SearchSection />
      </div>
    </div>
  );
}
