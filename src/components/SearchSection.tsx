"use client";

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { DonationRecord } from '@/lib/types';
import { formatCnic, validateCnic, formatDate } from '@/lib/utils';
import { donationsApi } from '@/lib/api/donations';

export default function SearchSection() {
  const [searchCnic, setSearchCnic] = useState('');
  const [searchResults, setSearchResults] = useState<DonationRecord[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearchCnicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCnic(e.target.value);
    setSearchCnic(formatted);
  };

  const searchRecord = async () => {
    if (!validateCnic(searchCnic)) return;
    
    setIsSearching(true);
    const response = await donationsApi.searchRecord(searchCnic);
    setIsSearching(false);
    
    if (response.success) {
      if (response.data && response.data.length > 0) {
        setSearchResults(response.data);
        toast.success(`${response.data.length} record(s) found!`);
      } else {
        setSearchResults([]);
        toast.error("No records found for this CNIC");
      }
    } else {
      toast.error(response.error || 'Search failed');
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-white/20 p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center mb-4 sm:mb-6">
        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mr-2 sm:mr-3">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-gray-800">Quick Search</h3>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
        <div className="flex-1 relative group">
          <input
            type="text"
            placeholder="Search by CNIC..."
            maxLength={15}
            className="w-full px-3 py-3 sm:px-4 sm:py-4 text-base sm:text-lg border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300 placeholder:text-gray-400 text-gray-800"
            value={searchCnic}
            onChange={handleSearchCnicChange}
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-4">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        <button
          onClick={searchRecord}
          disabled={!validateCnic(searchCnic) || isSearching}
          className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg sm:rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center"
        >
          {isSearching ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Searching...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search
            </>
          )}
        </button>
      </div>
      
      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 lg:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg sm:rounded-xl shadow-md">
          <div className="flex items-center mb-2 sm:mb-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-2">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-blue-800">{searchResults.length} Record(s) Found</h4>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {searchResults.map((record, index) => (
              <div key={record.id} className="bg-white/60 rounded-md sm:rounded-lg p-2 sm:p-3 space-y-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-semibold text-blue-800">Record #{index + 1}</span>
                  <span className="text-xs text-blue-600">{formatDate(record.createdAt)}</span>
                </div>
                <div className="grid grid-cols-1 gap-1 text-xs">
                  <div className="flex justify-between py-1 border-b border-blue-100">
                    <span className="font-medium text-blue-700">CNIC:</span>
                    <span className="text-blue-600 font-mono">{record.cnic}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-blue-100">
                    <span className="font-medium text-blue-700">Name:</span>
                    <span className="text-blue-600 text-right flex-1 ml-2 truncate">{record.name || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-blue-100">
                    <span className="font-medium text-blue-700">Phone:</span>
                    <span className="text-blue-600 text-right flex-1 ml-2">{record.phone || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="font-medium text-blue-700">Donation:</span>
                    <span className="text-blue-600 text-right flex-1 ml-2">{record.donationType.join(", ")}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
