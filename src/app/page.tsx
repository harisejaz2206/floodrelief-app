"use client";

import React from 'react';
import Header from '@/components/Header';
import DonationForm from '@/components/DonationForm';
import SearchSection from '@/components/SearchSection';

export default function Home() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-6 px-4">
      <div className="max-w-lg mx-auto">
        <Header />
        <DonationForm />
        <SearchSection />
      </div>
    </div>
  );
}
