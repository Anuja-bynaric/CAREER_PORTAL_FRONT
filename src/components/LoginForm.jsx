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
            <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100">

                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="flex items-center text-red-600 font-bold mb-6 text-sm hover:underline"
                >
                    <ChevronLeft size={18} /> Back
                </button>

                {/* Form Title */}
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Login</h2>
                <p className="text-gray-500 mb-8 text-sm">Please enter your details to sign in.</p>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-4 text-gray-400" size={18} />
                            <input
                                type="email"
                                className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                                placeholder="Email Address"
                                required
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-4 text-gray-400" size={18} />
                            <input
                                type="password"
                                className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                                placeholder="Password"
                                required
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 active:scale-95 transition-all mt-4 shadow-lg shadow-red-100"
                    >
                        SIGN IN
                    </button>

                    {/* Optional: Forgot Password link */}
                    <div className="text-center mt-4">
                        <button type="button" className="text-xs text-gray-400 hover:text-red-500 transition-colors">
                            Forgot your password?
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default LoginForm;