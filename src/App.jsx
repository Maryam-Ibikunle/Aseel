import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"

import NavBar from './components/layout/NavBar'
import StoryHero from './components/story/StoryHero'
import Footer from './components/layout/Footer'
import Origin from './components/story/Origin'
import Philosophy from './components/story/Philosophy'
import StoryPage from './pages/StoryPage'
import ShopPage from './pages/ShopPage'
import ContactPage from './pages/ContactPage'

function App() {
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<StoryPage/>}/>
      <Route path='/shop' element={<ShopPage/>}/>
      <Route path="/about" element={<StoryPage/>}/>
      <Route path='/contact' element={<ContactPage/>}/>
    </Routes>
    
    </BrowserRouter>
  )
}

export default App
