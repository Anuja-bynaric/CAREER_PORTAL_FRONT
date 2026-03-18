import React from 'react'
import CareerPortal from './components/CareerPortal'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import JobDetailView from './components/JobDetailView'
import SetPassword from './components/SetPassword.Jsx'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/career' element={<CareerPortal />} />
        <Route path='/jobapplication' element={<JobDetailView />} />
        {/* <Route path='/login' element={<Login/>}/> */}
        <Route path='/set-password' element={<SetPassword />} />

      </Routes>
    </Router>
  )
}

export default App