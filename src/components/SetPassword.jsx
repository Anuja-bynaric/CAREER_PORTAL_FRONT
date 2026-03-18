import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, CheckCircle2, Mail, KeyRound } from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SetPassword = ({ token: propToken, onPasswordSuccess }) => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Get token from URL (email link) OR from props (internal navigation)
    const token = propToken || searchParams.get('token');
    const email = searchParams.get('email');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        if (!token) {
            setError("Session expired. Please try applying again.");
            return;
        }

        setLoading(true);
        try {
            // FIXED: Changed endpoint to match your backend router.post('/finalize-application', ...)
            const response = await axios.post('http://localhost:5000/user/finalize-application', {
                token,
                password
            });

            if (response.data.success) {
                setIsSubmitted(true);

                // If this is used inside JobDetailView, notify the parent
                if (onPasswordSuccess) {
                    // Pass the data back so the UI knows the user is now "logged in"
                    onPasswordSuccess(response.data.data);
                } else {
                    // If it's a standalone page from an email, redirect after 3s
                    setTimeout(() => navigate('/jobapplication'), 3000);
                }
            }
        } catch (err) {
            console.error("Submission error:", err);
            setError(err.response?.data?.error || "Invalid or expired link.");
        } finally {
            setLoading(false);
        }
    };
    if (isSubmitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl text-center">
                    <CheckCircle2 className="text-green-500 mx-auto mb-4" size={48} />
                    <h2 className="text-xl font-bold">Password Set Successfully!</h2>
                    <p className="text-gray-500 text-sm mt-2">Redirecting you to the portal...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-sm bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-1.5 bg-red-50 rounded-lg">
                        <KeyRound size={18} className="text-red-600" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">Create Password</h2>
                </div>

                <div className="flex items-center gap-2 mb-6 p-2 bg-slate-50 rounded-lg">
                    <Mail size={14} className="text-slate-400" />
                    <span className="text-xs text-slate-600 font-medium">{email || "User Account"}</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={16} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="New Password"
                            className="w-full pl-10 pr-10 p-2.5 text-sm border rounded-xl outline-none focus:ring-2 focus:ring-red-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3 text-gray-400"
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={16} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="w-full pl-10 p-2.5 text-sm border rounded-xl outline-none focus:ring-2 focus:ring-red-500"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading || !token}
                        className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition disabled:bg-gray-400"
                    >
                        {loading ? "SAVING..." : "CONFIRM & APPLY"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SetPassword;