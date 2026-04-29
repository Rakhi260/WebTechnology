import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter } from 'react-router-dom'

function App() {
  const [students, setStudents] = useState([])

  return (
    <BrowserRouter>
      <Navbar/>
      
    </BrowserRouter>
  );
}

export default App;
