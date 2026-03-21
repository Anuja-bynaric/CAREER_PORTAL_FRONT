import React from 'react'
import CareerPortal from './components/CareerPortal'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import JobDetailView from './components/JobDetailView'
import CandidateDashboard from './components/CandidateDashboard'
import Navbar from './components/Navbar'
import LoginForm from './components/LoginForm'
import Password from './components/Password'
import JobSelectionGate from './components/JobSelection'

const App = () => {
  return (

    <Router>
      <Navbar />
      <Routes>
        <Route path='/career' element={<CareerPortal />} />
        <Route path="/selection/:jobId" element={<JobSelectionGate />} />
        <Route path="/job/:jobId" element={<JobDetailView />} />
        <Route path='/login' element={<LoginForm />} />
        <Route path='/dashboard' element={<CandidateDashboard />} />
        <Route path='/set-password' element={<Password />} />
      </Routes>
    </Router>
  )
}

export default App