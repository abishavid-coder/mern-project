import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import IntroScreen from './components/IntroScreen';

import Cardio from './components/Cardio';
import Neuro from './components/Neuro';
import Ortho from './components/Ortho';
import Pediatrics from './components/Pediatrics';
import Derma from './components/Derma';
import Ent from './components/Ent';
import Gas from './components/Gas';
import Gen from './components/Gen';
import Gyn from './components/Gyn';
import Onco from './components/Onco';
import Psy from './components/Psy';
import Radio from './components/Radio';

import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from "./pages/Home"; 
import About from "./pages/About"; 
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import PatientManagement from './components/PatientManagement';
import AddDoctor from './pages/AddDoctor';
import Doctor from './pages/Doctors';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro ? (
        <IntroScreen onFinish={() => setShowIntro(false)} />
      ) : (
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/admindashboard" element={<AdminDashboard />} />
            <Route path="/patients" element={<PatientManagement />} />
            <Route path="/add-doctor" element={<AddDoctor />} />
            <Route path="/doctors" element={<Doctor />} />
            <Route path="/cardiology" element={<><Navbar /><Cardio /><Footer /></>} />
            <Route path="/neurology" element={<><Navbar /><Neuro /><Footer /></>} />
            <Route path="/pediatrics" element={<><Navbar /><Pediatrics /><Footer /></>} />
            <Route path="/orthopedics" element={<><Navbar /><Ortho /><Footer /></>} />
            <Route path="/radiology" element={<><Navbar /><Radio /><Footer /></>} />
            <Route path="/dermatology" element={<><Navbar /><Derma /><Footer /></>} />
            <Route path="/oncology" element={<><Navbar /><Onco /><Footer /></>} />
            <Route path="/ent" element={<><Navbar /><Ent /><Footer /></>} />
            <Route path="/gynecology" element={<><Navbar /><Gyn /><Footer /></>} />
            <Route path="/psycharty" element={<><Navbar /><Psy /><Footer /></>} />
            <Route path="/general" element={<><Navbar /><Gen /><Footer /></>} />
            <Route path="/gastero" element={<><Navbar /><Gas /><Footer /></>} />
          </Routes>
        </Router>
      )}
    </>
  );
}

export default App;
