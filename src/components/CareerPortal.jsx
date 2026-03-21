import React, { useState, useEffect } from 'react';
import { Search, MapPin, ChevronLeft, ChevronDown, ChevronRight } from 'lucide-react';
import axios from 'axios';
import JobCard from './JobCard';
import CompanyInfo from './CompanyInfo';
import Footer from './Footer';
import JobDetailView from './JobDetailView';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const slides = ["/assets/teamPhoto.JPG", "/assets/image2.JPG", "/assets/photo.jpg"];

// UPDATED: Added userName and onLogout props to the table component
const ApplicationHistoryTable = ({ applications, userName, onLogout }) => {
  if (!applications || applications.length === 0) return null;

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'shortlisted': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'selected for interview': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  return (
    <div className="mb-10 overflow-hidden border border-gray-200 rounded-xl shadow-sm bg-white">
      {/* HEADER SECTION WITH WELCOME LINE */}
      <div className="bg-[#0f172a] px-6 py-4 flex justify-between items-center border-b border-gray-800">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Your Application History</h3>
        <div className="flex items-center gap-4">
          <span className="text-gray-300 text-sm">Welcome, <b>{userName}</b></span>
          <button onClick={onLogout} className="text-xs font-bold text-red-500 hover:text-red-400 uppercase tracking-tight">Logout</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-xs uppercase text-gray-500 font-bold border-b border-gray-200">
              <th className="px-6 py-4">Position</th>
              <th className="px-6 py-4">Applied Date</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.map((app, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">{app.jobTitle}</td>
                <td className="px-6 py-4 text-gray-600 text-sm">{app.appliedDate || 'N/A'}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusStyle(app.status)}`}>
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

const CareerPortal = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState([]);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const fetchAllJobs = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/admin/all/jobs');
      if (response.data.success) {
        setFilteredJobs(response.data.data);
      }
    } catch (err) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllJobs();
    const timer = setInterval(() => nextSlide(), 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/admin/search', {
        params: { keyword: searchKeyword, location: searchLocation }
      });
      if (response.data.success) {
        setFilteredJobs(response.data.data);
        setSelectedJob(null);
        setTimeout(() => {
          document.getElementById('jobs-list')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectJob = (job) => {
    setSelectedJob(job);


    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    // 1. Clear local states
    setUser(null);
    setAppliedJobIds([]); // This removes the "Applied" badges from the list

    // 2. Clear Redux (using the same dispatch you used in JobDetailView)
    // dispatch(clearApplicationSession()); 

    // 3. Optional: Reset search or scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white relative">
      <div className="relative z-10">
        {selectedJob ? (
          <JobDetailView
            job={selectedJob}
            user={user}
            onBack={() => setSelectedJob(null)}
            onLoginSuccess={(userData) => {
              const enhancedUser = {
                ...userData,
                applications: userData.applications || [
                  { jobTitle: "Marketing and Sales Intern", appliedDate: "19/03/2026", status: "Shortlisted" },
                  { jobTitle: "Frontend Developer", appliedDate: "19/03/2026", status: "Applied" }
                ]
              };
              setUser(enhancedUser);
              if (userData.appliedJobIds) setAppliedJobIds(userData.appliedJobIds);
              setSelectedJob(null);
            }}
            onAppliedSuccess={(jobId) => {
              setAppliedJobIds(prev => [...prev, jobId]);
              setSelectedJob(null);
            }}
          />
        ) : (
          <>
            {!user && (
              <>
                <div className="pt-8 pb-4 bg-gray-50">
                  <div className="max-w-4xl mx-auto text-center px-4 mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tighter uppercase text-gray-900">
                      Work with <span className="text-red-600">Bynaric</span>
                    </h1>
                    <p className="text-gray-600 text-md md:text-lg max-w-2xl mx-auto font-medium">
                      Join a team that turns ambition into impact through technology and innovation.
                    </p>
                  </div>
                </div>

                <div className="pb-8 px-0 pt-4">
                  <div className="max-w-3xl mx-auto px-4">
                    <div className="bg-white p-2.5 flex flex-col md:flex-row gap-2 shadow-lg rounded-xl border border-gray-100">
                      <div className="flex-[1.5] flex items-center px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
                        <Search className="text-gray-400" size={16} />
                        <input
                          type="text"
                          placeholder="Role (e.g. Developer)"
                          className="w-full p-1.5 text-xs outline-none bg-transparent font-semibold"
                          value={searchKeyword}
                          onChange={(e) => setSearchKeyword(e.target.value)}
                        />
                      </div>
                      <div className="flex-1 flex items-center px-3 py-1.5 bg-gray-50 rounded-lg relative border border-gray-100">
                        <MapPin className="text-gray-400 mr-1" size={16} />
                        <select
                          className="w-full p-1 text-xs outline-none bg-transparent font-semibold appearance-none cursor-pointer"
                          value={searchLocation}
                          onChange={(e) => setSearchLocation(e.target.value)}
                        >
                          <option value="">All Locations</option>
                          <option value="Pune">Pune</option>
                          <option value="Mumbai">Mumbai</option>
                        </select>
                        <ChevronDown className="absolute right-3 text-gray-400 pointer-events-none" size={14} />
                      </div>
                      <button onClick={handleSearch} disabled={loading} className="bg-red-600 text-white px-6 py-2 rounded-lg text-xs font-bold hover:bg-red-700 transition-all uppercase tracking-wider shadow-md disabled:bg-gray-400">
                        {loading ? "..." : "Search"}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div id="jobs-list" className={`max-w-6xl mx-auto px-8 py-5 min-h-[300px] ${user ? 'pt-16' : ''}`}>

              {/* TABLE WITH USER INFO INSIDE HEADER */}
              {user && (
                <ApplicationHistoryTable
                  applications={user.applications}
                  userName={user.name}
                  onLogout={handleLogout}
                />
              )}

              <div className="flex items-baseline gap-4 mb-5 border-b border-gray-100 pb-6">
                <h4 className="text-2xl font-bold text-gray-900 uppercase tracking-tight">Open Positions</h4>
                <span className="text-red-600 font-semibold bg-red-50 px-4 py-1 rounded-full text-sm border border-red-100">
                  {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Available
                </span>
                {/* WELCOME LINE REMOVED FROM HERE */}
              </div>

              {loading ? (
                <div className="text-center py-20 font-bold text-gray-400">Loading Jobs...</div>
              ) : filteredJobs.length > 0 ? (
                <div className="grid gap-6">
                  {filteredJobs.map(job => (
                    <JobCard
                      key={job.id}
                      location={job.location.toUpperCase()}
                      title={job.title}
                      exp={job.experience}
                      type={job.jobType}
                      description={job.description}
                      onApply={() => handleSelectJob(job)}
                      isApplied={appliedJobIds.includes(job.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <h3 className="text-xl font-bold text-gray-400">No matching jobs found.</h3>
                  <button onClick={fetchAllJobs} className="text-red-600 underline mt-2">View all jobs</button>
                </div>
              )}
            </div>

            {user ? (
              <footer className="w-full bg-black text-white/70 py-12 mt-20">
                <div className="w-full px-4 text-center">
                  <p className="text-sm md:text-base tracking-wider">
                    © 2022 Bynaric All Rights Reserved. [wps_visitor_counter]
                  </p>
                </div>
              </footer>
            ) : (
              <>
                <div className="px-8 mt-12"><CompanyInfo /></div>
                <div className="max-w-6xl mx-auto px-4 py-12 relative group">
                  <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden border border-gray-100 shadow-sm rounded-lg">
                    {slides.map((s, idx) => (
                      <div
                        key={idx}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                        style={{ backgroundImage: `url(${s})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                      </div>
                    ))}
                  </div>
                  <button onClick={prevSlide} className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full shadow hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                    <ChevronLeft size={24} />
                  </button>
                  <button onClick={nextSlide} className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full shadow hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                    <ChevronRight size={24} />
                  </button>
                </div>
                <Footer />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CareerPortal;