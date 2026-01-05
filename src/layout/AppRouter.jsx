import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from '../pages/Home.jsx'
import MyDetails from '../pages/MyDetails.jsx'
import Projects from '../pages/Projects.jsx'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<MyDetails />} />
        <Route path="/projects" element={<Projects />} />
        {/* <Route element={<Layout />}>
          <Route path="/" element={<Sales />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/vendors" element={<Vendors />} />
        </Route> */}
      </Routes>
    </BrowserRouter>
  )
}
