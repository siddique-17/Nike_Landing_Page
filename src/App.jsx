import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar/Navbar'
import Navbar2 from './components/Navbar/Navbar2'
import Home from './pages/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>

        <Home/>
      </div>
      
    </>
  )
}

export default App
