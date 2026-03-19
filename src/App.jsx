import React from 'react'
import CareerPortal from './components/CareerPortal'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import JobDetailView from './components/JobDetailView'
import SetPassword from './components/SetPassword.Jsx'
import Navbar from './components/Navbar'
import JobOpening from './components/JobOpening'

const App = () => {
  return (

    <Router>
      <Navbar />
      <Routes>
        <Route path='/career' element={<CareerPortal />} />
        <Route path='/jobapplication' element={<JobDetailView />} />
        <Route path='/add-job' element={<JobOpening />} />
        {/* <Route path='/login' element={<Login/>}/> */}
        <Route path='/set-password' element={<SetPassword />} />

      </Routes>
    </Router>
  )
}

export default App