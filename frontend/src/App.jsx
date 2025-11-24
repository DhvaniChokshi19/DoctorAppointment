import React from 'react'
import {Routes, Route} from 'react-router-dom'
import HomePage from '../../frontend/src/Pages/HomePage';
import MyAppointments from './Pages/MyAppointments';
import MyProfile from './Pages/MyProfile';
import Contact from './Pages/Contact';
import Doctors from './Pages/Doctors';
import Login from './Pages/Login';
import About from './Pages/About';
import Appointment from './Pages/Appointment';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/doctors" element={<Doctors />}></Route>
        <Route path="/doctors/:speciality" element={<Doctors />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/my-appointment"element={<MyAppointments/>}></Route>
        <Route path="/my-profile" element={<MyProfile/>}></Route>
        <Route path="/appointment/:docId" element={<Appointment/>}></Route>
      </Routes>
      <Footer></Footer>
    </div>
  )
}

export default App