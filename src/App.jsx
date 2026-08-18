import React from 'react'
import Navbar from './components/Navbar'
import './App.css'
import Homesection from './components/Homesection'
import Aboutsection from './components/Aboutsection'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certificates from './components/Certificates'
import {Routes,Route } from 'react-router-dom'
import Certificate from './components/Certificate'
import HackerrankCertificate from './components/HackerrankCertificate'
import Contact from './components/Contact'
import Linkedin from './links/Linkedin'
import Github from './links/Github'
import Email from './links/Email'
import Phone from './links/Phone'
import AgricartLivedemo from './links/AgricartLivedemo'
import Todo from './links/Todo'
import Studyplan from './links/Studyplan'
import Studyplangithub from './links/Studyplangithub'
import Todogithub from './links/Todogithub'
import Agricartgithub from './links/Agricartgithub'
function App() {
  return (
    
    <>
    <Navbar />
    
    {/* <Homesection /> */}
     {/* <Aboutsection /> */}
    {/* <Skills /> */}
    {/* <Education /> */}
    {/* <Certificates /> */}
     {/*<Projects />
    <Educationcertificates />  */}
    <Routes>
      <Route path='/' element={<Homesection />}></Route>
      <Route path='/contact/page' element={<Contact />}></Route>
      <Route path='/certificate/page' element={<Certificates />}></Route>
      <Route path='/education/page' element={<Education />}></Route>
      <Route path='/skills/page' element={<Skills />}></Route>
      <Route path='/About/page' element={<Aboutsection />}></Route>
      <Route path='/Projects/page' element={<Projects />}></Route>
      <Route path='/home/page' element={<Homesection />}></Route>
      <Route path='/certificate/nptel' element={<Certificate />}></Route>
      <Route path='/certificate/hackerrank' element={<HackerrankCertificate/>}></Route>
      <Route path='/linkedin' element={<Linkedin />}></Route>
      <Route path='/github' element={<Github />}></Route>
      <Route path='/email' element={<Email />}></Route>
      <Route path='/phone' element={<Phone />}></Route>
      <Route path="/agricart" element={<AgricartLivedemo />}></Route>
            <Route path="/agricartgithub" element={<Agricartgithub />}></Route>
      <Route path='/todo' element={<Todo />}></Route>
      <Route path='/todogithub' element={<Todogithub />}></Route>
      <Route path='/studyplan' element={<Studyplan />}></Route>
      <Route path='/studyplangithub' element={<Studyplangithub />}></Route>
    </Routes>


    </>
  )
}

export default App
