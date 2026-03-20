import React from 'react'
import CareerPortal from './components/CareerPortal'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import JobDetailView from './components/JobDetailView'

import Navbar from './components/Navbar'
import LoginForm from './components/LoginForm'
import Password from './components/Password.jsx'


const App = () => {
  return (

    <Router>
      <Navbar />
      <Routes>
        <Route path='/career' element={<CareerPortal />} />
        <Route path='/jobapplication' element={<JobDetailView />} />
        <Route path='/login' element={<LoginForm />} />

        <Route path='/set-password' element={<Password />} />
      </Routes>
    </Router>
  )
}

export default App