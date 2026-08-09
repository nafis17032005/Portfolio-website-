import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Projects from './pages/Projects'
import Layout from './layout/Layout'
import { Analytics } from "@vercel/analytics/react";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Homepage />} />
          <Route path="projects" element={<Projects />} />
        </Route>
      </Routes>
      <Analytics />
    </>
  )
}

export default App
