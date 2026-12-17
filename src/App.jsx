/**
 * App.jsx — Router principal HMI Demo Lab
 */

import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout     from './pages/Layout'
import Home       from './pages/Home'
import CncDemo    from './demos/CncDemo'
import SawDemo    from './demos/SawDemo'
import ComingSoon from './pages/ComingSoon'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="demo/cnc" element={<CncDemo />} />
          <Route path="demo/saw-feeder" element={<SawDemo />} />
          <Route path="demo/:id" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
