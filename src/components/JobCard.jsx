import React from 'react';

const JobCard = ({ location, title, exp, type, description, onApply, isApplied }) => {
  return (
    <div className={`bg-white p-5 border shadow-sm transition-all group border-l-4 mb-6 ${isApplied
        ? "border-l-green-500 border-gray-100"
        : "border-l-transparent border-gray-100 hover:shadow-xl hover:border-l-red-600"
      }`}>
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] font-semibold text-red-600 uppercase tracking-widest">{location}</span>
          <h3 className="text-2xl font-semibold mt-1 group-hover:text-red-600 transition">{title}</h3>
          <div className="flex gap-4 mt-4">
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{exp}</span>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{type}</span>
          </div>
        </div>
        <button
          onClick={isApplied ? null : onApply} // Disable click if applied
          className={`px-6 py-3 rounded-xl transition font-bold ${isApplied
              ? "bg-green-100 text-green-700 cursor-default"
              : "bg-slate-100 group-hover:bg-red-600 group-hover:text-white"
            }`}
        >
          {isApplied ? "Applied" : "Apply Now"}
        </button>
      </div>
      <p className="mt-6 text-gray-600 line-clamp-2 leading-relaxed ">
        "{description}"
      </p>
    </div>
  );
};

export default JobCard;