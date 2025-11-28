import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Profile from './pages/Profile'

export default function App(){
  return (
    <div className="app">
      <div className="header">
        <h2>Reusable UI Component Library — Demo</h2>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}
