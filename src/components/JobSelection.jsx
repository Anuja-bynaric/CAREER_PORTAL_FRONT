import React from 'react';
import { MapPin, Clock, ChevronLeft } from 'lucide-react';

const JobSelectionGate = ({ job, onBack, onApplyClick, onSignInClick }) => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header Section - White/Red Theme */}
            <div className="bg-white border-b border-gray-100 py-12 px-8 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    <button
                        onClick={onBack}
                        className="flex items-center text-red-600 hover:text-red-700 mb-6 transition-colors text-xs font-bold uppercase tracking-wider"
                    >
                        <ChevronLeft size={14} className="mr-1" /> Back to Job List
                    </button>

                    <h1 className="text-3xl font-bold mb-4 tracking-tight text-slate-900">{job.title}</h1>

                    <div className="flex gap-6 text-slate-500 text-sm font-medium">
                        <span className="flex items-center gap-1.5">
                            <MapPin size={16} className="text-red-500" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={16} className="text-red-500" /> {job.type}
                        </span>
                    </div>
                </div>
            </div>

            {/* Selection Cards */}
            <div className="max-w-5xl mx-auto px-6 py-8 grid md:grid-cols-2 gap-8">
                {/* Sign In Card */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                    <h2 className="text-xl font-bold text-slate-800 mb-3">Already have an account?</h2>
                    <p className="text-sm text-gray-500 mb-8 leading-relaxed max-w-[250px]">
                        Login to quickly apply using your saved profile and documents.
                    </p>
                    <button onClick={onSignInClick}
                        className="w-full max-w-[240px] py-3 border border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-all text-sm uppercase tracking-wide">
                        SIGN IN
                    </button>
                </div>

                {/* New Candidate Card */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                    <h2 className="text-xl font-bold text-slate-800 mb-3">New Candidate?</h2>
                    <p className="text-sm text-gray-500 mb-8 leading-relaxed max-w-[250px]">
                        Start a fresh application. It only takes a few minutes to get started.
                    </p>
                    <button
                        onClick={onApplyClick}
                        className="w-full max-w-[240px] py-3 bg-red-600 text-white font-bold rounded-lg shadow-md shadow-red-100 hover:bg-red-700 transition-all text-sm uppercase tracking-wide"
                    >
                        APPLY NOW
                    </button>
                </div>
            </div>
            <footer className="w-full bg-black text-white/70 py-12 mt-20">
                <div className="w-full px-4 text-center">
                    <p className="text-sm md:text-base tracking-wider">
                        © 2022 Bynaric All Rights Reserved. [wps_visitor_counter]
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default JobSelectionGate;