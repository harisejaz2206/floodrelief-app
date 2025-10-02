"use client";

import { useState } from "react";

interface DonationRecord {
  id: string;
  cnic: string;
  name?: string;
  phone?: string;
  donationType: string[];
  createdAt: string;
}

export default function Home() {
  const [cnic, setCnic] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [donationType, setDonationType] = useState<string[]>([]);
  const [existingRecord, setExistingRecord] = useState<DonationRecord | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchCnic, setSearchCnic] = useState("");
  const [searchResult, setSearchResult] = useState<DonationRecord | null>(null);

  // Format CNIC with hyphens automatically
  const formatCnic = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 5) return numbers;
    if (numbers.length <= 12) return `${numbers.slice(0, 5)}-${numbers.slice(5)}`;
    return `${numbers.slice(0, 5)}-${numbers.slice(5, 12)}-${numbers.slice(12, 13)}`;
  };

  const handleCnicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCnic(e.target.value);
    setCnic(formatted);
    setExistingRecord(null);
  };

  const handleSearchCnicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCnic(e.target.value);
    setSearchCnic(formatted);
  };

  const checkExistingRecord = async () => {
    if (cnic.length !== 15) return; // 13 digits + 2 hyphens
    
    setIsChecking(true);
    try {
      // TODO: Replace with actual Supabase query
      // const { data } = await supabase
      //   .from('donations')
      //   .select('*')
      //   .eq('cnic', cnic)
      //   .single();
      
      // Mock check - remove this when integrating Supabase
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Simulate existing record for demo (you can test with this CNIC)
      if (cnic === "12345-1234567-1") {
        setExistingRecord({
          id: "1",
          cnic,
          name: "احمد علی",
          phone: "03001234567",
          donationType: ["Cash", "Food"],
          createdAt: "2024-01-15T10:30:00Z"
        });
      } else {
        setExistingRecord(null);
      }
    } catch (error) {
      console.error("Error checking CNIC:", error);
    } finally {
      setIsChecking(false);
    }
  };

  const searchRecord = async () => {
    if (searchCnic.length !== 15) return;
    
    try {
      // TODO: Replace with actual Supabase query
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock search result
      if (searchCnic === "12345-1234567-1") {
        setSearchResult({
          id: "1",
          cnic: searchCnic,
          name: "احمد علی",
          phone: "03001234567",
          donationType: ["Cash", "Food"],
          createdAt: "2024-01-15T10:30:00Z"
        });
      } else {
        setSearchResult(null);
        alert("No record found for this CNIC");
      }
    } catch (error) {
      console.error("Error searching CNIC:", error);
    }
  };

  const handleDonationTypeChange = (type: string) => {
    setDonationType(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (existingRecord) return;

    setIsSubmitting(true);
    try {
      // TODO: Replace with actual Supabase insert
      // const { error } = await supabase
      //   .from('donations')
      //   .insert({
      //     cnic,
      //     name: name || null,
      //     phone: phone || null,
      //     donation_type: donationType,
      //     created_at: new Date().toISOString()
      //   });

      console.log("Recording donation:", { cnic, name, phone, donationType });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset form
      setCnic("");
      setName("");
      setPhone("");
      setDonationType([]);
      setExistingRecord(null);
      
      alert("✅ Donation recorded successfully!");
    } catch (error) {
      console.error("Error recording donation:", error);
      alert("❌ Error recording donation. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-6 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Flood Relief Chiniot
          </h1>
          <p className="text-gray-600 font-medium">Donation Tracking System</p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto mt-3"></div>
        </div>

        {/* Main Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 mb-6 transition-all duration-300 hover:shadow-2xl">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-800">Record New Donation</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* CNIC Input */}
            <div className="group">
              <label htmlFor="cnic" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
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
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300"
                  placeholder="12345-1234567-1"
                  value={cnic}
                  onChange={handleCnicChange}
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m0 0a2 2 0 012 2m-2-2a2 2 0 00-2 2m2-2V5a2 2 0 00-2-2m0 0V3" />
                  </svg>
                </div>
              </div>
              {cnic.length === 15 && !existingRecord && (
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

            {/* Existing Record Warning */}
            {existingRecord && (
              <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-6 shadow-lg animate-pulse">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center">
                      <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-bold text-red-800 mb-3 flex items-center">
                      <span className="mr-2">⚠️</span>
                      Duplicate Record Found!
                    </h3>
                    <div className="bg-white/60 rounded-xl p-4 space-y-2">
                      <div className="grid grid-cols-1 gap-2 text-sm">
                        <div className="flex justify-between py-1 border-b border-red-100">
                          <span className="font-semibold text-red-700">Name:</span>
                          <span className="text-red-600">{existingRecord.name || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-red-100">
                          <span className="font-semibold text-red-700">Phone:</span>
                          <span className="text-red-600">{existingRecord.phone || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-red-100">
                          <span className="font-semibold text-red-700">Donation:</span>
                          <span className="text-red-600">{existingRecord.donationType.join(", ")}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="font-semibold text-red-700">Date:</span>
                          <span className="text-red-600">{new Date(existingRecord.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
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
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!!existingRecord}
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
                  className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500"
                  placeholder="03001234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={!!existingRecord}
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
              <label className="block text-sm font-semibold text-gray-700 mb-4 flex items-center">
                <svg className="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Donation Type *
              </label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { type: "Cash", icon: "💰", color: "from-green-500 to-emerald-500" },
                  { type: "Food", icon: "🍽️", color: "from-orange-500 to-red-500" },
                  { type: "Clothes", icon: "👕", color: "from-blue-500 to-indigo-500" },
                  { type: "Medicine", icon: "💊", color: "from-purple-500 to-pink-500" },
                  { type: "Other", icon: "📦", color: "from-gray-500 to-slate-500" }
                ].map(({ type, icon, color }) => (
                  <label 
                    key={type} 
                    className={`flex items-center p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                      donationType.includes(type) 
                        ? `bg-gradient-to-r ${color} text-white border-transparent shadow-lg transform scale-[1.02]` 
                        : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    } ${!!existingRecord ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center flex-1">
                      <span className="text-2xl mr-3">{icon}</span>
                      <div className="flex-1">
                        <span className={`text-lg font-semibold ${donationType.includes(type) ? 'text-white' : 'text-gray-700'}`}>
                          {type}
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded opacity-0"
                        checked={donationType.includes(type)}
                        onChange={() => handleDonationTypeChange(type)}
                        disabled={!!existingRecord}
                      />
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        donationType.includes(type) 
                          ? 'border-white bg-white' 
                          : 'border-gray-300'
                      }`}>
                        {donationType.includes(type) && (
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !!existingRecord || donationType.length === 0}
              className="w-full py-5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xl font-bold rounded-2xl hover:from-emerald-700 hover:to-teal-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-xl hover:shadow-2xl flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Recording Donation...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Record Donation
                </>
              )}
            </button>
          </form>
        </div>

        {/* Search Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 transition-all duration-300 hover:shadow-2xl">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Quick Search</h3>
          </div>
          
          <div className="flex space-x-3">
            <div className="flex-1 relative group">
              <input
                type="text"
                placeholder="Search by CNIC..."
                maxLength={15}
                className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50/50 group-hover:bg-white group-hover:border-gray-300"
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
              disabled={searchCnic.length !== 15}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search
            </button>
          </div>
          
          {/* Search Result */}
          {searchResult && (
            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-blue-800">Record Found</h4>
              </div>
              <div className="bg-white/60 rounded-xl p-4 space-y-2">
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div className="flex justify-between py-2 border-b border-blue-100">
                    <span className="font-semibold text-blue-700">CNIC:</span>
                    <span className="text-blue-600 font-mono">{searchResult.cnic}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-blue-100">
                    <span className="font-semibold text-blue-700">Name:</span>
                    <span className="text-blue-600">{searchResult.name || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-blue-100">
                    <span className="font-semibold text-blue-700">Phone:</span>
                    <span className="text-blue-600">{searchResult.phone || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-blue-100">
                    <span className="font-semibold text-blue-700">Donation:</span>
                    <span className="text-blue-600">{searchResult.donationType.join(", ")}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="font-semibold text-blue-700">Date:</span>
                    <span className="text-blue-600">{new Date(searchResult.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
