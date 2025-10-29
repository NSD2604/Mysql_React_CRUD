import './App.css'
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Student from './Student'
import Create from './Create'
import Update from './Update'

const App = () => {
  return (
    <div>
      <Router>
 <Routes>
  <Route path="/update/:id" element={<Update/>} />
   <Route path="/" element={<Student/>} />
      <Route path="/create" element={<Create/>} />
  </Routes>
    </Router>    
 
    </div>
  )
}

export default App
