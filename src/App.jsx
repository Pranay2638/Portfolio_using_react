import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import Home from './Pages/Home.jsx'
import Navbar from './components/navbar.jsx'
import About from './Pages/About.jsx'
import Projects from './Pages/Projects.jsx'
import Contact from './Pages/Contact.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <Home /> */}
     <Router>
        {/* <Navbar /> */}
        <Routes>
           <Route path='/' element={<Home />} />
           <Route path='/about' element={<About />} />
           <Route path='/projects' element={<Projects />} />
           <Route path='/contact' element={<Contact />} />
        </Routes>
     </Router>
    </>
  )
}

export default App
