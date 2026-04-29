import { useState } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student from './student'

function App() {
  const [count, setCount] = useState(0);
  
  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count+1)}>CLICK TO INCREASE VALUE</button>
      <button onClick={() => setCount(0)}>CLICK TO RESET VALUE</button>
      <button onClick={() => setCount(count-1)}>CLICK TO DECREASE VALUE</button>

    </>
  );
}

export default App;
