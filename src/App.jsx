import React from 'react'
import Home from './Screens/Home'
import { Routes, Route } from 'react-router-dom';
import Pdp from './Components/Pdp';
import ThemeProvider from './Store/ThemeProvider';
const App = () => {
  return (
    <ThemeProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        {/* <Route path='/product' element={<Pdp />}/> */}
        <Route path="/products/:id" element={<Pdp />} />
      </Routes>
    </ThemeProvider>
  )
}

export default App