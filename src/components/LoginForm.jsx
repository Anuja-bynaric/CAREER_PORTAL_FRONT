import React, { useState } from 'react';
import { ChevronLeft, Lock, Mail } from 'lucide-react';
import axios from 'axios'; // Added missing import

const LoginForm = ({ onBack, onLoginSuccess }) => {

    const [user, setUser] = useState(null);
    const [appliedJobIds, setAppliedJobIds] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Extract values using named elements for better reliability
        const email = e.target.elements[0].value;
        const password = e.target.elements[1].value;

        try {
            const response = await axios.post('http://localhost:5000/user/login', {
                emailAddress: email,
                password: password
            });

            if (response.data.success) {
                // response.data.user contains: name, email, phone, savedResumeName
                onLoginSuccess(response.data.user);
            }
        } catch (error) {
            // Display exact error message from backend if available
            alert(error.response?.data?.message || "Login failed. Please check your credentials.");
        }
    };

    const handleLoginSuccess = (userData) => {
        setUser(userData);
        // Assuming backend returns an array of job IDs the user already applied for
        setAppliedJobIds(userData.appliedJobIds || []);
    };

    return (
        <div className="min-h-[60vh] flex items-center justify-center px-6 py-6">
            <div className="w-full max-w-sm bg-white p-6 rounded-3xl shadow-xl border border-gray-100">

                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="flex items-center text-red-600 font-bold mb-4 text-[12px] hover:underline"
                >
                    <ChevronLeft size={14} /> Back
                </button>

                {/* Form Title */}
                <h2 className="text-xl font-bold text-slate-900 mb-1">Login</h2>
                <p className="text-gray-400 mb-6 text-[11px]">Please enter your details to sign in.</p>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-3">

                    {/* Email Field */}
                    <div>
                        <label className="block text-[11px] font-bold text-gray-600 mb-1 uppercase tracking-tight">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-gray-400" size={14} />
                            <input
                                type="email"
                                className="w-full pl-9 p-2.5 text-[12px] border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                                placeholder="Email Address"
                                required
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-[11px] font-bold text-gray-600 mb-1 uppercase tracking-tight">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-gray-400" size={14} />
                            <input
                                type="password"
                                className="w-full pl-9 p-2.5 text-[12px] border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                                placeholder="Password"
                                required
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white font-bold py-2.5 rounded-xl hover:bg-red-700 active:scale-95 transition-all mt-3 shadow-lg shadow-red-100 text-[12px] tracking-wide"
                    >
                        SIGN IN
                    </button>

                    {/* Optional: Forgot Password link */}
                    <div className="text-center mt-3">
                        <button type="button" className="text-[10px] text-gray-400 hover:text-red-500 transition-colors">
                            Forgot your password?
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default LoginForm;