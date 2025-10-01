import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Services from './Pages/Services'
import Programs from './Pages/Programs'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/programs' element={<Programs/>}/>


    </Routes>
    <Footer/>

    </>
  )
}

export default App
