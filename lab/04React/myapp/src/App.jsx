import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student_info from './Student_app'
import Home from "./Components/Home";
import StudentList from "./Components/StudentList";
import AddStudent from "./Components/AddStudent";

function App() {
  const showMssg = () =>{
     alert("Button Clicked!!");
  };

  return (
    
      <>
      <h1>Student info</h1>
      <button onClick={showMssg}>
            Click Me
      </button>
      </>
  );
}

export default App;
