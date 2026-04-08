import React from 'react'
import {Routes, Route, BrowserRouter} from 'react-router-dom'
import Home from './pages/Home'
import LoginPage from './pages/Login'
import { Toaster } from 'react-hot-toast'
import UserNavbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Report from './pages/Report'
import Analytics from './pages/Analytics'

const App = () => {
  return (
    <BrowserRouter>
    <UserNavbar />
      <Toaster />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/temp" element={<UserNavbar />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/report" element={<Report />} />
      <Route path="/analytics" element={<Analytics />} />
    </Routes>
    </BrowserRouter>
    
  )
}

export default App