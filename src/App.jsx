import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import Header from './components/Header'
import Home from './pages/Home'
import Wishes from './pages/Wishes'
import Surprise from './pages/Surprise.jsx'
import { PERSON_NAME, FROM_NAME } from './constants.js' // ✅ import from constants

export default function App() {
  return (
    <Box minH="100vh">
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/wishes' element={<Wishes />} />
        <Route path='/surprise' element={<Surprise videoSrc="/video/birthday.mp4" />} />
      </Routes>
    </Box>
  )
}
