import React, { useState } from 'react';
import { MapPin, Briefcase, Clock, ChevronLeft, Send, UploadCloud, FileText, X, Mail } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import JobSelectionGate from './JobSelection.jsx';
import LoginForm from './LoginForm.jsx';
import SetPassword from './SetPassword.Jsx';

const JobDetailView = ({ job, onBack, onLoginSuccess, onAppliedSuccess, user: initialUser }) => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentView, setCurrentView] = useState(initialUser ? 'form' : 'selection');
  const [user, setUser] = useState(initialUser);
  const [isPendingVerification, setIsPendingVerification] = useState(false);
  const [loading, setLoading] = useState(false);
  const [backendToken, setBackendToken] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    consentGiven: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    // Notify the parent (CareerPortal) that login was successful
    if (onLoginSuccess) onLoginSuccess(userData);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // If user is already logged in, process direct submission
    if (user) {
      alert("Application submitted successfully with your profile!");
      if (onAppliedSuccess) onAppliedSuccess(job.id);
      return;
    }

    if (!selectedFile) {
      alert("Please upload a resume.");
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('fullName', formData.fullName);
      data.append('emailAddress', formData.emailAddress);
      data.append('phoneNumber', formData.phoneNumber);
      data.append('jobId', job.id || 1);
      data.append('consentGiven', formData.consentGiven);
      data.append('resume', selectedFile);

      const response = await axios.post('http://localhost:5000/user/applyJob', data);

      if (response.data.success) {
        setBackendToken(response.data.token);
        setIsPendingVerification(true);

        if (onAppliedSuccess) onAppliedSuccess(job.id);
      }

    } catch (error) {
      const msg = error.response?.data?.message || "Something went wrong";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!job) return null;

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const removeFile = () => setSelectedFile(null);

  // --- VIEW: PENDING VERIFICATION ---
  if (isPendingVerification) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="bg-red-50 p-8 rounded-full mb-6">
          <Mail size={60} className="text-red-600 animate-pulse" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Verify Your Email</h2>
        <p className="text-gray-600 max-w-md leading-relaxed mb-4">
          We've sent a secure link to your email <b>{formData.emailAddress}</b>.
        </p>

        <button
          type="button"
          onClick={() => { setIsPendingVerification(false); setCurrentView('form'); }}
          className="text-red-600 font-bold hover:underline flex items-center gap-2 mx-auto"
        >
          <ChevronLeft size={18} /> Back to Form
        </button>
      </div>
    );
  }

  // --- VIEW: SET PASSWORD ---
  if (currentView === 'set-password') {
    return (
      <SetPassword
        token={backendToken}
        onPasswordSuccess={(finalData) => {
          const userData = finalData || {
            name: formData.fullName,
            email: formData.emailAddress,
            phone: formData.phoneNumber,
            savedResumeName: selectedFile?.name
          };
          setUser(userData);
          setIsPendingVerification(false);
          // Notify the parent so it switches back to job cards
          if (onLoginSuccess) onLoginSuccess(userData);
        }}
      />
    );
  }

  // --- VIEW: SELECTION GATE ---
  if (currentView === 'selection' && !user) {
    return (
      <JobSelectionGate
        job={job}
        onBack={onBack}
        onApplyClick={() => setCurrentView('form')}
        onSignInClick={() => setCurrentView('login')}
      />
    );
  }

  // --- VIEW: LOGIN ---
  if (currentView === 'login') {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <LoginForm onBack={() => setCurrentView('selection')} onLoginSuccess={handleLoginSuccess} />
        <footer className="w-full bg-black text-white/70 py-12 mt-20 text-center">
          <p className="text-sm tracking-wider">© 2022 Bynaric All Rights Reserved.</p>
        </footer>
      </div>
    );
  }

  // --- VIEW: MAIN FORM ---
  return (
    <div className="mx-auto py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={onBack}
        className="flex items-center ml-8 text-red-600 font-bold mb-8 hover:gap-2 transition-all"
      >
        <ChevronLeft size={20} /> Back to Openings
      </button>

      <div className="max-w-7xl mx-10 grid lg:grid-cols-2 gap-16 items-start">
        {/* LEFT: JOB INFO */}
        <div className="space-y-8">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">{job.title}</h3>
            <div className="flex flex-wrap gap-4 text-gray-600 font-medium">
              <span className="flex items-center gap-1"><MapPin size={18} /> {job.location}</span>
              <span className="flex items-center gap-1"><Briefcase size={18} /> {job.exp}</span>
              <span className="flex items-center gap-1"><Clock size={18} /> {job.type}</span>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <h3 className="text-xl font-bold text-slate-800">Job Description</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{job.description}</p>

            <h3 className="text-xl font-bold text-slate-800 mt-8">What You'll Do</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Collaborate with cross-functional teams to define and ship new features.</li>
              <li>Ensure the performance, quality, and responsiveness of applications.</li>
              <li>Apply best practices in software development and use the latest technology.</li>
            </ul>
          </div>
        </div>

        {/* RIGHT: APPLICATION FORM */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Apply for this position</h3>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  className="w-full p-3 border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none rounded-xl"
                  placeholder="Full Name"
                  value={user ? user.name : formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  name="emailAddress"
                  className="w-full p-3 border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none rounded-xl"
                  placeholder="Email Address"
                  value={user ? user.email : formData.emailAddress}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  className="w-full p-3 border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none rounded-xl"
                  placeholder="Phone Number"
                  value={user ? user.phone : formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="max-w-full">
                <label className="block text-sm font-bold text-gray-700 mb-1">Resume/CV *</label>
                {user?.savedResumeName && !selectedFile ? (
                  <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-100 rounded-xl">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="text-blue-600 flex-shrink-0" size={16} />
                      <span className="text-xs font-medium text-gray-700 truncate">Using saved: {user.savedResumeName}</span>
                    </div>
                    <label className="group cursor-pointer">
                      <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                      <span className="text-[10px] font-bold text-blue-600 hover:underline px-2">Change</span>
                    </label>
                  </div>
                ) : !selectedFile ? (
                  <label className="group cursor-pointer">
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-3 text-center bg-gray-50 group-hover:border-red-500 group-hover:bg-red-50/30 transition-all duration-300">
                      <UploadCloud size={18} className="mx-auto text-gray-400 group-hover:text-red-500 mb-1" />
                      <p className="text-xs font-semibold text-gray-700">Click to upload</p>
                    </div>
                  </label>
                ) : (
                  <div className="flex items-center justify-between p-2 bg-red-50 border border-red-100 rounded-xl">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="text-red-600 flex-shrink-0" size={16} />
                      <span className="text-xs font-medium text-gray-700 truncate">{selectedFile.name}</span>
                    </div>
                    <button type="button" onClick={removeFile} className="text-red-600 p-1 hover:bg-red-200 rounded-full">
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  name="consentGiven"
                  checked={formData.consentGiven}
                  onChange={handleInputChange}
                  className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 cursor-pointer"
                  required
                />
                <label className="text-xs text-gray-600 leading-tight">
                  By using this form you agree with the storage and handling of your data. <span className="text-red-500">*</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full max-w-[200px] mx-auto bg-red-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:bg-red-700 transition flex items-center justify-center gap-2 mt-6 disabled:bg-gray-400"
              >
                {loading ? "SENDING..." : "SUBMIT"} <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="w-full bg-black text-white/70 py-12 mt-20 text-center">
        <p className="text-sm tracking-wider">© 2022 Bynaric All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default JobDetailView;