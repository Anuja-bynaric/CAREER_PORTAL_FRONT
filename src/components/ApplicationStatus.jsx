import React from 'react';

const ApplicationStatus = ({ applications }) => {
    if (!applications || applications.length === 0) return null;

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'shortlisted': return 'bg-blue-100 text-blue-700';
            case 'selected for interview': return 'bg-purple-100 text-purple-700';
            case 'rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-green-100 text-green-700';
        }
    };

    return (
        <div className="mb-12 overflow-hidden border border-gray-200 rounded-xl shadow-sm">
            <div className="bg-gray-50 px-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wider">Your Application History</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white border-b border-gray-200">
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Position</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date Applied</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {applications.map((app, index) => (
                            <tr key={index} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-semibold text-gray-900">{app.jobTitle}</td>
                                <td className="px-6 py-4 text-gray-600 text-sm">
                                    {new Date(app.appliedDate).toLocaleDateString('en-GB')}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(app.status)}`}>
                                        {app.status || 'Applied'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ApplicationStatus;