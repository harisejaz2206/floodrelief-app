"use client";

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { DonationType, DonationFormData } from '@/lib/types';
import { formatCnic, validateCnic } from '@/lib/utils';
import { donationsApi } from '@/lib/api/donations';

interface DonationFormProps {}

export default function DonationForm({}: DonationFormProps) {
  const [formData, setFormData] = useState<DonationFormData>({
    cnic: '',
    name: '',
    phone: '',
    donationType: []
  });
  const [existingRecords, setExistingRecords] = useState<any[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const donationTypes: Array<{ type: DonationType; icon: string; color: string }> = [
    { type: "Cash", icon: "💰", color: "from-green-500 to-emerald-500" },
    { type: "Food", icon: "🍽️", color: "from-orange-500 to-red-500" },
    { type: "Clothes", icon: "👕", color: "from-blue-500 to-indigo-500" },
    { type: "Medicine", icon: "💊", color: "from-purple-500 to-pink-500" },
    { type: "Other", icon: "📦", color: "from-gray-500 to-slate-500" }
  ];

  const handleCnicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCnic(e.target.value);
    setFormData(prev => ({ ...prev, cnic: formatted }));
    setExistingRecords([]);
  };

  const checkExistingRecord = async () => {
    if (!validateCnic(formData.cnic)) return;
    
    setIsChecking(true);
    const response = await donationsApi.checkExistingRecord(formData.cnic);
    setIsChecking(false);

    if (response.success) {
      setExistingRecords(response.data || []);
      if (response.data && response.data.length > 0) {
        toast.success(`${response.data.length} existing record(s) found!`);
      } else {
        toast.success('No existing records found. You can proceed with donation.');
      }
    } else {
      toast.error(response.error || 'Failed to check CNIC');
    }
  };

  const handleDonationTypeChange = (type: DonationType) => {
    setFormData(prev => ({
      ...prev,
      donationType: prev.donationType.includes(type)
        ? prev.donationType.filter(t => t !== type)
        : [...prev.donationType, type]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.donationType.length === 0) return;

    setIsSubmitting(true);
    
    // Always create new donation record (even if duplicate exists)
    const response = await donationsApi.createDonation(formData);
    
    setIsSubmitting(false);
    
    if (response.success) {
      // Reset form
      setFormData({
        cnic: '',
        name: '',
        phone: '',
        donationType: []
      });
      setExistingRecords([]);
      toast.success('Donation recorded successfully!');
    } else {
      toast.error(response.error || 'Failed to record donation');
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-white/20 p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6 transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center mb-4 sm:mb-6">
        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-2 sm:mr-3">
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">Record New Donation</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        {/* CNIC Input */}
        <div className="group">
          <label htmlFor="cnic" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V4a2 2 0 114 0v2m-4 0a2 2 0 104 0m-4 0v2m0 0h4" />
            </svg>
            CNIC Number *
          </label>
          <div className="relative">
            <input
              id="cnic"
              type="text"
              required
              maxLength={15}
              className="w-full px-3 py-3 sm:px-4 sm:py-4 text-base sm:text-lg border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300 placeholder:text-gray-400 text-gray-800"
              placeholder="12345-1234567-1"
              value={formData.cnic}
              onChange={handleCnicChange}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m0 0a2 2 0 012 2m-2-2a2 2 0 00-2 2m2-2V5a2 2 0 00-2-2m0 0V3" />
              </svg>
            </div>
          </div>
          {validateCnic(formData.cnic) && !existingRecords.length && (
            <button
              type="button"
              onClick={checkExistingRecord}
              disabled={isChecking}
              className="mt-4 w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center"
            >
              {isChecking ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Checking...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Check CNIC
                </>
              )}
            </button>
          )}
        </div>

        {/* Existing Records Warning */}
        {existingRecords.length > 0 && (
          <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              </div>
              <div className="ml-2 sm:ml-3 flex-1">
                <h3 className="text-sm sm:text-base font-bold text-red-800 mb-2 sm:mb-3 flex items-center">
                  {existingRecords.length} Existing Record(s) Found!
                </h3>
                <p className="text-xs sm:text-sm text-red-700 mb-3">
                  {existingRecords.length} record(s) already exist for this CNIC. You can still add a new donation record below.
                </p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {existingRecords.map((record, index) => (
                    <div key={record.id} className="bg-white/60 rounded-md sm:rounded-lg p-2 sm:p-3 space-y-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-red-800">Record #{index + 1}</span>
                        <span className="text-xs text-red-600">{new Date(record.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1 text-xs">
                        <div className="flex justify-between py-1 border-b border-red-100">
                          <span className="font-medium text-red-700">Name:</span>
                          <span className="text-red-600 text-right flex-1 ml-2 truncate">{record.name || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-red-100">
                          <span className="font-medium text-red-700">Phone:</span>
                          <span className="text-red-600 text-right flex-1 ml-2">{record.phone || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="font-medium text-red-700">Donation:</span>
                          <span className="text-red-600 text-right flex-1 ml-2">{record.donationType.join(", ")}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Name Input */}
        <div className="group">
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Full Name (Optional)
          </label>
          <div className="relative">
            <input
              id="name"
              type="text"
              className="w-full px-3 py-3 sm:px-4 sm:py-4 text-base sm:text-lg border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500 placeholder:text-gray-400 text-gray-800"
              placeholder="Enter full name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Phone Input */}
        <div className="group">
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Phone Number (Optional)
          </label>
          <div className="relative">
            <input
              id="phone"
              type="tel"
              className="w-full px-3 py-3 sm:px-4 sm:py-4 text-base sm:text-lg border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500 placeholder:text-gray-400 text-gray-800"
              placeholder="03001234567"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Donation Type Checkboxes */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-3 sm:mb-4 flex items-center">
            <svg className="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Donation Type *
          </label>
          <div className="grid grid-cols-1 gap-2 sm:gap-3">
            {donationTypes.map(({ type, icon, color }) => (
              <label 
                key={type} 
                className={`flex items-center p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                  formData.donationType.includes(type) 
                    ? `bg-gradient-to-r ${color} text-white border-transparent shadow-lg transform scale-[1.02]` 
                    : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center flex-1">
                  <span className="text-xl sm:text-2xl mr-2 sm:mr-3">{icon}</span>
                  <div className="flex-1">
                    <span className={`text-base sm:text-lg font-semibold ${formData.donationType.includes(type) ? 'text-white' : 'text-gray-700'}`}>
                      {type}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded opacity-0"
                    checked={formData.donationType.includes(type)}
                    onChange={() => handleDonationTypeChange(type)}
                  />
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    formData.donationType.includes(type) 
                      ? 'border-white bg-white' 
                      : 'border-gray-300'
                  }`}>
                    {formData.donationType.includes(type) && (
                      <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          {existingRecords.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setFormData({
                  cnic: '',
                  name: '',
                  phone: '',
                  donationType: []
                });
                setExistingRecords([]);
              }}
              className="w-full sm:w-auto px-3 py-2 sm:px-4 sm:py-3 bg-gray-500 text-white text-sm sm:text-base font-semibold rounded-md sm:rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500/30 transition-all duration-300 flex items-center justify-center"
            >
              Clear Form
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting || formData.donationType.length === 0}
            className="w-full py-3 px-3 sm:py-4 sm:px-4 lg:py-5 lg:px-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm sm:text-base lg:text-lg font-bold rounded-md sm:rounded-lg lg:rounded-xl hover:from-emerald-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] shadow-lg hover:shadow-xl flex items-center justify-center"
          >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Recording Donation...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Record Donation
            </>
          )}
          </button>
        </div>
      </form>
    </div>
  );
}
